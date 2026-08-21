export default function StatCard({
  title,
  value,
  percentage,
  description,
  subDescription,
  trend,
}) {
  return (
    <div className="card">

      <div className="card-top">

        <h3>{title}</h3>

        <span className={`percentage ${trend}`}>
          {trend === "up" ? "↗" : "↘"} {percentage}
        </span>

      </div>

      <div className="value">
        {value}
      </div>

      <div className="description">

        <strong>
          {description}{" "}
          {trend === "up" ? "↗" : "↘"}
        </strong>

        <p>{subDescription}</p>

      </div>

    </div>
  );
}