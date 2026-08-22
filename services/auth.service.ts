import api from "@/lib/axios";

export interface LoginRequest {
  usernameOrEmail: string;
  password: string;
}

export interface LoginResponse {
  access_token: string;
  token_type: string;
}

export const authService = {

  async login(
    data: LoginRequest
  ) {

    const response =
      await api.post(
        "/api/auth/login",
        data
      );

    return response.data;
  },

};