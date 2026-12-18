#!/usr/bin/env bash

set -euo pipefail

cd "$(cd "$(dirname "$0")/.." && pwd)"

# Render free services do not provide a shell. If Prisma recorded this migration
# as failed, clear that failed state before deploying it again. The resolve
# command is safe to attempt on every start: it succeeds for a failed migration
# and returns an expected error when the migration is already applied or absent.
npx prisma migrate resolve --rolled-back 20260901085945_add_orders_payments || true

npx prisma migrate deploy
npx prisma db seed
node dist/main.js
