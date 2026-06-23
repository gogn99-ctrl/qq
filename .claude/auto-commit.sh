#!/usr/bin/env bash
# Claude Code Stop 훅 — 변경사항 자동 커밋 & push

cd "$(git rev-parse --show-toplevel 2>/dev/null)" || exit 0

# 변경사항 없으면 종료
if git diff --quiet && git diff --cached --quiet && [ -z "$(git ls-files --others --exclude-standard)" ]; then
  exit 0
fi

# 변경된 파일 목록 수집 (data/ 제외)
CHANGED=$(git diff --name-only; git diff --cached --name-only; git ls-files --others --exclude-standard)
CHANGED=$(echo "$CHANGED" | grep -v '^data/' | sort -u | head -5 | tr '\n' ', ' | sed 's/,$//')

TIMESTAMP=$(date '+%Y-%m-%d %H:%M')

git add -- ':!data/'

git commit -m "auto: ${TIMESTAMP} — ${CHANGED}

Claude Code 자동 커밋
Co-Authored-By: Claude Sonnet 4.6 <noreply@anthropic.com>"

git push origin master 2>/dev/null || true
