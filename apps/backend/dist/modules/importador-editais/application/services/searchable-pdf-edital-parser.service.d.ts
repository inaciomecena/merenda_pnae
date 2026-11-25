import { ParserService } from './parser.service';
import { ParsedImportDocument } from '../types/importacao-parser.types';
export declare class SearchablePdfEditalParserService extends ParserService {
    parse(buffer: Buffer, fileName: string): Promise<ParsedImportDocument>;
    private cleanLines;
    private findTableStart;
    private extractItemsSection;
    private parseItems;
    private joinSummaryFragment;
    private parseItemBlock;
    private extractSummary;
    private isSummaryLine;
    private isUnitOnlyLine;
    private isIsolatedTotalLine;
    private extractProductName;
    private extractTitle;
    private extractNumero;
    private extractAno;
    private extractMunicipio;
    private extractEscola;
    private extractObjeto;
    private extractData;
    private normalizeDate;
    private parseDecimal;
    private normalizeUnit;
}
