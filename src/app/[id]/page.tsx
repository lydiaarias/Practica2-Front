"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { getCountryByName } from "@/app/lib/api/pais"; 
import { Pais } from "@/types";
import "./style.css"; 

export default function CountryDetail() {

  const { id } = useParams<{id:string}>();
  const [country, setCountry] = useState<Pais | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      getCountryByName(decodeURIComponent(id)).then((data) => {
        setCountry(data);
        setLoading(false);
      });
    }
  }, [id]);

  if (loading) return <div className="container">Cargando...</div>;
  if (!country) return <div className="container">País no encontrado</div>;

  return (
    <div>
      
      <Link href="/">
        ← Volver atrás
      </Link>

      <div className="container">

        <h1>{country.name.common}</h1>
        
        <img 
          src={country.flags.png} 
          alt={country.name.common} 
          width="300" 
        />
        
          <p>
            <strong>Nombre Oficial:</strong> {country.name.official}
          </p>

          <p>
            <strong>Capital:</strong> {country.capital?.join(", ") || "N/A"}
          </p>

          <p>
            <strong>Subregión:</strong> {country.subregion}
          </p>
          
          <p>
            <strong>Población:</strong> {country.population.toLocaleString()}
          </p>

          <p>
            <strong>Idiomas:</strong> {country.languages ? Object.values(country.languages).join(", ") : "N/A"
          }</p>
          
          <p>
            <strong>Monedas:</strong> {country.currencies ? Object.values(country.currencies).map(c => c.name).join(", ") : "N/A"}
          </p>
      </div>
    </div>
  );
}