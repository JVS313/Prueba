import { EmptyState, GlobalSearch } from "@/components/crm";
import { emptyStates } from "@/lib/data/mock";
export default function Page(){return <div className="space-y-4"><h1 className="text-2xl font-semibold capitalize">relationship-intelligence</h1><GlobalSearch/><EmptyState text={emptyStates.contacts}/></div>}
