#!/bin/bash
set -euo pipefail

usage() {
  cat <<'EOF'
Import a phpMyAdmin/mysqldump .sql file into MySQL using backend/.env creds.

Usage:
  ./scripts/import-sql-dump.sh --file "/path/to/dump.sql" [--db DBNAME] [--fresh] [--yes]

Options:
  --file   Path to .sql file (required)
  --db     Target database name (default: DB_NAME from backend/.env)
  --fresh  Drop + recreate the database before import (DANGEROUS)
  --yes    Required when using --fresh (non-interactive confirmation)

Examples:
  ./scripts/import-sql-dump.sh --file "../axgvfugpcw (2).sql" --db axgvfugpcw --fresh --yes
  ./scripts/import-sql-dump.sh --file "../axgvfugpcw (2).sql"                  # imports into DB_NAME from .env
EOF
}

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
ENV_FILE="$ROOT_DIR/.env"

if [ ! -f "$ENV_FILE" ]; then
  echo "❌ Missing $ENV_FILE"
  exit 1
fi

# Load env (no export of everything by default)
set -a
source "$ENV_FILE"
set +a

MYSQL_BIN="${MYSQL_BIN:-/opt/homebrew/opt/mysql/bin/mysql}"

FILE=""
DB_OVERRIDE=""
FRESH="false"
YES="false"

while [ $# -gt 0 ]; do
  case "$1" in
    --file)
      FILE="${2:-}"
      shift 2
      ;;
    --db)
      DB_OVERRIDE="${2:-}"
      shift 2
      ;;
    --fresh)
      FRESH="true"
      shift 1
      ;;
    --yes)
      YES="true"
      shift 1
      ;;
    -h|--help)
      usage
      exit 0
      ;;
    *)
      echo "❌ Unknown arg: $1"
      echo ""
      usage
      exit 1
      ;;
  esac
done

if [ -z "$FILE" ]; then
  echo "❌ --file is required"
  echo ""
  usage
  exit 1
fi

if [ ! -f "$FILE" ]; then
  echo "❌ File not found: $FILE"
  exit 1
fi

DB_NAME_EFFECTIVE="${DB_OVERRIDE:-${DB_NAME:-}}"
if [ -z "$DB_NAME_EFFECTIVE" ]; then
  echo "❌ No DB name provided. Set DB_NAME in backend/.env or pass --db"
  exit 1
fi

DB_HOST_EFFECTIVE="${DB_HOST:-localhost}"
DB_PORT_EFFECTIVE="${DB_PORT:-3306}"
DB_USER_EFFECTIVE="${DB_USER:-root}"
DB_PASSWORD_EFFECTIVE="${DB_PASSWORD:-}"

if [ -z "$DB_PASSWORD_EFFECTIVE" ] && [ "$DB_HOST_EFFECTIVE" = "localhost" ]; then
  echo "❌ DB_PASSWORD is empty in backend/.env"
  exit 1
fi

if [ ! -x "$MYSQL_BIN" ]; then
  echo "❌ mysql client not found/executable at: $MYSQL_BIN"
  echo "   Set MYSQL_BIN in backend/.env if needed."
  exit 1
fi

echo "=== Import SQL dump ==="
echo "File:     $FILE"
echo "DB:       $DB_NAME_EFFECTIVE"
echo "Host:     $DB_HOST_EFFECTIVE:$DB_PORT_EFFECTIVE"
echo "User:     $DB_USER_EFFECTIVE"
echo "Fresh:    $FRESH"
echo ""

MYSQL_BASE=(
  "$MYSQL_BIN"
  "-h" "$DB_HOST_EFFECTIVE"
  "-P" "$DB_PORT_EFFECTIVE"
  "-u" "$DB_USER_EFFECTIVE"
  "--default-character-set=utf8mb4"
  "--show-warnings"
  "--max_allowed_packet=1024M"
  "--force"
  # Make imports more tolerant on mixed dumps (--force continues on SQL errors, e.g. bad quote near end of dump):
  "--init-command=SET SESSION FOREIGN_KEY_CHECKS=0; SET SESSION SQL_MODE='NO_AUTO_VALUE_ON_ZERO';"
)

export MYSQL_PWD="$DB_PASSWORD_EFFECTIVE"

if [ "$FRESH" = "true" ]; then
  if [ "$YES" != "true" ]; then
    echo "❌ Refusing to run with --fresh without --yes (safety)."
    exit 1
  fi
  echo "Dropping and recreating database '$DB_NAME_EFFECTIVE'..."
  "${MYSQL_BASE[@]}" -e "DROP DATABASE IF EXISTS \`$DB_NAME_EFFECTIVE\`; CREATE DATABASE \`$DB_NAME_EFFECTIVE\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
else
  echo "Creating database if needed..."
  "${MYSQL_BASE[@]}" -e "CREATE DATABASE IF NOT EXISTS \`$DB_NAME_EFFECTIVE\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
fi

echo "Importing (this may take a while)..."
if command -v pv >/dev/null 2>&1; then
  pv "$FILE" | "${MYSQL_BASE[@]}" "$DB_NAME_EFFECTIVE"
else
  cat "$FILE" | "${MYSQL_BASE[@]}" "$DB_NAME_EFFECTIVE"
fi

echo ""
echo "✅ Import complete."
echo ""
echo "Quick sanity check:"
"${MYSQL_BASE[@]}" -e "SELECT COUNT(*) AS tables_count FROM information_schema.tables WHERE table_schema='${DB_NAME_EFFECTIVE}';"

