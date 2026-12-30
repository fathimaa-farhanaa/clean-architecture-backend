export interface IJwtService{
    generateAccessToken(payload:{userId:string, role:string}): string;
}