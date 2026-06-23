'use client';

import { useState } from 'react';
import { Priority } from '@/lib/db';

interface Props {
  onClose: () => void;
  onAdd: (title: string, description: string, priority: Priority) => Promise<void>;
}

const PRIORITIES: { value: Priority; label: string; color: string }[] = [
  { value: 'high',   label: '높음', color: 'bg-rose-100 text-rose-600 border-rose-200' },
  { value: 'medium', label: '중간', color: 'bg-amber-100 text-amber-600 border-amber-200' },
  { value: 'low',    label: '낮음', color: 'bg-sky-100 text-sky-500 border-sky-200' },
];

export default function AddIdeaModal({ onClose, onAdd }: Props) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    setLoading(true);
    await onAdd(title, description, priority);
    setLoading(false);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm">
      <div className="bg-[#FFFEF7] rounded-3xl shadow-xl w-full max-w-md mx-4 p-6 border border-[#EDE9D5]">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-bold text-[#5C4D3C]">새 아이디어 추가</h2>
          <button
            onClick={onClose}
            className="text-[#C9B8A0] hover:text-[#7C6A58] text-2xl leading-none"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#7C6A58] mb-1">
              제목 <span className="text-rose-400">*</span>
            </label>
            <input
              autoFocus
              type="text"
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="아이디어를 한 줄로 표현해보세요"
              className="w-full bg-[#FAF8F0] border border-[#EDE9D5] rounded-xl px-4 py-2.5 text-sm text-[#5C4D3C] placeholder:text-[#C4B49E] focus:outline-none focus:border-[#C9B8A0] transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#7C6A58] mb-1">설명</label>
            <textarea
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="자세한 내용을 적어주세요 (선택)"
              rows={3}
              className="w-full bg-[#FAF8F0] border border-[#EDE9D5] rounded-xl px-4 py-2.5 text-sm text-[#5C4D3C] placeholder:text-[#C4B49E] focus:outline-none focus:border-[#C9B8A0] transition-colors resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#7C6A58] mb-2">우선순위</label>
            <div className="flex gap-2">
              {PRIORITIES.map(p => (
                <button
                  key={p.value}
                  type="button"
                  onClick={() => setPriority(p.value)}
                  className={`flex-1 py-2 rounded-xl text-sm font-medium border transition-all ${
                    priority === p.value
                      ? `${p.color} shadow-sm`
                      : 'bg-[#FAF8F0] border-[#EDE9D5] text-[#9C8C78]'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            disabled={!title.trim() || loading}
            className="w-full bg-[#D4C4A8] hover:bg-[#C4B498] disabled:opacity-50 disabled:cursor-not-allowed text-[#5C4D3C] font-semibold py-2.5 rounded-xl transition-colors mt-1"
          >
            {loading ? '추가 중...' : '아이디어 추가'}
          </button>
        </form>
      </div>
    </div>
  );
}
