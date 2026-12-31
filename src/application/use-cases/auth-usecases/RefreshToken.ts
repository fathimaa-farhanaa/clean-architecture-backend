import { IRefreshTokenRepository } from "../../../domain/repositories/IRefreshTokenRepository";
import { IUserRepository } from "../../../domain/repositories/IUserRepository";
import { RefreshTokenOutput } from "../../dtos/AuthDTO";
import { IJwtService } from "../../services/interfaces/IJwtService";
import { ITokenHashService } from "../../services/interfaces/ITokenHashService";

export class RefreshToken{
    constructor(
        private tokenRepo: IRefreshTokenRepository, private hashService: ITokenHashService,
        private tokenService: IJwtService, private userRepo: IUserRepository
    ){}

    async refreshToken(refreshToken: string): Promise<RefreshTokenOutput>{
        const hash = await this.hashService.hash(refreshToken)

        const token = await this.tokenRepo.findByHash(hash)

        if(!token){
            throw new Error("INVALID_TOKEN")
        }else if(token.expiresAt <= new Date()){
            throw new Error("TOKEN_EXPIRED")
        }else if(token.revokedAt){
            throw new Error("TOKEN_REVOKED")
        }

        const user = await this.userRepo.findById(token.userId)

        if(!user){
            throw new Error("USER_NOT_FOUND")
        }

        const newAccess = await this.tokenService.generateAccessToken({userId: user.id, role: user.role})

        const newRefresh = await this.tokenService.generateRefreshToken({userId: user.id, role: user.role})
        const newHash = await this.hashService.hash(newRefresh)

        await this.tokenRepo.revoke(token.id)
        await this.tokenRepo.create({userId:user.id, tokenHash: newHash, 
            expiresAt: new Date(Date.now()+7*24*60*60*1000) 
        })

        return {accessToken: newAccess, refreshToken: newRefresh}

    }
}