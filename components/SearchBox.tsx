"use client";

import { useState } from "react";


export default function SearchBox({
  onSearch
}: {
  onSearch:(city:string)=>void
}) {

  const [city,setCity] = useState("");


  return (
    <div>

      <input
        className="border p-2 rounded"
        placeholder="Enter city name"
        value={city}
        onChange={(e)=>setCity(e.target.value)}
      />


      <button
        className="bg-blue-500 text-white px-4 py-2 ml-2 rounded"
        onClick={()=>onSearch(city)}
      >
        Search
      </button>

    </div>
  );
}