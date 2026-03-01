import { useState, useEffect } from 'react'
import dayjs from 'dayjs'
import { getDiaryByDate, saveDiaryEntry } from '../lib/storage'
import type { DiaryEntry } from '../lib/storage'

const MOODS = ['😄', '😊', '😐', '😔', '😩', '🤢', '😴', '💪']

const SYMPTOMS = [
  '부종',
  '요통',
  '불면',
  '두통',
  '속쓰림',
  '빈뇨',
  '피로',
  '복통',
  '호흡곤란',
  '입덧',
]

export default function Diary() {
  const today = dayjs().format('YYYY-MM-DD')
  const [selectedDate, setSelectedDate] = useState(today)
  const [entry, setEntry] = useState<DiaryEntry>({
    id: today,
    date: today,
    mood: '',
    symptoms: [],
    memo: '',
  })
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    const existing = getDiaryByDate(selectedDate)
    if (existing) {
      setEntry(existing)
    } else {
      setEntry({
        id: selectedDate,
        date: selectedDate,
        mood: '',
        symptoms: [],
        memo: '',
      })
    }
    setSaved(false)
  }, [selectedDate])

  function toggleSymptom(s: string) {
    setEntry((e) => ({
      ...e,
      symptoms: e.symptoms.includes(s)
        ? e.symptoms.filter((x) => x !== s)
        : [...e.symptoms, s],
    }))
    setSaved(false)
  }

  function handleSave() {
    saveDiaryEntry(entry)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="pt-6 space-y-4">
      <h1 className="text-xl font-bold text-rose-600">컨디션 일지 📝</h1>

      {/* Date picker */}
      <div className="flex items-center gap-2">
        <button
          onClick={() =>
            setSelectedDate(
              dayjs(selectedDate).subtract(1, 'day').format('YYYY-MM-DD')
            )
          }
          className="p-2 rounded-full bg-white border border-rose-100 text-gray-500"
        >
          ◀
        </button>
        <input
          type="date"
          value={selectedDate}
          max={today}
          onChange={(e) => setSelectedDate(e.target.value)}
          className="flex-1 text-center border border-rose-100 rounded-xl px-3 py-2 bg-white text-sm"
        />
        <button
          onClick={() => {
            const next = dayjs(selectedDate).add(1, 'day').format('YYYY-MM-DD')
            if (next <= today) setSelectedDate(next)
          }}
          disabled={selectedDate >= today}
          className="p-2 rounded-full bg-white border border-rose-100 text-gray-500 disabled:opacity-30"
        >
          ▶
        </button>
      </div>

      {/* Mood */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-rose-50">
        <h2 className="text-sm font-semibold text-gray-500 mb-3">오늘 기분은?</h2>
        <div className="flex gap-2 flex-wrap">
          {MOODS.map((m) => (
            <button
              key={m}
              onClick={() => {
                setEntry((e) => ({ ...e, mood: m }))
                setSaved(false)
              }}
              className={`text-3xl p-1 rounded-xl transition-transform active:scale-90 ${
                entry.mood === m ? 'bg-rose-100 scale-110' : ''
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      {/* Symptoms */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-rose-50">
        <h2 className="text-sm font-semibold text-gray-500 mb-3">증상 (복수 선택)</h2>
        <div className="flex flex-wrap gap-2">
          {SYMPTOMS.map((s) => (
            <button
              key={s}
              onClick={() => toggleSymptom(s)}
              className={`px-3 py-1.5 rounded-full text-sm transition-colors ${
                entry.symptoms.includes(s)
                  ? 'bg-rose-400 text-white'
                  : 'bg-rose-50 text-rose-400 border border-rose-200'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Memo */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-rose-50">
        <h2 className="text-sm font-semibold text-gray-500 mb-2">메모</h2>
        <textarea
          value={entry.memo}
          onChange={(e) => {
            setEntry((ex) => ({ ...ex, memo: e.target.value }))
            setSaved(false)
          }}
          placeholder="오늘 어떠셨어요? 느낌, 생각, 기억하고 싶은 것들을 적어보세요 💕"
          rows={4}
          className="w-full border-none outline-none text-sm text-gray-700 resize-none placeholder-gray-300"
        />
      </div>

      {/* Save */}
      <button
        onClick={handleSave}
        className={`w-full py-3 rounded-2xl font-semibold text-white transition-colors ${
          saved ? 'bg-green-400' : 'bg-rose-400 active:bg-rose-500'
        }`}
      >
        {saved ? '✓ 저장됐어요!' : '저장하기'}
      </button>
    </div>
  )
}
