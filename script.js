const entradaCiudad = document.getElementById('cityInput');
const botonBuscar = document.getElementById('searchButton');
const infoClima = document.getElementById('weatherInfo');

const API_KEY = '179bab0b3826b1a0eb8c9b04b10019bf';

botonBuscar.addEventListener('click', () => {
    const ciudad = entradaCiudad.value;
    if (ciudad) {
        obtenerClima(ciudad);
    } else {
        infoClima.innerHTML = 'Por favor, ingresa el nombre de una ciudad.';
    }
});

async function obtenerClima(ciudad) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${ciudad}&appid=${API_KEY}&units=metric&lang=es`;

    try {
        const respuesta = await fetch(url);
        if (!respuesta.ok) {
            throw new Error('Ciudad no encontrada o solicitud inválida.');
        }
        const datosClima = await respuesta.json();
        mostrarClima(datosClima);
    } catch (error) {
        infoClima.innerHTML = `Error: ${error.message}`;
    }
}

function mostrarClima(datosClima) {
    const descripcionClima = datosClima.weather[0].description;
    const temperatura = datosClima.main.temp;
    const humedad = datosClima.main.humidity;
    const nombreCiudad = datosClima.name;
    const pais = datosClima.sys.country; // Nuevo: obtener el país

    const textoClima = `
        <p><strong>Ciudad:</strong> ${nombreCiudad}, ${pais}</p>
        <p><strong>Descripción:</strong> ${descripcionClima}</p>
        <p><strong>Temperatura:</strong> ${temperatura}°C</p>
        <p><strong>Humedad:</strong> ${humedad}%</p>
    `;

    infoClima.innerHTML = textoClima;
}