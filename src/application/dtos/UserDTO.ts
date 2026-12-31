import { userRole } from "../../domain/entities/userEnum";
export interface UserOutput{
    id: string;
    name:string;
    email: string;
    role:userRole
    createdAt: Date 
}
export interface ChangePasswordInput{
    id: string;
    currentPassword: string;
    newPassword: string
}