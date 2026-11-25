import { readFileSync, writeFileSync } from 'fs';
const API = 'http://localhost:3000/api/v1';
const token = readFileSync('/tmp/pnae_token', 'utf8').trim();
const H = { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' };

// ver forma do DTO de habilitacao
