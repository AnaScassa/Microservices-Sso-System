export interface AuthResponse {
  access: string;
  refresh: string;
}

export interface UserData {
  id: number;
  username: string;
  groups: string[];
}
