#!/bin/bash

set -euo pipefail
export DOCKER_BUILDKIT=1

export KUBECONFIG="$HOME/.kube/config"

REPO="$HOME/aws-devops-digital-banking-deployment"
STATE="$HOME/novabank-cd/last-deployed"
API="https://api.github.com/repos/Vyshnavi132005/aws-devops-digital-banking-deployment"

exec 9>"$HOME/novabank-cd/deploy.lock"
flock -n 9 || exit 0

cd "$REPO"

echo "Checking GitHub for updates..."

git fetch origin main

SHA=$(git rev-parse origin/main)

if [ -f "$STATE" ] && [ "$(cat "$STATE")" = "$SHA" ]; then
    echo "Latest version already deployed."
    exit 0
fi

CI=$(curl -fsSL --max-time 30 \
    "$API/actions/workflows/ci.yml/runs?branch=main&event=push&head_sha=$SHA&per_page=1")

RESULT=$(echo "$CI" | jq -r '.workflow_runs[0].conclusion // "pending"')
CI_SHA=$(echo "$CI" | jq -r '.workflow_runs[0].head_sha // ""')

if [ "$RESULT" != "success" ] || [ "$CI_SHA" != "$SHA" ]; then
    echo "Waiting for successful CI validation."
    exit 0
fi

echo "CI passed for $SHA"

if [ -n "$(git status --porcelain)" ]; then
    echo "Working tree is not clean. Deployment stopped."
    exit 1
fi

git merge --ff-only "$SHA"

TAG="${SHA:0:12}"

echo "Building Docker images..."

docker build -t "novabank-backend:$TAG" ./backend
docker build -t "novabank-frontend:$TAG" ./frontend

echo "Importing images into K3s..."

docker save "novabank-backend:$TAG" | sudo -n k3s ctr images import -
docker save "novabank-frontend:$TAG" | sudo -n k3s ctr images import -

OLD_BACKEND=$(kubectl get deployment backend -n novabank \
    -o jsonpath='{.spec.template.spec.containers[0].image}')

OLD_FRONTEND=$(kubectl get deployment frontend -n novabank \
    -o jsonpath='{.spec.template.spec.containers[0].image}')

rollback() {
    echo "Deployment failed. Restoring previous images."
    kubectl set image deployment/backend backend="$OLD_BACKEND" -n novabank
    kubectl set image deployment/frontend frontend="$OLD_FRONTEND" -n novabank
    kubectl rollout status deployment/backend -n novabank --timeout=180s
    kubectl rollout status deployment/frontend -n novabank --timeout=180s
}

echo "Deploying NovaBank..."

if ! (
    set -e
    kubectl set image deployment/backend backend="novabank-backend:$TAG" -n novabank &&
    kubectl rollout status deployment/backend -n novabank --timeout=180s &&
    kubectl set image deployment/frontend frontend="novabank-frontend:$TAG" -n novabank &&
    kubectl rollout status deployment/frontend -n novabank --timeout=180s &&
    kubectl get --raw '/api/v1/namespaces/novabank/services/http:frontend:80/proxy/api/health' |
        jq -e '.status == "healthy"'
); then
    rollback
    exit 1
fi

echo "$SHA" > "$STATE"

echo "===================================="
echo "NovaBank CD Deployment Successful"
echo "Commit: $SHA"
echo "Image tag: $TAG"
echo "===================================="

kubectl get pods -n novabank
