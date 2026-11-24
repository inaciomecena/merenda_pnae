import { Request } from 'express';
import { OportunidadesPnaeService } from '../application/oportunidades-pnae.service';
import { InteresseOportunidadeDto, OportunidadesQueryDto } from './oportunidades-pnae.dto';
export declare class OportunidadesPnaeController {
    private readonly service;
    constructor(service: OportunidadesPnaeService);
    private u;
    listar(q: OportunidadesQueryDto, id: string, req: Request): Promise<{
        items: any[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
        produtorId: string;
        atualizadoEm: string;
    }>;
    resumo(id: string, req: Request): Promise<{
        total: number;
        alta: number;
        parciais: number;
        potenciais: number;
        pendencias: number;
    }>;
    obter(id: string, req: Request): Promise<any>;
    interesse(id: string, dto: InteresseOportunidadeDto, req: Request): Promise<{
        id: string;
        observacoes: string | null;
        status: import(".prisma/client").$Enums.StatusInteresseOportunidade;
        createdAt: Date;
        updatedAt: Date;
        createdBy: string | null;
        updatedBy: string | null;
        produtorId: string;
        editalItemId: string;
        chamadaId: string;
        quantidadePretendida: import("@prisma/client/runtime/library").Decimal | null;
        solicitarAssistencia: boolean;
    }>;
    atualizar(id: string, dto: InteresseOportunidadeDto & {
        status?: string;
    }, req: Request): Promise<{
        id: string;
        observacoes: string | null;
        status: import(".prisma/client").$Enums.StatusInteresseOportunidade;
        createdAt: Date;
        updatedAt: Date;
        createdBy: string | null;
        updatedBy: string | null;
        produtorId: string;
        editalItemId: string;
        chamadaId: string;
        quantidadePretendida: import("@prisma/client/runtime/library").Decimal | null;
        solicitarAssistencia: boolean;
    }>;
    interesses(id: string, req: Request): Promise<({
        editalItem: {
            id: string;
            observacoes: string | null;
            status: import(".prisma/client").$Enums.StatusItemEdital;
            createdAt: Date;
            updatedAt: Date;
            createdBy: string | null;
            updatedBy: string | null;
            deletedAt: Date | null;
            editalId: string;
            unidade: string | null;
            valorTotal: import("@prisma/client/runtime/library").Decimal | null;
            numeroItem: number | null;
            produtoOriginal: string;
            especificacao: string | null;
            quantidade: import("@prisma/client/runtime/library").Decimal | null;
            precoUnitario: import("@prisma/client/runtime/library").Decimal | null;
            produtoReferenciaId: string | null;
            pendenteEdicao: boolean;
            importadoAutomaticamente: boolean;
        };
        chamada: {
            edital: {
                numero: string;
                id: string;
                escolaId: string | null;
                observacoes: string | null;
                status: import(".prisma/client").$Enums.StatusEdital;
                createdAt: Date;
                updatedAt: Date;
                createdBy: string | null;
                updatedBy: string | null;
                deletedAt: Date | null;
                municipioId: string | null;
                titulo: string;
                objeto: string | null;
                descricao: string | null;
                ano: number;
                arquivoFonte: string | null;
                dataPublicacao: Date | null;
            };
        } & {
            numero: string;
            id: string;
            exercicio: number;
            dreId: string | null;
            observacoes: string | null;
            status: import(".prisma/client").$Enums.StatusChamadaPublica;
            createdAt: Date;
            updatedAt: Date;
            createdBy: string | null;
            updatedBy: string | null;
            entidadeExecutoraId: string | null;
            municipioId: string | null;
            editalId: string;
            objeto: string;
            responsavelId: string | null;
            inscricoesInicio: Date;
            inscricoesFim: Date;
            dataAbertura: Date | null;
            prazoDocumentos: Date | null;
            localApresentacao: string | null;
            formaApresentacao: string | null;
            versaoPublicada: number;
            publicadaEm: Date | null;
        };
    } & {
        id: string;
        observacoes: string | null;
        status: import(".prisma/client").$Enums.StatusInteresseOportunidade;
        createdAt: Date;
        updatedAt: Date;
        createdBy: string | null;
        updatedBy: string | null;
        produtorId: string;
        editalItemId: string;
        chamadaId: string;
        quantidadePretendida: import("@prisma/client/runtime/library").Decimal | null;
        solicitarAssistencia: boolean;
    })[]>;
}
