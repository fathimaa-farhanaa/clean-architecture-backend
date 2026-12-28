import { userRole } from "./userEnum";

export interface User{
    id: string,
    name: string,
    email: string,
    role: userRole,
    passwordHash : string,
    createdAt: Date,
    updatedAt: Date
}