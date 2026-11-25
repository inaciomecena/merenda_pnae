import { OcorrenciaEntregaService } from '../../application/services/ocorrencia-entrega.service';
import { OcorrenciaEntregaDto, TratarOcorrenciaDto, TransicaoOcorrenciaDto } from '../dto/entrega.dto';
export declare class OcorrenciaEntregaController {
    private readonly service;
    constructor(service: OcorrenciaEntregaService);
    create(entregaId: string, dto: OcorrenciaEntregaDto, req: any): Promise<{
        entregaItem: ({
            programacaoItem: {
                contratoItem: {
                    produto: string;
                };
            } & {
                id: string;
                createdAt: Date;
                updatedAt: Date;
                deletedAt: Date | null;
                createdBy: string | null;
                updatedBy: string | null;
                produto: string;
                quantidadeReservada: import("@prisma/client/runtime/library").Decimal;
                programacaoId: string;
                contratoItemId: string;
                unidadeMedida: string | null;
                quantidadeProgramada: import("@prisma/client/runtime/library").Decimal;
                valorUnitarioContratual: import("@prisma/client/runtime/library").Decimal;
                valorTotalPrevisto: import("@prisma/client/runtime/library").Decimal;
            };
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            deletedAt: Date | null;
            createdBy: string | null;
            updatedBy: string | null;
            observacoes: string | null;
            entregaId: string;
            programacaoItemId: string;
            quantidadeInformada: import("@prisma/client/runtime/library").Decimal;
            quantidadeAceita: import("@prisma/client/runtime/library").Decimal;
            quantidadeRejeitada: import("@prisma/client/runtime/library").Decimal;
            motivoRejeicao: string | null;
        }) | null;
        entrega: {
            fornecedor: {
                nome: string;
            };
            unidadeEscolar: {
                nome: string;
            };
        } & {
            id: string;
            status: import(".prisma/client").$Enums.StatusEntrega;
            createdAt: Date;
            updatedAt: Date;
            deletedAt: Date | null;
            createdBy: string | null;
            updatedBy: string | null;
            numero: string;
            municipioId: string | null;
            observacoes: string | null;
            dreId: string;
            fornecedorId: string;
            programacaoId: string;
            unidadeEscolarId: string;
            dataEntrega: Date;
            numeroDocumento: string | null;
            conferidaEm: Date | null;
            conferidaPor: string | null;
            aceitaEm: Date | null;
            aceitaPor: string | null;
        };
    } & {
        id: string;
        status: import(".prisma/client").$Enums.StatusOcorrenciaEntrega;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
        createdBy: string | null;
        updatedBy: string | null;
        descricao: string;
        responsavelId: string | null;
        tipo: import(".prisma/client").$Enums.TipoOcorrenciaEntrega;
        dataResolucao: Date | null;
        entregaId: string;
        dataOcorrencia: Date;
        evidencias: string | null;
        tratativa: string | null;
        resolvidaPor: string | null;
        entregaItemId: string | null;
    }>;
    findAll(entregaId: string, req: any): Promise<({
        entregaItem: ({
            programacaoItem: {
                contratoItem: {
                    produto: string;
                };
            } & {
                id: string;
                createdAt: Date;
                updatedAt: Date;
                deletedAt: Date | null;
                createdBy: string | null;
                updatedBy: string | null;
                produto: string;
                quantidadeReservada: import("@prisma/client/runtime/library").Decimal;
                programacaoId: string;
                contratoItemId: string;
                unidadeMedida: string | null;
                quantidadeProgramada: import("@prisma/client/runtime/library").Decimal;
                valorUnitarioContratual: import("@prisma/client/runtime/library").Decimal;
                valorTotalPrevisto: import("@prisma/client/runtime/library").Decimal;
            };
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            deletedAt: Date | null;
            createdBy: string | null;
            updatedBy: string | null;
            observacoes: string | null;
            entregaId: string;
            programacaoItemId: string;
            quantidadeInformada: import("@prisma/client/runtime/library").Decimal;
            quantidadeAceita: import("@prisma/client/runtime/library").Decimal;
            quantidadeRejeitada: import("@prisma/client/runtime/library").Decimal;
            motivoRejeicao: string | null;
        }) | null;
        entrega: {
            numero: string;
            fornecedor: {
                nome: string;
            };
            dataEntrega: Date;
            unidadeEscolar: {
                nome: string;
            };
        };
    } & {
        id: string;
        status: import(".prisma/client").$Enums.StatusOcorrenciaEntrega;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
        createdBy: string | null;
        updatedBy: string | null;
        descricao: string;
        responsavelId: string | null;
        tipo: import(".prisma/client").$Enums.TipoOcorrenciaEntrega;
        dataResolucao: Date | null;
        entregaId: string;
        dataOcorrencia: Date;
        evidencias: string | null;
        tratativa: string | null;
        resolvidaPor: string | null;
        entregaItemId: string | null;
    })[]>;
}
export declare class OcorrenciaEntregaGlobalController {
    private readonly service;
    constructor(service: OcorrenciaEntregaService);
    findAll(tipo?: string, status?: string, req?: any): Promise<({
        entregaItem: ({
            programacaoItem: {
                contratoItem: {
                    produto: string;
                };
            } & {
                id: string;
                createdAt: Date;
                updatedAt: Date;
                deletedAt: Date | null;
                createdBy: string | null;
                updatedBy: string | null;
                produto: string;
                quantidadeReservada: import("@prisma/client/runtime/library").Decimal;
                programacaoId: string;
                contratoItemId: string;
                unidadeMedida: string | null;
                quantidadeProgramada: import("@prisma/client/runtime/library").Decimal;
                valorUnitarioContratual: import("@prisma/client/runtime/library").Decimal;
                valorTotalPrevisto: import("@prisma/client/runtime/library").Decimal;
            };
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            deletedAt: Date | null;
            createdBy: string | null;
            updatedBy: string | null;
            observacoes: string | null;
            entregaId: string;
            programacaoItemId: string;
            quantidadeInformada: import("@prisma/client/runtime/library").Decimal;
            quantidadeAceita: import("@prisma/client/runtime/library").Decimal;
            quantidadeRejeitada: import("@prisma/client/runtime/library").Decimal;
            motivoRejeicao: string | null;
        }) | null;
        entrega: {
            numero: string;
            fornecedor: {
                nome: string;
            };
            dataEntrega: Date;
            unidadeEscolar: {
                nome: string;
            };
        };
    } & {
        id: string;
        status: import(".prisma/client").$Enums.StatusOcorrenciaEntrega;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
        createdBy: string | null;
        updatedBy: string | null;
        descricao: string;
        responsavelId: string | null;
        tipo: import(".prisma/client").$Enums.TipoOcorrenciaEntrega;
        dataResolucao: Date | null;
        entregaId: string;
        dataOcorrencia: Date;
        evidencias: string | null;
        tratativa: string | null;
        resolvidaPor: string | null;
        entregaItemId: string | null;
    })[]>;
    findById(id: string, req: any): Promise<{
        entregaItem: ({
            programacaoItem: {
                contratoItem: {
                    produto: string;
                };
            } & {
                id: string;
                createdAt: Date;
                updatedAt: Date;
                deletedAt: Date | null;
                createdBy: string | null;
                updatedBy: string | null;
                produto: string;
                quantidadeReservada: import("@prisma/client/runtime/library").Decimal;
                programacaoId: string;
                contratoItemId: string;
                unidadeMedida: string | null;
                quantidadeProgramada: import("@prisma/client/runtime/library").Decimal;
                valorUnitarioContratual: import("@prisma/client/runtime/library").Decimal;
                valorTotalPrevisto: import("@prisma/client/runtime/library").Decimal;
            };
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            deletedAt: Date | null;
            createdBy: string | null;
            updatedBy: string | null;
            observacoes: string | null;
            entregaId: string;
            programacaoItemId: string;
            quantidadeInformada: import("@prisma/client/runtime/library").Decimal;
            quantidadeAceita: import("@prisma/client/runtime/library").Decimal;
            quantidadeRejeitada: import("@prisma/client/runtime/library").Decimal;
            motivoRejeicao: string | null;
        }) | null;
        entrega: {
            fornecedor: {
                nome: string;
            };
            unidadeEscolar: {
                nome: string;
            };
        } & {
            id: string;
            status: import(".prisma/client").$Enums.StatusEntrega;
            createdAt: Date;
            updatedAt: Date;
            deletedAt: Date | null;
            createdBy: string | null;
            updatedBy: string | null;
            numero: string;
            municipioId: string | null;
            observacoes: string | null;
            dreId: string;
            fornecedorId: string;
            programacaoId: string;
            unidadeEscolarId: string;
            dataEntrega: Date;
            numeroDocumento: string | null;
            conferidaEm: Date | null;
            conferidaPor: string | null;
            aceitaEm: Date | null;
            aceitaPor: string | null;
        };
    } & {
        id: string;
        status: import(".prisma/client").$Enums.StatusOcorrenciaEntrega;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
        createdBy: string | null;
        updatedBy: string | null;
        descricao: string;
        responsavelId: string | null;
        tipo: import(".prisma/client").$Enums.TipoOcorrenciaEntrega;
        dataResolucao: Date | null;
        entregaId: string;
        dataOcorrencia: Date;
        evidencias: string | null;
        tratativa: string | null;
        resolvidaPor: string | null;
        entregaItemId: string | null;
    }>;
    tratar(id: string, dto: TratarOcorrenciaDto, req: any): Promise<{
        entregaItem: ({
            programacaoItem: {
                contratoItem: {
                    produto: string;
                };
            } & {
                id: string;
                createdAt: Date;
                updatedAt: Date;
                deletedAt: Date | null;
                createdBy: string | null;
                updatedBy: string | null;
                produto: string;
                quantidadeReservada: import("@prisma/client/runtime/library").Decimal;
                programacaoId: string;
                contratoItemId: string;
                unidadeMedida: string | null;
                quantidadeProgramada: import("@prisma/client/runtime/library").Decimal;
                valorUnitarioContratual: import("@prisma/client/runtime/library").Decimal;
                valorTotalPrevisto: import("@prisma/client/runtime/library").Decimal;
            };
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            deletedAt: Date | null;
            createdBy: string | null;
            updatedBy: string | null;
            observacoes: string | null;
            entregaId: string;
            programacaoItemId: string;
            quantidadeInformada: import("@prisma/client/runtime/library").Decimal;
            quantidadeAceita: import("@prisma/client/runtime/library").Decimal;
            quantidadeRejeitada: import("@prisma/client/runtime/library").Decimal;
            motivoRejeicao: string | null;
        }) | null;
        entrega: {
            fornecedor: {
                nome: string;
            };
            unidadeEscolar: {
                nome: string;
            };
        } & {
            id: string;
            status: import(".prisma/client").$Enums.StatusEntrega;
            createdAt: Date;
            updatedAt: Date;
            deletedAt: Date | null;
            createdBy: string | null;
            updatedBy: string | null;
            numero: string;
            municipioId: string | null;
            observacoes: string | null;
            dreId: string;
            fornecedorId: string;
            programacaoId: string;
            unidadeEscolarId: string;
            dataEntrega: Date;
            numeroDocumento: string | null;
            conferidaEm: Date | null;
            conferidaPor: string | null;
            aceitaEm: Date | null;
            aceitaPor: string | null;
        };
    } & {
        id: string;
        status: import(".prisma/client").$Enums.StatusOcorrenciaEntrega;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
        createdBy: string | null;
        updatedBy: string | null;
        descricao: string;
        responsavelId: string | null;
        tipo: import(".prisma/client").$Enums.TipoOcorrenciaEntrega;
        dataResolucao: Date | null;
        entregaId: string;
        dataOcorrencia: Date;
        evidencias: string | null;
        tratativa: string | null;
        resolvidaPor: string | null;
        entregaItemId: string | null;
    }>;
    transicionar(id: string, dto: TransicaoOcorrenciaDto, req: any): Promise<{
        entregaItem: ({
            programacaoItem: {
                contratoItem: {
                    produto: string;
                };
            } & {
                id: string;
                createdAt: Date;
                updatedAt: Date;
                deletedAt: Date | null;
                createdBy: string | null;
                updatedBy: string | null;
                produto: string;
                quantidadeReservada: import("@prisma/client/runtime/library").Decimal;
                programacaoId: string;
                contratoItemId: string;
                unidadeMedida: string | null;
                quantidadeProgramada: import("@prisma/client/runtime/library").Decimal;
                valorUnitarioContratual: import("@prisma/client/runtime/library").Decimal;
                valorTotalPrevisto: import("@prisma/client/runtime/library").Decimal;
            };
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            deletedAt: Date | null;
            createdBy: string | null;
            updatedBy: string | null;
            observacoes: string | null;
            entregaId: string;
            programacaoItemId: string;
            quantidadeInformada: import("@prisma/client/runtime/library").Decimal;
            quantidadeAceita: import("@prisma/client/runtime/library").Decimal;
            quantidadeRejeitada: import("@prisma/client/runtime/library").Decimal;
            motivoRejeicao: string | null;
        }) | null;
        entrega: {
            fornecedor: {
                nome: string;
            };
            unidadeEscolar: {
                nome: string;
            };
        } & {
            id: string;
            status: import(".prisma/client").$Enums.StatusEntrega;
            createdAt: Date;
            updatedAt: Date;
            deletedAt: Date | null;
            createdBy: string | null;
            updatedBy: string | null;
            numero: string;
            municipioId: string | null;
            observacoes: string | null;
            dreId: string;
            fornecedorId: string;
            programacaoId: string;
            unidadeEscolarId: string;
            dataEntrega: Date;
            numeroDocumento: string | null;
            conferidaEm: Date | null;
            conferidaPor: string | null;
            aceitaEm: Date | null;
            aceitaPor: string | null;
        };
    } & {
        id: string;
        status: import(".prisma/client").$Enums.StatusOcorrenciaEntrega;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
        createdBy: string | null;
        updatedBy: string | null;
        descricao: string;
        responsavelId: string | null;
        tipo: import(".prisma/client").$Enums.TipoOcorrenciaEntrega;
        dataResolucao: Date | null;
        entregaId: string;
        dataOcorrencia: Date;
        evidencias: string | null;
        tratativa: string | null;
        resolvidaPor: string | null;
        entregaItemId: string | null;
    }>;
}
