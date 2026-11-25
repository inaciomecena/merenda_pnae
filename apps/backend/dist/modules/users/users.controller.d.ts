import { Request } from 'express';
import { UsersService } from './users.service';
export declare class UsersController {
    private readonly service;
    constructor(service: UsersService);
    findAll(query: any): Promise<{
        items: {
            id: string;
            name: string;
            municipioId: string | null;
            escolaId: string | null;
            active: boolean;
            email: string;
            role: import(".prisma/client").$Enums.Role;
        }[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
    create(body: any): Promise<{
        id: string;
        name: string;
        municipioId: string | null;
        escolaId: string | null;
        active: boolean;
        email: string;
        role: import(".prisma/client").$Enums.Role;
    }>;
    update(id: string, body: any, req: Request): Promise<{
        id: string;
        name: string;
        municipioId: string | null;
        escolaId: string | null;
        active: boolean;
        email: string;
        role: import(".prisma/client").$Enums.Role;
    }>;
    remove(id: string, req: Request): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
        createdBy: string | null;
        updatedBy: string | null;
        name: string;
        municipioId: string | null;
        escolaId: string | null;
        active: boolean;
        email: string;
        passwordHash: string;
        role: import(".prisma/client").$Enums.Role;
    }>;
}
