import { ContactCard, GlobalSearch, QuickFilters } from "@/components/crm";
export default function Page(){return <div className="space-y-4"><h1 className="text-2xl font-semibold">Dashboard CRM</h1><GlobalSearch/><QuickFilters/><div className="grid md:grid-cols-3 gap-4">{["Follow-ups vencidos","Contactos calientes","Pipeline por etapa"].map(k=><ContactCard key={k} title={k}/>)}</div></div>}
