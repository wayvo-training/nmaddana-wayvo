import type {
  DashboardStat,
} from "@/lib/dashboard";

import StatCard from "./StatCard";

interface DashboardCardsProps {
  cards: DashboardStat[];
}

export default function DashboardCards({
  cards,
}: DashboardCardsProps) {
  return (
    <section className="cards-section">
      <h2>Cards:</h2>

      <div className="cards-container">
        {cards.map((card) => (
          <StatCard
            key={card.id}
            title={card.title}
            value={card.value}
            percentage={card.percentage}
            description={
              card.description
            }
            subDescription={
              card.sub_description
            }
            trend={card.trend}
          />
        ))}
      </div>
    </section>
  );
}