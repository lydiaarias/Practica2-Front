import Link from "next/link";
import type { Pais } from "@/types";

export default function CountryCard({ country }: { country: Pais }) {
  return (
     <Link href={`/${encodeURIComponent(country.name.common)}`}>

        <img 
          src={country.flags.png} 
          alt={country.name.common} 
          width="150" 
          height="90" 
        />
        <h3 style={{ margin: '10px 0 5px' }}>{country.name.common}</h3>
        <p>
          Población: {country.population.toLocaleString()}
        </p>
      </Link>
  );
}