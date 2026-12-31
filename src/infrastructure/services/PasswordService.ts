import bcrypt from "bcrypt"
import { IPasswordService } from "../../application/services/interfaces/IPasswordService";

export class PasswordHasher implements IPasswordService{
    private readonly saltRound: number = 10;
    
    async hash(password:string): Promise<string>{
        return await bcrypt.hash(password, this.saltRound)
    }

    async compare(password:string,hash:string): Promise<boolean>{
        return await bcrypt.compare(password,hash)
    }
}