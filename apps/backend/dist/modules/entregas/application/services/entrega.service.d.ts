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
        dre: {
            id: string;
            nome: string;
            codigo: string | null;
        };
        documentos: {
            id: string;
            versao: number;
            createdAt: Date;
            createdBy: string | null;
            tipo: import(".prisma/client").$Enums.TipoDocumentoEntrega;
            titulo: string;
            arquivoPath: string | null;
            arquivoNome: string | null;
            mimeType: string | null;
            tamanhoBytes: number | null;
            hashSha256: string | null;
            entregaId: string;
            formalizado: boolean;
            assinaturaDigital: boolean;
            origemAssinatura: import(".prisma/client").$Enums.OrigemAssinaturaEntrega | null;
            geradoEm: Date | null;
            geradoPor: string | null;
            observacao: string | null;
        }[];
        municipio: {
            id: string;
            nome: string;
            uf: string;
        } | null;
        itens: ({
            programacaoItem: {
                contratoItem: {
                    produto: string;
                    unidade: string | null;
                    valorUnitario: Prisma.Decimal;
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
        })[];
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
            contratoId: string;
            numero: string;
            id: string;
            dreId: string;
            observacoes: string | null;
            status: import(".prisma/client").$Enums.StatusProgramacaoEntrega;
            versao: number;
            createdAt: Date;
            updatedAt: Date;
            createdBy: string | null;
            updatedBy: string | null;
            deletedAt: Date | null;
            municipioId: string | null;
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
        }[];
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
    }>;
    findById(id: string, user?: AuthenticatedUser): Promise<{
        dre: {
            id: string;
            nome: string;
            codigo: string | null;
        };
        documentos: {
            id: string;
            versao: number;
            createdAt: Date;
            createdBy: string | null;
            tipo: import(".prisma/client").$Enums.TipoDocumentoEntrega;
            titulo: string;
            arquivoPath: string | null;
            arquivoNome: string | null;
            mimeType: string | null;
            tamanhoBytes: number | null;
            hashSha256: string | null;
            entregaId: string;
            formalizado: boolean;
            assinaturaDigital: boolean;
            origemAssinatura: import(".prisma/client").$Enums.OrigemAssinaturaEntrega | null;
            geradoEm: Date | null;
            geradoPor: string | null;
            observacao: string | null;
        }[];
        municipio: {
            id: string;
            nome: string;
            uf: string;
        } | null;
        itens: ({
            programacaoItem: {
                contratoItem: {
                    produto: string;
                    unidade: string | null;
                    valorUnitario: Prisma.Decimal;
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
        })[];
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
            contratoId: string;
            numero: string;
            id: string;
            dreId: string;
            observacoes: string | null;
            status: import(".prisma/client").$Enums.StatusProgramacaoEntrega;
            versao: number;
            createdAt: Date;
            updatedAt: Date;
            createdBy: string | null;
            updatedBy: string | null;
            deletedAt: Date | null;
            municipioId: string | null;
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
        }[];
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
            dre: {
                nome: string;
            };
            documentos: {
                id: string;
                versao: number;
                tipo: import(".prisma/client").$Enums.TipoDocumentoEntrega;
                titulo: string;
                assinaturaDigital: boolean;
            }[];
            itens: {
                id: string;
                quantidadeAceita: Prisma.Decimal;
                quantidadeInformada: Prisma.Decimal;
                quantidadeRejeitada: Prisma.Decimal;
                programacaoItem: {
                    produto: string;
                };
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
                tipo: import(".prisma/client").$Enums.TipoOcorrenciaEntrega;
                descricao: string;
            }[];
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
        })[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
    transicionar(id: string, para: StatusEntrega, motivo: string | undefined, userId: string, userRole: string): Promise<{
        dre: {
            id: string;
            nome: string;
            codigo: string | null;
        };
        documentos: {
            id: string;
            versao: number;
            createdAt: Date;
            createdBy: string | null;
            tipo: import(".prisma/client").$Enums.TipoDocumentoEntrega;
            titulo: string;
            arquivoPath: string | null;
            arquivoNome: string | null;
            mimeType: string | null;
            tamanhoBytes: number | null;
            hashSha256: string | null;
            entregaId: string;
            formalizado: boolean;
            assinaturaDigital: boolean;
            origemAssinatura: import(".prisma/client").$Enums.OrigemAssinaturaEntrega | null;
            geradoEm: Date | null;
            geradoPor: string | null;
            observacao: string | null;
        }[];
        municipio: {
            id: string;
            nome: string;
            uf: string;
        } | null;
        itens: ({
            programacaoItem: {
                contratoItem: {
                    produto: string;
                    unidade: string | null;
                    valorUnitario: Prisma.Decimal;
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
        })[];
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
            contratoId: string;
            numero: string;
            id: string;
            dreId: string;
            observacoes: string | null;
            status: import(".prisma/client").$Enums.StatusProgramacaoEntrega;
            versao: number;
            createdAt: Date;
            updatedAt: Date;
            createdBy: string | null;
            updatedBy: string | null;
            deletedAt: Date | null;
            municipioId: string | null;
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
        }[];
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
    }>;
    conferir(id: string, idempotencyKey: string | undefined, userId: string, userRole: string): Promise<any>;
    aceitar(id: string, idempotencyKey: string | undefined, userId: string, userRole: string): Promise<any>;
    estornar(id: string, motivo: string, user: AuthenticatedUser): Promise<{
        dre: {
            id: string;
            nome: string;
            codigo: string | null;
        };
        documentos: {
            id: string;
            versao: number;
            createdAt: Date;
            createdBy: string | null;
            tipo: import(".prisma/client").$Enums.TipoDocumentoEntrega;
            titulo: string;
            arquivoPath: string | null;
            arquivoNome: string | null;
            mimeType: string | null;
            tamanhoBytes: number | null;
            hashSha256: string | null;
            entregaId: string;
            formalizado: boolean;
            assinaturaDigital: boolean;
            origemAssinatura: import(".prisma/client").$Enums.OrigemAssinaturaEntrega | null;
            geradoEm: Date | null;
            geradoPor: string | null;
            observacao: string | null;
        }[];
        municipio: {
            id: string;
            nome: string;
            uf: string;
        } | null;
        itens: ({
            programacaoItem: {
                contratoItem: {
                    produto: string;
                    unidade: string | null;
                    valorUnitario: Prisma.Decimal;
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
        })[];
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
            contratoId: string;
            numero: string;
            id: string;
            dreId: string;
            observacoes: string | null;
            status: import(".prisma/client").$Enums.StatusProgramacaoEntrega;
            versao: number;
            createdAt: Date;
            updatedAt: Date;
            createdBy: string | null;
            updatedBy: string | null;
            deletedAt: Date | null;
            municipioId: string | null;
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
        }[];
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
    }>;
    private gerarNumeroSequencial;
    private validarAcessoInstitucional;
}
