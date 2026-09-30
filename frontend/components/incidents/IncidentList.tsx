import type { Incident } from "@/types/incident";
import IncidentCard from './IncidentCard';

type IncidentListProps = {
  incidents: Incident[];
};

export default function IncidentList({incidents}: IncidentListProps) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {incidents.map((incident) => (
        <IncidentCard key={incident.id} incident={incident}/>
      ))}
    </div>
  );
}