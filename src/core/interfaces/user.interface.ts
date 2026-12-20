import { Role, UserStatus } from "../enums/user.enm";

export interface UserI {
  id: number;
  name: string;
  username: string;
  role: Role;
  status: UserStatus;
}
