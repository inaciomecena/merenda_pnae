import { PrismaService } from '../../../../infrastructure/prisma/prisma.service';
import { AuditService } from '../../../audit/application/services/audit.service';
import { Prisma } from '@prisma/client';
import { StatusOcorrencia } from '../domain/entrega-estado';
import { OcorrenciaEntregaDto, TratarOcorrenciaDto } from '../../presentation/dto/entrega.dto';
import { AuthenticatedUser } from '../../../../common/auth/user-scope';
import { EntregaAcessoService } from './entrega-acesso.service';
export declare class OcorrenciaEntregaService {
    private readonly prisma;
    private readonly audit;
    private readonly acesso;
    constructor(prisma: PrismaService, audit: AuditService, acesso: EntregaAcessoService);
    create(entregaId: string, dto: OcorrenciaEntregaDto, userId: string, userRole: string): Promise<{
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
                valorTotalPrevisto: Prisma.Decimal;
                quantidadeProgramada: Prisma.Decimal;
                valorUnitarioContratual: Prisma.Decimal;
                quantidadeReservada: Prisma.Decimal;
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
            quantidadeAceita: Prisma.Decimal;
            quantidadeInformada: Prisma.Decimal;
            quantidadeRejeitada: Prisma.Decimal;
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
    findById(id: string, user?: AuthenticatedUser): Promise<{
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
                valorTotalPrevisto: Prisma.Decimal;
                quantidadeProgramada: Prisma.Decimal;
                valorUnitarioContratual: Prisma.Decimal;
                quantidadeReservada: Prisma.Decimal;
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
            quantidadeAceita: Prisma.Decimal;
            quantidadeInformada: Prisma.Decimal;
            quantidadeRejeitada: Prisma.Decimal;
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
    findAll(filters: {
        entregaId?: string;
        tipo?: string;
        status?: string;
    }, user?: AuthenticatedUser): Promise<({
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
                valorTotalPrevisto: Prisma.Decimal;
                quantidadeProgramada: Prisma.Decimal;
                valorUnitarioContratual: Prisma.Decimal;
                quantidadeReservada: Prisma.Decimal;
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
            quantidadeAceita: Prisma.Decimal;
            quantidadeInformada: Prisma.Decimal;
            quantidadeRejeitada: Prisma.Decimal;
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
    tratar(id: string, dto: TratarOcorrenciaDto, userId: string, userRole: string): Promise<{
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
                valorTotalPrevisto: Prisma.Decimal;
                quantidadeProgramada: Prisma.Decimal;
                valorUnitarioContratual: Prisma.Decimal;
                quantidadeReservada: Prisma.Decimal;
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
            quantidadeAceita: Prisma.Decimal;
            quantidadeInformada: Prisma.Decimal;
            quantidadeRejeitada: Prisma.Decimal;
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
    transicionar(id: string, para: StatusOcorrencia, tratativa: string | undefined, userId: string, userRole: string): Promise<{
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
                valorTotalPrevisto: Prisma.Decimal;
                quantidadeProgramada: Prisma.Decimal;
                valorUnitarioContratual: Prisma.Decimal;
                quantidadeReservada: Prisma.Decimal;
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
            quantidadeAceita: Prisma.Decimal;
            quantidadeInformada: Prisma.Decimal;
            quantidadeRejeitada: Prisma.Decimal;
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
    private validarAcessoInstitucional;
}
