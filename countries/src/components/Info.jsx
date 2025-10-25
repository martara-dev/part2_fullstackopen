const Info = ({info, showInfo, showWeather, weather}) => {
    if(info.length === 1) {
        return <CountryInfo country={info[0]} showWeather={showWeather} weather={weather} />
    } else if(info.length <= 10) {
        return <CountriesList list={info} showInfo={showInfo} />
    } else {
        return <p>Too many matches, specify another filter</p>
    }
}

const CountryInfo = ({country,showWeather,weather}) => {
    const commonName = country.name.common
    const lon = country.capitalInfo.latlng[1]
    const lat = country.capitalInfo.latlng[0]
    return (
        <>
            <h2>{commonName}</h2>
            <p>Capital {country.capital.toString()}</p>
            <p>Area {country.area}</p>
            <h3>Languages</h3>
            <ul>
                {Object.values(country.languages).map(l => <li key={l}>{l}</li>)}
            </ul>
            <img src={country.flags.png} alt={country.flags.alt} width="250" />
            <h3>Weather in {commonName}</h3>
            <button onClick={() => showWeather(lon,lat)}>Show weather</button>
            <Weather data={weather} />
        </>
    )
}

const Weather = ({data}) => {
    if(data != null){
        return (
            <>
                <p>Temperature {data.temp}</p>
                <p>Wind {data.wind}</p>
            </>
        )
    }
}

const CountriesList = ({list, showInfo}) => {
    return (
        <ul>
            {list.map(country => 
                <li key={country.name.official}>
                    {country.name.common}
                    <button onClick={() => showInfo(country.name.common)}>Show</button>
                </li>
            )} 
        </ul>
    )
}


export default Info