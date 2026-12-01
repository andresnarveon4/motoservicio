import React, { useEffect, useState } from "react";
import { useUbicaciones } from "../Hooks/useUbicaciones";
import { importLibrary } from "@googlemaps/js-api-loader";

interface AtributosDireccionProps {
  label: string;
  id: string;
  placeholder: string;
  isOrigin?: boolean;
}
export const AddressInput = ({
  label,
  id,
  placeholder,
  isOrigin,
}: AtributosDireccionProps) => {


  const { guardarUbicacion } = useUbicaciones();
  const [sugerencias, setSugerencias] = useState<google.maps.places.PlacePrediction[]>([])
  const [errorDireccion, setErrorDireccion] = useState("");
  const tokenSesion = useRef<google.maps.places.AutocompleteSessionToken | null>(null);
  const direccionSeleccionada = useRef("");
  const [direccion, setDireccion] = useState("");


  useEffect(()=>{
    if(direccion.trim().length < 3 || direccion == direccionSeleccionada.current){
      setSugerencias([]);
      return;
    }

    let vigente = true;
    const temporizador = window.setTimeout(async()=>{
      try {
        const {AutocompleteSessionToken, AutocompleteSuggestion } = await importLibrary("places");
        tokenSesion.current ??= new AutocompleteSessionToken();

        const { suggestion } = await AutocompleteSuggestion
        .fetchAutocompleteSuggestions({
           input: direccion,
           includedRegionCodes:["mx"],
           language:"es",
           region:"mx",
           sessionToken: tokenSesion.current,
           locationRestriction:{
            south: 18.4700,  //Limite sur (Rio Hondo)
            west: -88.3600, //Limites oeste (salida a escarcega)
            north: 18.5800, //Limites norte (hacia calderitas)
            east: -88.2400 //Limites este (bahia de Chetumal)
           }   
        })




      } catch (error) {
        console.log("Error al buscar direcciones en Google Places", error);
        if(vigente){
          setSugerencias([]);
          setErrorDireccion(
            "No se pudieron cargar las sugerencias. Revisa la consola del navegador"
          )
        }
      }
    }, 300)
  })


  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs font-semibold text-secondary">{label}</label>
      <input
        className="w-full h-11 px-3.5 rounded-xl border border-border-subtle bg-surface text-sm text-on-surface placeholder:text-secondary/50 focus:outline-none focus:border-primary focus:bg-white transition-all"
        id={id}
        placeholder={placeholder}
        required
        type="text"
        value={direccion}
        onChange={(r) => setDireccion(r.target.value)}
      />
    </div>
  );
};
