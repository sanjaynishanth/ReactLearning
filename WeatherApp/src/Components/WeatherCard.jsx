import searchIcon from '../assets/search.png'
import rainIcon from '../assets/Rain.png'
import cloudIcon from '../assets/clouds.png'
import clearIcon from '../assets/clear.png'
import windIcon from '../assets/wind.png'
import snowIcon from '../assets/snowflake.png'
import humidityIcon from '../assets/humidity.png'
import drizzleIcon from '../assets/drizzel.png'
import cloudyIcon from '../assets/cloudy.png'

import { useEffect, useState } from 'react'

const WeatherDeatils = ({ icon, temp, location, country, lat, log, wind, humidity }) => {
    return (
        <div className='flex flex-col items-center mt-5'>
            <div className=' w-32 h-32'>
                <img src={icon} alt="Image" className='' />
            </div>
            <div className='flex  text-6xl pt-5 font-semibold text-[#03045e]'>{temp}°c</div>
            <div className='text-4xl text-[#03045e] font-semibold pt-5 uppercase'>{location}</div>
            <div className='text-3xl pt-5 text-[#031d44]'>{country}</div>

            <div className='flex flex-row justify-center items-center gap-5 pt-5'>
                <div className='flex flex-col  items-center'>
                    <span className='text-xl text-[#0d47a1]'>Latitude</span>
                    <span className='text-lg text-[#0a2472]'>{lat}</span>
                </div>
                <div className='flex flex-col items-center'>
                    <span className='text-xl text-[#0d47a1]'>Longitude</span>
                    <span className='text-lg text-[#0a2472]'>{log}</span>
                </div>
            </div>

            <div className='flex flex-row justify-between items-center w-full mt-5 px-5'>
                <div className='text-center'>
                    <img src={humidityIcon} alt="humidity" className='w-15 h-15' />
                    <div>
                        <div className='text-base text-[#0a2472]'>{humidity}%</div>
                        <div className='text-base text-[#0d47a1]'>Humidity</div>
                    </div>
                </div>
                <div className='text-center '>
                    <img src={windIcon} alt="wind" className='w-16 h-16' />
                    <div>
                        <div className='text-base text-[#0a2472]'>{wind} Km/hr</div>
                        <div className='text-base text-[#0d47a1]'>Wind</div>
                    </div>
                </div>
            </div>
        </div>
    )
}



function WeatherCard() {
    let apikey = "6512befa3babf80bc214c68778fb1ff7";

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [cityFound, setcityFound] = useState(false);
    const [icon, setIcon] = useState(snowIcon);
    const [temp, setTemp] = useState(0);
    const [location, setLocation] = useState("Salem");
    const [country, setCountry] = useState("IN");
    const [lat, setLat] = useState(0);
    const [log, setLog] = useState(0);
    const [wind, setWind] = useState(5);
    const [humidity, setHumidity] = useState(5);

    const weatherIconMap = {
        "01d": clearIcon,
        "01n": clearIcon,
        "02d": cloudIcon,
        "02n": cloudIcon,
        "03d": drizzleIcon,
        "03n": drizzleIcon,
        "04d": cloudyIcon,
        "04n": drizzleIcon,
        "09d": rainIcon,
        "09n": rainIcon,
        "10d": rainIcon,
        "10n": rainIcon,
        "13d": snowIcon,
        "13n": snowIcon,
    }



    const search = async () => {
        let url = `https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=${apikey}&units=Metric`;
        setLoading(true);

        try {
            let res = await fetch(url);
            let data = await res.json();
            console.log(data);
            if (data.cod === '404') {
                console.error("City not found");
                setcityFound(true);
                setLoading(false);
                return;
            }
            setLocation(data.name)
            setHumidity(data.main.humidity)
            setTemp(Math.floor(data.main.temp));
            setWind(data.wind.speed);
            setCountry(data.sys.country)
            setLog(data.coord.lon);
            setLat(data.coord.lat);
            const weatherIconCode = data.weather[0].icon;
            setIcon(weatherIconMap[weatherIconCode] || clearIcon)
            setcityFound(false)

        } catch {
            console.error("An error occured:", err.message);
            setError("An Error Occured while fetching the data");

        } finally {
            setLoading(false);
        }
    }

    const handleCity = (e) => {
        setLocation(e.target.value);
    }
    const handleKeydown = (e) => {
        if (e.key === "Enter") {
            search();
        }
    }

    useEffect(function () {
        search();
    }, []);


    return (
        <div className='bg-[#bfd7ff] flex  justify-center items-center w-full h-screen'>
            <div className='bg-[#f5efff] p-6 rounded-lg shadow-lg w-[400px]'>
                <div className='flex items-center border-2 border-[#0d47a1] p-2 rounded-md   '>
                    <input type="text" placeholder='Search City' className='flex-1 px-2 py-1 outline-none' onChange={handleCity} value={location} onKeyDown={handleKeydown} />
                    <div className='cursor-pointer p-1' onClick={() => search()}>
                        <img src={searchIcon} alt="" className='ml-1 w-6 h-6 ' />
                    </div>
                </div>

                

                {loading && <div className=' text-center text-lg mt-1 text-[#3c3744] ' >Loading....</div>}
                { error && <div className='  text-center text-lg mt-1 text-[#c1121f]'>{error}</div>}
                {cityFound && <div className='  text-center text-lg mt-1 text-[#c1121f]'>City not found....</div>}

                {!loading && !cityFound && <WeatherDeatils icon={icon} temp={temp} location={location} country={country} lat={lat} log={log} wind={wind} humidity={humidity} />}


                {/* copyrights tags */}
                <p className='text-center text-xs text-[#8895b3] mt-3'>Designed by sanjay.tech</p>

            </div>
        </div>

    )
}

export default WeatherCard;