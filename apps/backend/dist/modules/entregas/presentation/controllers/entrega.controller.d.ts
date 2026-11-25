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
                    valorUnitario: import("@prisma/client/runtime/library").Decimal;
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
    findAll(programacaoId?: string, fornecedorId?: string, unidadeEscolarId?: string, dreId?: string, municipioId?: string, status?: string, dataInicio?: string, dataFim?: string, page?: string, limit?: string, req?: any): Promise<{
        items: ({
            itens: {
                id: string;
                quantidadeInformada: import("@prisma/client/runtime/library").Decimal;
                quantidadeAceita: import("@prisma/client/runtime/library").Decimal;
                quantidadeRejeitada: import("@prisma/client/runtime/library").Decimal;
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
    findById(id: string, req: any): Promise<{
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
                    valorUnitario: import("@prisma/client/runtime/library").Decimal;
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
    conferir(id: string, dto: ConferirEntregaDto, req: any): Promise<any>;
    aceitar(id: string, dto: AceitarEntregaDto, req: any): Promise<any>;
    estornar(id: string, dto: EstornarEntregaDto, req: any): Promise<{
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
                    valorUnitario: import("@prisma/client/runtime/library").Decimal;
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
    transicionar(id: string, dto: TransicaoEntregaDto, req: any): Promise<{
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
                    valorUnitario: import("@prisma/client/runtime/library").Decimal;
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
}
