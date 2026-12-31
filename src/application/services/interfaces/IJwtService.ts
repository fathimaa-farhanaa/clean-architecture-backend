export interface IJwtService{
    generateAccessToken(payload:{userId:string, role:string}): string;
    generateRefreshToken(payload:{userId:string, role: string}): string
}