export interface Incident {
  id: number;
  title: string;
  error_message: string;
  description: string;
  root_cause: string;
  solution: string;
  environment: string;
  service: string;
  created_at: string;
}

export interface IncidentCreate {
  title: string;
  error_message: string;
  description: string;
  root_cause: string;
  solution: string;
  environment: string;
  service: string;
}

export interface IncidentFilters {
  environment?: string;
  service?: string;
  search?: string;
  limit?: number;
  offset?: number;
}