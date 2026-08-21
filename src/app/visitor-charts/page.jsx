import VisitorAreaChart from "@/components/visitor-area-chart"
import { getVisitorData } from "@/lib/visitors"

export default async function Home() {
  const visitorData = await getVisitorData()

  return (
    <main>
      <VisitorAreaChart data={visitorData} />
    </main>
  )
}