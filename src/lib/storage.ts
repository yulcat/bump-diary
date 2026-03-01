import dayjs from 'dayjs'

export interface Settings {
  dueDate: string // YYYY-MM-DD
  momName: string
  babyA: string
  babyB: string
}

export interface KickEvent {
  id: string
  baby: 'A' | 'B'
  time: string // ISO
  date: string // YYYY-MM-DD
}

export interface DiaryEntry {
  id: string
  date: string // YYYY-MM-DD
  mood: string // emoji
  symptoms: string[]
  memo: string
}

export interface Letter {
  id: string
  target: 'A' | 'B' | 'both'
  date: string // YYYY-MM-DD
  title: string
  content: string
}

const KEYS = {
  settings: 'bd_settings',
  kicks: 'bd_kicks',
  diary: 'bd_diary',
  letters: 'bd_letters',
}

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

function save<T>(key: string, data: T): void {
  localStorage.setItem(key, JSON.stringify(data))
}

// Settings
export function getSettings(): Settings {
  return load<Settings>(KEYS.settings, {
    dueDate: '2026-04-09',
    momName: '사모님',
    babyA: '아둥이',
    babyB: '바둥이',
  })
}

export function saveSettings(s: Settings): void {
  save(KEYS.settings, s)
}

// Kicks
export function getKicks(): KickEvent[] {
  return load<KickEvent[]>(KEYS.kicks, [])
}

export function addKick(baby: 'A' | 'B'): KickEvent {
  const kicks = getKicks()
  const event: KickEvent = {
    id: Date.now().toString(),
    baby,
    time: new Date().toISOString(),
    date: dayjs().format('YYYY-MM-DD'),
  }
  kicks.push(event)
  save(KEYS.kicks, kicks)
  return event
}

export function deleteKick(id: string): void {
  const kicks = getKicks().filter((k) => k.id !== id)
  save(KEYS.kicks, kicks)
}

export function getTodayKicks(): KickEvent[] {
  const today = dayjs().format('YYYY-MM-DD')
  return getKicks().filter((k) => k.date === today)
}

export function getKicksByDate(date: string): KickEvent[] {
  return getKicks().filter((k) => k.date === date)
}

// Diary
export function getDiaryEntries(): DiaryEntry[] {
  return load<DiaryEntry[]>(KEYS.diary, [])
}

export function getDiaryByDate(date: string): DiaryEntry | undefined {
  return getDiaryEntries().find((e) => e.date === date)
}

export function saveDiaryEntry(entry: DiaryEntry): void {
  const entries = getDiaryEntries().filter((e) => e.id !== entry.id)
  entries.push(entry)
  entries.sort((a, b) => b.date.localeCompare(a.date))
  save(KEYS.diary, entries)
}

// Letters
export function getLetters(): Letter[] {
  return load<Letter[]>(KEYS.letters, [])
}

export function saveLetter(letter: Letter): void {
  const letters = getLetters().filter((l) => l.id !== letter.id)
  letters.push(letter)
  letters.sort((a, b) => b.date.localeCompare(a.date))
  save(KEYS.letters, letters)
}

export function deleteLetter(id: string): void {
  const letters = getLetters().filter((l) => l.id !== id)
  save(KEYS.letters, letters)
}

// Export / Import
export function exportData(): string {
  return JSON.stringify({
    settings: getSettings(),
    kicks: getKicks(),
    diary: getDiaryEntries(),
    letters: getLetters(),
  }, null, 2)
}

export function importData(json: string): void {
  const data = JSON.parse(json)
  if (data.settings) save(KEYS.settings, data.settings)
  if (data.kicks) save(KEYS.kicks, data.kicks)
  if (data.diary) save(KEYS.diary, data.diary)
  if (data.letters) save(KEYS.letters, data.letters)
}
