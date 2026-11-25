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
        status: import(".prisma/client").$Enums.StatusInteresseOportunidade;
        createdAt: Date;
        updatedAt: Date;
        createdBy: string | null;
        updatedBy: string | null;
        observacoes: string | null;
        produtorId: string;
        chamadaId: string;
        editalItemId: string;
        quantidadePretendida: import("@prisma/client/runtime/library").Decimal | null;
        solicitarAssistencia: boolean;
    }>;
    atualizar(id: string, dto: InteresseOportunidadeDto & {
        status?: string;
    }, req: Request): Promise<{
        id: string;
        status: import(".prisma/client").$Enums.StatusInteresseOportunidade;
        createdAt: Date;
        updatedAt: Date;
        createdBy: string | null;
        updatedBy: string | null;
        observacoes: string | null;
        produtorId: string;
        chamadaId: string;
        editalItemId: string;
        quantidadePretendida: import("@prisma/client/runtime/library").Decimal | null;
        solicitarAssistencia: boolean;
    }>;
    interesses(id: string, req: Request): Promise<({
        chamada: {
            edital: {
                id: string;
                status: import(".prisma/client").$Enums.StatusEdital;
                objeto: string | null;
                createdAt: Date;
                updatedAt: Date;
                deletedAt: Date | null;
                createdBy: string | null;
                updatedBy: string | null;
                numero: string;
                ano: number;
                titulo: string;
                descricao: string | null;
                municipioId: string | null;
                escolaId: string | null;
                arquivoFonte: string | null;
                observacoes: string | null;
                dataPublicacao: Date | null;
            };
        } & {
            id: string;
            editalId: string;
            status: import(".prisma/client").$Enums.StatusChamadaPublica;
            objeto: string;
            createdAt: Date;
            updatedAt: Date;
            createdBy: string | null;
            updatedBy: string | null;
            numero: string;
            municipioId: string | null;
            observacoes: string | null;
            exercicio: number;
            entidadeExecutoraId: string | null;
            dreId: string | null;
            inscricoesInicio: Date;
            inscricoesFim: Date;
            dataAbertura: Date | null;
            prazoDocumentos: Date | null;
            localApresentacao: string | null;
            formaApresentacao: string | null;
            versaoPublicada: number;
            publicadaEm: Date | null;
            responsavelId: string | null;
        };
        editalItem: {
            id: string;
            editalId: string;
            status: import(".prisma/client").$Enums.StatusItemEdital;
            createdAt: Date;
            updatedAt: Date;
            deletedAt: Date | null;
            createdBy: string | null;
            updatedBy: string | null;
            observacoes: string | null;
            numeroItem: number | null;
            produtoOriginal: string;
            especificacao: string | null;
            quantidade: import("@prisma/client/runtime/library").Decimal | null;
            unidade: string | null;
            precoUnitario: import("@prisma/client/runtime/library").Decimal | null;
            valorTotal: import("@prisma/client/runtime/library").Decimal | null;
            produtoReferenciaId: string | null;
            pendenteEdicao: boolean;
            importadoAutomaticamente: boolean;
        };
    } & {
        id: string;
        status: import(".prisma/client").$Enums.StatusInteresseOportunidade;
        createdAt: Date;
        updatedAt: Date;
        createdBy: string | null;
        updatedBy: string | null;
        observacoes: string | null;
        produtorId: string;
        chamadaId: string;
        editalItemId: string;
        quantidadePretendida: import("@prisma/client/runtime/library").Decimal | null;
        solicitarAssistencia: boolean;
    })[]>;
}
