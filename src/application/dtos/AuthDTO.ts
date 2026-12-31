import { UserOutput } from "./UserDTO";

export interface RegisterInput{
    name: string;
    email: string;
    password: string;
}

export interface LoginInput{
    email: string;
    password: string;
}

export interface LoginOutput{
    refreshToken: string;
    accessToken: string;
    user: UserOutput
}

export interface RefreshTokenOutput{
    accessToken: string,
    refreshToken: string
}