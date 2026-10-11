import { Metadata } from "next";

import IncidentForm from "@/components/incidents/IncidentForm";
import IncidentList from "@/components/incidents/IncidentList";
import Navbar from "@/components/layout/Navbar";

export const metadata: Metadata = {
  title: "Incidents",
  description: "View and manage incidents in the system.",
};

export default function IncidentsPage() {
  return (
    <>
      <Navbar />
      <main className="container mx-auto max-w-6xl p-6">
        <h1 className="mb-8 text-4xl font-bold text-center">Incidents</h1>

        <IncidentForm />

        <IncidentList/>
      </main>
    </>
  )
}