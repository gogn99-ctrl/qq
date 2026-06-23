'use client';

import { Idea, Priority, Status } from '@/lib/db';

const PRIORITY_STYLES: Record<Priority, { badge: string; label: string }> = {
  high:   { badge: 'bg-rose-100 text-rose-600',   label: '높음' },
  medium: { badge: 'bg-amber-100 text-amber-600', label: '중간' },
  low:    { badge: 'bg-sky-100 text-sky-500',     label: '낮음' },
};

const NEXT_STATUS: Record<Status, Status | null> = {
  idea:        'reviewing',
  reviewing:   'in_progress',
  in_progress: 'done',
  done:        null,
};

const PREV_STATUS: Record<Status, Status | null> = {
  idea:        null,
  reviewing:   'idea',
  in_progress: 'reviewing',
  done:        'in_progress',
};

const NEXT_LABEL: Record<Status, string> = {
  idea:        '검토중',
  reviewing:   '진행중',
  in_progress: '완료',
  done:        '',
};

const PREV_LABEL: Record<Status, string> = {
  idea:        '',
  reviewing:   '아이디어',
  in_progress: '검토중',
  done:        '진행중',
};

interface Props {
  idea: Idea;
  onStatusChange: (id: number, status: Status) => void;
  onDelete: (id: number) => void;
}

export default function IdeaCard({ idea, onStatusChange, onDelete }: Props) {
  const priority = PRIORITY_STYLES[idea.priority];
  const nextStatus = NEXT_STATUS[idea.status];
  const prevStatus = PREV_STATUS[idea.status];

  return (
    <div className="bg-[#FFFEF7] border border-[#EDE9D5] rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow group">
      {/* 제목 + 삭제 */}
      <div className="flex items-start justify-between gap-2 mb-2">
        <h3 className="font-semibold text-[#5C4D3C] text-sm leading-snug flex-1">
          {idea.title}
        </h3>
        <button
          onClick={() => onDelete(idea.id)}
          className="opacity-0 group-hover:opacity-100 transition-opacity text-[#C9B8A0] hover:text-rose-400 text-lg leading-none shrink-0"
          aria-label="삭제"
        >
          ×
        </button>
      </div>

      {/* 설명 */}
      {idea.description && (
        <p className="text-xs text-[#9C8C78] mb-3 line-clamp-2">{idea.description}</p>
      )}

      {/* 우선순위 */}
      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${priority.badge}`}>
        {priority.label}
      </span>

      {/* 이동 버튼 */}
      <div className="flex items-center gap-2 mt-3">
        {prevStatus && (
          <button
            onClick={() => onStatusChange(idea.id, prevStatus)}
            title={`${PREV_LABEL[idea.status]}으로 되돌리기`}
            className="flex items-center gap-1 text-xs text-[#B0A090] border border-[#DDD5C0] bg-white hover:bg-[#F5F0E8] hover:text-[#7C6A58] rounded-lg px-2.5 py-1.5 transition-all"
          >
            ← {PREV_LABEL[idea.status]}
          </button>
        )}

        {nextStatus && (
          <button
            onClick={() => onStatusChange(idea.id, nextStatus)}
            title={`${NEXT_LABEL[idea.status]}으로 이동`}
            className="flex items-center gap-1 text-xs text-white bg-[#C4A882] hover:bg-[#B39570] rounded-lg px-2.5 py-1.5 transition-all font-medium shadow-sm ml-auto"
          >
            {NEXT_LABEL[idea.status]} →
          </button>
        )}
      </div>

      <p className="text-[10px] text-[#C4B49E] mt-2">{idea.created_at.slice(0, 10)}</p>
    </div>
  );
}
