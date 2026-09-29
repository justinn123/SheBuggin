import type { Incident } from '@/types/incident';

export async function getIncidents(): Promise <Incident[]> {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/incidents`);
  return response.json();
}