import { NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { AppLogger } from '../logging/logger.service';
import { Observable } from 'rxjs';
import { AuditService } from '../../modules/audit/application/services/audit.service';
export declare class AuditInterceptor implements NestInterceptor {
    private readonly auditService;
    private readonly logger;
    constructor(auditService: AuditService, logger: AppLogger);
    intercept(context: ExecutionContext, next: CallHandler): Observable<any>;
    private extractEntity;
    private extractEntityId;
    private extractAction;
    private shouldLog;
    private sanitizeData;
}
