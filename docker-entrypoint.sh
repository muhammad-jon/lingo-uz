#!/bin/sh
# Har deployda: jadvallar yangilanadi, kurs yuklanadi (progress saqlanadi), keyin sayt ochiladi.
# Birortasi xato bersa, konteyner to'xtaydi va Coolify eski versiyani qoldiradi.
set -e
node ops/migrate.mjs
node ops/load-content.mjs
exec node server.js
