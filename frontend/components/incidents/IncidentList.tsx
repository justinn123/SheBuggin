"use client";

import { useEffect, useState } from 'react';
import { getIncidents } from '@/lib/api';
import type { Incident } from "@/types/incident";
import IncidentCard from './IncidentCard';

export default function IncidentList() {
  const [search, setSearch] = useState<string>("");
  const [displayedIncidents, setDisplayedIncidents] = useState<Incident[]>([]);

  useEffect(() => {
    async function fetchIncidents() {
      const incidents = await getIncidents(undefined, undefined, search);
      setDisplayedIncidents(incidents);
    }

    fetchIncidents();
  }, [search]);

  return (
    <>
      <input className="bg-white text-black" value={search} onChange={(event) => setSearch(event.target.value)}/>
      <div className="grid gap-6 md:grid-cols-2 text-">
        {displayedIncidents.map((incident) => (
          <IncidentCard key={incident.id} incident={incident}/>
        ))}
      </div>
    </>
  );
}