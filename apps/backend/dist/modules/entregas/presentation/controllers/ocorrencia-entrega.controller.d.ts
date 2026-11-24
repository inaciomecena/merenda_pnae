import { OcorrenciaEntregaService } from '../../application/services/ocorrencia-entrega.service';
import { OcorrenciaEntregaDto, TratarOcorrenciaDto, TransicaoOcorrenciaDto } from '../dto/entrega.dto';
export declare class OcorrenciaEntregaController {
    private readonly service;
    constructor(service: OcorrenciaEntregaService);
    create(entregaId: string, dto: OcorrenciaEntregaDto, req: any): Promise<{
        entrega: {
            fornecedor: {
                nome: string;
            };
            unidadeEscolar: {
                nome: string;
            };
        } & {
            numero: string;
            id: string;
            dreId: string;
            observacoes: string | null;
            status: import(".prisma/client").$Enums.StatusEntrega;
            createdAt: Date;
            updatedAt: Date;
            createdBy: string | null;
            updatedBy: string | null;
            deletedAt: Date | null;
            municipioId: string | null;
            programacaoId: string;
            fornecedorId: string;
            unidadeEscolarId: string;
            dataEntrega: Date;
            numeroDocumento: string | null;
            conferidaEm: Date | null;
            conferidaPor: string | null;
            aceitaEm: Date | null;
            aceitaPor: string | null;
        };
        entregaItem: ({
            programacaoItem: {
                contratoItem: {
                    produto: string;
                };
            } & {
                id: string;
                createdAt: Date;
                updatedAt: Date;
                createdBy: string | null;
                updatedBy: string | null;
                deletedAt: Date | null;
                produto: string;
                programacaoId: string;
                valorTotalPrevisto: import("@prisma/client/runtime/library").Decimal;
                quantidadeProgramada: import("@prisma/client/runtime/library").Decimal;
                valorUnitarioContratual: import("@prisma/client/runtime/library").Decimal;
                quantidadeReservada: import("@prisma/client/runtime/library").Decimal;
                contratoItemId: string;
                unidadeMedida: string | null;
            };
        } & {
            id: string;
            observacoes: string | null;
            createdAt: Date;
            updatedAt: Date;
            createdBy: string | null;
            updatedBy: string | null;
            deletedAt: Date | null;
            quantidadeAceita: import("@prisma/client/runtime/library").Decimal;
            quantidadeInformada: import("@prisma/client/runtime/library").Decimal;
            quantidadeRejeitada: import("@prisma/client/runtime/library").Decimal;
            entregaId: string;
            programacaoItemId: string;
            motivoRejeicao: string | null;
        }) | null;
    } & {
        id: string;
        status: import(".prisma/client").$Enums.StatusOcorrenciaEntrega;
        createdAt: Date;
        updatedAt: Date;
        createdBy: string | null;
        updatedBy: string | null;
        deletedAt: Date | null;
        tipo: import(".prisma/client").$Enums.TipoOcorrenciaEntrega;
        descricao: string;
        responsavelId: string | null;
        dataOcorrencia: Date;
        evidencias: string | null;
        tratativa: string | null;
        dataResolucao: Date | null;
        resolvidaPor: string | null;
        entregaId: string;
        entregaItemId: string | null;
    }>;
    findAll(entregaId: string, req: any): Promise<({
        entrega: {
            numero: string;
            dataEntrega: Date;
            fornecedor: {
                nome: string;
            };
            unidadeEscolar: {
                nome: string;
            };
        };
        entregaItem: ({
            programacaoItem: {
                contratoItem: {
                    produto: string;
                };
            } & {
                id: string;
                createdAt: Date;
                updatedAt: Date;
                createdBy: string | null;
                updatedBy: string | null;
                deletedAt: Date | null;
                produto: string;
                programacaoId: string;
                valorTotalPrevisto: import("@prisma/client/runtime/library").Decimal;
                quantidadeProgramada: import("@prisma/client/runtime/library").Decimal;
                valorUnitarioContratual: import("@prisma/client/runtime/library").Decimal;
                quantidadeReservada: import("@prisma/client/runtime/library").Decimal;
                contratoItemId: string;
                unidadeMedida: string | null;
            };
        } & {
            id: string;
            observacoes: string | null;
            createdAt: Date;
            updatedAt: Date;
            createdBy: string | null;
            updatedBy: string | null;
            deletedAt: Date | null;
            quantidadeAceita: import("@prisma/client/runtime/library").Decimal;
            quantidadeInformada: import("@prisma/client/runtime/library").Decimal;
            quantidadeRejeitada: import("@prisma/client/runtime/library").Decimal;
            entregaId: string;
            programacaoItemId: string;
            motivoRejeicao: string | null;
        }) | null;
    } & {
        id: string;
        status: import(".prisma/client").$Enums.StatusOcorrenciaEntrega;
        createdAt: Date;
        updatedAt: Date;
        createdBy: string | null;
        updatedBy: string | null;
        deletedAt: Date | null;
        tipo: import(".prisma/client").$Enums.TipoOcorrenciaEntrega;
        descricao: string;
        responsavelId: string | null;
        dataOcorrencia: Date;
        evidencias: string | null;
        tratativa: string | null;
        dataResolucao: Date | null;
        resolvidaPor: string | null;
        entregaId: string;
        entregaItemId: string | null;
    })[]>;
}
export declare class OcorrenciaEntregaGlobalController {
    private readonly service;
    constructor(service: OcorrenciaEntregaService);
    findAll(tipo?: string, status?: string, req?: any): Promise<({
        entrega: {
            numero: string;
            dataEntrega: Date;
            fornecedor: {
                nome: string;
            };
            unidadeEscolar: {
                nome: string;
            };
        };
        entregaItem: ({
            programacaoItem: {
                contratoItem: {
                    produto: string;
                };
            } & {
                id: string;
                createdAt: Date;
                updatedAt: Date;
                createdBy: string | null;
                updatedBy: string | null;
                deletedAt: Date | null;
                produto: string;
                programacaoId: string;
                valorTotalPrevisto: import("@prisma/client/runtime/library").Decimal;
                quantidadeProgramada: import("@prisma/client/runtime/library").Decimal;
                valorUnitarioContratual: import("@prisma/client/runtime/library").Decimal;
                quantidadeReservada: import("@prisma/client/runtime/library").Decimal;
                contratoItemId: string;
                unidadeMedida: string | null;
            };
        } & {
            id: string;
            observacoes: string | null;
            createdAt: Date;
            updatedAt: Date;
            createdBy: string | null;
            updatedBy: string | null;
            deletedAt: Date | null;
            quantidadeAceita: import("@prisma/client/runtime/library").Decimal;
            quantidadeInformada: import("@prisma/client/runtime/library").Decimal;
            quantidadeRejeitada: import("@prisma/client/runtime/library").Decimal;
            entregaId: string;
            programacaoItemId: string;
            motivoRejeicao: string | null;
        }) | null;
    } & {
        id: string;
        status: import(".prisma/client").$Enums.StatusOcorrenciaEntrega;
        createdAt: Date;
        updatedAt: Date;
        createdBy: string | null;
        updatedBy: string | null;
        deletedAt: Date | null;
        tipo: import(".prisma/client").$Enums.TipoOcorrenciaEntrega;
        descricao: string;
        responsavelId: string | null;
        dataOcorrencia: Date;
        evidencias: string | null;
        tratativa: string | null;
        dataResolucao: Date | null;
        resolvidaPor: string | null;
        entregaId: string;
        entregaItemId: string | null;
    })[]>;
    findById(id: string, req: any): Promise<{
        entrega: {
            fornecedor: {
                nome: string;
            };
            unidadeEscolar: {
                nome: string;
            };
        } & {
            numero: string;
            id: string;
            dreId: string;
            observacoes: string | null;
            status: import(".prisma/client").$Enums.StatusEntrega;
            createdAt: Date;
            updatedAt: Date;
            createdBy: string | null;
            updatedBy: string | null;
            deletedAt: Date | null;
            municipioId: string | null;
            programacaoId: string;
            fornecedorId: string;
            unidadeEscolarId: string;
            dataEntrega: Date;
            numeroDocumento: string | null;
            conferidaEm: Date | null;
            conferidaPor: string | null;
            aceitaEm: Date | null;
            aceitaPor: string | null;
        };
        entregaItem: ({
            programacaoItem: {
                contratoItem: {
                    produto: string;
                };
            } & {
                id: string;
                createdAt: Date;
                updatedAt: Date;
                createdBy: string | null;
                updatedBy: string | null;
                deletedAt: Date | null;
                produto: string;
                programacaoId: string;
                valorTotalPrevisto: import("@prisma/client/runtime/library").Decimal;
                quantidadeProgramada: import("@prisma/client/runtime/library").Decimal;
                valorUnitarioContratual: import("@prisma/client/runtime/library").Decimal;
                quantidadeReservada: import("@prisma/client/runtime/library").Decimal;
                contratoItemId: string;
                unidadeMedida: string | null;
            };
        } & {
            id: string;
            observacoes: string | null;
            createdAt: Date;
            updatedAt: Date;
            createdBy: string | null;
            updatedBy: string | null;
            deletedAt: Date | null;
            quantidadeAceita: import("@prisma/client/runtime/library").Decimal;
            quantidadeInformada: import("@prisma/client/runtime/library").Decimal;
            quantidadeRejeitada: import("@prisma/client/runtime/library").Decimal;
            entregaId: string;
            programacaoItemId: string;
            motivoRejeicao: string | null;
        }) | null;
    } & {
        id: string;
        status: import(".prisma/client").$Enums.StatusOcorrenciaEntrega;
        createdAt: Date;
        updatedAt: Date;
        createdBy: string | null;
        updatedBy: string | null;
        deletedAt: Date | null;
        tipo: import(".prisma/client").$Enums.TipoOcorrenciaEntrega;
        descricao: string;
        responsavelId: string | null;
        dataOcorrencia: Date;
        evidencias: string | null;
        tratativa: string | null;
        dataResolucao: Date | null;
        resolvidaPor: string | null;
        entregaId: string;
        entregaItemId: string | null;
    }>;
    tratar(id: string, dto: TratarOcorrenciaDto, req: any): Promise<{
        entrega: {
            fornecedor: {
                nome: string;
            };
            unidadeEscolar: {
                nome: string;
            };
        } & {
            numero: string;
            id: string;
            dreId: string;
            observacoes: string | null;
            status: import(".prisma/client").$Enums.StatusEntrega;
            createdAt: Date;
            updatedAt: Date;
            createdBy: string | null;
            updatedBy: string | null;
            deletedAt: Date | null;
            municipioId: string | null;
            programacaoId: string;
            fornecedorId: string;
            unidadeEscolarId: string;
            dataEntrega: Date;
            numeroDocumento: string | null;
            conferidaEm: Date | null;
            conferidaPor: string | null;
            aceitaEm: Date | null;
            aceitaPor: string | null;
        };
        entregaItem: ({
            programacaoItem: {
                contratoItem: {
                    produto: string;
                };
            } & {
                id: string;
                createdAt: Date;
                updatedAt: Date;
                createdBy: string | null;
                updatedBy: string | null;
                deletedAt: Date | null;
                produto: string;
                programacaoId: string;
                valorTotalPrevisto: import("@prisma/client/runtime/library").Decimal;
                quantidadeProgramada: import("@prisma/client/runtime/library").Decimal;
                valorUnitarioContratual: import("@prisma/client/runtime/library").Decimal;
                quantidadeReservada: import("@prisma/client/runtime/library").Decimal;
                contratoItemId: string;
                unidadeMedida: string | null;
            };
        } & {
            id: string;
            observacoes: string | null;
            createdAt: Date;
            updatedAt: Date;
            createdBy: string | null;
            updatedBy: string | null;
            deletedAt: Date | null;
            quantidadeAceita: import("@prisma/client/runtime/library").Decimal;
            quantidadeInformada: import("@prisma/client/runtime/library").Decimal;
            quantidadeRejeitada: import("@prisma/client/runtime/library").Decimal;
            entregaId: string;
            programacaoItemId: string;
            motivoRejeicao: string | null;
        }) | null;
    } & {
        id: string;
        status: import(".prisma/client").$Enums.StatusOcorrenciaEntrega;
        createdAt: Date;
        updatedAt: Date;
        createdBy: string | null;
        updatedBy: string | null;
        deletedAt: Date | null;
        tipo: import(".prisma/client").$Enums.TipoOcorrenciaEntrega;
        descricao: string;
        responsavelId: string | null;
        dataOcorrencia: Date;
        evidencias: string | null;
        tratativa: string | null;
        dataResolucao: Date | null;
        resolvidaPor: string | null;
        entregaId: string;
        entregaItemId: string | null;
    }>;
    transicionar(id: string, dto: TransicaoOcorrenciaDto, req: any): Promise<{
        entrega: {
            fornecedor: {
                nome: string;
            };
            unidadeEscolar: {
                nome: string;
            };
        } & {
            numero: string;
            id: string;
            dreId: string;
            observacoes: string | null;
            status: import(".prisma/client").$Enums.StatusEntrega;
            createdAt: Date;
            updatedAt: Date;
            createdBy: string | null;
            updatedBy: string | null;
            deletedAt: Date | null;
            municipioId: string | null;
            programacaoId: string;
            fornecedorId: string;
            unidadeEscolarId: string;
            dataEntrega: Date;
            numeroDocumento: string | null;
            conferidaEm: Date | null;
            conferidaPor: string | null;
            aceitaEm: Date | null;
            aceitaPor: string | null;
        };
        entregaItem: ({
            programacaoItem: {
                contratoItem: {
                    produto: string;
                };
            } & {
                id: string;
                createdAt: Date;
                updatedAt: Date;
                createdBy: string | null;
                updatedBy: string | null;
                deletedAt: Date | null;
                produto: string;
                programacaoId: string;
                valorTotalPrevisto: import("@prisma/client/runtime/library").Decimal;
                quantidadeProgramada: import("@prisma/client/runtime/library").Decimal;
                valorUnitarioContratual: import("@prisma/client/runtime/library").Decimal;
                quantidadeReservada: import("@prisma/client/runtime/library").Decimal;
                contratoItemId: string;
                unidadeMedida: string | null;
            };
        } & {
            id: string;
            observacoes: string | null;
            createdAt: Date;
            updatedAt: Date;
            createdBy: string | null;
            updatedBy: string | null;
            deletedAt: Date | null;
            quantidadeAceita: import("@prisma/client/runtime/library").Decimal;
            quantidadeInformada: import("@prisma/client/runtime/library").Decimal;
            quantidadeRejeitada: import("@prisma/client/runtime/library").Decimal;
            entregaId: string;
            programacaoItemId: string;
            motivoRejeicao: string | null;
        }) | null;
    } & {
        id: string;
        status: import(".prisma/client").$Enums.StatusOcorrenciaEntrega;
        createdAt: Date;
        updatedAt: Date;
        createdBy: string | null;
        updatedBy: string | null;
        deletedAt: Date | null;
        tipo: import(".prisma/client").$Enums.TipoOcorrenciaEntrega;
        descricao: string;
        responsavelId: string | null;
        dataOcorrencia: Date;
        evidencias: string | null;
        tratativa: string | null;
        dataResolucao: Date | null;
        resolvidaPor: string | null;
        entregaId: string;
        entregaItemId: string | null;
    }>;
}
