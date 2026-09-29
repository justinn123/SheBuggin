"use client";

import { useState } from "react";
import { createIncident } from "@/lib/api";
import { IncidentCreate } from "@/types/incident";

export default function IncidentForm() {
  const [formData, setFormData] = useState<IncidentCreate>({
    title: "",
    error_message: "",
    description: "",
    root_cause: "",
    solution: "",
    environment: "",
    service: ""
  });

  function handleChange(event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  async function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    await createIncident(formData);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        name="title"
        placeholder="Title"
        value={formData.title}
        onChange={handleChange}
      />
      <input
        type="text"
        name="error_message"
        placeholder="Error"
        value={formData.error_message}
        onChange={handleChange}
      />
      <input
        type="text"
        name="description"
        placeholder="Description"
        value={formData.description}
        onChange={handleChange}
      />
      <input
        type="text"
        name="root_cause"
        placeholder="Root Cause"
        value={formData.root_cause}
        onChange={handleChange}
      />
      <input
        type="text"
        name="solution"
        placeholder="Solution"
        value={formData.solution}
        onChange={handleChange}
      />
      <input
        type="text"
        name="environment"
        placeholder="Environment"
        value={formData.environment}
        onChange={handleChange}
      />
      <input
        type="text"
        name="service"
        placeholder="Service"
        value={formData.service}
        onChange={handleChange}
      />
      <button type="submit">Create Incident</button>
    </form>
  );
}