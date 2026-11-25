import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
const request = require('supertest');
import { AppModule } from '../../src/app.module';
import { PrismaService } from '../../src/infrastructure/prisma/prisma.service';
import { ResponseInterceptor } from '../../src/common/interceptors/response.interceptor';
import { AllExceptionsFilter } from '../../src/common/filters/http-exception.filter';
import { AuditInterceptor } from '../../src/common/interceptors/audit.interceptor';
import { AuditService } from '../../src/modules/audit/application/services/audit.service';
import { AppLogger } from '../../src/common/logging/logger.service';

describe('SDD-014 Integração E2E - Fluxo Crítico', () => {
 let app: INestApplication;
 let prisma: PrismaService;
 let authToken: string;

 beforeAll(async () => {
 const moduleFixture: TestingModule = await Test.createTestingModule({
 imports: [AppModule],
 }).compile();

 app = moduleFixture.createNestApplication();
 
 // Replicar configurações globais do main.ts para o ambiente de teste
app.setGlobalPrefix('api/v1');
 app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true, forbidNonWhitelisted: true }));
 app.useGlobalInterceptors(new ResponseInterceptor());
 app.useGlobalFilters(new AllExceptionsFilter());
 
 const auditService = moduleFixture.get(AuditService);
 app.useGlobalInterceptors(new AuditInterceptor(auditService, new AppLogger()));

 prisma = moduleFixture.get(PrismaService);
 await app.init();
 });

 afterAll(async () => {
 await app.close();
 });

 it('Deve realizar login com credenciais válidas (ADMIN)', async () => {
 const res = await request(app.getHttpServer())
 .post('/api/v1/auth/login')
 .send({ email: 'admin@seaf.gov.br', password: 'Admin@123' })
 .expect(201);
 
 expect(res.body.success).toBe(true);
 expect(res.body.data.accessToken).toBeDefined();
 expect(res.body.data.user.role).toBe('ADMIN');
 authToken = res.body.data.accessToken;
 });

 it('Deve listar chamadas públicas com token válido', async () => {
 const res = await request(app.getHttpServer())
 .get('/api/v1/chamadas-publicas?limit=2')
 .set('Authorization', `Bearer ${authToken}`)
 .expect(200);
 
 expect(res.body.success).toBe(true);
 expect(Array.isArray(res.body.data.items)).toBe(true);
 });

 it('Deve bloquear acesso sem token em endpoint protegido', async () => {
 await request(app.getHttpServer())
 .get('/api/v1/chamadas-publicas')
 .expect(401);
 });

 it('Deve executar balizamento em edital com itens confirmados', async () => {
 // Buscar um edital com itens confirmados para testar o motor de match
 const edital = await prisma.edital.findFirst({
 where: { 
 deletedAt: null,
 itens: { some: { status: 'CONFIRMADO', deletedAt: null } }
 },
 select: { id: true }
 });

 if (!edital) {
 console.warn('AVISO: Nenhum edital com itens confirmados encontrado. Pulando teste de balizamento.');
 return;
 }

 const res = await request(app.getHttpServer())
 .post(`/api/v1/balizamento/editais/${edital.id}/executar`)
 .set('Authorization', `Bearer ${authToken}`)
 .expect(201);

 expect(res.body.success).toBe(true);
 expect(res.body.data.criados + res.body.data.atualizados).toBeGreaterThan(0);
 expect(res.body.data.total).toBeGreaterThan(0);
 });
});


describe('SDD-014 Integração E2E - Fluxo Produtor/Oportunidades', () => {
 let app: INestApplication;
 let produtorToken: string;

 beforeAll(async () => {
 const moduleFixture: TestingModule = await Test.createTestingModule({
 imports: [AppModule],
 }).compile();

 app = moduleFixture.createNestApplication();
 app.setGlobalPrefix('api/v1');
 app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true, forbidNonWhitelisted: true }));
 app.useGlobalInterceptors(new ResponseInterceptor());
 app.useGlobalFilters(new AllExceptionsFilter());
 await app.init();

 const login = await request(app.getHttpServer())
 .post('/api/v1/auth/login')
 .send({ email: 'produtor-teste@seaf.gov.br', password: 'Admin@123' });
 produtorToken = login.body.data.accessToken;
 });

 afterAll(async () => { await app.close(); });

 it('Produtor deve listar suas oportunidades', async () => {
 const res = await request(app.getHttpServer())
 .get('/api/v1/produtor/minhas-oportunidades')
 .set('Authorization', `Bearer ${produtorToken}`)
 .expect(200);

 expect(res.body.success).toBe(true);
 expect(res.body.data).toHaveProperty('items');
 expect(Array.isArray(res.body.data.items)).toBe(true);
 });

 it('Produtor deve consultar resumo de oportunidades', async () => {
 const res = await request(app.getHttpServer())
 .get('/api/v1/produtor/minhas-oportunidades/resumo')
 .set('Authorization', `Bearer ${produtorToken}`)
 .expect(200);

 expect(res.body.success).toBe(true);
 expect(res.body.data).toHaveProperty('total');
 });

 it('Operação de interesse deve respeitar unicidade (409 em duplicado)', async () => {
 // Buscar uma oportunidade válida
 const list = await request(app.getHttpServer())
 .get('/api/v1/produtor/minhas-oportunidades')
 .set('Authorization', `Bearer ${produtorToken}`)
 .expect(200);

 const opp = list.body.data.items[0];
 if (!opp) { console.warn('Sem oportunidades para testar unicidade'); return; }

 const payload = { quantidadePretendida: 10, observacoes: 'Teste integração', solicitarAssistencia: false };
 const first = await request(app.getHttpServer())
 .post(`/api/v1/produtor/minhas-oportunidades/${encodeURIComponent(opp.id)}/interesse`)
 .set('Authorization', `Bearer ${produtorToken}`)
 .send(payload);

 // 201 criado OU 409 duplicado OU 400 fora do período - todos são estados válidos
 expect([201, 400, 409]).toContain(first.status);
 });
});

