import { IUserRepository } from "../../../domain/repositories/IUserRepository";
import { GetUsersInput, UserOutput } from "../../dtos/UserDTO";
import { UserMapper } from "../../mappers/UserMapper";

export class GetUsers{
    constructor( private userRepo: IUserRepository ){}

    async getUsers(filters:GetUsersInput): Promise<UserOutput[]>{
        const users = await this.userRepo.findAll(filters)
        
        return users.map(obj => UserMapper(obj))
    }
}