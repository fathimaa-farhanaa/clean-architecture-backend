import { User } from "../entities/User";

export interface UserRepository{
    create(user:User):Promise<User>;
    findByUsername(name:string):Promise<User|null>;
    findByEmail(email:string):Promise<User|null>;
    findById(id:string):Promise<User|null>;
    update(user:User):Promise<User>;
    delete(user:User):string;
}