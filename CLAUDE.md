# 아이디어 보드 — CLAUDE.md

## 프로젝트 개요
Next.js + SQLite로 만든 범용 아이디어 칸반 보드.
아이디어를 등록하고 상태를 단계별로 관리한다.

## 스택
- **프레임워크**: Next.js 15 (App Router)
- **언어**: TypeScript
- **스타일**: Tailwind CSS (아이보리/파스텔톤, 둥근 모서리)
- **DB**: SQLite via `better-sqlite3`

## 실행
```bash
npm run dev   # http://localhost:3000
```

## 디렉터리 구조
```
src/
  app/
    page.tsx                  # 메인 페이지 (KanbanBoard 렌더링)
    layout.tsx
    globals.css
    api/
      ideas/
        route.ts              # GET(전체 조회), POST(등록)
        [id]/route.ts         # PATCH(상태/우선순위 변경), DELETE
  components/
    KanbanBoard.tsx           # 칸반 보드 전체 (상태 관리 포함)
    IdeaCard.tsx              # 개별 아이디어 카드
    AddIdeaModal.tsx          # 아이디어 추가 모달
  lib/
    db.ts                     # SQLite 연결 & 스키마 초기화 & 타입 정의
data/
  ideas.db                    # SQLite 파일 (gitignore됨)
```

## DB 스키마
```sql
CREATE TABLE ideas (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  title       TEXT    NOT NULL,
  description TEXT    NOT NULL DEFAULT '',
  status      TEXT    NOT NULL DEFAULT 'idea'
              CHECK(status IN ('idea','reviewing','in_progress','done')),
  priority    TEXT    NOT NULL DEFAULT 'medium'
              CHECK(priority IN ('high','medium','low')),
  created_at  TEXT    NOT NULL DEFAULT (datetime('now','localtime')),
  updated_at  TEXT    NOT NULL DEFAULT (datetime('now','localtime'))
);
```

## 상태 흐름
아이디어 → 검토중 → 진행중 → 완료 (양방향 이동 가능)

- 다음 단계 버튼: 채워진 베이지 버튼 (강조)
- 이전 단계 버튼: 아웃라인 버튼 (보조)

## 구현된 기능

### v1 — 초기 구현
- [x] 아이디어 등록 (제목, 설명, 우선순위)
- [x] 칸반 보드 뷰 (아이디어 / 검토중 / 진행중 / 완료 4컬럼)
- [x] 상태 변경 (다음 단계 이동)
- [x] 아이디어 삭제

### v1.1 — 상태 버튼 개선
- [x] 다음 단계 버튼 시각적 강조 (채워진 베이지 버튼, 흰 글씨)
- [x] 이전 단계 되돌리기 버튼 추가 (아웃라인 버튼)

## 이번 버전에서 하지 않은 것
- 인증/로그인
- 검색·필터
- 드래그 앤 드롭
- 태그/카테고리
- 다크 모드

## Claude Code 작업 규칙
- 파일 쓰기: `idea-board/` 폴더 내부만
- `data/ideas.db`는 절대 삭제하지 않음
- API 라우트 변경 시 `src/lib/db.ts` 타입도 함께 업데이트
