#!/usr/bin/env bash
set -euo pipefail
command -v git >/dev/null || { printf 'Git is required.\n' >&2; exit 1; }
project=${1:-.}
mkdir -p -- "$project"
cd -- "$project"
git --version
mkdir -p src tests docs
if [[ ! -e .git ]]; then git init -b main; fi
if [[ ! -e .gitignore ]]; then
  printf '%s\n' 'node_modules/' '.env' '*.log' 'dist/' > .gitignore
fi
printf 'Ready: %s\n' "$PWD"
ls -a
