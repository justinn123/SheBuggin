"use client";

import { useEffect, useState } from 'react';
import { getIncidents } from '@/lib/api';
import type { Incident } from "@/types/incident";
import IncidentCard from './IncidentCard';

export default function IncidentList() {
  const [search, setSearch] = useState<string>("");
  const [debouncedSearch, setDebouncedSearch] = useState<string>("");
  const [displayedIncidents, setDisplayedIncidents] = useState<Incident[]>([]);
  const [error, setError] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setDebouncedSearch(search);
    }, 300);

    return () => {
      clearTimeout(timeoutId);
    };
  }, [search]);

  useEffect(() => {
    let ignore = false;
    async function fetchIncidents() {
      setLoading(true);
      try {
        const incidents = await getIncidents({ search: debouncedSearch });
        if (!ignore) {
          setDisplayedIncidents(incidents);
          setError(false);
        }
      } catch {
        if (!ignore) {
          setDisplayedIncidents([]);
          setError(true);
        }
      }
      finally {
        if (!ignore) setLoading(false);
      }
    }
    fetchIncidents();
    return () => {
      ignore = true;
    };
  }, [debouncedSearch]);

  return (
    <>
      <input
        className="bg-white text-black border-2 border-blue-500 focus:outline-hidden focus:border-blue-500 rounded-lg px-4 border-gray-900"
        placeholder="Search for Incident"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />

      {loading ? (
        <h1>Incidents are loading...</h1>
      ) : error ? (
        <h1 className="text-xl text-red-600">
          There was a server error. Please try again later.
        </h1>
      ) : displayedIncidents.length === 0 ? (
        <h1>
          {search.trim()
            ? "No incidents match your search."
            : "You haven't created any incidents yet. Fill out the form to add one."}
        </h1>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {displayedIncidents.map((incident) => (
            <IncidentCard key={incident.id} incident={incident} />
          ))}
        </div>
      )}
    </>
  );
}