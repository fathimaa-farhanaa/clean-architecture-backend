import { RefreshToken } from "../entities/RefreshToken"

export interface IRefreshTokenRepository{
    create(data:{
        userId: string, tokenHash: string, expiresAt: Date
    }): Promise<RefreshToken>;
    findByHash(hash: string): Promise<RefreshToken>;
    revoke(id: string): Promise<void>;
    revokeAll(userId: string): Promise<void>;
}