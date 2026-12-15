import { queryOptions } from '@tanstack/react-query';
import { listProperties, adminProperties } from './properties.functions';
export { propertySchema, type PropertyInput } from './property-schema';
export const propertiesQuery=()=>queryOptions({queryKey:['properties'],queryFn:()=>listProperties(),staleTime:60000});
export const adminQuery=()=>queryOptions({queryKey:['admin-properties'],queryFn:()=>adminProperties()});
export function matchesProperty(p:{purpose:string;property_type:string;city:string;neighborhood:string;title:string},filters:{purpose?:string;type?:string;q?:string}){ return (!filters.purpose||p.purpose===filters.purpose)&&(!filters.type||p.property_type===filters.type)&&(!filters.q||`${p.city} ${p.neighborhood} ${p.title}`.toLocaleLowerCase('pt-BR').includes(filters.q.toLocaleLowerCase('pt-BR'))); }
export const money=(value:number)=>new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL',maximumFractionDigits:0}).format(value);
export const whatsapp=(title?:string)=>`https://wa.me/5531997320529?text=${encodeURIComponent(title?`Olá, Alex! Tenho interesse no imóvel ${title}.`:'Olá, Alex! Gostaria de encontrar meu próximo imóvel.')}`;
