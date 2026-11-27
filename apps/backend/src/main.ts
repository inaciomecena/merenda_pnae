import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import helmet from 'helmet';
import { config as dotenvConfig } from 'dotenv';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { ResponseInterceptor } from './common/interceptors/response.interceptor';
import { AllExceptionsFilter } from './common/filters/http-exception.filter';
import { AuditInterceptor } from './common/interceptors/audit.interceptor';
import { AuditService } from './modules/audit/application/services/audit.service';
import { AppLogger } from './common/logging/logger.service';

dotenvConfig({ path: __dirname + '/../.env' });

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
 const logger = new AppLogger();
 app.useLogger(logger);
  app.setGlobalPrefix('api/v1');
  app.use(helmet());
  app.enableCors({
    // Reflete a origem solicitante, permitindo acesso a partir de qualquer endereço.
    // Isso mantém o suporte a cookies/credenciais sem enviar o cabeçalho inválido '*'.
    origin: true,
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  });
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true, forbidNonWhitelisted: true }));
  app.useGlobalInterceptors(new ResponseInterceptor());
  app.useGlobalFilters(new AllExceptionsFilter());

 const auditService = app.get(AuditService);
 app.useGlobalInterceptors(new AuditInterceptor(auditService, logger));

  if (process.env.NODE_ENV !== 'production') {
    const config = new DocumentBuilder()
      .setTitle('SEAF PNAE API')
      .setDescription('API para gestão de editais, produtos e propostas do PNAE')
      .setVersion('1.0')
      .addBearerAuth()
      .build();
    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup('docs', app, document);
  }

  await app.listen(process.env.PORT ?? 3000);
}

bootstrap();
