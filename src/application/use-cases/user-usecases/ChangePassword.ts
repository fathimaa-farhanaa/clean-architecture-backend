import { IRefreshTokenRepository } from "../../../domain/repositories/IRefreshTokenRepository";
import { IUserRepository } from "../../../domain/repositories/IUserRepository";
import { ChangePasswordInput } from "../../dtos/UserDTO";
import { IPasswordService } from "../../services/interfaces/IPasswordService";

export class ChangePassword{
    constructor(
        private userRepo: IUserRepository, private passwordService: IPasswordService,
        private tokenRepo: IRefreshTokenRepository
    ){}

    async changePassword(dto: ChangePasswordInput): Promise<void>{
        const user = await this.userRepo.findById(dto.id)

        if(!user){
            throw new Error("USER_NOT_FOUND")
        }

        const isValid = await this.passwordService.compare(dto.currentPassword, user.passwordHash)
        if(!isValid){
            throw new Error("INCORRECT_CURRENT_PASSWORD")
        }

        const hash = await this.passwordService.hash(dto.newPassword)
        user.passwordHash = hash

        await this.userRepo.save(user)
        await this.tokenRepo.revokeAll(user.id)

    }
}