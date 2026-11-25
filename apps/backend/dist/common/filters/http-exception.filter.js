"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AllExceptionsFilter = void 0;
const common_1 = require("@nestjs/common");
const logger_service_1 = require("../logging/logger.service");
let AllExceptionsFilter = class AllExceptionsFilter {
    catch(exception, host) {
        const logger = new logger_service_1.AppLogger();
        const ctx = host.switchToHttp();
        const response = ctx.getResponse();
        const request = ctx.getRequest();
        const status = exception instanceof common_1.HttpException ? exception.getStatus() : common_1.HttpStatus.INTERNAL_SERVER_ERROR;
        const message = exception instanceof common_1.HttpException ? exception.message : 'Erro interno do servidor';
        const detalhe = exception instanceof common_1.HttpException ? exception.getResponse() : null;
        const corpo = detalhe && typeof detalhe === 'object' ? detalhe : null;
        response.status(status).json({
            success: false,
            statusCode: status,
            message: corpo?.message || message,
            ...(Array.isArray(corpo?.erros) ? { erros: corpo.erros } : {}),
            path: request.url,
            timestamp: new Date().toISOString(),
        });
        logger.error(`HTTP Error ${status}: ${message}`, exception instanceof Error ? exception.stack : undefined, { path: request.url, method: request.method });
    }
};
exports.AllExceptionsFilter = AllExceptionsFilter;
exports.AllExceptionsFilter = AllExceptionsFilter = __decorate([
    (0, common_1.Catch)()
], AllExceptionsFilter);
//# sourceMappingURL=http-exception.filter.js.map