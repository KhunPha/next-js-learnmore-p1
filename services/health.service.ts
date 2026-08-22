import api from "@/lib/axios";

export interface HealthResponse {
  status: string;
}

export const healthService = {

  async check(): Promise<HealthResponse> {

    const response =
      await api.get<HealthResponse>(
        "/actuator/health"
      );

    return response.data;
  },

};