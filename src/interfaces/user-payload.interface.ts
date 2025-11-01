import { UserRole } from "src/enums/user-role.enum"; 

export interface UserPayload {
  userId: number;
  email: string;
  role: UserRole;
}