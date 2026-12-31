import { userRole } from "../../domain/entities/userEnum";

export interface RegisterInput{
    name: string;
    email: string;
    password: string;
}

export interface LoginInput{
    email: string;
    password: string;
}

export interface UserOutput{
    id: string;
    name:string;
    email: string;
    role:userRole
    createdAt: Date 
}

export interface UpdateUserInput{
    id: string;
    name?: string;
    email?: string;
}

export interface ChangePasswordInput{
    id: string;
    currentPassword: string;
    newPassword: string
}

export interface ListUsersInput{
    page: number;
    limit: number;
    search?: string
}

export interface LoginOutput{
    refreshToken: string;
    accessToken: string;
    user: UserOutput
}

export interface ForgotPasswordInput{
    email:string
}

export interface ResetPasswordInput{
    newPassword: string;
    confirmPassword: string
}