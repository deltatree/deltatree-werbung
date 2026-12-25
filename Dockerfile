# Die Sicherheitsregel entsteht aus der Seite selbst: build-csp.py liest jedes
# Inline-Skript und schreibt dessen SHA-256-Hash in die Regel. Deshalb ein
# Bau-Schritt davor, statt die Hashes von Hand zu pflegen.
FROM python:3.12-alpine AS regel
WORKDIR /bau
# Seit 2026-11-19 laden die Seiten ihr Skript als Datei (/assets/*.js, durch 'self'
# gedeckt). Inline-Skripte hat nur noch /visit; die Startseite trägt JSON-LD.
COPY site/index.html nginx.conf.template build-csp.py ./
COPY site/visit/index.html visit.html
RUN python3 build-csp.py nginx.conf.template nginx.conf index.html visit.html

FROM nginxinc/nginx-unprivileged:1.29-alpine
COPY --from=regel /bau/nginx.conf /etc/nginx/conf.d/default.conf
COPY agenten.js /etc/nginx/agenten.js
COPY site/ /usr/share/nginx/html/
# Skriptmodul des Webservers einschalten (liegt dem Abbild schon bei) und die Regeln gleich beim Bau prüfen.
USER root
RUN sed -i '1i load_module modules/ngx_http_js_module.so;' /etc/nginx/nginx.conf
USER 101
RUN nginx -t
EXPOSE 8080
