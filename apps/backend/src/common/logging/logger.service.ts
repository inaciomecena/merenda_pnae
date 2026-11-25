import { Injectable, LoggerService, Scope } from '@nestjs/common';
import * as winston from 'winston';

const sensitiveKeys = ['password', 'passwordHash', 'token', 'secret', 'authorization', 'refreshToken'];

function sanitize(value: any): any {
  if (value === null || value === undefined) return value;
  if (Array.isArray(value)) return value.map(sanitize);
  if (typeof value === 'object') {
    const out: any = {};
    for (const [k, v] of Object.entries(value)) {
      out[k] = sensitiveKeys.some(s => k.toLowerCase().includes(s)) ? '***' : sanitize(v);
    }
    return out;
  }
  return value;
}

@Injectable()
@Injectable({ scope: Scope.TRANSIENT })
export class AppLogger implements LoggerService {
  private readonly logger: winston.Logger;

  constructor() {
    const level = process.env.LOG_LEVEL || 'info';
    const format = winston.format.combine(
      winston.format.timestamp(),
      winston.format.errors({ stack: true }),
      process.env.NODE_ENV === 'production'
        ? winston.format.json()
        : winston.format.printf(({ timestamp, level, message, stack, ...meta }) => {
            const extra = Object.keys(meta).length ? ' ' + JSON.stringify(sanitize(meta)) : '';
            return `${timestamp} [${level.toUpperCase()}] ${stack || message}${extra}`;
          }),
    );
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

  log(message: string, meta?: any) { this.logger.info(sanitize(message), sanitize(meta || {})); }
  info(message: string, meta?: any) { this.logger.info(sanitize(message), sanitize(meta || {})); }
  error(message: string, trace?: string, meta?: any) { this.logger.error(sanitize(message), { stack: trace, ...sanitize(meta || {}) }); }
  warn(message: string, meta?: any) { this.logger.warn(sanitize(message), sanitize(meta || {})); }
  debug(message: string, meta?: any) { this.logger.debug(sanitize(message), sanitize(meta || {})); }
  verbose(message: string, meta?: any) { this.logger.verbose(sanitize(message), sanitize(meta || {})); }
}
