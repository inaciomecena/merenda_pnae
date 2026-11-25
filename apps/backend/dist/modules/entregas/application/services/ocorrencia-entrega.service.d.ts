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
                quantidadeReservada: Prisma.Decimal;
                programacaoId: string;
                contratoItemId: string;
                unidadeMedida: string | null;
                quantidadeProgramada: Prisma.Decimal;
                valorUnitarioContratual: Prisma.Decimal;
                valorTotalPrevisto: Prisma.Decimal;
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
            quantidadeInformada: Prisma.Decimal;
            quantidadeAceita: Prisma.Decimal;
            quantidadeRejeitada: Prisma.Decimal;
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
    findById(id: string, user?: AuthenticatedUser): Promise<{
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
                quantidadeReservada: Prisma.Decimal;
                programacaoId: string;
                contratoItemId: string;
                unidadeMedida: string | null;
                quantidadeProgramada: Prisma.Decimal;
                valorUnitarioContratual: Prisma.Decimal;
                valorTotalPrevisto: Prisma.Decimal;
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
            quantidadeInformada: Prisma.Decimal;
            quantidadeAceita: Prisma.Decimal;
            quantidadeRejeitada: Prisma.Decimal;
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
    findAll(filters: {
        entregaId?: string;
        tipo?: string;
        status?: string;
    }, user?: AuthenticatedUser): Promise<({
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
                quantidadeReservada: Prisma.Decimal;
                programacaoId: string;
                contratoItemId: string;
                unidadeMedida: string | null;
                quantidadeProgramada: Prisma.Decimal;
                valorUnitarioContratual: Prisma.Decimal;
                valorTotalPrevisto: Prisma.Decimal;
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
            quantidadeInformada: Prisma.Decimal;
            quantidadeAceita: Prisma.Decimal;
            quantidadeRejeitada: Prisma.Decimal;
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
    tratar(id: string, dto: TratarOcorrenciaDto, userId: string, userRole: string): Promise<{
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
                quantidadeReservada: Prisma.Decimal;
                programacaoId: string;
                contratoItemId: string;
                unidadeMedida: string | null;
                quantidadeProgramada: Prisma.Decimal;
                valorUnitarioContratual: Prisma.Decimal;
                valorTotalPrevisto: Prisma.Decimal;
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
            quantidadeInformada: Prisma.Decimal;
            quantidadeAceita: Prisma.Decimal;
            quantidadeRejeitada: Prisma.Decimal;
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
    transicionar(id: string, para: StatusOcorrencia, tratativa: string | undefined, userId: string, userRole: string): Promise<{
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
                quantidadeReservada: Prisma.Decimal;
                programacaoId: string;
                contratoItemId: string;
                unidadeMedida: string | null;
                quantidadeProgramada: Prisma.Decimal;
                valorUnitarioContratual: Prisma.Decimal;
                valorTotalPrevisto: Prisma.Decimal;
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
            quantidadeInformada: Prisma.Decimal;
            quantidadeAceita: Prisma.Decimal;
            quantidadeRejeitada: Prisma.Decimal;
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
    private validarAcessoInstitucional;
}
