import {
  ArrowUpRight,
  BarChart3,
  Bug,
  Database,
  Layers3,
  type LucideIcon,
} from "lucide-react";

interface DashboardTask {
  name: string;
  icon: LucideIcon;
  color: string;
}

const tasks: DashboardTask[] = [
  {
    name: "Cards",
    icon: Layers3,
    color: "bg-blue-50 text-blue-600",
  },
  {
    name: "Visitor Charts",
    icon: BarChart3,
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    name: "Bug Report",
    icon: Bug,
    color: "bg-red-50 text-red-600",
  },
  {
    name: "Data Table",
    icon: Database,
    color: "bg-violet-50 text-violet-600",
  },
];

export default function LandingPage() {
  return (
    <div className="mx-auto max-w-[1200px] p-6">
      <div className="rounded-2xl border bg-white p-6 shadow-sm">
        {/* Heading */}
        <div className="mb-6">
          <h1 className="text-xl font-semibold tracking-tight text-gray-900">
            Tasks to be Performed
          </h1>

          <div className="mt-6 h-1 w-10 rounded-full bg-gray-900" />
        </div>

        {/* Tasks */}
        <div className="space-y-6">
          {tasks.map((task, index) => {
            const Icon = task.icon;

            return (
              <div
                key={task.name}
                className="group flex cursor-pointer items-center gap-4 rounded-xl border bg-gray-50/50 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-gray-300 hover:bg-white hover:shadow-sm"
              >
                {/* Number */}
                <span className="text-xs font-medium text-gray-400">
                  {String(index + 1).padStart(
                    2,
                    "0",
                  )}
                </span>

                {/* Icon */}
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-lg ${task.color}`}
                >
                  <Icon className="h-5 w-5" />
                </div>

                {/* Name */}
                <span className="flex-1 text-sm font-medium text-gray-800">
                  {task.name}
                </span>

                {/* Arrow */}
                <ArrowUpRight className="h-4 w-4 text-gray-300 transition-all duration-200 group-hover:text-gray-700" />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}