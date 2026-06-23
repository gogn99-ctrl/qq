'use client';

import { useEffect, useState, useCallback } from 'react';
import { Idea, Priority, Status } from '@/lib/db';
import IdeaCard from './IdeaCard';
import AddIdeaModal from './AddIdeaModal';

const COLUMNS: { status: Status; label: string; bg: string; dot: string }[] = [
  { status: 'idea',        label: '아이디어',  bg: 'bg-blue-50/60',   dot: 'bg-blue-300'   },
  { status: 'reviewing',   label: '검토중',    bg: 'bg-amber-50/60',  dot: 'bg-amber-300'  },
  { status: 'in_progress', label: '진행중',    bg: 'bg-violet-50/60', dot: 'bg-violet-300' },
  { status: 'done',        label: '완료',      bg: 'bg-emerald-50/60',dot: 'bg-emerald-300'},
];

export default function KanbanBoard() {
  const [ideas, setIdeas] = useState<Idea[]>([]);
  const [showModal, setShowModal] = useState(false);

  const fetchIdeas = useCallback(async () => {
    const res = await fetch('/api/ideas');
    const data = await res.json();
    setIdeas(data);
  }, []);

  useEffect(() => { fetchIdeas(); }, [fetchIdeas]);

  async function handleAdd(title: string, description: string, priority: Priority) {
    await fetch('/api/ideas', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, description, priority }),
    });
    await fetchIdeas();
    setShowModal(false);
  }

  async function handleStatusChange(id: number, status: Status) {
    await fetch(`/api/ideas/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    await fetchIdeas();
  }

  async function handleDelete(id: number) {
    await fetch(`/api/ideas/${id}`, { method: 'DELETE' });
    await fetchIdeas();
  }

  return (
    <div className="min-h-screen bg-[#FAF8F0] px-6 py-8">
      {/* Header */}
      <div className="max-w-6xl mx-auto mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#5C4D3C]">아이디어 보드</h1>
          <p className="text-sm text-[#9C8C78] mt-0.5">떠오르는 아이디어를 자유롭게 기록하세요</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="bg-[#D4C4A8] hover:bg-[#C4B498] text-[#5C4D3C] font-semibold px-5 py-2.5 rounded-2xl shadow-sm transition-colors text-sm"
        >
          + 새 아이디어
        </button>
      </div>

      {/* Kanban columns */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {COLUMNS.map(col => {
          const cards = ideas.filter(i => i.status === col.status);
          return (
            <div key={col.status} className={`${col.bg} rounded-3xl p-4 min-h-[400px]`}>
              <div className="flex items-center gap-2 mb-4">
                <span className={`w-2 h-2 rounded-full ${col.dot}`} />
                <span className="font-semibold text-[#5C4D3C] text-sm">{col.label}</span>
                <span className="ml-auto text-xs bg-white/70 text-[#9C8C78] px-2 py-0.5 rounded-full">
                  {cards.length}
                </span>
              </div>

              <div className="space-y-3">
                {cards.map(idea => (
                  <IdeaCard
                    key={idea.id}
                    idea={idea}
                    onStatusChange={handleStatusChange}
                    onDelete={handleDelete}
                  />
                ))}

                {cards.length === 0 && (
                  <div className="text-center text-[#C4B49E] text-xs py-8">
                    아직 없어요
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {showModal && (
        <AddIdeaModal onClose={() => setShowModal(false)} onAdd={handleAdd} />
      )}
    </div>
  );
}
