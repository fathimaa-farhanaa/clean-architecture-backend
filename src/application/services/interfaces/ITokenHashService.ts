export interface ITokenHashService{
    hash(token:string):Promise<string>;
}