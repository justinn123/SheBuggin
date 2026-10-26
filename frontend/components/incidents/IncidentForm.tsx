"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { createIncident } from "@/lib/api";
import type { IncidentCreate } from "@/types/incident";

export default function IncidentForm() {
  const router = useRouter();

  const [formData, setFormData] = useState<IncidentCreate>({
    title: "",
    error_message: "",
    description: "",
    root_cause: "",
    solution: "",
    environment: "",
    service: "",
  });

  function handleChange(
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  async function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    try{
      await createIncident(formData);
      router.refresh();
    } catch {
      console.error("There was an error");
    }
  }

  const inputClassName =
    "w-full rounded-lg border border-gray-600 bg-gray-900 px-4 py-3 text-white placeholder-gray-500 outline-none focus:border-blue-500";

  const labelClassName =
    "mb-2 block text-sm font-medium text-gray-300";

  return (
    <form
      className="mb-8 rounded-xl border border-gray-700 bg-gray-800 p-6 shadow-lg"
      onSubmit={handleSubmit}
    >
      <div className="space-y-4">
        <div>
          <label htmlFor="title" className={labelClassName}>
            Title
          </label>

          <input
            id="title"
            type="text"
            name="title"
            placeholder="What went wrong?"
            value={formData.title}
            onChange={handleChange}
            className={inputClassName}
          />
        </div>

        <div>
          <label htmlFor="error_message" className={labelClassName}>
            Error Message
          </label>

          <input
            id="error_message"
            type="text"
            name="error_message"
            placeholder="Enter the error message"
            value={formData.error_message}
            onChange={handleChange}
            className={inputClassName}
          />
        </div>

        <div>
          <label htmlFor="description" className={labelClassName}>
            Description
          </label>

          <textarea
            id="description"
            name="description"
            placeholder="Describe what happened"
            value={formData.description}
            onChange={handleChange}
            rows={4}
            className={inputClassName}
          />
        </div>

        <div>
          <label htmlFor="root_cause" className={labelClassName}>
            Root Cause
          </label>

          <textarea
            id="root_cause"
            name="root_cause"
            placeholder="What caused the incident?"
            value={formData.root_cause}
            onChange={handleChange}
            rows={4}
            className={inputClassName}
          />
        </div>

        <div>
          <label htmlFor="solution" className={labelClassName}>
            Solution
          </label>

          <textarea
            id="solution"
            name="solution"
            placeholder="How was it resolved?"
            value={formData.solution}
            onChange={handleChange}
            rows={4}
            className={inputClassName}
          />
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label htmlFor="environment" className={labelClassName}>
              Environment
            </label>

            <input
              id="environment"
              type="text"
              name="environment"
              placeholder="e.g. Production"
              value={formData.environment}
              onChange={handleChange}
              className={inputClassName}
            />
          </div>

          <div>
            <label htmlFor="service" className={labelClassName}>
              Service
            </label>

            <input
              id="service"
              type="text"
              name="service"
              placeholder="e.g. PostgreSQL"
              value={formData.service}
              onChange={handleChange}
              className={inputClassName}
            />
          </div>
        </div>
      </div>

      <button
        type="submit"
        className="
        mt-6 rounded-lg 
        bg-blue-600 px-5 py-3 
        font-semibold text-white 
        transition
        hover:bg-blue-500
        focus:outline-none
        focus:ring-2
        focus:ring-blue-500
        focus:ring-offset-2
        focus:ring-offset-gray-800
        "
      >
        Create Incident
      </button>
    </form>
  );
}