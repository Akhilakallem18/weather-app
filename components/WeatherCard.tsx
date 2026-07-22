export default function WeatherCard({
  weather
}: {
  weather:any
}) {


function getCondition(code:number){

  if(code === 0){
    return "☀️ Clear Sky";
  }

  if(code < 50){
    return "⛅ Cloudy";
  }

  if(code < 80){
    return "🌧️ Rain";
  }

  return "🌩️ Storm";

}



return (

<div className="bg-white shadow-lg rounded-xl p-8 text-center w-80">


<h2 className="text-3xl font-bold">

{weather.city}, {weather.country}

</h2>


<div className="text-6xl mt-5">

{
weather.weather.weathercode === 0
? "☀️"
: "🌤️"
}

</div>


<p className="text-5xl font-bold mt-4">

{weather.weather.temperature}°C

</p>


<p className="text-xl mt-3">

{getCondition(weather.weather.weathercode)}

</p>



<div className="mt-5 space-y-2">

<p>
🌬 Wind:
{weather.weather.windspeed} km/h
</p>


<p>
💧 Humidity:
{weather.weather.humidity}%
</p>


</div>


</div>

);

}