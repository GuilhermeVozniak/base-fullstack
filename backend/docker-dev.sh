#!/bin/sh
set -eu

# Keep the fallback inside this container so Bun CLI commands can read it too.
if [ -z "${BETTER_AUTH_SECRET:-}" ]; then
  unset BETTER_AUTH_SECRET
  if [ ! -s .env ]; then
    (umask 077 && bun -e 'console.log("BETTER_AUTH_SECRET=" + crypto.randomUUID() + crypto.randomUUID())' > .env)
  fi
fi

bun run db:migrate
exec bun run --watch --inspect=0.0.0.0:9229 src/index.ts
