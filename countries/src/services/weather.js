import axios from 'axios'

const baseUrl = 'https://api.open-meteo.com/v1/forecast'

const getCurrent = (lon, lat) => {
    const request = axios.get(baseUrl,
        {params: {latitude: lat, longitude: lon, current: 'temperature_2m,wind_speed_10m'}}
    )
    return request.then(response => response.data)
}

export default { getCurrent }