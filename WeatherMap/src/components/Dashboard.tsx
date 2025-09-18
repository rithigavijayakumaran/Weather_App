
import { useState } from "react";
import logo from "../assets/search.png";

import "../styles/Dashboard.css";

export default function Dashboard() {

 const [location,setLocation] = useState('');
 const [data,setData] = useState<any>(null);
 const [error,setError] =useState('');
 const [loading, setLoading] = useState(false);
 const [lat,setLat] = useState('');
 const [long,setLong] = useState('');
 
 const API_KEY = '4f0ef6daf9d9a40608d22b9475fe051a';
 const handleLocationChange = (e : any) =>{
    setLocation(e.target.value);
 };

 const handleLongitudeChange =(e : any) =>{
    setLong(e.target.value);
 }
const handleLatitudeChange =(e : any) =>{
    setLat(e.target.value);
 }


 const fetchWeather = async() =>{
   if (!location.trim() && (!lat.trim() || !long.trim())) {
      setError('Please enter a location or latitude and longitude.');
      return;
    }
    setLoading(true);
    setError('');
    setData(null);

    let url = '';

    if (location.trim()) {
      url = `https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=${API_KEY}&units=metric`;
    } else {
      url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${long}&appid=${API_KEY}&units=metric`;
    }

        try{
          const response = await fetch( url);
          if(!response.ok){
            throw new Error(`HTTP error: ${response.status}`);
          }
      const result = await response.json();
      console.log(result);
      setData(result);
        }
        catch(err: any){
          console.error(err);
          setError('Location not found. Please try again');
        }
        finally{
          setLoading(false);
        }
    };
 
  return (
    <>
    <div className="container">
      <div className="main-container">
        <div>
          <h3>Welcome User</h3>
          <div className="input">
            <input type="text" id="input" value={location} onChange={handleLocationChange}/>
            <img src={logo} alt="logo" onClick={fetchWeather}/>
          </div>
          <div>
            <input type="text" id="lat" value={lat} onChange={handleLatitudeChange} />
            <input type="text" name="long" id="long" value={long} onChange={handleLongitudeChange} />
            <button onClick={fetchWeather}>Search</button>
          </div>

         {loading && <p>Loading Data...</p>}
          {error && <p style={{ color: 'red' }}>{error}</p>}

         { data && ( 
            <>
              
            <div className="degree-container">
            <h3>Location: {data.name},{data.sys.country} </h3>
            <h4>Temperature:{data.main.temp}C </h4>
          </div>
          <div className="params-container">
            <h4>WindSpeed: {data.wind.speed}</h4>
            <h4>Humidity: {data.main.humidity}</h4>
          </div>
          </>
         )
         }
        </div>
      </div>
    </div>

    </>
  );
}
