export type GeoType={
    latitude: number;
    longitude: number;  
    name: string;
    country:string;
}
export type GeoResults={
    results: GeoType[];
}

export interface WeatherResponse {
  current_weather:{
    temperature: number;
    windspeed: number;
  }
  
}

export type ForecastType={
    temperature: number;
    windspeed: number;
    location:string;
    country:string;
}
