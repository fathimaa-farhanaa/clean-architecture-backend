import { IRefreshTokenRepository } from "../../../domain/repositories/IRefreshTokenRepository";
import { ITokenHashService } from "../../services/interfaces/ITokenHashService";

export class LogoutUser{
    constructor(
        private refreshTokenRepo: IRefreshTokenRepository, private hashService: ITokenHashService,

    ){}

    async logout(refreshToken: string): Promise<void>{
        const hash = await this.hashService.hash(refreshToken)
        const token = await this.refreshTokenRepo.findByHash(hash)

        if(!token){
            throw new Error('Invalid refresh token')
        }

        await this.refreshTokenRepo.revoke(token.id)
    }
    
}