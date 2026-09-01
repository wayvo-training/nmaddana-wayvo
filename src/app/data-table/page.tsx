import SectionsTable from "@/components/sections-table";

export default function TablePage() {
  return (
    <div className="p-6">

      <div className="mb-6">
        <h1 className="text-2xl font-semibold">
          Table
        </h1>

        <p className="text-sm text-muted-foreground">
          Data should come from a PostgreSQL database
        </p>
      </div>

      <SectionsTable />

    </div>
  );
}