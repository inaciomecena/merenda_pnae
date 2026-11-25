import { ProgramacaoEntregaService } from '../../application/services/programacao-entrega.service';
import { CreateProgramacaoEntregaDto, UpdateProgramacaoEntregaDto, ConfirmarProgramacaoDto, CancelarProgramacaoDto, TransicaoProgramacaoDto } from '../dto/entrega.dto';
export declare class ProgramacaoEntregaController {
    private readonly service;
    constructor(service: ProgramacaoEntregaService);
    create(dto: CreateProgramacaoEntregaDto, req: any): Promise<{
        municipio: {
            id: string;
            nome: string;
            uf: string;
        } | null;
        itens: ({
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
        })[];
        dre: {
            id: string;
            nome: string;
            codigo: string | null;
        };
        entregas: {
            id: string;
            status: import(".prisma/client").$Enums.StatusEntrega;
            numero: string;
            dataEntrega: Date;
        }[];
        contrato: {
            status: import(".prisma/client").$Enums.StatusContrato;
            objeto: string | null;
            numero: string;
            exercicio: number;
        };
        fornecedor: {
            id: string;
            nome: string;
            cpfCnpj: string | null;
        };
        unidadeEscolar: {
            id: string;
            nome: string;
            codigo: string | null;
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
    }>;
    findAll(contratoId?: string, fornecedorId?: string, unidadeEscolarId?: string, dreId?: string, municipioId?: string, status?: string, dataInicio?: string, dataFim?: string, produto?: string, page?: string, limit?: string, req?: any): Promise<{
        items: ({
            itens: {
                produto: string;
                unidadeMedida: string | null;
                quantidadeProgramada: import("@prisma/client/runtime/library").Decimal;
            }[];
            dre: {
                nome: string;
            };
            contrato: {
                numero: string;
                exercicio: number;
            };
            fornecedor: {
                nome: string;
            };
            unidadeEscolar: {
                nome: string;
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
        })[];
        dre: {
            id: string;
            nome: string;
            codigo: string | null;
        };
        entregas: {
            id: string;
            status: import(".prisma/client").$Enums.StatusEntrega;
            numero: string;
            dataEntrega: Date;
        }[];
        contrato: {
            status: import(".prisma/client").$Enums.StatusContrato;
            objeto: string | null;
            numero: string;
            exercicio: number;
        };
        fornecedor: {
            id: string;
            nome: string;
            cpfCnpj: string | null;
        };
        unidadeEscolar: {
            id: string;
            nome: string;
            codigo: string | null;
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
    }>;
    calendario(mes: string, req: any): Promise<{
        items: {
            id: string;
            status: import(".prisma/client").$Enums.StatusProgramacaoEntrega;
            numero: string;
            fornecedor: {
                nome: string;
            };
            unidadeEscolar: {
                nome: string;
            };
            dataPrevista: Date;
        }[];
        total: number;
        truncado: boolean;
    }>;
    historico(id: string, req: any): Promise<{
        id: string;
        createdAt: Date;
        userId: string | null;
        action: string;
        oldValues: string | null;
        newValues: string | null;
    }[]>;
    update(id: string, dto: UpdateProgramacaoEntregaDto, req: any): Promise<{
        municipio: {
            id: string;
            nome: string;
            uf: string;
        } | null;
        itens: ({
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
        })[];
        dre: {
            id: string;
            nome: string;
            codigo: string | null;
        };
        entregas: {
            id: string;
            status: import(".prisma/client").$Enums.StatusEntrega;
            numero: string;
            dataEntrega: Date;
        }[];
        contrato: {
            status: import(".prisma/client").$Enums.StatusContrato;
            objeto: string | null;
            numero: string;
            exercicio: number;
        };
        fornecedor: {
            id: string;
            nome: string;
            cpfCnpj: string | null;
        };
        unidadeEscolar: {
            id: string;
            nome: string;
            codigo: string | null;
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
    }>;
    confirmar(id: string, dto: ConfirmarProgramacaoDto, req: any): Promise<any>;
    cancelar(id: string, dto: CancelarProgramacaoDto, req: any): Promise<{
        municipio: {
            id: string;
            nome: string;
            uf: string;
        } | null;
        itens: ({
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
        })[];
        dre: {
            id: string;
            nome: string;
            codigo: string | null;
        };
        entregas: {
            id: string;
            status: import(".prisma/client").$Enums.StatusEntrega;
            numero: string;
            dataEntrega: Date;
        }[];
        contrato: {
            status: import(".prisma/client").$Enums.StatusContrato;
            objeto: string | null;
            numero: string;
            exercicio: number;
        };
        fornecedor: {
            id: string;
            nome: string;
            cpfCnpj: string | null;
        };
        unidadeEscolar: {
            id: string;
            nome: string;
            codigo: string | null;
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
    }>;
    transicionar(id: string, dto: TransicaoProgramacaoDto, req: any): Promise<{
        municipio: {
            id: string;
            nome: string;
            uf: string;
        } | null;
        itens: ({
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
        })[];
        dre: {
            id: string;
            nome: string;
            codigo: string | null;
        };
        entregas: {
            id: string;
            status: import(".prisma/client").$Enums.StatusEntrega;
            numero: string;
            dataEntrega: Date;
        }[];
        contrato: {
            status: import(".prisma/client").$Enums.StatusContrato;
            objeto: string | null;
            numero: string;
            exercicio: number;
        };
        fornecedor: {
            id: string;
            nome: string;
            cpfCnpj: string | null;
        };
        unidadeEscolar: {
            id: string;
            nome: string;
            codigo: string | null;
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
    }>;
}
