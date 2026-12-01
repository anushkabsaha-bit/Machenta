import React, { useState } from 'react';
import { Check, Plus, RotateCcw } from 'lucide-react';
import {
  NOTEBOOK_WEEKS,
  INITIAL_NOTEBOOK_TASKS,
  type NotebookTask,
} from '../data/editorialAndCommunityData';
import { usePersistedState } from '../hooks/usePersistedState';

export const First30DaysSection: React.FC = () => {
  const [tasks, setTasks] = usePersistedState<NotebookTask[]>(
    'notebook_30_tasks',
    INITIAL_NOTEBOOK_TASKS
  );
  const [doneIds, setDoneIds] = usePersistedState<string[]>(
    'notebook_30_done',
    []
  );
  const [activeWeek, setActiveWeek] = useState<1 | 2 | 3 | 4>(1);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskDeliverable, setNewTaskDeliverable] = useState('');

  const toggleDone = (id: string) => {
    setDoneIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const updateTaskTitle = (id: string, title: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, title } : t))
    );
  };

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    const item: NotebookTask = {
      id: `nb-${Date.now()}`,
      week: activeWeek,
      title: newTaskTitle.trim(),
      deliverable: newTaskDeliverable.trim() || 'Added to notebook',
    };
    setTasks((prev) => [...prev, item]);
    setNewTaskTitle('');
    setNewTaskDeliverable('');
  };

  const weekMeta =
    NOTEBOOK_WEEKS.find((w) => w.week === activeWeek) ?? NOTEBOOK_WEEKS[0];
  const weekTasks = tasks.filter((t) => t.week === activeWeek);

  return (
    <section
      id="ch-30days"
      className="border-b border-[#171717] bg-[#F2EBDD] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4 border-b border-[#171717] pb-4">
          <div className="flex items-baseline gap-3">
            <span className="font-mono-tech text-sm font-semibold text-[#D94B2B]">
              08 / MY FIRST 30 DAYS
            </span>
            <span className="font-mono-tech text-xs uppercase tracking-wider text-[#89867E]">
              A Real Working Notebook (Proposed Plan)
            </span>
          </div>
          <span className="font-mono-tech text-xs text-[#171717]">
            {doneIds.length} of {tasks.length} items ticked off
          </span>
        </div>

        <h2 className="max-w-4xl font-display text-4xl font-extrabold uppercase leading-[0.95] text-[#171717] sm:text-5xl lg:text-6xl [text-wrap:balance]">
          MY FIRST MONTH WOULDN’T START WITH POSTING MORE. IT WOULD START WITH{' '}
          <span className="marker-highlight">WATCHING CLOSER.</span>
        </h2>

        {/* 4 Week Notebook Tabs */}
        <div className="mt-10 grid grid-cols-1 border border-[#171717] bg-[#FFFFFF] sm:grid-cols-2 lg:grid-cols-4">
          {NOTEBOOK_WEEKS.map((w, idx) => {
            const wTasks = tasks.filter((t) => t.week === w.week);
            const wDone = wTasks.filter((t) => doneIds.includes(t.id)).length;
            const active = activeWeek === w.week;
            return (
              <button
                key={w.week}
                type="button"
                onClick={() => setActiveWeek(w.week)}
                className={`flex flex-col justify-between p-5 text-left transition-colors cursor-pointer ${
                  idx < 3 ? 'border-b border-[#171717] lg:border-r lg:border-b-0' : ''
                } ${
                  active
                    ? 'bg-[#171717] text-[#F2EBDD]'
                    : 'bg-[#F2EBDD] text-[#171717] hover:bg-[#E8DFCE]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between font-mono-tech text-xs">
                    <span className="font-semibold text-[#D94B2B]">{w.label}</span>
                    <span className="tabular-nums">
                      {wDone}/{wTasks.length}
                    </span>
                  </div>
                  <p
                    className={`mt-2 text-sm font-medium leading-snug ${
                      active ? 'text-[#F2EBDD]' : 'text-[#171717]'
                    }`}
                  >
                    {w.summary}
                  </p>
                </div>

                <div className="mt-4 h-1.5 w-full bg-[#171717]/15">
                  <div
                    className="h-full bg-[#D94B2B] transition-all duration-300"
                    style={{
                      width: `${wTasks.length ? Math.round((wDone / wTasks.length) * 100) : 0}%`,
                    }}
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Lined Working Notebook */}
        <div className="mt-6 border-2 border-[#171717] bg-[#FFFFFF] p-6 sm:p-8 notebook-lines scrapbook-shadow">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#171717] pb-4">
            <div>
              <span className="font-mono-tech text-xs font-semibold text-[#D94B2B]">
                {weekMeta.label}
              </span>
              <h3 className="font-display text-3xl font-bold uppercase text-[#171717]">
                {weekMeta.summary}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => {
                setTasks(INITIAL_NOTEBOOK_TASKS);
                setDoneIds([]);
              }}
              className="inline-flex items-center gap-1.5 border border-[#171717] bg-[#F2EBDD] px-3 py-1.5 font-mono-tech text-xs cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Notebook</span>
            </button>
          </div>

          <div className="space-y-3">
            {weekTasks.map((t) => {
              const checked = doneIds.includes(t.id);
              return (
                <div
                  key={t.id}
                  className="grid grid-cols-1 gap-3 border border-[#171717]/30 bg-[#FFFFFF]/90 p-4 sm:grid-cols-12 sm:items-center"
                >
                  <div className="flex items-start gap-3 sm:col-span-8">
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={checked}
                      aria-label={`Toggle ${t.title}`}
                      onClick={() => toggleDone(t.id)}
                      className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center border border-[#171717] cursor-pointer ${
                        checked
                          ? 'bg-[#D94B2B] border-[#D94B2B] text-[#FFFFFF]'
                          : 'bg-[#FFFFFF]'
                      }`}
                    >
                      {checked && <Check className="h-3.5 w-3.5" />}
                    </button>
                    <input
                      type="text"
                      aria-label="Edit task description"
                      value={t.title}
                      onChange={(e) => updateTaskTitle(t.id, e.target.value)}
                      className={`w-full bg-transparent text-sm font-medium focus:outline-none focus:underline ${
                        checked ? 'line-through text-[#89867E]' : 'text-[#171717]'
                      }`}
                    />
                  </div>
                  <div className="sm:col-span-4 border-t border-[#171717]/15 pt-2 sm:border-t-0 sm:border-l sm:pl-4 sm:pt-0">
                    <div className="font-mono-tech text-[10px] uppercase text-[#D94B2B]">
                      Deliverable
                    </div>
                    <div className="text-xs text-[#171717]/85">{t.deliverable}</div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Add Custom Notebook Task */}
          <form
            onSubmit={handleAddTask}
            className="mt-6 grid grid-cols-1 gap-2 border-t border-[#171717]/30 pt-5 sm:grid-cols-12"
          >
            <input
              type="text"
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              placeholder={`Add a custom ${weekMeta.label.toLowerCase()} note or task...`}
              className="border border-[#171717] bg-[#F2EBDD] px-3 py-2 text-xs sm:col-span-6"
            />
            <input
              type="text"
              value={newTaskDeliverable}
              onChange={(e) => setNewTaskDeliverable(e.target.value)}
              placeholder="Deliverable (optional)"
              className="border border-[#171717] bg-[#F2EBDD] px-3 py-2 text-xs sm:col-span-4"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1 border border-[#171717] bg-[#171717] px-4 py-2 font-mono-tech text-xs font-semibold uppercase text-[#F2EBDD] hover:bg-[#D94B2B] hover:border-[#D94B2B] cursor-pointer sm:col-span-2"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add Note</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
