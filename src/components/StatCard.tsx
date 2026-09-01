import type {
  DashboardTrend,
} from "@/lib/dashboard";

export interface StatCardProps {
  title: string;
  value: string | number;
  percentage: string | number;
  description: string;
  subDescription: string;
  trend: DashboardTrend;
}
export type CardTrend = "up" | "down";

export default function StatCard({
  title,
  value,
  percentage,
  description,
  subDescription,
  trend,
}: StatCardProps) {
  const trendIcon =
    trend === "up" ? "↗" : "↘";

  return (
    <div className="card">
      <div className="card-top">
        <h3>{title}</h3>

        <span
          className={`percentage ${trend}`}
        >
          {trendIcon} {percentage}
        </span>
      </div>

      <div className="value">
        {value}
      </div>

      <div className="description">
        <strong>
          {description} {trendIcon}
        </strong>

        <p>{subDescription}</p>
      </div>
    </div>
  );
}