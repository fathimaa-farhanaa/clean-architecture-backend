import { IJwtService } from "./interfaces/IJwtService";

export class JwtService implements IJwtService{
    generateAccessToken(payload: { userId: string; role: string; }): string {
        return jwt.sign(payload, process.env.JWT_SECRET)
    }
}