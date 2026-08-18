export interface UserProfile {
  id: string;
  name: string;
  email: string;
}

export interface AuthResponse {
  token: string;
  user: UserProfile;
}

const TOKEN_KEY = "goalpod_auth_token";
const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export const authService = {
  // Save JWT to LocalStorage
  setToken(token: string): void {
    localStorage.setItem(TOKEN_KEY, token);
  },

  // Get JWT from LocalStorage
  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  },

  // Remove JWT from LocalStorage
  logout(): void {
    localStorage.removeItem(TOKEN_KEY);
  },

  // Register API Call
  async register(name: string, email: string, password: string): Promise<UserProfile> {
    const res = await fetch(`${API_BASE_URL}/api/auth/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, email, password }),
    });

    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || "Registration failed");
    }

    if (data.token) {
      this.setToken(data.token);
    }
    return data.user;
  },

  // Login API Call
  async login(email: string, password: string): Promise<UserProfile> {
    const res = await fetch(`${API_BASE_URL}/api/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || "Login failed");
    }

    if (data.token) {
      this.setToken(data.token);
    }
    return data.user;
  },

  // Fetch current user details using stored JWT token
  async getMe(): Promise<UserProfile> {
    const token = this.getToken();
    if (!token) {
      throw new Error("No token stored");
    }

    const res = await fetch(`${API_BASE_URL}/api/auth/me`, {
      method: "GET",
      headers: {
        "Authorization": `Bearer ${token}`,
      },
    });

    const data = await res.json();
    if (!res.ok) {
      this.logout(); // Clear bad/expired token
      throw new Error(data.error || "Session validation failed");
    }

    return data.user;
  },
};
