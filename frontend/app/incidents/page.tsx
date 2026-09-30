import { getIncidents } from "@/lib/api";
import IncidentForm from "@/components/incidents/IncidentForm";
import IncidentList from "@/components/incidents/IncidentList";

export default async function IncidentsPage() {
  const incidents = await getIncidents();

  return (
    <main className="mx-auto max-w-6xl p-6">
      <h1>Incidents</h1>

      <IncidentForm />

      <IncidentList incidents={incidents}/>
    </main>
  )
}