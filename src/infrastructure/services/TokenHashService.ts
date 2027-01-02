import { createHash, timingSafeEqual } from "node:crypto";
import { ITokenHashService } from "../../application/services/interfaces/ITokenHashService";

export class TokenHasher implements ITokenHashService {

    async hash(token: string): Promise<string> {
        return createHash("sha256")
            .update(token, "utf8")
            .digest("hex");
    }
}