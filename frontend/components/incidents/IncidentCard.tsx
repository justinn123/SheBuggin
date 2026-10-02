import type { Incident } from "@/types/incident";

type IncidentCardProps = {
  incident: Incident;
};

export default function IncidentCard({ incident }: IncidentCardProps) {
  return (
    <div className="rounded-xl border border-gray-700 bg-gray-800 p-6 shadow-lg transition hover:border-gray-600 hover:shadow-xl hover:-translate-y-1">
      {/* Header */}
      <div className="mb-5">
        <h2 className="text-2xl font-bold text-white">
          {incident.title}
        </h2>

        <div className="mt-3 flex gap-2">
          <span className="rounded-full bg-gray-700 px-3 py-1 text-sm text-gray-200">
            {incident.environment}
          </span>

          <span className="rounded-full bg-gray-700 px-3 py-1 text-sm text-gray-200">
            {incident.service}
          </span>
        </div>
      </div>

      {/* Error */}
      <div className="mb-5">
        <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-gray-400">
          Error
        </h3>

        <p className="rounded-lg bg-gray-900 p-4 text-gray-200">
          {incident.error_message}
        </p>
      </div>

      {/* Description */}
      <div className="mb-5">
        <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-gray-400">
          Description
        </h3>

        <p className="text-gray-200">
          {incident.description}
        </p>
      </div>

      {/* Root Cause */}
      <div className="mb-5">
        <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-gray-400">
          Root Cause
        </h3>

        <p className="text-gray-200">
          {incident.root_cause}
        </p>
      </div>

      {/* Solution */}
      <div>
        <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-gray-400">
          Solution
        </h3>

        <p className="text-gray-200">
          {incident.solution}
        </p>
      </div>
    </div>
  );
}