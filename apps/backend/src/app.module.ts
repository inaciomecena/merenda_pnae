import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';
import { PrismaModule } from './infrastructure/prisma/prisma.module';
import { HealthController } from './presentation/controllers/health.controller';
import { AuthModule } from './modules/auth/auth.module';
import { EditaisModule } from './modules/editais/editais.module';
import { ProdutosReferenciaModule } from './modules/produtos-referencia/produtos-referencia.module';
import { ProdutoresModule } from './modules/produtores/produtores.module';
import { ImportadorEditaisModule } from './modules/importador-editais/importador-editais.module';
import { BalizamentoModule } from './modules/balizamento/balizamento.module';
import { PropostasModule } from './modules/propostas/propostas.module';
import { DashboardModule } from './modules/dashboard/dashboard.module';
import { MunicipiosModule } from './modules/municipios/municipios.module';
import { EscolasModule } from './modules/escolas/escolas.module';
import { AuditModule } from './modules/audit/audit.module';
import { ConfigModule as SystemConfigModule } from './modules/config/config.module';
import { HomologacaoModule } from './modules/homologacao/homologacao.module';
import { ReportsModule } from './modules/reports/reports.module';
import { UsersModule } from './modules/users/users.module';
import { ComposicaoEditaisModule } from './modules/composicao-editais/composicao-editais.module';
import { DREModule } from './modules/dre/dre.module';
import { VinculosModule } from './modules/vinculos/vinculos.module';
import { ContratosModule } from './modules/contratos/contratos.module';
import { EntregasModule } from './modules/entregas/entregas.module';
import { FiscalModule } from './modules/fiscal/fiscal.module';
import { PrestacaoContasModule } from './modules/prestacao-contas/prestacao-contas.module';
import { ChamadasPublicasModule } from './modules/chamadas-publicas/chamadas-publicas.module';
import { GestaoOperacionalModule } from './modules/gestao-operacional/gestao-operacional.module';
import { ProdutorPainelModule } from './modules/produtor-painel/produtor-painel.module';
import { OportunidadesPnaeModule } from './modules/oportunidades-pnae/oportunidades-pnae.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ThrottlerModule.forRoot([{
      ttl: Number(process.env.RATE_LIMIT_TTL_MS) || 60000,
      limit: Number(process.env.RATE_LIMIT_MAX) || 100,
    }]),
    PrismaModule,
    AuthModule,
    MunicipiosModule,
    EscolasModule,
    EditaisModule,
    ProdutosReferenciaModule,
    ProdutoresModule,
    ImportadorEditaisModule,
    BalizamentoModule,
    PropostasModule,
    DashboardModule,
    AuditModule,
    SystemConfigModule,
    HomologacaoModule,
    ReportsModule,
    UsersModule,
    ComposicaoEditaisModule,
    DREModule,
    VinculosModule,
    ContratosModule,
    EntregasModule,
    FiscalModule,
    PrestacaoContasModule,
    ChamadasPublicasModule,
    GestaoOperacionalModule,
    ProdutorPainelModule,
    OportunidadesPnaeModule,
  ],
  controllers: [HealthController],
  providers: [
    { provide: APP_GUARD, useClass: ThrottlerGuard },
  ],
})
export class AppModule {}
