import { IUserRepository } from "../../../domain/repositories/IUserRepository";
import { RegisterInput, UserOutput } from "../../dtos/UserDTO";
import { UserMapper } from "../../mappers/UserMapper";
import { IPasswordService } from "../../services/interfaces/IPasswordService";

export class RegisterUser{
    constructor(private userRepo: IUserRepository, private passwordService: IPasswordService){}

    async register(dto: RegisterInput): Promise<UserOutput>{
        const registered = await this.userRepo.findByEmail(dto.email);

        if(registered){
            throw new Error("User already exists")
        }
        const passHash = await this.passwordService.hash(dto.password)

        const user = await this.userRepo.create({
            name: dto.name, email: dto.email, role: "USER", 
            passwordHash: passHash
        })

        const outUser = UserMapper(user)

        return outUser
    }


}