import type { Incident, IncidentCreate } from '@/types/incident';

export async function getIncidents(): Promise <Incident[]> {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/incidents`);
  return response.json();
}

export async function createIncident(incident: IncidentCreate): Promise<Incident> {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/incidents`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(incident),
  });
  
  return response.json();
}