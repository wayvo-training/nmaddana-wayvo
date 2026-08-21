import StatCard from "./StatCard";

export default function DashboardCards({ cards }) {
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
            description={card.description}
            subDescription={card.sub_description}
            trend={card.trend}
          />
        ))}
      </div>
    </section>
  );
}