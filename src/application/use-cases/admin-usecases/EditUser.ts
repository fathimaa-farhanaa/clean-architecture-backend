import { IUserRepository } from "../../../domain/repositories/IUserRepository";
import { UpdateUserInput } from "../../dtos/AdminDTO";
import { UserOutput } from "../../dtos/UserDTO";
import { UserMapper } from "../../mappers/UserMapper";

export class EditUser{
    constructor(
        private userRepo: IUserRepository
    ){}

    async editUser(dto: UpdateUserInput): Promise<UserOutput>{
        const user = await this.userRepo.findById(dto.id)

        if(!user){
            throw new Error("USER_NOT_FOUND")
        }

        if(dto.email !== undefined){
            const exists = await this.userRepo.findByEmail(dto.email)
            if(exists && exists.id !== user.id){
                throw new Error("USER_WITH_THIS_EMAIL_EXISTS")
            }
            user.email = dto.email
        }
        if(dto.name !== undefined){
            user.name = dto.name
        }

        const newUser = await this.userRepo.save(user)

        const outUser = UserMapper(newUser)

        return outUser
    }
}