import React, { useState, useEffect, useMemo } from 'react';
import { 
  CheckCircle2, 
  Circle, 
  Flame, 
  Calendar, 
  ChevronLeft, 
  ChevronRight, 
  Plus, 
  BookOpen, 
  Activity, 
  Sun, 
  Sparkles, 
  RotateCcw,
  Check,
  X,
  Target
} from 'lucide-react';
import {
  categories,
  dateKey,
  shiftDate,
  parseDate,
  weekDates,
  loadDayformState,
  saveDayformState,
  completed,
  eligibleHabits,
  dayStats,
  toggleHabit,
  streak,
  periodStats,
  addHabit,
  completionColor,
  seedState,
  DayformState,
  HabitCategoryKey
} from '../utils/dayform';

interface StudyHabitsTrackerProps {
  onExploreModule?: (moduleId: string) => void;
}

export function StudyHabitsTracker({ onExploreModule }: StudyHabitsTrackerProps) {
  const [todayKey] = useState<string>(() => dateKey());
  const [selectedDate, setSelectedDate] = useState<string>(() => dateKey());
  const [state, setState] = useState<DayformState>(() => loadDayformState());
  const [selectedCategory, setSelectedCategory] = useState<HabitCategoryKey | 'all'>('all');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newName, setNewName] = useState('');
  const [newGoal, setNewGoal] = useState('');
  const [newCategory, setNewCategory] = useState<HabitCategoryKey>('mind');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Sync state with localStorage
  useEffect(() => {
    saveDayformState(state);
  }, [state]);

  const currentWeekDates = useMemo(() => {
    return weekDates(selectedDate);
  }, [selectedDate]);

  const dayStatistics = useMemo(() => {
    return dayStats(state, selectedDate);
  }, [state, selectedDate]);

  const weekStatistics = useMemo(() => {
    return periodStats(state, currentWeekDates, todayKey);
  }, [state, currentWeekDates, todayKey]);

  const currentHabits = useMemo(() => {
    const list = eligibleHabits(state, selectedDate);
    if (selectedCategory === 'all') return list;
    return list.filter(h => h.category === selectedCategory);
  }, [state, selectedDate, selectedCategory]);

  const handleToggle = (habitId: string) => {
    setState(prev => toggleHabit(prev, selectedDate, habitId));
  };

  const handlePrevWeek = () => {
    setSelectedDate(prev => shiftDate(prev, -7));
  };

  const handleNextWeek = () => {
    setSelectedDate(prev => shiftDate(prev, 7));
  };

  const handleSelectToday = () => {
    setSelectedDate(todayKey);
  };

  const handleResetData = () => {
    if (window.confirm('Reset study habit logs to ISC Class XII baseline schedule?')) {
      const fresh = seedState(todayKey);
      setState(fresh);
      saveDayformState(fresh);
    }
  };

  const handleCreateHabit = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setErrorMsg(null);
      const generatedId = 'habit_' + Date.now().toString(36);
      const nextState = addHabit(
        state,
        { name: newName, goal: newGoal, category: newCategory },
        todayKey,
        generatedId
      );
      setState(nextState);
      setNewName('');
      setNewGoal('');
      setIsAddModalOpen(false);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setErrorMsg(err.message);
      } else {
        setErrorMsg('Failed to add study habit.');
      }
    }
  };

  // Format date display (e.g. Wednesday, November 6, 2026)
  const formattedSelectedDate = useMemo(() => {
    const d = parseDate(selectedDate);
    return d.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  }, [selectedDate]);

  const getCategoryIcon = (cat: HabitCategoryKey) => {
    switch (cat) {
      case 'mind':
        return <BookOpen size={13} />;
      case 'body':
        return <Activity size={13} />;
      case 'focus':
        return <Sun size={13} />;
      case 'care':
        return <Sparkles size={13} />;
    }
  };

  return (
    <section id="study-protocol" className="w-full">
      <div className="daily-focus-container space-y-6">
        
        {/* TOP META ROW */}
        <div className="focus-meta-row flex-wrap gap-3">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#4ed5e2] animate-pulse" />
            <span className="focus-tag">
              ISC CLASS XII STUDY PROTOCOL // DAYFORM V1
            </span>
          </div>

          <div className="flex items-center gap-2">
            {selectedDate !== todayKey && (
              <button
                onClick={handleSelectToday}
                className="px-2.5 py-1 text-[11px] font-mono text-cyan-300 bg-[#4ed5e2]/10 border border-[#4ed5e2]/30 rounded-md hover:bg-[#4ed5e2]/20 transition-colors cursor-pointer"
              >
                JUMP TO TODAY
              </button>
            )}

            <button
              onClick={() => setIsAddModalOpen(true)}
              className="slider-arrow-btn flex items-center gap-1.5 text-xs text-white bg-cyan-950/40 border-[#4ed5e2]/40 hover:bg-[#4ed5e2]/20"
              title="Add habit"
            >
              <Plus size={13} className="text-[#4ed5e2]" />
              <span>NEW HABIT</span>
            </button>

            <button
              onClick={handleResetData}
              className="slider-arrow-btn text-slate-400 hover:text-slate-200"
              title="Reset to default seed data"
            >
              <RotateCcw size={13} />
            </button>
          </div>
        </div>

        {/* MAIN TITLE & STATS STRIP */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/5 pb-4">
          <div>
            <h2 className="focus-main-heading mb-1 text-white">
              Daily Study Routines & Habit Matrix
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 font-light max-w-xl">
              Consistent daily practice for CISCE ISC XII Physics: track derivations, numericals, timed focus drills, and virtual lab checks.
            </p>
          </div>

          {/* Quick Metrics Badge */}
          <div className="flex items-center gap-4 bg-black/40 border border-white/10 rounded-xl px-4 py-2.5">
            <div className="text-right">
              <span className="text-[10px] font-mono text-slate-400 uppercase block">Selected Day</span>
              <span className="text-lg font-mono font-bold" style={{ color: completionColor(dayStatistics.percent) }}>
                {dayStatistics.percent}%
              </span>
              <span className="text-[10px] font-mono text-slate-500 ml-1">
                ({dayStatistics.count}/{dayStatistics.total})
              </span>
            </div>

            <div className="w-[1px] h-8 bg-white/10" />

            <div className="text-right">
              <span className="text-[10px] font-mono text-slate-400 uppercase block">Week Rate</span>
              <span className="text-lg font-mono font-bold text-[#4ed5e2]">
                {weekStatistics.percent}%
              </span>
              <span className="text-[10px] font-mono text-slate-500 ml-1">
                ({weekStatistics.count}/{weekStatistics.total})
              </span>
            </div>
          </div>
        </div>

        {/* 7-DAY WEEK VIEW SELECTOR */}
        <div className="flex items-center justify-between gap-2">
          <button
            onClick={handlePrevWeek}
            className="slider-arrow-btn p-2"
            title="Previous 7 days"
          >
            <ChevronLeft size={16} />
          </button>

          <div className="grid grid-cols-7 gap-1.5 sm:gap-2 flex-1">
            {currentWeekDates.map((key) => {
              const d = parseDate(key);
              const dayName = d.toLocaleDateString('en-US', { weekday: 'narrow' });
              const dayNum = d.getDate();
              const isSelected = key === selectedDate;
              const isToday = key === todayKey;
              const stats = dayStats(state, key);
              const color = completionColor(stats.percent);

              return (
                <button
                  key={key}
                  onClick={() => setSelectedDate(key)}
                  className={`relative flex flex-col items-center justify-center py-2 sm:py-2.5 px-1 rounded-xl transition-all cursor-pointer border ${
                    isSelected 
                      ? 'bg-cyan-950/40 border-[#4ed5e2] shadow-[0_0_15px_rgba(78,213,226,0.15)]' 
                      : 'bg-black/30 border-white/5 hover:border-white/20 hover:bg-white/[0.02]'
                  }`}
                >
                  <span className="text-[10px] font-mono text-slate-400 uppercase">
                    {dayName}
                  </span>
                  <span className={`text-xs sm:text-sm font-mono font-semibold my-0.5 ${isSelected ? 'text-white' : 'text-slate-300'}`}>
                    {dayNum}
                  </span>
                  
                  {/* Status Indicator Dot */}
                  <div className="flex items-center gap-1 mt-0.5">
                    <span 
                      className="w-1.5 h-1.5 rounded-full" 
                      style={{ 
                        backgroundColor: stats.count > 0 ? color : 'rgba(255,255,255,0.1)',
                        boxShadow: stats.count > 0 ? `0 0 6px ${color}` : 'none'
                      }} 
                    />
                  </div>

                  {isToday && (
                    <span className="absolute -top-1.5 px-1 py-0.2 bg-[#4ed5e2] text-black text-[8px] font-mono font-bold rounded-full">
                      TODAY
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <button
            onClick={handleNextWeek}
            className="slider-arrow-btn p-2"
            title="Next 7 days"
          >
            <ChevronRight size={16} />
          </button>
        </div>

        {/* DATE & CATEGORY FILTER ROW */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
          <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
            <Calendar size={14} className="text-[#4ed5e2]" />
            <span className="text-white font-medium">{formattedSelectedDate}</span>
            {selectedDate === todayKey && (
              <span className="px-1.5 py-0.5 bg-[#4ed5e2]/10 border border-[#4ed5e2]/30 text-[#4ed5e2] text-[10px] rounded">
                CURRENT
              </span>
            )}
          </div>

          {/* Category Filter Chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-2.5 py-1 text-xs font-mono rounded-lg transition-colors cursor-pointer border ${
                selectedCategory === 'all'
                  ? 'bg-white/10 text-white border-white/20'
                  : 'bg-black/30 text-slate-400 border-white/5 hover:text-white'
              }`}
            >
              All ({eligibleHabits(state, selectedDate).length})
            </button>
            {(Object.keys(categories) as HabitCategoryKey[]).map((catKey) => {
              const cat = categories[catKey];
              const isCatActive = selectedCategory === catKey;
              return (
                <button
                  key={catKey}
                  onClick={() => setSelectedCategory(catKey)}
                  className={`flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono rounded-lg transition-colors cursor-pointer border ${
                    isCatActive
                      ? 'text-white border-white/30 bg-white/10'
                      : 'bg-black/30 text-slate-400 border-white/5 hover:text-white'
                  }`}
                >
                  <span 
                    className="w-2 h-2 rounded-full" 
                    style={{ backgroundColor: cat.color }} 
                  />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* HABITS CHECKLIST */}
        <div className="space-y-2.5">
          {currentHabits.length === 0 ? (
            <div className="p-8 rounded-xl bg-black/30 border border-white/5 text-center">
              <p className="text-sm text-slate-400 font-light">No study habits found in this category.</p>
              <button
                onClick={() => setSelectedCategory('all')}
                className="mt-3 text-xs font-mono text-[#4ed5e2] hover:underline cursor-pointer"
              >
                View all habits
              </button>
            </div>
          ) : (
            currentHabits.map((habit) => {
              const isDone = completed(state, selectedDate, habit.id);
              const habitStreak = streak(state, habit.id, todayKey);
              const catInfo = categories[habit.category];

              return (
                <div
                  key={habit.id}
                  onClick={() => handleToggle(habit.id)}
                  className={`group flex items-center justify-between gap-3 p-3.5 sm:p-4 rounded-xl border transition-all cursor-pointer ${
                    isDone
                      ? 'bg-cyan-950/20 border-cyan-500/30 shadow-[0_0_15px_rgba(78,213,226,0.06)]'
                      : 'bg-black/40 border-white/5 hover:border-white/15 hover:bg-black/60'
                  }`}
                >
                  {/* Left: Checkbox & Name/Goal */}
                  <div className="flex items-center gap-3.5 min-w-0">
                    <button
                      type="button"
                      className={`w-6 h-6 rounded-lg flex items-center justify-center transition-all shrink-0 ${
                        isDone
                          ? 'bg-[#4ed5e2] text-black shadow-[0_0_10px_rgba(78,213,226,0.5)]'
                          : 'bg-white/5 border border-white/15 text-transparent group-hover:border-[#4ed5e2]/60'
                      }`}
                    >
                      <Check size={14} className={isDone ? 'stroke-[3]' : 'opacity-0'} />
                    </button>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-0.5">
                        <span className={`text-sm sm:text-base font-medium truncate ${
                          isDone ? 'text-white line-through opacity-85' : 'text-slate-100'
                        }`}>
                          {habit.name}
                        </span>

                        <span 
                          className="text-[10px] font-mono px-2 py-0.5 rounded-full border flex items-center gap-1"
                          style={{
                            borderColor: `${catInfo.color}40`,
                            backgroundColor: `${catInfo.color}15`,
                            color: catInfo.color
                          }}
                        >
                          {getCategoryIcon(habit.category)}
                          <span>{catInfo.label}</span>
                        </span>
                      </div>

                      <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                        <span className="flex items-center gap-1 text-slate-300">
                          <Target size={11} className="text-[#4ed5e2]" />
                          <span>Goal: {habit.goal}</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Right: Streak & Actions */}
                  <div className="flex items-center gap-3 shrink-0">
                    {habitStreak > 0 && (
                      <div 
                        className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-500/10 border border-amber-500/25 text-amber-300 text-xs font-mono"
                        title={`${habitStreak} consecutive active day streak`}
                      >
                        <Flame size={13} className="text-amber-400 fill-amber-400/30" />
                        <span>{habitStreak}d</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* ADD HABIT MODAL */}
        {isAddModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <div className="card-cell w-full max-w-md p-6 bg-[#0a0b0e] border border-white/15 rounded-2xl shadow-2xl relative">
              <div className="flex items-center justify-between mb-4 border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <Plus size={16} className="text-[#4ed5e2]" />
                  <h3 className="text-base font-semibold text-white">Add Physics Study Routine</h3>
                </div>
                <button
                  onClick={() => setIsAddModalOpen(false)}
                  className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/10"
                >
                  <X size={16} />
                </button>
              </div>

              {errorMsg && (
                <div className="p-3 mb-4 rounded-lg bg-red-950/40 border border-red-500/30 text-red-200 text-xs font-mono">
                  {errorMsg}
                </div>
              )}

              <form onSubmit={handleCreateHabit} className="space-y-4">
                <div>
                  <label className="text-xs font-mono text-slate-300 block mb-1.5 uppercase">
                    Study Habit / Routine Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Biot-Savart Law derivations"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    maxLength={60}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-white text-xs font-mono focus:outline-none focus:border-[#4ed5e2]"
                  />
                </div>

                <div>
                  <label className="text-xs font-mono text-slate-300 block mb-1.5 uppercase">
                    Daily Target / Goal
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 2 proofs or 30 mins"
                    value={newGoal}
                    onChange={(e) => setNewGoal(e.target.value)}
                    maxLength={32}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-white text-xs font-mono focus:outline-none focus:border-[#4ed5e2]"
                  />
                </div>

                <div>
                  <label className="text-xs font-mono text-slate-300 block mb-1.5 uppercase">
                    Category
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {(Object.keys(categories) as HabitCategoryKey[]).map((catKey) => {
                      const c = categories[catKey];
                      const isSelected = newCategory === catKey;
                      return (
                        <button
                          key={catKey}
                          type="button"
                          onClick={() => setNewCategory(catKey)}
                          className={`p-2.5 rounded-xl border text-xs font-mono flex items-center gap-2 cursor-pointer transition-all ${
                            isSelected
                              ? 'bg-cyan-950/40 border-[#4ed5e2] text-white'
                              : 'bg-black/30 border-white/10 text-slate-400 hover:text-white'
                          }`}
                        >
                          <span 
                            className="w-2.5 h-2.5 rounded-full shrink-0" 
                            style={{ backgroundColor: c.color }} 
                          />
                          <span className="truncate">{c.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsAddModalOpen(false)}
                    className="flex-1 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-slate-300 hover:text-white transition-colors cursor-pointer"
                  >
                    CANCEL
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2.5 rounded-xl bg-[#4ed5e2] text-black font-semibold text-xs font-mono hover:bg-[#68e4f0] transition-colors cursor-pointer shadow-lg"
                  >
                    SAVE HABIT
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
