import { IRefreshTokenRepository } from "../../../domain/repositories/IRefreshTokenRepository";
import { IUserRepository } from "../../../domain/repositories/IUserRepository";
import { LoginInput, LoginOutput } from "../../dtos/AuthDTO";
import { UserMapper } from "../../mappers/UserMapper";
import { IJwtService } from "../../services/interfaces/IJwtService";
import { IPasswordService } from "../../services/interfaces/IPasswordService";
import { ITokenHashService } from "../../services/interfaces/ITokenHashService";

export class LoginUser{
    constructor(private userRepo: IUserRepository, private passwordService: IPasswordService,
        private jwtService:IJwtService, private refreshRepo: IRefreshTokenRepository,
        private tokenHashService: ITokenHashService
    ){}

    async login(dto: LoginInput): Promise<LoginOutput>{
        const user = await this.userRepo.findByEmail(dto.email)

        if(!user){
            throw new Error("Invalid credentials")
        }
        const isValidPass = await this.passwordService.compare(dto.password, user.passwordHash)

        if(!isValidPass){
            throw new Error("Invalid credentials")
        }

        const accessToken = this.jwtService.generateAccessToken({
            userId:user.id, role:user.role
        })

        const refreshToken = await this.jwtService.generateRefreshToken({
            userId: user.id, role: user.role
        })
        
        const tokenHash = await this.tokenHashService.hash(refreshToken)

        await this.refreshRepo.create({
            userId: user.id, tokenHash, expiresAt: new Date(Date.now()+7*24*60*60*1000)
        })

        
        const outUser = UserMapper(user)

        return {refreshToken, accessToken,user:outUser}
    }
}