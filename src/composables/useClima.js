import axios from 'axios';
import { ref } from 'vue';
// https://api.openweathermap.org/geo/1.0/direct?q={city name},{state code},{country code}&limit={limit}&appid={API key}
// https://api.openweathermap.org/data/2.5/weather?lat={lat}&lon={lon}&appid={API key}

export default function useClima() {
    const climaState = ref({});
    const mostrarSpinner = ref(false);
    const key = import.meta.env.VITE_API_KEY
    const error = ref('');
    const obtenerCoordenadas = async (ciudad, pais) => {
        const url = `https://api.openweathermap.org/geo/1.0/direct?q=${ciudad},${pais}&limit=1&appid=${key}`;

        try {
            const { data } = await axios(url);
         
            if (!data.length) {
                throw new Error('Ciudad no encontrada');
            }
            
            const { lat, lon } = data[0];

            return { lat, lon };

        } catch (err) {
            console.error(err.message);
            throw err;
        }
    }

    const obtenerDataClima = async (latitud, longitud) => {
        const url = `https://api.openweathermap.org/data/2.5/weather?lat=${latitud}&lon=${longitud}&appid=${key}&units=metric`

        try {
            const {data} = await axios(url);
            if(!data.main) {
                throw new Error('Error al obtener el clima');
            }
            
            const {temp, temp_max, temp_min, humidity} = data['main'];
            return {
                temp, temp_max, temp_min, humidity
            }
            
        } catch (err) {
            console.error(err.message);
            throw err;
        }
    }

    const obtenerClima = async ({ ciudad, pais }) => {

        mostrarSpinner.value = true;
        climaState.value = {};
        error.value = '';
        
        try {
            const { lat, lon } = await obtenerCoordenadas(ciudad, pais);
            const clima = await obtenerDataClima(lat, lon);
            climaState.value = clima;
            
        } catch (err) {
             error.value = err.message || 'Error, no es posible mostrar la información';
        }finally {
            mostrarSpinner.value = false
        }
    }

    return {
        obtenerClima,
        climaState,
        mostrarSpinner, 
        error
    }
}


