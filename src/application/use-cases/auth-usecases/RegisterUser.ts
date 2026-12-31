import { IRefreshTokenRepository } from "../../../domain/repositories/IRefreshTokenRepository";
import { IUserRepository } from "../../../domain/repositories/IUserRepository";
import { RegisterInput } from "../../dtos/AuthDTO";
import { UserOutput } from "../../dtos/UserDTO";
import { UserMapper } from "../../mappers/UserMapper";
import { IJwtService } from "../../services/interfaces/IJwtService";
import { IPasswordService } from "../../services/interfaces/IPasswordService";
import { ITokenHashService } from "../../services/interfaces/ITokenHashService";

export class RegisterUser{
    constructor(private userRepo: IUserRepository, private passwordService: IPasswordService,
        private jwtService: IJwtService, private refreshRepo: IRefreshTokenRepository,
        private tokenHashService: ITokenHashService
    ){}

    async register(dto: RegisterInput): Promise<{user:UserOutput, accessToken: string, refreshToken: string}>{
        const registered = await this.userRepo.findByEmail(dto.email);

        if(registered){
            throw new Error("User already exists")
        }
        const passHash = await this.passwordService.hash(dto.password)

        const user = await this.userRepo.create({
            name: dto.name, email: dto.email, role: "USER", 
            passwordHash: passHash
        })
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
 
        return {user:outUser, accessToken, refreshToken}
    }


}