// Soft-delete de todos os matches automáticos (manter aprovados/manuais)
import { readFileSync } from 'fs';
const API = 'http://localhost:3000/api/v1';
const token = readFileSync('/tmp/pnae_token', 'utf8').trim();
const H = { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' };
// Sem endpoint de limpeza em lote: usar SQL direto seria melhor, mas aqui vamos
// re-aproveitar o executar que faz upsert; para reduzir volume usamos DELETE via prisma em script node com prisma client.
