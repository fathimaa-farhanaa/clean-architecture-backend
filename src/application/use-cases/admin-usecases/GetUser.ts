import { IUserRepository } from "../../../domain/repositories/IUserRepository";
import { UserOutput } from "../../dtos/UserDTO";
import { UserMapper } from "../../mappers/UserMapper";

export class GetUser{
    constructor(
        private userRepo: IUserRepository
    ){}

    async getUser(userId: string): Promise<UserOutput>{
        const user = await this.userRepo.findById(userId)

        if(!user){
            throw new Error("USER_NOT_FOUND")
        }

        const outUser = UserMapper(user)

        return outUser
    }
}