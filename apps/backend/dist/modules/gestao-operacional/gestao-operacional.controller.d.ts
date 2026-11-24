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
        escopo: "DRE" | "ADMIN" | "ESCOLA" | "EXTENSIONISTA" | "PRODUTOR" | "REPRESENTANTE";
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
        escopo: "DRE" | "ADMIN" | "ESCOLA" | "EXTENSIONISTA" | "PRODUTOR" | "REPRESENTANTE";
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
        dreId: string | null;
        escolaId: string | null;
        versao: number;
        createdAt: Date;
        updatedAt: Date;
        ativo: boolean;
        municipioId: string | null;
        tipo: string;
        responsavelId: string | null;
        chave: string;
        escopo: import(".prisma/client").$Enums.EscopoInstitucional;
        origem: import(".prisma/client").$Enums.OrigemConfiguracao;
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
        dreId: string | null;
        escolaId: string | null;
        versao: number;
        createdAt: Date;
        updatedAt: Date;
        ativo: boolean;
        municipioId: string | null;
        tipo: string;
        responsavelId: string | null;
        chave: string;
        escopo: import(".prisma/client").$Enums.EscopoInstitucional;
        origem: import(".prisma/client").$Enums.OrigemConfiguracao;
        valor: string;
        permiteSobrescrita: boolean;
        vigenteDesde: Date;
        vigenteAte: Date | null;
    }>;
    atualizarConfiguracao(dto: ConfiguracaoInstitucionalDto, req: Request): Promise<{
        id: string;
        dreId: string | null;
        escolaId: string | null;
        versao: number;
        createdAt: Date;
        updatedAt: Date;
        ativo: boolean;
        municipioId: string | null;
        tipo: string;
        responsavelId: string | null;
        chave: string;
        escopo: import(".prisma/client").$Enums.EscopoInstitucional;
        origem: import(".prisma/client").$Enums.OrigemConfiguracao;
        valor: string;
        permiteSobrescrita: boolean;
        vigenteDesde: Date;
        vigenteAte: Date | null;
    }>;
    parametros(req: Request): Promise<({
        versoes: {
            id: string;
            dreId: string | null;
            escolaId: string | null;
            status: import(".prisma/client").$Enums.StatusParametroOperacional;
            versao: number;
            justificativa: string | null;
            createdAt: Date;
            municipioId: string | null;
            responsavelId: string | null;
            escopo: import(".prisma/client").$Enums.EscopoInstitucional;
            valor: string;
            vigenteDesde: Date;
            vigenteAte: Date | null;
            fonteNormativa: string | null;
            parametroId: string;
        }[];
    } & {
        id: string;
        status: import(".prisma/client").$Enums.StatusParametroOperacional;
        createdAt: Date;
        updatedAt: Date;
        codigo: string;
        tipo: string;
        descricao: string;
        responsavelId: string | null;
        unidade: string | null;
        escopo: import(".prisma/client").$Enums.EscopoInstitucional;
        origem: import(".prisma/client").$Enums.OrigemConfiguracao;
        vigenteDesde: Date | null;
        vigenteAte: Date | null;
        fonteNormativa: string | null;
        permiteAlteracao: boolean;
        versaoAtual: number;
    })[]>;
    criarParametro(dto: ParametroOperacionalDto, req: Request): Promise<{
        versoes: {
            id: string;
            dreId: string | null;
            escolaId: string | null;
            status: import(".prisma/client").$Enums.StatusParametroOperacional;
            versao: number;
            justificativa: string | null;
            createdAt: Date;
            municipioId: string | null;
            responsavelId: string | null;
            escopo: import(".prisma/client").$Enums.EscopoInstitucional;
            valor: string;
            vigenteDesde: Date;
            vigenteAte: Date | null;
            fonteNormativa: string | null;
            parametroId: string;
        }[];
    } & {
        id: string;
        status: import(".prisma/client").$Enums.StatusParametroOperacional;
        createdAt: Date;
        updatedAt: Date;
        codigo: string;
        tipo: string;
        descricao: string;
        responsavelId: string | null;
        unidade: string | null;
        escopo: import(".prisma/client").$Enums.EscopoInstitucional;
        origem: import(".prisma/client").$Enums.OrigemConfiguracao;
        vigenteDesde: Date | null;
        vigenteAte: Date | null;
        fonteNormativa: string | null;
        permiteAlteracao: boolean;
        versaoAtual: number;
    }>;
    versionarParametro(id: string, dto: ParametroOperacionalDto, req: Request): Promise<{
        id: string;
        dreId: string | null;
        escolaId: string | null;
        status: import(".prisma/client").$Enums.StatusParametroOperacional;
        versao: number;
        justificativa: string | null;
        createdAt: Date;
        municipioId: string | null;
        responsavelId: string | null;
        escopo: import(".prisma/client").$Enums.EscopoInstitucional;
        valor: string;
        vigenteDesde: Date;
        vigenteAte: Date | null;
        fonteNormativa: string | null;
        parametroId: string;
    }>;
    notificacoes(page: string, limit: string, req: Request): Promise<{
        items: {
            id: string;
            dreId: string | null;
            escolaId: string | null;
            status: import(".prisma/client").$Enums.StatusNotificacaoInterna;
            municipioId: string | null;
            tipo: string;
            titulo: string;
            link: string | null;
            userId: string;
            escopo: import(".prisma/client").$Enums.EscopoInstitucional;
            origem: string | null;
            mensagem: string;
            referenciaTipo: string | null;
            referenciaId: string | null;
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
        dreId: string | null;
        escolaId: string | null;
        status: import(".prisma/client").$Enums.StatusNotificacaoInterna;
        municipioId: string | null;
        tipo: string;
        titulo: string;
        link: string | null;
        userId: string;
        escopo: import(".prisma/client").$Enums.EscopoInstitucional;
        origem: string | null;
        mensagem: string;
        referenciaTipo: string | null;
        referenciaId: string | null;
        dedupeKey: string;
        criadoEm: Date;
        lidaEm: Date | null;
    }>;
    marcarLida(id: string, req: Request): Promise<{
        id: string;
        dreId: string | null;
        escolaId: string | null;
        status: import(".prisma/client").$Enums.StatusNotificacaoInterna;
        municipioId: string | null;
        tipo: string;
        titulo: string;
        link: string | null;
        userId: string;
        escopo: import(".prisma/client").$Enums.EscopoInstitucional;
        origem: string | null;
        mensagem: string;
        referenciaTipo: string | null;
        referenciaId: string | null;
        dedupeKey: string;
        criadoEm: Date;
        lidaEm: Date | null;
    }>;
    checklists(req: Request): Promise<({
        itens: {
            id: string;
            status: import(".prisma/client").$Enums.StatusItemChecklistImplantacao;
            codigo: string;
            titulo: string;
            responsavelId: string | null;
            observacao: string | null;
            atualizadoEm: Date;
            checklistId: string;
            evidencia: string | null;
            prazo: Date | null;
            pendencia: string | null;
        }[];
    } & {
        id: string;
        dreId: string | null;
        escolaId: string | null;
        status: import(".prisma/client").$Enums.StatusChecklistImplantacao;
        nome: string;
        municipioId: string | null;
        responsavelId: string | null;
        observacao: string | null;
        escopo: import(".prisma/client").$Enums.EscopoInstitucional;
        criadoEm: Date;
        atualizadoEm: Date;
    })[]>;
    criarChecklist(dto: ChecklistDto, req: Request): Promise<{
        itens: {
            id: string;
            status: import(".prisma/client").$Enums.StatusItemChecklistImplantacao;
            codigo: string;
            titulo: string;
            responsavelId: string | null;
            observacao: string | null;
            atualizadoEm: Date;
            checklistId: string;
            evidencia: string | null;
            prazo: Date | null;
            pendencia: string | null;
        }[];
    } & {
        id: string;
        dreId: string | null;
        escolaId: string | null;
        status: import(".prisma/client").$Enums.StatusChecklistImplantacao;
        nome: string;
        municipioId: string | null;
        responsavelId: string | null;
        observacao: string | null;
        escopo: import(".prisma/client").$Enums.EscopoInstitucional;
        criadoEm: Date;
        atualizadoEm: Date;
    }>;
    atualizarChecklist(id: string, dto: ChecklistStatusDto, req: Request): Promise<{
        itens: {
            id: string;
            status: import(".prisma/client").$Enums.StatusItemChecklistImplantacao;
            codigo: string;
            titulo: string;
            responsavelId: string | null;
            observacao: string | null;
            atualizadoEm: Date;
            checklistId: string;
            evidencia: string | null;
            prazo: Date | null;
            pendencia: string | null;
        }[];
    } & {
        id: string;
        dreId: string | null;
        escolaId: string | null;
        status: import(".prisma/client").$Enums.StatusChecklistImplantacao;
        nome: string;
        municipioId: string | null;
        responsavelId: string | null;
        observacao: string | null;
        escopo: import(".prisma/client").$Enums.EscopoInstitucional;
        criadoEm: Date;
        atualizadoEm: Date;
    }>;
    itemChecklist(id: string, dto: ChecklistItemDto, req: Request): Promise<{
        id: string;
        status: import(".prisma/client").$Enums.StatusItemChecklistImplantacao;
        codigo: string;
        titulo: string;
        responsavelId: string | null;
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
            codigo: string;
            titulo: string;
            responsavelId: string | null;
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
            codigo: string;
            titulo: string;
            responsavelId: string | null;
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
