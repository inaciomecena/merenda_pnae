import { DREService } from '../../application/services/dre.service';
import { CreateDREDto, UpdateDREDto, VincularEscolaDto, CreateEntidadeDto, UpdateEntidadeDto } from '../dto/create-dre.dto';
import { Request } from 'express';
export declare class DREController {
    private readonly dreService;
    constructor(dreService: DREService);
    create(dto: CreateDREDto, req: Request): Promise<{
        _count: {
            vinculosEscolas: number;
        };
        entidadeExecutora: {
            id: string;
            nome: string;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        createdBy: string | null;
        updatedBy: string | null;
        nome: string;
        codigo: string | null;
        entidadeExecutoraId: string;
        municipioSede: string | null;
        ativo: boolean;
        deletedAt: Date | null;
    }>;
    findAll(req: Request): Promise<({
        _count: {
            vinculosEscolas: number;
        };
        entidadeExecutora: {
            id: string;
            nome: string;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        createdBy: string | null;
        updatedBy: string | null;
        nome: string;
        codigo: string | null;
        entidadeExecutoraId: string;
        municipioSede: string | null;
        ativo: boolean;
        deletedAt: Date | null;
    })[]>;
    findOne(id: string, req: Request): Promise<{
        entidadeExecutora: {
            id: string;
            nome: string;
            cnpj: string | null;
        };
        vinculosEscolas: ({
            escola: {
                id: string;
                nome: string;
                codigo: string | null;
                municipio: {
                    nome: string;
                };
            };
        } & {
            id: string;
            dreId: string;
            escolaId: string;
            createdAt: Date;
            updatedAt: Date;
            createdBy: string | null;
            updatedBy: string | null;
            ativo: boolean;
            vigenciaInicio: Date;
            vigenciaFim: Date | null;
        })[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        createdBy: string | null;
        updatedBy: string | null;
        nome: string;
        codigo: string | null;
        entidadeExecutoraId: string;
        municipioSede: string | null;
        ativo: boolean;
        deletedAt: Date | null;
    }>;
    update(id: string, dto: UpdateDREDto, req: Request): Promise<{
        entidadeExecutora: {
            id: string;
            nome: string;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        createdBy: string | null;
        updatedBy: string | null;
        nome: string;
        codigo: string | null;
        entidadeExecutoraId: string;
        municipioSede: string | null;
        ativo: boolean;
        deletedAt: Date | null;
    }>;
    delete(id: string, req: Request): Promise<{
        message: string;
    }>;
}
export declare class EscolaVinculoDREController {
    private readonly dreService;
    constructor(dreService: DREService);
    vincularDRE(escolaId: string, dto: VincularEscolaDto, req: Request): Promise<{
        dre: {
            id: string;
            nome: string;
        };
        escola: {
            id: string;
            nome: string;
        };
    } & {
        id: string;
        dreId: string;
        escolaId: string;
        createdAt: Date;
        updatedAt: Date;
        createdBy: string | null;
        updatedBy: string | null;
        ativo: boolean;
        vigenciaInicio: Date;
        vigenciaFim: Date | null;
    }>;
    desvincularDRE(vinculoId: string, req: Request): Promise<{
        message: string;
    }>;
}
export declare class EntidadesExecutorasController {
    private readonly service;
    constructor(service: DREService);
    listar(): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        createdBy: string | null;
        updatedBy: string | null;
        nome: string;
        ativo: boolean;
        deletedAt: Date | null;
        municipioId: string | null;
        tipo: string;
        uf: string;
        cnpj: string | null;
    }[]>;
    criar(dto: CreateEntidadeDto, req: Request): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        createdBy: string | null;
        updatedBy: string | null;
        nome: string;
        ativo: boolean;
        deletedAt: Date | null;
        municipioId: string | null;
        tipo: string;
        uf: string;
        cnpj: string | null;
    }>;
    atualizar(id: string, dto: UpdateEntidadeDto, req: Request): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        createdBy: string | null;
        updatedBy: string | null;
        nome: string;
        ativo: boolean;
        deletedAt: Date | null;
        municipioId: string | null;
        tipo: string;
        uf: string;
        cnpj: string | null;
    }>;
}
