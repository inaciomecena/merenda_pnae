import { PrismaService } from '../../../../infrastructure/prisma/prisma.service';
import { AuditService } from '../../../audit/application/services/audit.service';
import { Prisma } from '@prisma/client';
import { StatusEntrega } from '../domain/entrega-estado';
import { CreateEntregaDto } from '../../presentation/dto/entrega.dto';
import { AuthenticatedUser } from '../../../../common/auth/user-scope';
import { EntregaAcessoService } from './entrega-acesso.service';
export declare class EntregaService {
    private readonly prisma;
    private readonly audit;
    private readonly acesso;
    constructor(prisma: PrismaService, audit: AuditService, acesso: EntregaAcessoService);
    create(dto: CreateEntregaDto, userId: string, userRole: string): Promise<{
        municipio: {
            id: string;
            nome: string;
            uf: string;
        } | null;
        itens: ({
            programacaoItem: {
                contratoItem: {
                    unidade: string | null;
                    produto: string;
                    valorUnitario: Prisma.Decimal;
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
        })[];
        dre: {
            id: string;
            nome: string;
            codigo: string | null;
        };
        documentos: {
            id: string;
            arquivoNome: string | null;
            createdAt: Date;
            createdBy: string | null;
            titulo: string;
            versao: number;
            tipo: import(".prisma/client").$Enums.TipoDocumentoEntrega;
            observacao: string | null;
            geradoEm: Date | null;
            geradoPor: string | null;
            arquivoPath: string | null;
            mimeType: string | null;
            tamanhoBytes: number | null;
            hashSha256: string | null;
            entregaId: string;
            formalizado: boolean;
            assinaturaDigital: boolean;
            origemAssinatura: import(".prisma/client").$Enums.OrigemAssinaturaEntrega | null;
        }[];
        fornecedor: {
            id: string;
            nome: string;
            cpfCnpj: string | null;
        };
        programacao: {
            contrato: {
                numero: string;
                exercicio: number;
            };
        } & {
            id: string;
            status: import(".prisma/client").$Enums.StatusProgramacaoEntrega;
            createdAt: Date;
            updatedAt: Date;
            deletedAt: Date | null;
            createdBy: string | null;
            updatedBy: string | null;
            numero: string;
            municipioId: string | null;
            observacoes: string | null;
            dreId: string;
            versao: number;
            contratoId: string;
            fornecedorId: string;
            unidadeEscolarId: string;
            dataPrevista: Date;
            periodoEntrega: string | null;
            confirmadaEm: Date | null;
            confirmadaPor: string | null;
            canceladaEm: Date | null;
            canceladaPor: string | null;
            motivoCancelamento: string | null;
        };
        unidadeEscolar: {
            id: string;
            nome: string;
            codigo: string | null;
        };
        ocorrencias: {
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
        }[];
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
    }>;
    findById(id: string, user?: AuthenticatedUser): Promise<{
        municipio: {
            id: string;
            nome: string;
            uf: string;
        } | null;
        itens: ({
            programacaoItem: {
                contratoItem: {
                    unidade: string | null;
                    produto: string;
                    valorUnitario: Prisma.Decimal;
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
        })[];
        dre: {
            id: string;
            nome: string;
            codigo: string | null;
        };
        documentos: {
            id: string;
            arquivoNome: string | null;
            createdAt: Date;
            createdBy: string | null;
            titulo: string;
            versao: number;
            tipo: import(".prisma/client").$Enums.TipoDocumentoEntrega;
            observacao: string | null;
            geradoEm: Date | null;
            geradoPor: string | null;
            arquivoPath: string | null;
            mimeType: string | null;
            tamanhoBytes: number | null;
            hashSha256: string | null;
            entregaId: string;
            formalizado: boolean;
            assinaturaDigital: boolean;
            origemAssinatura: import(".prisma/client").$Enums.OrigemAssinaturaEntrega | null;
        }[];
        fornecedor: {
            id: string;
            nome: string;
            cpfCnpj: string | null;
        };
        programacao: {
            contrato: {
                numero: string;
                exercicio: number;
            };
        } & {
            id: string;
            status: import(".prisma/client").$Enums.StatusProgramacaoEntrega;
            createdAt: Date;
            updatedAt: Date;
            deletedAt: Date | null;
            createdBy: string | null;
            updatedBy: string | null;
            numero: string;
            municipioId: string | null;
            observacoes: string | null;
            dreId: string;
            versao: number;
            contratoId: string;
            fornecedorId: string;
            unidadeEscolarId: string;
            dataPrevista: Date;
            periodoEntrega: string | null;
            confirmadaEm: Date | null;
            confirmadaPor: string | null;
            canceladaEm: Date | null;
            canceladaPor: string | null;
            motivoCancelamento: string | null;
        };
        unidadeEscolar: {
            id: string;
            nome: string;
            codigo: string | null;
        };
        ocorrencias: {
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
        }[];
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
    }>;
    findAll(filters: {
        programacaoId?: string;
        fornecedorId?: string;
        unidadeEscolarId?: string;
        dreId?: string;
        municipioId?: string;
        status?: string;
        dataInicio?: string;
        dataFim?: string;
        page?: string;
        limit?: string;
    }, user?: AuthenticatedUser): Promise<{
        items: ({
            itens: {
                id: string;
                quantidadeInformada: Prisma.Decimal;
                quantidadeAceita: Prisma.Decimal;
                quantidadeRejeitada: Prisma.Decimal;
                programacaoItem: {
                    produto: string;
                };
            }[];
            dre: {
                nome: string;
            };
            documentos: {
                id: string;
                titulo: string;
                versao: number;
                tipo: import(".prisma/client").$Enums.TipoDocumentoEntrega;
                assinaturaDigital: boolean;
            }[];
            fornecedor: {
                nome: string;
            };
            programacao: {
                numero: string;
                contrato: {
                    numero: string;
                    exercicio: number;
                };
            };
            unidadeEscolar: {
                nome: string;
            };
            ocorrencias: {
                id: string;
                status: import(".prisma/client").$Enums.StatusOcorrenciaEntrega;
                descricao: string;
                tipo: import(".prisma/client").$Enums.TipoOcorrenciaEntrega;
            }[];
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
        })[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
    transicionar(id: string, para: StatusEntrega, motivo: string | undefined, userId: string, userRole: string): Promise<{
        municipio: {
            id: string;
            nome: string;
            uf: string;
        } | null;
        itens: ({
            programacaoItem: {
                contratoItem: {
                    unidade: string | null;
                    produto: string;
                    valorUnitario: Prisma.Decimal;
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
        })[];
        dre: {
            id: string;
            nome: string;
            codigo: string | null;
        };
        documentos: {
            id: string;
            arquivoNome: string | null;
            createdAt: Date;
            createdBy: string | null;
            titulo: string;
            versao: number;
            tipo: import(".prisma/client").$Enums.TipoDocumentoEntrega;
            observacao: string | null;
            geradoEm: Date | null;
            geradoPor: string | null;
            arquivoPath: string | null;
            mimeType: string | null;
            tamanhoBytes: number | null;
            hashSha256: string | null;
            entregaId: string;
            formalizado: boolean;
            assinaturaDigital: boolean;
            origemAssinatura: import(".prisma/client").$Enums.OrigemAssinaturaEntrega | null;
        }[];
        fornecedor: {
            id: string;
            nome: string;
            cpfCnpj: string | null;
        };
        programacao: {
            contrato: {
                numero: string;
                exercicio: number;
            };
        } & {
            id: string;
            status: import(".prisma/client").$Enums.StatusProgramacaoEntrega;
            createdAt: Date;
            updatedAt: Date;
            deletedAt: Date | null;
            createdBy: string | null;
            updatedBy: string | null;
            numero: string;
            municipioId: string | null;
            observacoes: string | null;
            dreId: string;
            versao: number;
            contratoId: string;
            fornecedorId: string;
            unidadeEscolarId: string;
            dataPrevista: Date;
            periodoEntrega: string | null;
            confirmadaEm: Date | null;
            confirmadaPor: string | null;
            canceladaEm: Date | null;
            canceladaPor: string | null;
            motivoCancelamento: string | null;
        };
        unidadeEscolar: {
            id: string;
            nome: string;
            codigo: string | null;
        };
        ocorrencias: {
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
        }[];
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
    }>;
    conferir(id: string, idempotencyKey: string | undefined, userId: string, userRole: string): Promise<any>;
    aceitar(id: string, idempotencyKey: string | undefined, userId: string, userRole: string): Promise<any>;
    estornar(id: string, motivo: string, user: AuthenticatedUser): Promise<{
        municipio: {
            id: string;
            nome: string;
            uf: string;
        } | null;
        itens: ({
            programacaoItem: {
                contratoItem: {
                    unidade: string | null;
                    produto: string;
                    valorUnitario: Prisma.Decimal;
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
        })[];
        dre: {
            id: string;
            nome: string;
            codigo: string | null;
        };
        documentos: {
            id: string;
            arquivoNome: string | null;
            createdAt: Date;
            createdBy: string | null;
            titulo: string;
            versao: number;
            tipo: import(".prisma/client").$Enums.TipoDocumentoEntrega;
            observacao: string | null;
            geradoEm: Date | null;
            geradoPor: string | null;
            arquivoPath: string | null;
            mimeType: string | null;
            tamanhoBytes: number | null;
            hashSha256: string | null;
            entregaId: string;
            formalizado: boolean;
            assinaturaDigital: boolean;
            origemAssinatura: import(".prisma/client").$Enums.OrigemAssinaturaEntrega | null;
        }[];
        fornecedor: {
            id: string;
            nome: string;
            cpfCnpj: string | null;
        };
        programacao: {
            contrato: {
                numero: string;
                exercicio: number;
            };
        } & {
            id: string;
            status: import(".prisma/client").$Enums.StatusProgramacaoEntrega;
            createdAt: Date;
            updatedAt: Date;
            deletedAt: Date | null;
            createdBy: string | null;
            updatedBy: string | null;
            numero: string;
            municipioId: string | null;
            observacoes: string | null;
            dreId: string;
            versao: number;
            contratoId: string;
            fornecedorId: string;
            unidadeEscolarId: string;
            dataPrevista: Date;
            periodoEntrega: string | null;
            confirmadaEm: Date | null;
            confirmadaPor: string | null;
            canceladaEm: Date | null;
            canceladaPor: string | null;
            motivoCancelamento: string | null;
        };
        unidadeEscolar: {
            id: string;
            nome: string;
            codigo: string | null;
        };
        ocorrencias: {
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
        }[];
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
    }>;
    private gerarNumeroSequencial;
    private validarAcessoInstitucional;
}
