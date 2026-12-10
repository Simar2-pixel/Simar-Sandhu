export const STORAGE_KEY = 'prettysites.dayform.v1';

export type HabitCategoryKey = 'mind' | 'body' | 'focus' | 'care';

export interface HabitCategory {
  label: string;
  color: string;
  icon: string;
}

export const categories: Record<HabitCategoryKey, HabitCategory> = {
  mind: { label: 'Derivations', color: '#c5c6ed', icon: 'book' },
  body: { label: 'Numericals', color: '#c8d8b9', icon: 'move' },
  focus: { label: 'Deep Focus', color: '#efc4a1', icon: 'sun' },
  care: { label: 'Lab & Formulae', color: '#bed6e0', icon: 'drop' },
};

export interface Habit {
  id: string;
  name: string;
  goal: string;
  category: HabitCategoryKey;
  created: string;
}

export interface DayformState {
  version: number;
  habits: Habit[];
  logs: Record<string, string[]>;
  moods?: Record<string, unknown>;
  sample?: boolean;
}

export interface DayStats {
  count: number;
  total: number;
  percent: number;
}

export interface PeriodStats {
  count: number;
  total: number;
  percent: number;
}

export function dateKey(date: Date = new Date()): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

export function shiftDate(key: string, offset: number): string {
  const [y, m, d] = key.split('-').map(Number);
  return dateKey(new Date(y, m - 1, d + offset, 12));
}

export function parseDate(key: string): Date {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d, 12);
}

export function weekDates(key: string): string[] {
  const day = parseDate(key).getDay();
  const monday = shiftDate(key, -((day + 6) % 7));
  return Array.from({ length: 7 }, (_, i) => shiftDate(monday, i));
}

export function seedState(today: string = dateKey()): DayformState {
  const habits: Habit[] = [
    { id: 'read', name: 'Electrostatics & Current derivations', goal: '2 matrix proofs', category: 'mind', created: shiftDate(today, -40) },
    { id: 'move', name: 'Ray & Wave Optics numericals', goal: '10 ISC problems', category: 'body', created: shiftDate(today, -40) },
    { id: 'focus', name: 'Electromagnetism timed practice', goal: '45-minute deep work', category: 'focus', created: shiftDate(today, -40) },
    { id: 'water', name: '2D Optics & WebGL lab check', goal: '1 simulation run', category: 'care', created: shiftDate(today, -40) },
    { id: 'breathe', name: 'KaTeX formula sheet recall', goal: '15 minutes active recall', category: 'mind', created: shiftDate(today, -40) },
  ];
  const logs: Record<string, string[]> = {};
  for (let offset = -34; offset <= 0; offset++) {
    const key = shiftDate(today, offset);
    logs[key] = habits
      .filter((_, i) => offset === 0 ? [0, 3, 4].includes(i) : ((-offset + i * 3) % 7 !== 0 && (-offset + i) % 9 !== 0))
      .map(h => h.id);
  }
  return { version: 1, habits, logs, moods: {}, sample: true };
}

export function validState(value: unknown): value is DayformState {
  if (!value || typeof value !== 'object') return false;
  const v = value as Partial<DayformState>;
  if (v.version !== 1 || !Array.isArray(v.habits) || v.habits.length > 100 || !v.logs || typeof v.logs !== 'object' || Array.isArray(v.logs)) {
    return false;
  }
  const ids = new Set<string>();
  for (const h of v.habits) {
    if (!h || typeof h.id !== 'string' || ids.has(h.id) || typeof h.name !== 'string' || !h.name.trim() || h.name.length > 60 || typeof h.goal !== 'string' || h.goal.length > 32 || !categories[h.category as HabitCategoryKey] || !/^\d{4}-\d{2}-\d{2}$/.test(h.created)) {
      return false;
    }
    ids.add(h.id);
  }
  return Object.entries(v.logs).every(([key, logs]) => /^\d{4}-\d{2}-\d{2}$/.test(key) && Array.isArray(logs) && logs.every(id => typeof id === 'string'));
}

export function completed(state: DayformState, key: string, id: string): boolean {
  return (state.logs[key] || []).includes(id);
}

export function eligibleHabits(state: DayformState, key: string): Habit[] {
  return state.habits.filter(h => h.created <= key);
}

export function dayStats(state: DayformState, key: string): DayStats {
  const habits = eligibleHabits(state, key);
  const count = habits.filter(h => completed(state, key, h.id)).length;
  return { count, total: habits.length, percent: habits.length ? Math.round(count / habits.length * 100) : 0 };
}

export function toggleHabit(state: DayformState, key: string, id: string): DayformState {
  const habit = state.habits.find(h => h.id === id);
  if (!habit || habit.created > key) return state;
  const values = new Set(state.logs[key] || []);
  if (values.has(id)) {
    values.delete(id);
  } else {
    values.add(id);
  }
  return { ...state, sample: false, logs: { ...state.logs, [key]: [...values] } };
}

export function streak(state: DayformState, id: string, today: string): number {
  const habit = state.habits.find(h => h.id === id);
  if (!habit) return 0;
  let key = completed(state, today, id) ? today : shiftDate(today, -1);
  let count = 0;
  while (key >= habit.created && completed(state, key, id) && count < 10000) {
    count++;
    key = shiftDate(key, -1);
  }
  return count;
}

export function periodStats(state: DayformState, keys: string[], today: string): PeriodStats {
  let count = 0, total = 0;
  for (const key of keys.filter(key => key <= today)) {
    const day = dayStats(state, key);
    count += day.count;
    total += day.total;
  }
  return { count, total, percent: total ? Math.round(count / total * 100) : 0 };
}

export function addHabit(
  state: DayformState,
  { name, goal, category }: { name: string; goal: string; category: HabitCategoryKey },
  today: string,
  id: string
): DayformState {
  name = String(name || '').trim();
  goal = String(goal || '').trim();
  if (!name || name.length > 60 || !goal || goal.length > 32 || !categories[category] || state.habits.length >= 100 || state.habits.some(h => h.id === id)) {
    throw new Error('Please enter a study habit name and a daily goal.');
  }
  return { ...state, sample: false, habits: [...state.habits, { id, name, goal, category, created: today }] };
}

export function completionColor(percent: number): string {
  return percent <= 40 ? '#df5e52' : percent <= 60 ? '#ee9638' : percent < 100 ? '#e9ba36' : '#2b9c59';
}

export function loadDayformState(): DayformState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (validState(parsed)) {
        return parsed;
      }
    }
  } catch (err) {
    console.error('Error loading dayform state:', err);
  }
  const fresh = seedState();
  saveDayformState(fresh);
  return fresh;
}

export function saveDayformState(state: DayformState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.error('Error saving dayform state:', err);
  }
}
