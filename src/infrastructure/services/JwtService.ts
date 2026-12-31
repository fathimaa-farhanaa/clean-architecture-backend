import { IJwtService } from "../../application/services/interfaces/IJwtService";
import jwt from "jsonwebtoken";

export class JwtService implements IJwtService{
    generateAccessToken(payload: { userId: string, role: string }): string {
        return jwt.sign(payload, process.env.JWT_SECRET!,{expiresIn:'15m'})
    }
    generateRefreshToken(payload: { userId: string, role: string }): string {
        return jwt.sign(payload,process.env.JWT_SECRET!, {expiresIn:'7d'})
    }

}