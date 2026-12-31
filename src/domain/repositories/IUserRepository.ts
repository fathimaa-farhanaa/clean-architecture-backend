import { User } from "../entities/User";

export interface IUserRepository{
    create(user:Omit<User, 'id'|'createdAt'|'updatedAt'>):Promise<User>;
    findByUsername(name:string):Promise<User|null>;
    findByEmail(email:string):Promise<User|null>;
    findById(id:string):Promise<User|null>;
    findAll(filters:{
        page?:number; search?:string; limit?:number;
    }): Promise<User[]>;
    update(user:User):Promise<User>;
    save(user: User): Promise<User>;
}