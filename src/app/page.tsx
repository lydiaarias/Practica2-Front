"use client";

import { useState, useEffect } from "react";
import { searchCountries } from "@/app/lib/api/pais"
import { Pais } from "@/types";
import CountryCard from "@/components/pais"

export default function Home() {
  const [text, setText] = useState("");
  const [countries, setCountries] = useState<Pais[]>([]);

  useEffect(() => {
    searchCountries("").then(setCountries);
  }, []);

  const onSearch = async () => {
    const res = await searchCountries(text);
    setCountries(res);
  };

  return (
    <div className="container" style={{maxWidth: '800px'}}>
      <h1>Buscar un Pais</h1>
      <input 
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button onClick={onSearch}>Buscar</button>

      <ul style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px', padding: 0, marginTop: '30px' }}>
        {countries.map((c) => (
          <CountryCard key={c.cca3} country={c} />
        ))}
      </ul>
    </div>
  );
}