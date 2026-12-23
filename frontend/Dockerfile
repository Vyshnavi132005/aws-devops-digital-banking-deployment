
FROM nginx:stable-alpine

LABEL maintainer="Vyshnavi Srikakulam"
LABEL application="NovaBank Frontend"

RUN rm -f /etc/nginx/conf.d/default.conf

COPY nginx.conf /etc/nginx/conf.d/default.conf

COPY index.html /usr/share/nginx/html/
COPY register.html /usr/share/nginx/html/
COPY dashboard.html /usr/share/nginx/html/
COPY style.css /usr/share/nginx/html/
COPY script.js /usr/share/nginx/html/

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
