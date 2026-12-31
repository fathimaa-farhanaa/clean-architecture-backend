import bcrypt from "bcrypt"
import { ITokenHashService } from "./interfaces/ITokenHashService";

export class PasswordHasher implements ITokenHashService{
    private readonly saltRound: number = 10;
    
    async hash(token:string): Promise<string>{
        return await bcrypt.hash(token, this.saltRound)
    }

    async compare(token:string,hash:string): Promise<boolean>{
        return await bcrypt.compare(token,hash)
    }
}