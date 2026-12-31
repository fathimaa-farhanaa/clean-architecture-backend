export interface UpdateUserInput{
    id: string;
    name?: string;
    email?: string;
}

export interface GetUsersInput{
    page: number;
    limit: number;
    search?: string
}