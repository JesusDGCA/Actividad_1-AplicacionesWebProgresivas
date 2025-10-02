# Aplicacion1 - Aplicación del Clima

## Descripción

Esta es una sencilla aplicación web que permite a los usuarios consultar el clima actual de una ciudad específica. La aplicación utiliza la API de OpenWeatherMap para obtener los datos del clima y los muestra en la página.

## Características

-   Permite al usuario ingresar el nombre de una ciudad.
-   Muestra la descripción del clima, la temperatura en grados Celsius y la humedad.
-   Muestra el nombre de la ciudad y el país.
-   Maneja errores para ciudades no encontradas o solicitudes inválidas.

## Instalación y Uso

1.  Clona o descarga este repositorio en tu máquina local.
2.  Abre el archivo `index.html` en tu navegador web.
3.  Ingresa el nombre de una ciudad en el campo de texto y haz clic en el botón "Buscar".

## Archivos del Proyecto

-   `index.html`: Contiene la estructura HTML de la aplicación.
-   `style.css`: Contiene los estilos CSS para la apariencia de la aplicación.
-   `script.js`: Contiene la lógica de JavaScript para interactuar con la API de OpenWeatherMap y mostrar los datos del clima.

## API Key

El archivo `script.js` utiliza una clave de API de OpenWeatherMap que está codificada directamente en el código. Para un uso prolongado o en un entorno de producción, se recomienda gestionar la clave de API de una manera más segura, por ejemplo, utilizando variables de entorno.
