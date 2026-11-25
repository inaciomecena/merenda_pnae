"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SearchablePdfEditalParserService = void 0;
const common_1 = require("@nestjs/common");
const pdf_parse_1 = require("pdf-parse");
const parser_service_1 = require("./parser.service");
const UNIT_ALIASES = {
    kg: 'KG',
    kilo: 'KG',
    quilo: 'KG',
    quilograma: 'KG',
    quilogramas: 'KG',
    unidade: 'UN',
    unidades: 'UN',
    un: 'UN',
    pacote: 'PCT',
    pacotes: 'PCT',
    litro: 'L',
    litros: 'L',
    mililitro: 'ML',
    mililitros: 'ML',
    ml: 'ML',
    l: 'L',
    caixa: 'CX',
    caixas: 'CX',
    maca: 'MACO',
    maco: 'MACO',
    macos: 'MACO',
    maço: 'MACO',
    maços: 'MACO',
    bandeja: 'BDJ',
    bandejas: 'BDJ',
    duzia: 'DZ',
    dúzia: 'DZ',
    duzias: 'DZ',
    dúzias: 'DZ',
};
const UNIT_PATTERN = '(Quilograma|Quilogramas|Kg|kg|Kilo|Quilo|Litro|Litros|L|l|Mililitro|Mililitros|ML|ml|Unidade|Unidades|Un|un|Pacote|Pacotes|Caixa|Caixas|Maço|Maços|Maco|Macos|Bandeja|Bandejas|Duzia|Dúzia|Duzias|Dúzias)';
let SearchablePdfEditalParserService = class SearchablePdfEditalParserService extends parser_service_1.ParserService {
    async parse(buffer, fileName) {
        const parser = new pdf_parse_1.PDFParse({ data: buffer });
        try {
            const result = await parser.getText();
            const rawText = result.text ?? '';
            if (rawText.replace(/\s+/g, '').length < 100) {
                throw new common_1.BadRequestException(`O arquivo "${fileName}" nao possui texto pesquisavel suficiente (${rawText.replace(/\s+/g, '').length} caracteres). Verifique se o PDF nao e uma imagem digitalizada. Envie um PDF com texto selecionavel.`);
            }
            const lines = this.cleanLines(rawText);
            const tableStartIndex = this.findTableStart(lines);
            if (tableStartIndex < 0) {
                throw new common_1.BadRequestException(`O arquivo "${fileName}" foi lido com sucesso, mas nao foi possivel localizar a tabela de itens. Verifique se o PDF contem uma tabela com colunas de produto, quantidade e unidade.`);
            }
            const itemsSection = tableStartIndex >= 0 ? this.extractItemsSection(lines, tableStartIndex) : [];
            const items = this.parseItems(itemsSection);
            if (items.length === 0) {
                throw new common_1.BadRequestException(`O arquivo "${fileName}" contem uma tabela, mas nenhum item foi extraido. Verifique se o formato da tabela segue o padrao: numero do item, produto, especificacao, unidade e quantidade.`);
            }
            const metadataLines = tableStartIndex >= 0 ? lines.slice(0, tableStartIndex) : lines;
            return {
                titulo: this.extractTitle(metadataLines, fileName),
                numero: this.extractNumero(lines, fileName),
                ano: this.extractAno(lines, fileName),
                municipio: this.extractMunicipio(lines, fileName),
                escola: this.extractEscola(lines),
                objeto: this.extractObjeto(lines),
                data: this.extractData(lines),
                observacoes: items.some((item) => item.pendenteConferencia)
                    ? 'Há itens com extração parcial que precisam de conferência.'
                    : undefined,
                itens: items,
                possuiTextoPesquisavel: true,
            };
        }
        finally {
            await parser.destroy();
        }
    }
    cleanLines(text) {
        const lines = text
            .split(/\r?\n/)
            .map((line) => line.replace(/\t+/g, ' ').replace(/\s+/g, ' ').trim())
            .filter(Boolean);
        const cleaned = [];
        let skipStandalonePageNumber = false;
        for (let index = 0; index < lines.length; index += 1) {
            const line = lines[index];
            const next = lines[index + 1];
            if (/^-- \d+ of \d+ --$/i.test(line)) {
                skipStandalonePageNumber = true;
                continue;
            }
            if (skipStandalonePageNumber && /^\d+$/.test(line)) {
                skipStandalonePageNumber = false;
                continue;
            }
            skipStandalonePageNumber = false;
            cleaned.push(line);
        }
        return cleaned;
    }
    findTableStart(lines) {
        const idx = lines.findIndex((line) => /PRODUTO COM/i.test(line));
        if (idx >= 0)
            return idx;
        for (let i = 0; i < lines.length - 3; i++) {
            const line = lines[i];
            const next1 = lines[i + 1];
            const next2 = lines[i + 2];
            const next3 = lines[i + 3];
            if (/ESPECIFICAÇÃO TÉCNICA/i.test(line) && /MEDIDA|UNIDADE/i.test(next1) && /QUANTIDADE/i.test(next2)) {
                return i;
            }
            if (/ESPECIFICAÇÃO TÉCNICA/i.test(line) && /QUANTIDADE/i.test(next1)) {
                return i;
            }
            if (/UNIDADE DE/i.test(line) && /MEDIDA/i.test(next1) && /QUANTIDADE/i.test(next2)) {
                return i - 1 >= 0 ? i - 1 : i;
            }
        }
        return -1;
    }
    extractItemsSection(lines, startIndex) {
        const section = lines.slice(startIndex);
        const itemsSection = [];
        const HEADER_LINES = [
            /^PRODUTO COM/i,
            /^ESPECIFICAÇÃO TÉCNICA/i,
            /^UNIDAD/i,
            /^E DE$/i,
            /^MEDIDA$/i,
            /^QUANTIDADE$/i,
            /^ESTIMADA$/i,
            /^PREÇO$/i,
            /^DE$/i,
            /^AQUISIÇÃ/i,
            /^O$/i,
            /^UNITÁRIO$/i,
            /^R\$$/i,
            /^VALOR$/i,
            /^TOTAL R\$$/i,
            /^PERÍODO DE$/i,
            /^FORNECIMENTO$/i,
        ];
        for (const line of section) {
            if (HEADER_LINES.some((pattern) => pattern.test(line))) {
                continue;
            }
            itemsSection.push(line);
        }
        return itemsSection;
    }
    parseItems(lines) {
        const blocks = [];
        let current = [];
        let expectedNumber = 1;
        for (const line of lines) {
            const standaloneMatch = line.match(/^(\d+)$/);
            const dottedStandaloneMatch = line.match(/^(\d+)\.\s*$/);
            const inlineItemMatch = line.match(/^(\d+)\s+(.+)$/);
            const numberedTextMatch = line.match(/^(\d+)\s*\.\s*([A-Za-zÁÀÃÂÉÊÍÓÔÕÚÇ(].+)$/);
            const mergedInlineMatch = inlineItemMatch?.[2]?.match(/^(\d+)\.\s*(.+)$/);
            if (current.length === 1 &&
                /^\d+$/.test(current[0]) &&
                inlineItemMatch &&
                mergedInlineMatch &&
                Number(inlineItemMatch[1] + mergedInlineMatch[1]) === expectedNumber) {
                current = [String(expectedNumber), mergedInlineMatch[2]];
                expectedNumber += 1;
                continue;
            }
            if (inlineItemMatch &&
                mergedInlineMatch &&
                Number(inlineItemMatch[1] + mergedInlineMatch[1]) === expectedNumber) {
                if (current.length > 0) {
                    blocks.push(current);
                }
                current = [String(expectedNumber), mergedInlineMatch[2]];
                expectedNumber += 1;
                continue;
            }
            const numeroCandidato = standaloneMatch?.[1] ?? dottedStandaloneMatch?.[1] ?? numberedTextMatch?.[1];
            if (numeroCandidato && Number(numeroCandidato) < expectedNumber && current.length > 0) {
                blocks.push(current);
                current = [];
                break;
            }
            const textoNovoItem = numberedTextMatch?.[2] ??
                (inlineItemMatch && Number(inlineItemMatch[1]) === expectedNumber ? inlineItemMatch[2] : undefined);
            const iniciaNovoItem = (numeroCandidato !== undefined && Number(numeroCandidato) === expectedNumber) ||
                Boolean(textoNovoItem);
            if (iniciaNovoItem) {
                if (current.length > 0) {
                    blocks.push(current);
                }
                current = textoNovoItem ? [String(expectedNumber), textoNovoItem] : [String(expectedNumber)];
                expectedNumber += 1;
                continue;
            }
            if (!current.length) {
                continue;
            }
            current.push(line);
        }
        if (current.length > 0) {
            blocks.push(current);
        }
        return blocks
            .map((block, index, all) => this.parseItemBlock(block, all[index + 1]))
            .filter((item) => item !== null);
    }
    joinSummaryFragment(nextBlock) {
        if (!nextBlock) {
            return undefined;
        }
        for (const candidate of nextBlock.slice(0, 4)) {
            if (/^\d{1,3}(?:\.\d{3})*,\d{2}$/.test(candidate)) {
                return candidate;
            }
        }
        return undefined;
    }
    parseItemBlock(block, nextBlock) {
        const numeroItem = Number(block[0]);
        if (!Number.isInteger(numeroItem)) {
            return null;
        }
        const summary = this.extractSummary(block, nextBlock);
        const detailLines = block
            .slice(1)
            .filter((line) => !this.isSummaryLine(line) && !this.isUnitOnlyLine(line) && !this.isIsolatedTotalLine(line));
        const detailText = detailLines.join(' ').replace(/\s+/g, ' ').trim();
        const headerText = block.slice(1, 6).join(' ').replace(/\s+/g, ' ').trim();
        const extracted = this.extractProductName(headerText || detailText);
        const produtoOriginal = extracted.produtoOriginal.replace(/^[.\s]+/, '').trim();
        const pendenteConferencia = !produtoOriginal || !summary.quantidade || !summary.unidade;
        return {
            numeroItem,
            produtoOriginal: produtoOriginal || `ITEM ${numeroItem}`,
            especificacao: detailText || extracted.especificacao,
            quantidade: summary.quantidade,
            unidade: summary.unidade,
            precoUnitario: summary.precoUnitario,
            valorTotal: summary.valorTotal,
            observacoes: extracted.observacoes,
            pendenteConferencia,
        };
    }
    extractSummary(block, nextBlock) {
        const unitRegex = new RegExp(`^(${UNIT_PATTERN})$`, 'i');
        const summaryRegex = new RegExp(String.raw `^(?:(?<unit>${UNIT_PATTERN})\s+)?(?<qty>\d{1,3}(?:\.\d{3})*,\d{2}|\d[\d.]*)\s+R\$\s*(?<price>\d{1,3}(?:\.\d{3})*,\d{2})(?:\s+R\$\s*(?<total>\d{1,3}(?:\.\d{3})*,\d{2}))?`, 'i');
        let unidade;
        let quantidade;
        let precoUnitario;
        let valorTotal;
        for (let index = 1; index < block.length; index += 1) {
            const line = block[index];
            const unitOnlyMatch = line.match(unitRegex);
            if (unitOnlyMatch) {
                unidade = unitOnlyMatch[1];
                continue;
            }
            const match = line.match(summaryRegex);
            if (!match?.groups) {
                continue;
            }
            quantidade = this.parseDecimal(match.groups.qty);
            precoUnitario = this.parseDecimal(match.groups.price);
            if (match.groups.total) {
                valorTotal = this.parseDecimal(match.groups.total);
            }
            else {
                const isolated = block[index + 1]?.match(/^(\d{1,3}(?:\.\d{3})*,\d{2})$/);
                const fragment = isolated?.[1] ?? this.joinSummaryFragment(nextBlock);
                if (fragment) {
                    valorTotal = this.parseDecimal(fragment);
                }
            }
            break;
        }
        return {
            unidade: unidade ? this.normalizeUnit(unidade) : undefined,
            quantidade,
            precoUnitario,
            valorTotal,
        };
    }
    isSummaryLine(line) {
        return /\d[\d.]*\s+R\$\s*\d{1,3}(?:\.\d{3})*,\d{2}/.test(line);
    }
    isUnitOnlyLine(line) {
        return new RegExp(`^${UNIT_PATTERN}$`, 'i').test(line);
    }
    isIsolatedTotalLine(line) {
        return /^\d{1,3}(?:\.\d{3})*,\d{2}$/.test(line);
    }
    extractProductName(detailText) {
        if (!detailText) {
            return { produtoOriginal: '' };
        }
        const firstComma = detailText.indexOf(',');
        if (firstComma > 0) {
            const produtoOriginal = detailText.slice(0, firstComma).trim();
            const remainder = detailText.slice(firstComma + 1).trim();
            return {
                produtoOriginal,
                especificacao: detailText,
                observacoes: remainder || undefined,
            };
        }
        const firstPeriod = detailText.indexOf('.');
        if (firstPeriod > 0) {
            const produtoOriginal = detailText.slice(0, firstPeriod).trim();
            return {
                produtoOriginal,
                especificacao: detailText,
            };
        }
        return {
            produtoOriginal: detailText.slice(0, 120).trim(),
            especificacao: detailText,
        };
    }
    extractTitle(lines, fileName) {
        const titleLine = lines.find((line) => /(Edital|CHAMADA PÚBLICA|PREGÃO PRESENCIAL)/i.test(line)) ||
            fileName.replace(/\.pdf$/i, '');
        return titleLine.trim();
    }
    extractNumero(lines, fileName) {
        const joined = `${lines.slice(0, 30).join(' ')} ${fileName}`;
        const match = joined.match(/(?:n[ºo°]\s*|N[ºO°]\s*|P[ÚU]BLICA\s+)(\d{1,4}\/\d{4})/i);
        return match?.[1];
    }
    extractAno(lines, fileName) {
        const numero = this.extractNumero(lines, fileName);
        if (numero) {
            return Number(numero.split('/').at(-1));
        }
        const joined = `${lines.join(' ')} ${fileName}`;
        const yearMatch = joined.match(/ano letivo de (\d{4})/i) || joined.match(/\\b(20\d{2})\\b/);
        return yearMatch ? Number(yearMatch[1]) : undefined;
    }
    extractMunicipio(lines, fileName) {
        const nomeSemExtensao = fileName
            .replace(/\.pdf$/i, '')
            .replace(/\.docx(?: \(\d+\))?$/i, '');
        const marcador = nomeSemExtensao.lastIndexOf(' - ');
        if (marcador >= 0) {
            const candidato = nomeSemExtensao.slice(marcador + 3).replace(/\s*-\s*RURAL$/i, '').trim();
            if (candidato && !/^(?:RURAL|DOCX)$/i.test(candidato)) {
                return candidato.replace(/\s+/g, ' ').trim();
            }
        }
        const joined = `${lines.join(' ')} ${fileName}`;
        const matches = [...joined.matchAll(/munic[ií]pio de\s+([A-ZÁÀÃÂÉÊÍÓÔÕÚÇa-záàãâéêíóôõúç\s]+?)(?:\/MT|-MT|, MT| no ano|, para| para)/gi)];
        const lastMatch = matches.at(-1);
        return lastMatch?.[1]?.replace(/\s+/g, ' ').trim();
    }
    extractEscola(lines) {
        const joined = lines.slice(0, 80).join(' ');
        const match = joined.match(/na\s+(Escola\s+.+?),\s+situada/i) ||
            joined.match(/(Escola\s+Estadual\s+.+?),\s+situada/i);
        return match?.[1]?.replace(/\s+/g, ' ').trim();
    }
    extractObjeto(lines) {
        const joined = lines.join(' ');
        const directMatch = joined.match(/OBJETO:\s*(.+?)(?:CRIT[ÉE]RIO DE JULGAMENTO|1\. PRE[ÂA]MBULO|1\. OBJETO)/i);
        if (directMatch?.[1]) {
            return directMatch[1].replace(/\s+/g, ' ').trim();
        }
        const sectionMatch = joined.match(/1\.1\.\s*O objeto.+?(?:PNAE[\.,]?)(.+?)(?:especifica[cç][õo]es|2\. DOS PRE[ÇC]OS)/i);
        return sectionMatch?.[0]?.replace(/\s+/g, ' ').trim();
    }
    extractData(lines) {
        const joined = lines.slice(0, 80).join(' ');
        const numericMatch = joined.match(/\\b(\d{2}\/\d{2}\/\d{4})\\b/);
        if (numericMatch) {
            return this.normalizeDate(numericMatch[1]);
        }
        const extensoMatch = joined.match(/\\b(\d{1,2}\s+de\s+(janeiro|fevereiro|mar[cç]o|abril|maio|junho|julho|agosto|setembro|outubro|novembro|dezembro)\s+de\s+\d{4})\\b/i);
        return extensoMatch ? this.normalizeDate(extensoMatch[1]) : undefined;
    }
    normalizeDate(value) {
        const months = {
            janeiro: '01',
            fevereiro: '02',
            março: '03',
            marco: '03',
            abril: '04',
            maio: '05',
            junho: '06',
            julho: '07',
            agosto: '08',
            setembro: '09',
            outubro: '10',
            novembro: '11',
            dezembro: '12',
        };
        if (/^\d{2}\/\d{2}\/\d{4}$/.test(value)) {
            const [day, month, year] = value.split('/');
            return `${year}-${month}-${day}`;
        }
        const match = value.match(/(\d{1,2})\s+de\s+([a-zç]+)\s+de\s+(\d{4})/i);
        if (!match) {
            return value;
        }
        const day = match[1].padStart(2, '0');
        const month = months[match[2].toLowerCase()] || '01';
        const year = match[3];
        return `${year}-${month}-${day}`;
    }
    parseDecimal(value) {
        if (!value) {
            return undefined;
        }
        const normalized = value.replace(/\./g, '').replace(',', '.');
        const parsed = Number(normalized);
        return Number.isFinite(parsed) ? parsed : undefined;
    }
    normalizeUnit(value) {
        const normalized = value
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .toLowerCase();
        return UNIT_ALIASES[normalized] || value.toUpperCase();
    }
};
exports.SearchablePdfEditalParserService = SearchablePdfEditalParserService;
exports.SearchablePdfEditalParserService = SearchablePdfEditalParserService = __decorate([
    (0, common_1.Injectable)()
], SearchablePdfEditalParserService);
//# sourceMappingURL=searchable-pdf-edital-parser.service.js.map