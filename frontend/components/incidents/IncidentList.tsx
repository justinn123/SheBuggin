"use client";

import { useEffect, useState } from 'react';
import { getIncidents } from '@/lib/api';
import type { Incident } from "@/types/incident";
import IncidentCard from './IncidentCard';

export default function IncidentList() {
  const [search, setSearch] = useState<string>("");
  const [displayedIncidents, setDisplayedIncidents] = useState<Incident[]>([]);
  const [error, setError] = useState<boolean>(false);

  useEffect(() => {
    async function fetchIncidents() {
      try {
        const incidents = await getIncidents(search);
        setDisplayedIncidents(incidents);
        setError(false);
      } catch {
        setDisplayedIncidents([]);
        setError(true); 
      }
    }

    fetchIncidents();
  }, [search]);

  return (
    <>
      <input className="bg-white text-black" value={search} onChange={(event) => setSearch(event.target.value)}/>
      <div className="grid gap-6 md:grid-cols-2 text-">
        {!error ? (displayedIncidents.map((incident) => (
          <IncidentCard key={incident.id} incident={incident}/>
        ))) : <h1 className="text-xl text-red-600">There was a server error. Please try again later</h1>}
      </div>
    </>
  );
}