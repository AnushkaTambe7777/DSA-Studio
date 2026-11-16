import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronRight, Menu } from 'lucide-react';
import CourseSyllabus from '../components/lesson/CourseSyllabus';
import ReturnHomeButton from '../components/lesson/ReturnHomeButton';
import { LessonNavProvider } from '../components/lesson/slides/LessonNavContext';
import {
  linkedListCourse,
  linkedListLessons,
  lessonById,
  findLessonSection,
} from '../content/linked-lists/course';

const STORAGE_KEY = 'dsa-studio:linked-lists:completed';

const levelStyles: Record<string, string> = {
  Beginner: 'border-neon-green/30 bg-neon-green/10 text-neon-green',
  Intermediate: 'border-neon-blue/30 bg-neon-blue/10 text-neon-blue',
  Advanced: 'border-neon-orange/30 bg-neon-orange/10 text-neon-orange',
};

const loadCompleted = (): Set<string> => {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return new Set();
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return new Set();
    return new Set(parsed.filter((value): value is string => typeof value === 'string'));
  } catch {
    return new Set();
  }
};

const LinkedListPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [completed, setCompleted] = useState<Set<string>>(loadCompleted);
  const [collapsedSections, setCollapsedSections] = useState<Set<string>>(new Set());
  const [isDesktop, setIsDesktop] = useState(() => window.matchMedia('(min-width: 1280px)').matches);
  const [sidebarOpen, setSidebarOpen] = useState(isDesktop);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(completed)));
    } catch {
      // Storage can be unavailable (private mode or quota); progress still works for this session.
    }
  }, [completed]);

  useEffect(() => {
    const media = window.matchMedia('(min-width: 1280px)');
    const handleChange = () => {
      setIsDesktop(media.matches);
      setSidebarOpen(media.matches);
    };
    media.addEventListener('change', handleChange);
    return () => media.removeEventListener('change', handleChange);
  }, []);

  const requestedId = searchParams.get('lesson');
  const lesson = (requestedId && lessonById.get(requestedId)) || linkedListLessons[0];
  const section = findLessonSection(lesson.id);
  const lessonIndex = linkedListLessons.findIndex((item) => item.id === lesson.id);
  const previousLesson = lessonIndex > 0 ? linkedListLessons[lessonIndex - 1] : undefined;
  const nextLesson = lessonIndex < linkedListLessons.length - 1 ? linkedListLessons[lessonIndex + 1] : undefined;

  const completedCount = useMemo(
    () => linkedListLessons.filter((item) => completed.has(item.id)).length,
    [completed],
  );
  const progressPercent = Math.round((completedCount / linkedListLessons.length) * 100);
  const isCompleted = completed.has(lesson.id);
  const LessonBody = lesson.component;

  const selectLesson = (id: string) => {
    setSearchParams({ lesson: id });
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (!isDesktop) setSidebarOpen(false);
  };

  const toggleComplete = (id: string) => {
    setCompleted((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleSection = (id: string) => {
    setCollapsedSections((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const syllabusProps = {
    course: linkedListCourse,
    lessons: linkedListLessons,
    currentLessonId: lesson.id,
    completed,
    collapsedSections,
    completedCount,
    progressPercent,
    title: 'Linked List Syllabus',
    onToggleSection: toggleSection,
    onSelectLesson: selectLesson,
    onClose: () => setSidebarOpen(false),
  };

  return (
    <div className="flex flex-col gap-6 xl:flex-row xl:items-start">
      {isDesktop && (
        <aside className="sticky top-4 hidden shrink-0 xl:block">
          <motion.div
            initial={false}
            animate={{ width: sidebarOpen ? 300 : 52 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            className="relative"
          >
            {sidebarOpen ? (
              <CourseSyllabus {...syllabusProps} />
            ) : (
              <div className="panel flex h-[calc(100vh-2rem)] w-[52px] flex-col items-center gap-3 rounded-2xl py-3">
                <button
                  type="button"
                  onClick={() => setSidebarOpen(true)}
                  className="control-button flex h-8 w-8 items-center justify-center rounded-lg text-slate-200"
                  aria-label="Open syllabus"
                  title="Open syllabus"
                >
                  <ChevronRight size={16} />
                </button>

                <div className="relative my-1 w-1.5 flex-1 overflow-hidden rounded-full bg-white/8">
                  <div
                    className="absolute bottom-0 w-full rounded-full bg-gradient-to-t from-neon-blue to-neon-green transition-all duration-300"
                    style={{ height: `${progressPercent}%` }}
                  />
                </div>

                <span className="text-[9px] font-semibold text-slate-400">{progressPercent}%</span>
                <span
                  className="pb-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-slate-500"
                  style={{ writingMode: 'vertical-rl' }}
                >
                  Syllabus
                </span>
              </div>
            )}
          </motion.div>
        </aside>
      )}

      <div className="min-w-0 flex-1 space-y-6">
        <section className="panel rounded-[28px] p-5">
          <div className="flex items-start justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em]">
              <span className="text-neon-blue">Linked Lists Course</span>
              <span className="text-slate-600">/</span>
              <span className="text-slate-400">Lesson {lesson.number} of {linkedListLessons.length}</span>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <ReturnHomeButton />
              {!isDesktop && (
                <button
                  type="button"
                  onClick={() => setSidebarOpen(true)}
                  className="control-button flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-[11px] text-slate-200"
                  aria-label="Open course syllabus"
                >
                  <Menu size={14} />
                  Syllabus
                </button>
              )}
            </div>
          </div>

          <div className="mt-2 flex items-start justify-between gap-4">
            <div className="min-w-0">
              <h2 className="text-2xl font-semibold leading-tight text-white lg:text-3xl">{lesson.title}</h2>
              <p className="subtle-text mt-1 max-w-3xl text-sm leading-6 line-clamp-2">{lesson.summary}</p>
            </div>
            <button
              type="button"
              onClick={() => toggleComplete(lesson.id)}
              className={`hidden shrink-0 rounded-xl border px-3 py-2 text-xs font-medium transition-colors sm:inline-flex ${
                isCompleted
                  ? 'border-neon-green/40 bg-neon-green/10 text-neon-green'
                  : 'border-white/12 bg-white/5 text-slate-200 hover:border-neon-green/40 hover:text-neon-green'
              }`}
            >
              {isCompleted ? '✓ Complete' : 'Mark complete'}
            </button>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className={`rounded-full border px-3 py-1 text-xs font-medium ${levelStyles[lesson.level]}`}>
              {lesson.level}
            </span>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
              ⏱ {lesson.duration}
            </span>
            {section && (
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
                {section.title.replace(' — ', ' · ')}
              </span>
            )}
            {isCompleted && (
              <span className="rounded-full border border-neon-green/30 bg-neon-green/10 px-3 py-1 text-xs font-medium text-neon-green">
                ✓ Completed
              </span>
            )}
            <button
              type="button"
              onClick={() => toggleComplete(lesson.id)}
              className={`rounded-xl border px-3 py-1 text-xs font-medium transition-colors sm:hidden ${
                isCompleted
                  ? 'border-neon-green/40 bg-neon-green/10 text-neon-green'
                  : 'border-white/12 bg-white/5 text-slate-200'
              }`}
            >
              {isCompleted ? '✓ Complete' : 'Mark complete'}
            </button>
          </div>
        </section>

        <LessonNavProvider
          key={lesson.id}
          value={{
            previousLesson: previousLesson
              ? { label: `${previousLesson.number}. ${previousLesson.title}`, onClick: () => selectLesson(previousLesson.id) }
              : undefined,
            nextLesson: nextLesson
              ? { label: `${nextLesson.number}. ${nextLesson.title}`, onClick: () => selectLesson(nextLesson.id) }
              : undefined,
          }}
        >
          <LessonBody />
        </LessonNavProvider>
      </div>

      <AnimatePresence>
        {!isDesktop && sidebarOpen && (
          <motion.div
            key="syllabus-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/65 backdrop-blur-sm xl:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
        {!isDesktop && sidebarOpen && (
          <motion.aside
            key="syllabus-drawer"
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="fixed inset-y-0 left-0 z-50 w-[min(88vw,320px)] p-3 xl:hidden"
          >
            <CourseSyllabus {...syllabusProps} />
          </motion.aside>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LinkedListPage;