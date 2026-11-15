import React from 'react';
import { ChevronLeft } from 'lucide-react';

interface SyllabusLesson {
  id: string;
  number: number;
  title: string;
}

interface SyllabusSection {
  id: string;
  title: string;
  lessons: SyllabusLesson[];
}

interface CourseSyllabusProps {
  course: SyllabusSection[];
  lessons: SyllabusLesson[];
  currentLessonId: string;
  completed: Set<string>;
  collapsedSections: Set<string>;
  completedCount: number;
  progressPercent: number;
  title?: string;
  onToggleSection: (id: string) => void;
  onSelectLesson: (id: string) => void;
  onClose: () => void;
}

const CourseSyllabus: React.FC<CourseSyllabusProps> = ({
  course,
  lessons,
  currentLessonId,
  completed,
  collapsedSections,
  completedCount,
  progressPercent,
  title = 'Course Syllabus',
  onToggleSection,
  onSelectLesson,
  onClose,
}) => (
  <div className="panel flex max-h-[calc(100vh-2rem)] flex-col overflow-hidden rounded-3xl">
    <div className="flex items-start justify-between gap-3 border-b border-white/8 p-4">
      <div>
        <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-neon-green">Course</p>
        <h3 className="mt-1 text-lg font-semibold text-white">{title}</h3>
      </div>
      <div className="flex items-center gap-1.5">
        <span className="rounded-full border border-white/10 bg-white/5 px-2 py-1 text-[10px] text-slate-300">
          {lessons.length} lessons
        </span>
        <button
          type="button"
          onClick={onClose}
          className="control-button flex h-8 w-8 items-center justify-center rounded-lg text-slate-300"
          aria-label="Close syllabus"
          title="Close syllabus"
        >
          <ChevronLeft size={16} />
        </button>
      </div>
    </div>

    <div className="px-4 pt-3">
      <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.18em] text-slate-500">
        <span>Completed</span>
        <span>{completedCount} / {lessons.length} · {progressPercent}%</span>
      </div>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/8">
        <div
          className="h-full rounded-full bg-gradient-to-r from-neon-blue to-neon-green transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>
    </div>

    <div className="syllabus-scroll min-h-0 flex-1 overflow-y-auto px-3 py-3">
      {course.map((courseSection) => {
        const sectionCompleted = courseSection.lessons.filter((item) => completed.has(item.id)).length;
        const collapsed = collapsedSections.has(courseSection.id);

        return (
          <div key={courseSection.id} className="mb-3 last:mb-0">
            <button
              type="button"
              onClick={() => onToggleSection(courseSection.id)}
              className="flex w-full items-start justify-between gap-2 rounded-lg px-1 py-1 text-left transition-colors hover:text-white"
              aria-expanded={!collapsed}
            >
              <span className="text-[10px] font-semibold uppercase leading-4 tracking-[0.14em] text-slate-400">
                {courseSection.title}
              </span>
              <span className="mt-0.5 flex shrink-0 items-center gap-1 text-[10px] text-slate-500">
                {sectionCompleted}/{courseSection.lessons.length}
                <span className="text-slate-400">{collapsed ? '▸' : '▾'}</span>
              </span>
            </button>

            {!collapsed && (
              <div className="mt-1 space-y-0.5">
                {courseSection.lessons.map((item) => {
                  const active = item.id === currentLessonId;
                  const done = completed.has(item.id);

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onSelectLesson(item.id)}
                      aria-current={active ? 'step' : undefined}
                      className={`flex w-full items-start gap-2 rounded-lg px-2 py-1.5 text-left text-[12px] leading-5 transition-colors ${
                        active
                          ? 'bg-neon-blue/12 text-neon-blue ring-1 ring-inset ring-neon-blue/25'
                          : done
                            ? 'text-slate-300 hover:bg-white/5'
                            : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full border text-[9px] font-semibold ${
                          done
                            ? 'border-neon-green/40 bg-neon-green/10 text-neon-green'
                            : active
                              ? 'border-neon-blue/40 bg-neon-blue/10 text-neon-blue'
                              : 'border-white/10 text-slate-500'
                        }`}
                      >
                        {done ? '✓' : item.number}
                      </span>
                      <span className="min-w-0 flex-1">{item.title}</span>
                      {active && <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-neon-blue" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>

    <p className="border-t border-white/8 px-4 py-2.5 text-[9px] leading-4 text-slate-600">
      Progress is saved in this browser.
    </p>
  </div>
);

export default CourseSyllabus;
