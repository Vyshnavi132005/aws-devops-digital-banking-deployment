FROM nginx:stable-alpine

LABEL maintainer="Vyshnavi Srikakulam"
LABEL application="NovaBank Frontend"

RUN rm -f /etc/nginx/conf.d/default.conf

COPY --chmod=644 nginx.conf /etc/nginx/conf.d/default.conf

COPY --chmod=644 *.html /usr/share/nginx/html/
COPY --chmod=644 *.css /usr/share/nginx/html/
COPY --chmod=644 *.js /usr/share/nginx/html/

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]