import type { Response } from 'express';
import { EntregaDocumentoService } from '../../application/services/entrega-documento.service';
import { EntregaService } from '../../application/services/entrega.service';
import { CreateEntregaDto, ConferirEntregaDto, AceitarEntregaDto, TransicaoEntregaDto, AnexoEntregaDto, EstornarEntregaDto } from '../dto/entrega.dto';
export declare class EntregaController {
    private readonly service;
    private readonly documentos;
    constructor(service: EntregaService, documentos: EntregaDocumentoService);
    gerarTermo(id: string, req: any): Promise<{
        id: string;
        tipo: "OUTRO" | "COMPROVANTE_ENTREGA" | "NOTA_FISCAL" | "RECIBO" | "TERMO_RECEBIMENTO" | "EVIDENCIA_FOTOGRAFICA";
        versao: number;
        titulo: string;
        hashSha256: string | null;
        assinaturaDigital: boolean;
        origemAssinatura: "EXTERNA_DOCUMENTAL" | null;
    }>;
    anexar(id: string, arquivo: Express.Multer.File, dto: AnexoEntregaDto, req: any): Promise<{
        id: string;
        tipo: "OUTRO" | "COMPROVANTE_ENTREGA" | "NOTA_FISCAL" | "RECIBO" | "TERMO_RECEBIMENTO" | "EVIDENCIA_FOTOGRAFICA";
        versao: number;
        titulo: string;
        hashSha256: string | null;
        assinaturaDigital: boolean;
        origemAssinatura: "EXTERNA_DOCUMENTAL" | null;
    }>;
    arquivo(id: string, documentoId: string, req: any, res: Response): Promise<void>;
    create(dto: CreateEntregaDto, req: any): Promise<{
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
                    valorUnitario: import("@prisma/client/runtime/library").Decimal;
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
    findAll(programacaoId?: string, fornecedorId?: string, unidadeEscolarId?: string, dreId?: string, municipioId?: string, status?: string, dataInicio?: string, dataFim?: string, page?: string, limit?: string, req?: any): Promise<{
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
                quantidadeAceita: import("@prisma/client/runtime/library").Decimal;
                quantidadeInformada: import("@prisma/client/runtime/library").Decimal;
                quantidadeRejeitada: import("@prisma/client/runtime/library").Decimal;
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
    findById(id: string, req: any): Promise<{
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
                    valorUnitario: import("@prisma/client/runtime/library").Decimal;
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
    conferir(id: string, dto: ConferirEntregaDto, req: any): Promise<any>;
    aceitar(id: string, dto: AceitarEntregaDto, req: any): Promise<any>;
    estornar(id: string, dto: EstornarEntregaDto, req: any): Promise<{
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
                    valorUnitario: import("@prisma/client/runtime/library").Decimal;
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
    transicionar(id: string, dto: TransicaoEntregaDto, req: any): Promise<{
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
                    valorUnitario: import("@prisma/client/runtime/library").Decimal;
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
}
