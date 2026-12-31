import { User } from "../../domain/entities/User";
import { UserOutput } from "../dtos/UserDTO";

export function UserMapper(user:User): UserOutput{
    return {
        id:user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        createdAt: user.createdAt
    }
}