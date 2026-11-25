#!/usr/bin/env bash
# ==============================================================================
# Backup do banco local sagae_pnae + teste de restore em schema isolado.
# Uso: ./scripts/backup-pnae.sh [dir_destino]
# ==============================================================================
set -euo pipefail

DEST="${1:-backups/automaticos}"
STAMP="$(date +%Y%m%d-%H%M%S)"
SCHEMA="sagae_pnae"
SCHEMA_TESTE="sagae_pnae_restore_test"
ARQUIVO="$DEST/$SCHEMA-$STAMP.sql"

mkdir -p "$DEST"

echo "[1/4] Dump de $SCHEMA -> $ARQUIVO"
mysqldump -h 127.0.0.1 -u root --single-transaction --routines "$SCHEMA" > "$ARQUIVO"

echo "[2/4] Checksum do dump"
shasum -a 256 "$ARQUIVO" > "$ARQUIVO.sha256"

echo "[3/4] Teste de restore em schema isolado ($SCHEMA_TESTE)"
mysql -h 127.0.0.1 -u root -e "DROP DATABASE IF EXISTS $SCHEMA_TESTE; CREATE DATABASE $SCHEMA_TESTE CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
mysql -h 127.0.0.1 -u root "$SCHEMA_TESTE" < "$ARQUIVO"

TABELAS_ORIGEM="$(mysql -h 127.0.0.1 -u root -N -e "SELECT COUNT(*) FROM information_schema.TABLES WHERE table_schema='$SCHEMA';")"
TABELAS_RESTORE="$(mysql -h 127.0.0.1 -u root -N -e "SELECT COUNT(*) FROM information_schema.TABLES WHERE table_schema='$SCHEMA_TESTE';")"

echo "[4/4] Limpeza do schema de teste"
mysql -h 127.0.0.1 -u root -e "DROP DATABASE IF EXISTS $SCHEMA_TESTE;"

if [ "$TABELAS_ORIGEM" != "$TABELAS_RESTORE" ]; then
  echo "ERRO: contagem de tabelas diverge (origem=$TABELAS_ORIGEM restore=$TABELAS_RESTORE). Backup INVALIDO." >&2
  exit 1
fi

echo "OK: backup válido em $ARQUIVO ($TABELAS_RESTORE tabelas verificadas via restore)."
