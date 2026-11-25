"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppLogger = void 0;
const common_1 = require("@nestjs/common");
const winston = __importStar(require("winston"));
const sensitiveKeys = ['password', 'passwordHash', 'token', 'secret', 'authorization', 'refreshToken'];
function sanitize(value) {
    if (value === null || value === undefined)
        return value;
    if (Array.isArray(value))
        return value.map(sanitize);
    if (typeof value === 'object') {
        const out = {};
        for (const [k, v] of Object.entries(value)) {
            out[k] = sensitiveKeys.some(s => k.toLowerCase().includes(s)) ? '***' : sanitize(v);
        }
        return out;
    }
    return value;
}
let AppLogger = class AppLogger {
    logger;
    constructor() {
        const level = process.env.LOG_LEVEL || 'info';
        const format = winston.format.combine(winston.format.timestamp(), winston.format.errors({ stack: true }), process.env.NODE_ENV === 'production'
            ? winston.format.json()
            : winston.format.printf(({ timestamp, level, message, stack, ...meta }) => {
                const extra = Object.keys(meta).length ? ' ' + JSON.stringify(sanitize(meta)) : '';
                return `${timestamp} [${level.toUpperCase()}] ${stack || message}${extra}`;
            }));
        this.logger = winston.createLogger({
            level,
            format,
            defaultMeta: { service: 'seaf-pnae-backend' },
            transports: [
                new winston.transports.Console(),
                new winston.transports.File({
                    filename: process.env.LOG_FILE || 'logs/error.log',
                    level: 'error',
                    maxsize: 5 * 1024 * 1024,
                    maxFiles: 5,
                }),
                new winston.transports.File({
                    filename: process.env.LOG_FILE_ALL || 'logs/combined.log',
                    maxsize: 10 * 1024 * 1024,
                    maxFiles: 5,
                }),
            ],
        });
    }
    log(message, meta) { this.logger.info(sanitize(message), sanitize(meta || {})); }
    info(message, meta) { this.logger.info(sanitize(message), sanitize(meta || {})); }
    error(message, trace, meta) { this.logger.error(sanitize(message), { stack: trace, ...sanitize(meta || {}) }); }
    warn(message, meta) { this.logger.warn(sanitize(message), sanitize(meta || {})); }
    debug(message, meta) { this.logger.debug(sanitize(message), sanitize(meta || {})); }
    verbose(message, meta) { this.logger.verbose(sanitize(message), sanitize(meta || {})); }
};
exports.AppLogger = AppLogger;
exports.AppLogger = AppLogger = __decorate([
    (0, common_1.Injectable)(),
    (0, common_1.Injectable)({ scope: common_1.Scope.TRANSIENT }),
    __metadata("design:paramtypes", [])
], AppLogger);
//# sourceMappingURL=logger.service.js.map