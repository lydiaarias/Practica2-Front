export interface Pais {
  name: {
    common: string;
    official: string;
    nativeName?: Record<string, { common: string }>;
  };
  cca3: string; 
  capital?: string[];
  region: string;
  subregion?: string;
  languages?: Record<string, string>;
  currencies?: Record<string, { name: string; symbol: string }>;
  population: number;
  flags: {
    png: string;
    svg: string;
    alt?: string;
  };
}