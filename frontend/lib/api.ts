import type { Incident, IncidentCreate, IncidentFilters } from '@/types/incident';

export async function getIncidents(
  filters: IncidentFilters = {}
): Promise <Incident[]> {
  const {
    environment,
    service,
    search,
    limit = 10,
    offset = 0,
  } = filters;

  const params = new URLSearchParams();
  params.set("limit", String(limit));
  params.set("offset", String(offset));

  if (environment) params.set("environment", environment);
  if (service) params.set("service", service);
  if (search) params.set("search", search);

  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/incidents?${params}`);

  if (!response.ok) throw new Error("Failed to fetch incidents");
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

  if (!response.ok) throw new Error("Failed to fetch incidents");
  
  return response.json();
}