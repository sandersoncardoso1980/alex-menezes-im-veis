import { createFileRoute } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { propertiesQuery } from '@/lib/properties';
import { Header, Footer } from '@/components/site';
import { AdminPanel } from '@/components/admin-panel';
export const Route=createFileRoute('/admin')({loader:({context})=>context.queryClient.ensureQueryData(propertiesQuery()),head:()=>({meta:[{title:'Painel demonstrativo | Alex Menezes Imóveis'},{name:'description',content:'Conheça a gestão do portfólio Alex Menezes.'},{name:'robots',content:'noindex'},{property:'og:title',content:'Painel | Alex Menezes Imóveis'},{property:'og:description',content:'Gestão do portfólio.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'}]}),component:Demo,errorComponent:()=> <p>Não foi possível carregar o painel.</p>,notFoundComponent:()=> <p>Painel não encontrado.</p>});
function Demo(){const {data}=useSuspenseQuery(propertiesQuery());return <><Header/><AdminPanel properties={data} demo/><Footer/></>}
