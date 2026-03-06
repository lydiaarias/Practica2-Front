import { api } from "./axios"; 
import { Pais } from "@/types";

export async function getCountryByName(name: string): Promise<Pais | null> {
  try {
    const response = await api.get<Pais[]>(`/name/${encodeURIComponent(name)}`);

    const exact = response.data.find(
      (p) => p.name.common.toLowerCase() === name.toLowerCase()
    );

    return exact ?? response.data[0] ?? null;
  } catch (error) {
    console.error("Error al obtener el país:", error);
    return null;
  }
}


export async function searchCountries(name: string): Promise<Pais[]> {
  try {
    const endpoint = name 
      ? `/name/${encodeURIComponent(name)}` 
      : "/all?fields=name,flags,population,cca3";
      
    const { data } = await api.get<Pais[]>(endpoint);
    return Array.isArray(data) ? data : [];
  } catch (error) {
    return [];
  }
}