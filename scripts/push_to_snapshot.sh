#!/bin/bash
set -e

# 사용법: bash scripts/push_to_snapshot.sh <a.json> [b.json ...]   (여러 파일은 한 커밋으로 push)
if [ $# -eq 0 ]; then
  echo "ERROR: 출력 파일명을 인자로 받아야 합니다."
  echo "사용법: bash scripts/push_to_snapshot.sh <filename.json> [filename2.json ...]"
  exit 1
fi

FILES=()
for OUTPUT_NAME in "$@"; do
  if [ -f "data/$OUTPUT_NAME" ]; then
    FILES+=("$OUTPUT_NAME")
  else
    echo "ERROR: data/$OUTPUT_NAME 가 생성되지 않았습니다. 이 파일은 건너뜀."
  fi
done
if [ ${#FILES[@]} -eq 0 ]; then
  echo "push 할 파일 없음."
  exit 0
fi
LABEL="${FILES[0]}"
if [ ${#FILES[@]} -gt 1 ]; then
  LABEL="${FILES[0]} 외 $(( ${#FILES[@]} - 1 ))개"
fi

if [ -z "$GH_PAT" ] || [ -z "$GH_REPO" ]; then
  echo "ERROR: GH_PAT 또는 GH_REPO 환경변수가 설정되지 않았습니다."
  exit 1
fi

# 데이터 파일을 /tmp에 백업
for F in "${FILES[@]}"; do
  cp "data/$F" "/tmp/$F"
done

# 임시 디렉토리에서 fresh git repo 생성 (/app 건드리지 않음)
WORKDIR=$(mktemp -d)
cd "$WORKDIR"

git config --global user.name "railway-bot"
git config --global user.email "railway-bot@noreply.com"

git init -q
git remote add origin "https://${GH_PAT}@github.com/${GH_REPO}.git"

# data-snapshot 브랜치 가져오기 시도. 없으면 orphan으로 새로 시작
git fetch origin data-snapshot 2>/dev/null || true
if git show-ref --quiet refs/remotes/origin/data-snapshot; then
  git checkout -B data-snapshot origin/data-snapshot
  echo "[*] 기존 data-snapshot 브랜치 가져옴"
else
  git checkout --orphan data-snapshot
  echo "[*] data-snapshot 브랜치 새로 시작"
fi

# 새 데이터 파일 복사
for F in "${FILES[@]}"; do
  cp "/tmp/$F" "./$F"
  git add "$F"
done

if git diff --staged --quiet; then
  echo "변경사항 없음. push 건너뜀."
  exit 0
fi
git commit -q -m "data: update $LABEL ($(date -u +%Y-%m-%dT%H:%M:%SZ)) [skip ci]"

# 다른 서비스가 같은 시각에 push 하면 non-fast-forward 로 거절됨 → 최신을 다시 받아 재커밋 (최대 4회)
for TRY in 1 2 3 4; do
  if git push -q origin data-snapshot; then
    echo "Push 완료: $LABEL -> data-snapshot"
    exit 0
  fi
  echo "[*] push 거절 (${TRY}/4) — 최신 data-snapshot 위에 다시 커밋"
  sleep $(( TRY * 5 ))
  git fetch -q origin data-snapshot
  git reset -q --hard origin/data-snapshot
  for F in "${FILES[@]}"; do
    cp "/tmp/$F" "./$F"
    git add "$F"
  done
  if git diff --staged --quiet; then
    echo "변경사항 없음. push 건너뜀."
    exit 0
  fi
  git commit -q -m "data: update $LABEL ($(date -u +%Y-%m-%dT%H:%M:%SZ)) [skip ci]"
done
echo "ERROR: push 4회 실패"
exit 1
