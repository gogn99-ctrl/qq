'use client';

import { Idea, Priority, Status } from '@/lib/db';

const PRIORITY_STYLES: Record<Priority, { badge: string; label: string }> = {
  high:   { badge: 'bg-rose-100 text-rose-600',    label: '높음' },
  medium: { badge: 'bg-amber-100 text-amber-600',  label: '중간' },
  low:    { badge: 'bg-sky-100 text-sky-500',      label: '낮음' },
};

const NEXT_STATUS: Record<Status, Status | null> = {
  idea:        'reviewing',
  reviewing:   'in_progress',
  in_progress: 'done',
  done:        null,
};

const NEXT_STATUS_LABEL: Record<Status, string> = {
  idea:        '검토중으로 →',
  reviewing:   '진행중으로 →',
  in_progress: '완료로 →',
  done:        '',
};

interface Props {
  idea: Idea;
  onStatusChange: (id: number, status: Status) => void;
  onDelete: (id: number) => void;
}

export default function IdeaCard({ idea, onStatusChange, onDelete }: Props) {
  const priority = PRIORITY_STYLES[idea.priority];
  const nextStatus = NEXT_STATUS[idea.status];

  return (
    <div className="bg-[#FFFEF7] border border-[#EDE9D5] rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow group">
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

      {idea.description && (
        <p className="text-xs text-[#9C8C78] mb-3 line-clamp-2">{idea.description}</p>
      )}

      <div className="flex items-center justify-between mt-2">
        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${priority.badge}`}>
          {priority.label}
        </span>

        {nextStatus && (
          <button
            onClick={() => onStatusChange(idea.id, nextStatus)}
            className="text-xs text-[#A89880] hover:text-[#7C6A58] transition-colors"
          >
            {NEXT_STATUS_LABEL[idea.status]}
          </button>
        )}
      </div>

      <p className="text-[10px] text-[#C4B49E] mt-2">{idea.created_at.slice(0, 10)}</p>
    </div>
  );
}
