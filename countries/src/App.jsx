import countryService from './services/countries'
import weatherService from './services/weather'
import Info from './components/Info'
import { useState, useEffect } from 'react'

const App = () => {
  const [name, setName] = useState('')
  const [info, setInfo] = useState([])
  const [weather, setWeather] = useState(null)

  useEffect(() => {
    countryService
      .getAll()
      .then(countries => {
        setInfo(countries)
      })
  }, [])

  const searchCountry = (event) => {
    setName(event.target.value)
  }

  const showInfo = (name) => {
    setName(name)
  }

  const showWeather = (lon,lat) =>{
    weatherService
      .getCurrent(lon,lat)
      .then(weather => {
        setWeather({
          temp: weather.current.temperature_2m,
          wind: weather.current.wind_speed_10m
        })
      })
  }

  const infoToShow = name === ''
    ? info
    : info.filter(i => i.name.common.toLowerCase().includes(name.toLowerCase()))

  return (
    <>
      <h1>Country Finder</h1>
      <div>
        find countries <input value={name} onChange={searchCountry} />
      </div>
      <div>
        <Info info={infoToShow} showInfo={showInfo} showWeather={showWeather} weather={weather} />
      </div>
    </>
  )
}

export default App