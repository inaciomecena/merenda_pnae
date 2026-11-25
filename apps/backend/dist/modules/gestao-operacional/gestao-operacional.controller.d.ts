import { Request } from 'express';
import { GestaoOperacionalService } from './gestao-operacional.service';
import { ConfiguracaoInstitucionalDto, ParametroOperacionalDto, NotificacaoDto, ChecklistDto, ChecklistItemDto, ChecklistStatusDto } from './gestao-operacional.dto';
export declare class GestaoOperacionalController {
    private readonly service;
    constructor(service: GestaoOperacionalService);
    private user;
    dashboardRaiz(req: Request): Promise<{
        indicadores: {
            editaisEmElaboracao: any;
            editaisPublicados: any;
            chamadasAbertas: any;
            inscricoesPendentes: any;
            contratosEmRascunho: any;
            entregasPendentes: any;
            prestacoesContasPendentes: any;
        };
        escopo: "ADMIN" | "ESCOLA" | "EXTENSIONISTA" | "DRE" | "PRODUTOR" | "REPRESENTANTE";
        atualizadoEm: string;
    }>;
    dashboard(req: Request): Promise<{
        indicadores: {
            editaisEmElaboracao: any;
            editaisPublicados: any;
            chamadasAbertas: any;
            inscricoesPendentes: any;
            contratosEmRascunho: any;
            entregasPendentes: any;
            prestacoesContasPendentes: any;
        };
        escopo: "ADMIN" | "ESCOLA" | "EXTENSIONISTA" | "DRE" | "PRODUTOR" | "REPRESENTANTE";
        atualizadoEm: string;
    }>;
    pendencias(req: Request): Promise<{
        items: {
            id: string;
            tipo: string;
            origem: string;
            quantidade: any;
            prioridade: string;
            situacao: string;
            link: string;
        }[];
        total: number;
        geradaEm: string;
    }>;
    configuracoes(req: Request): Promise<{
        valor: any;
        id: string;
        origem: import(".prisma/client").$Enums.OrigemConfiguracao;
        createdAt: Date;
        updatedAt: Date;
        municipioId: string | null;
        escolaId: string | null;
        escopo: import(".prisma/client").$Enums.EscopoInstitucional;
        dreId: string | null;
        responsavelId: string | null;
        ativo: boolean;
        versao: number;
        chave: string;
        tipo: string;
        permiteSobrescrita: boolean;
        vigenteDesde: Date;
        vigenteAte: Date | null;
    }[]>;
    resolver(chave: string, dreId: string, escolaId: string, municipioId: string, req: Request): Promise<{
        chave: string;
        valor: any;
        origem: import(".prisma/client").$Enums.OrigemConfiguracao;
        escopo: import(".prisma/client").$Enums.EscopoInstitucional;
        versao: number;
        responsavelId: string | null;
    } | null>;
    criarConfiguracao(dto: ConfiguracaoInstitucionalDto, req: Request): Promise<{
        id: string;
        origem: import(".prisma/client").$Enums.OrigemConfiguracao;
        createdAt: Date;
        updatedAt: Date;
        municipioId: string | null;
        escolaId: string | null;
        escopo: import(".prisma/client").$Enums.EscopoInstitucional;
        dreId: string | null;
        responsavelId: string | null;
        ativo: boolean;
        versao: number;
        chave: string;
        valor: string;
        tipo: string;
        permiteSobrescrita: boolean;
        vigenteDesde: Date;
        vigenteAte: Date | null;
    }>;
    atualizarConfiguracao(dto: ConfiguracaoInstitucionalDto, req: Request): Promise<{
        id: string;
        origem: import(".prisma/client").$Enums.OrigemConfiguracao;
        createdAt: Date;
        updatedAt: Date;
        municipioId: string | null;
        escolaId: string | null;
        escopo: import(".prisma/client").$Enums.EscopoInstitucional;
        dreId: string | null;
        responsavelId: string | null;
        ativo: boolean;
        versao: number;
        chave: string;
        valor: string;
        tipo: string;
        permiteSobrescrita: boolean;
        vigenteDesde: Date;
        vigenteAte: Date | null;
    }>;
    parametros(req: Request): Promise<({
        versoes: {
            id: string;
            status: import(".prisma/client").$Enums.StatusParametroOperacional;
            createdAt: Date;
            municipioId: string | null;
            escolaId: string | null;
            escopo: import(".prisma/client").$Enums.EscopoInstitucional;
            dreId: string | null;
            responsavelId: string | null;
            versao: number;
            justificativa: string | null;
            valor: string;
            vigenteDesde: Date;
            vigenteAte: Date | null;
            fonteNormativa: string | null;
            parametroId: string;
        }[];
    } & {
        id: string;
        origem: import(".prisma/client").$Enums.OrigemConfiguracao;
        status: import(".prisma/client").$Enums.StatusParametroOperacional;
        createdAt: Date;
        updatedAt: Date;
        descricao: string;
        escopo: import(".prisma/client").$Enums.EscopoInstitucional;
        responsavelId: string | null;
        unidade: string | null;
        tipo: string;
        vigenteDesde: Date | null;
        vigenteAte: Date | null;
        codigo: string;
        fonteNormativa: string | null;
        permiteAlteracao: boolean;
        versaoAtual: number;
    })[]>;
    criarParametro(dto: ParametroOperacionalDto, req: Request): Promise<{
        versoes: {
            id: string;
            status: import(".prisma/client").$Enums.StatusParametroOperacional;
            createdAt: Date;
            municipioId: string | null;
            escolaId: string | null;
            escopo: import(".prisma/client").$Enums.EscopoInstitucional;
            dreId: string | null;
            responsavelId: string | null;
            versao: number;
            justificativa: string | null;
            valor: string;
            vigenteDesde: Date;
            vigenteAte: Date | null;
            fonteNormativa: string | null;
            parametroId: string;
        }[];
    } & {
        id: string;
        origem: import(".prisma/client").$Enums.OrigemConfiguracao;
        status: import(".prisma/client").$Enums.StatusParametroOperacional;
        createdAt: Date;
        updatedAt: Date;
        descricao: string;
        escopo: import(".prisma/client").$Enums.EscopoInstitucional;
        responsavelId: string | null;
        unidade: string | null;
        tipo: string;
        vigenteDesde: Date | null;
        vigenteAte: Date | null;
        codigo: string;
        fonteNormativa: string | null;
        permiteAlteracao: boolean;
        versaoAtual: number;
    }>;
    versionarParametro(id: string, dto: ParametroOperacionalDto, req: Request): Promise<{
        id: string;
        status: import(".prisma/client").$Enums.StatusParametroOperacional;
        createdAt: Date;
        municipioId: string | null;
        escolaId: string | null;
        escopo: import(".prisma/client").$Enums.EscopoInstitucional;
        dreId: string | null;
        responsavelId: string | null;
        versao: number;
        justificativa: string | null;
        valor: string;
        vigenteDesde: Date;
        vigenteAte: Date | null;
        fonteNormativa: string | null;
        parametroId: string;
    }>;
    notificacoes(page: string, limit: string, req: Request): Promise<{
        items: {
            id: string;
            origem: string | null;
            status: import(".prisma/client").$Enums.StatusNotificacaoInterna;
            titulo: string;
            municipioId: string | null;
            escolaId: string | null;
            escopo: import(".prisma/client").$Enums.EscopoInstitucional;
            dreId: string | null;
            tipo: string;
            userId: string;
            mensagem: string;
            referenciaTipo: string | null;
            referenciaId: string | null;
            link: string | null;
            dedupeKey: string;
            criadoEm: Date;
            lidaEm: Date | null;
        }[];
        total: number;
        unread: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
    criarNotificacao(dto: NotificacaoDto, req: Request): Promise<{
        id: string;
        origem: string | null;
        status: import(".prisma/client").$Enums.StatusNotificacaoInterna;
        titulo: string;
        municipioId: string | null;
        escolaId: string | null;
        escopo: import(".prisma/client").$Enums.EscopoInstitucional;
        dreId: string | null;
        tipo: string;
        userId: string;
        mensagem: string;
        referenciaTipo: string | null;
        referenciaId: string | null;
        link: string | null;
        dedupeKey: string;
        criadoEm: Date;
        lidaEm: Date | null;
    }>;
    marcarLida(id: string, req: Request): Promise<{
        id: string;
        origem: string | null;
        status: import(".prisma/client").$Enums.StatusNotificacaoInterna;
        titulo: string;
        municipioId: string | null;
        escolaId: string | null;
        escopo: import(".prisma/client").$Enums.EscopoInstitucional;
        dreId: string | null;
        tipo: string;
        userId: string;
        mensagem: string;
        referenciaTipo: string | null;
        referenciaId: string | null;
        link: string | null;
        dedupeKey: string;
        criadoEm: Date;
        lidaEm: Date | null;
    }>;
    checklists(req: Request): Promise<({
        itens: {
            id: string;
            status: import(".prisma/client").$Enums.StatusItemChecklistImplantacao;
            titulo: string;
            responsavelId: string | null;
            codigo: string;
            observacao: string | null;
            atualizadoEm: Date;
            checklistId: string;
            evidencia: string | null;
            prazo: Date | null;
            pendencia: string | null;
        }[];
    } & {
        id: string;
        status: import(".prisma/client").$Enums.StatusChecklistImplantacao;
        municipioId: string | null;
        escolaId: string | null;
        escopo: import(".prisma/client").$Enums.EscopoInstitucional;
        dreId: string | null;
        responsavelId: string | null;
        nome: string;
        criadoEm: Date;
        observacao: string | null;
        atualizadoEm: Date;
    })[]>;
    criarChecklist(dto: ChecklistDto, req: Request): Promise<{
        itens: {
            id: string;
            status: import(".prisma/client").$Enums.StatusItemChecklistImplantacao;
            titulo: string;
            responsavelId: string | null;
            codigo: string;
            observacao: string | null;
            atualizadoEm: Date;
            checklistId: string;
            evidencia: string | null;
            prazo: Date | null;
            pendencia: string | null;
        }[];
    } & {
        id: string;
        status: import(".prisma/client").$Enums.StatusChecklistImplantacao;
        municipioId: string | null;
        escolaId: string | null;
        escopo: import(".prisma/client").$Enums.EscopoInstitucional;
        dreId: string | null;
        responsavelId: string | null;
        nome: string;
        criadoEm: Date;
        observacao: string | null;
        atualizadoEm: Date;
    }>;
    atualizarChecklist(id: string, dto: ChecklistStatusDto, req: Request): Promise<{
        itens: {
            id: string;
            status: import(".prisma/client").$Enums.StatusItemChecklistImplantacao;
            titulo: string;
            responsavelId: string | null;
            codigo: string;
            observacao: string | null;
            atualizadoEm: Date;
            checklistId: string;
            evidencia: string | null;
            prazo: Date | null;
            pendencia: string | null;
        }[];
    } & {
        id: string;
        status: import(".prisma/client").$Enums.StatusChecklistImplantacao;
        municipioId: string | null;
        escolaId: string | null;
        escopo: import(".prisma/client").$Enums.EscopoInstitucional;
        dreId: string | null;
        responsavelId: string | null;
        nome: string;
        criadoEm: Date;
        observacao: string | null;
        atualizadoEm: Date;
    }>;
    itemChecklist(id: string, dto: ChecklistItemDto, req: Request): Promise<{
        id: string;
        status: import(".prisma/client").$Enums.StatusItemChecklistImplantacao;
        titulo: string;
        responsavelId: string | null;
        codigo: string;
        observacao: string | null;
        atualizadoEm: Date;
        checklistId: string;
        evidencia: string | null;
        prazo: Date | null;
        pendencia: string | null;
    }>;
    relatorioChecklist(id: string, req: Request): Promise<{
        checklist: {
            id: string;
            nome: string;
            status: import(".prisma/client").$Enums.StatusChecklistImplantacao;
        };
        concluidos: number;
        pendentes: {
            id: string;
            status: import(".prisma/client").$Enums.StatusItemChecklistImplantacao;
            titulo: string;
            responsavelId: string | null;
            codigo: string;
            observacao: string | null;
            atualizadoEm: Date;
            checklistId: string;
            evidencia: string | null;
            prazo: Date | null;
            pendencia: string | null;
        }[];
        bloqueios: {
            id: string;
            status: import(".prisma/client").$Enums.StatusItemChecklistImplantacao;
            titulo: string;
            responsavelId: string | null;
            codigo: string;
            observacao: string | null;
            atualizadoEm: Date;
            checklistId: string;
            evidencia: string | null;
            prazo: Date | null;
            pendencia: string | null;
        }[];
        situacaoGeral: string;
        observacao: string;
    }>;
}
export declare class MonitoramentoController {
    private readonly service;
    constructor(service: GestaoOperacionalService);
    diagnostico(req: Request): Promise<{
        status: string;
        checks: any[];
        indicadores: {
            usuariosAtivos: number;
            configuracoesAtivas: number;
            itensCriticosPendentes: number;
        };
        verificadoEm: string;
    }>;
}
