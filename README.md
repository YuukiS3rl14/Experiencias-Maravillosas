# Experiencias Maravillosas

## Demo

[Ver en GitHub Pages](https://yuukis3rl14.github.io/Experiencias-Maravillosas/)

[![Vista previa de la portada de Experiencias Maravillosas](docs/demo.jpg)](https://yuukis3rl14.github.io/Experiencias%20Maravillosas/)

[![GitHub](https://img.shields.io/badge/GitHub-YuukiS3RL14-181717?logo=github)](https://github.com/YuukiS3RL14)
[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-Demo-294b3b?logo=githubpages)](https://yuukis3rl14.github.io/Experiencias%20Maravillosas/)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-663399?logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

## Sobre el proyecto

Experiencias Maravillosas es un sitio estático para conocer el enoturismo en Chile y dar visibilidad a viñas familiares e independientes. El catálogo incluye fichas del Valle del Maipo y del Valle de Casablanca, un mapa interactivo y ejemplos de eventos enoturísticos.

- Busca por nombre y combina filtros de valle, servicio, idioma y características.
- Consulta en cada ficha la historia de la viña, sus vinos y la información de visita.
- Explora en el mapa las viñas que coinciden con los filtros o abre una ruta en Google Maps.

El catálogo y los eventos forman parte de una demostración. Confirma la ubicación, los horarios y las tarifas con cada viña antes de planificar una visita.

## Ejecutar en local

Se requiere Python 3 para servir los archivos en local. El servidor usa `http.server` de la biblioteca estándar. El proyecto está hecho con HTML, CSS y JavaScript y se puede servir directamente, sin compilar ni instalar paquetes de Python.

En Windows, desde PowerShell:

```powershell
py -m venv --without-pip .venv
.\.venv\Scripts\python.exe -m http.server 8000 --bind 127.0.0.1
```

En macOS o Linux:

```bash
python3 -m venv --without-pip .venv
.venv/bin/python -m http.server 8000 --bind 127.0.0.1
```

Abre [la página local](http://127.0.0.1:8000/) en el navegador. La carpeta `.venv/` se genera en cada equipo y está excluida de Git.

## Activar Google Maps

1. En Google Cloud, habilita la facturación y **Maps JavaScript API**. Crea una clave de navegador y restríngela a esa API y a los sitios web que servirán el proyecto, como `https://yuukis3rl14.github.io/*` y `http://127.0.0.1:8000/*` para desarrollo local. [Configurar Maps JavaScript API](https://developers.google.com/maps/documentation/javascript/get-api-key)
2. En `index.html`, coloca la clave en el atributo `content` de `google-maps-api-key`. Para la demo se puede dejar vacío `google-maps-map-id`. Para publicar, coloca en ese campo un ID de mapa de tipo JavaScript de tu proyecto. [Configurar un ID de mapa](https://developers.google.com/maps/documentation/javascript/advanced-markers/start)

Sirve el sitio por HTTP o HTTPS para que Google pueda validar el dominio autorizado. Las cargas de los mapas interactivos se facturan según el uso. El catálogo y sus enlaces «Cómo llegar» funcionan con la configuración de mapas vacía. [Uso y facturación](https://developers.google.com/maps/documentation/javascript/usage-and-billing)
