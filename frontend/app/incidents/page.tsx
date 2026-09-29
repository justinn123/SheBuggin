import { getIncidents } from "@/lib/api";
import IncidentForm from "@/components/incidents/IncidentForm";

export default async function IncidentsPage() {
  const incidents = await getIncidents();

  return (
    <main>
      <h1>Incidents</h1>

      <IncidentForm />

      {incidents.map((incident) => (
        <div key={incident.id}>
          <h2>{incident.title}</h2>
          <p>{incident.error_message}</p>
          <p>{incident.description}</p>
        </div>
      ))}
    </main>
  )
}