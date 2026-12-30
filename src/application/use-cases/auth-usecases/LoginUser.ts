import { IUserRepository } from "../../../domain/repositories/IUserRepository";
import { LoginInput, LoginOutput} from "../../dtos/UserDTO";
import { IPasswordService } from "../../services/interfaces/IPasswordService";

export class LoginUser{
    constructor(private userRepo: IUserRepository, private passwordService: IPasswordService){}

    async login(dto: LoginInput): Promise<LoginOutput>{
        const user = await this.userRepo.findByEmail(dto.email)

        if(!user){
            throw new Error("Invalid credential")
        }
        const isValidPass = await this.passwordService.compare(dto.password, user.passwordHash)

        if(!isValidPass){
            throw new Error("Invalid password")
        }

        
    }
}