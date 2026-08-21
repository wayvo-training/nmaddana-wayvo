import DashboardCards from "../components/DashboardCards";
import ChartAreaInteractive from "@/components/visitor-area-chart";
import { getDashboardStats } from "../lib/dashboard";
import Landingpage from "@/components/landingpage";

export default async function Home() {
  const cards = await getDashboardStats();

  return (
    <main>
      {/* <DashboardCards cards={cards} />
      <ChartAreaInteractive /> */}
      <Landingpage />
    </main>
  );
}