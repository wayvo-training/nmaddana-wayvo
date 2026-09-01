import DashboardCards from "@/components/DashboardCards";
import { getDashboardStats } from "@/lib/dashboard";

export default async function Home() {
  const cards = await getDashboardStats();

  return (
    <main>
      <DashboardCards cards={cards} />
    </main>
  );
}