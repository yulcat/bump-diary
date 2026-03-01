import { useState, useEffect } from 'react'
import dayjs from 'dayjs'
import { getDiaryEntries, getKicks, getLetters, getSettings } from '../lib/storage'

interface DayCard {
  date: string
  diary?: ReturnType<typeof getDiaryEntries>[0]
  kickCount: number
  kickA: number
  kickB: number
  letters: ReturnType<typeof getLetters>
}

export default function Timeline() {
  const settings = getSettings()
  const [cards, setCards] = useState<DayCard[]>([])

  useEffect(() => {
    const diaryEntries = getDiaryEntries()
    const kicks = getKicks()
    const letters = getLetters()

    // Collect all unique dates
    const dateSet = new Set<string>()
    diaryEntries.forEach((e) => dateSet.add(e.date))
    kicks.forEach((k) => dateSet.add(k.date))
    letters.forEach((l) => dateSet.add(l.date))

    const sorted = [...dateSet].sort((a, b) => b.localeCompare(a))

    const result: DayCard[] = sorted.map((date) => {
      const dayKicks = kicks.filter((k) => k.date === date)
      return {
        date,
        diary: diaryEntries.find((e) => e.date === date),
        kickCount: dayKicks.length,
        kickA: dayKicks.filter((k) => k.baby === 'A').length,
        kickB: dayKicks.filter((k) => k.baby === 'B').length,
        letters: letters.filter((l) => l.date === date),
      }
    })

    setCards(result)
  }, [])

  return (
    <div className="pt-6 space-y-4">
      <h1 className="text-xl font-bold text-rose-600">타임라인 📅</h1>

      {cards.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <p className="text-5xl mb-4">📅</p>
          <p className="text-sm">아직 기록이 없어요</p>
          <p className="text-xs mt-1">태동, 일지, 편지를 기록하면 여기에 나타나요</p>
        </div>
      ) : (
        <div className="space-y-3">
          {cards.map((card) => (
            <div
              key={card.date}
              className="bg-white rounded-2xl p-4 shadow-sm border border-rose-50"
            >
              {/* Date header */}
              <div className="flex items-center gap-2 mb-3">
                <div className="bg-rose-400 text-white rounded-lg px-2 py-1 text-xs font-bold">
                  {dayjs(card.date).format('M/D')}
                </div>
                <span className="text-sm text-gray-500">
                  {dayjs(card.date).format('YYYY년 M월 D일 (ddd)')}
                </span>
              </div>

              <div className="space-y-2">
                {/* Kicks */}
                {card.kickCount > 0 && (
                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-base">👶</span>
                    <span className="text-gray-600">
                      태동 {card.kickCount}회
                    </span>
                    <span className="text-xs text-gray-400">
                      ({settings.babyA} {card.kickA} · {settings.babyB} {card.kickB})
                    </span>
                  </div>
                )}

                {/* Diary */}
                {card.diary && (
                  <div className="flex items-start gap-2 text-sm">
                    <span className="text-base">
                      {card.diary.mood || '📝'}
                    </span>
                    <div>
                      {card.diary.symptoms.length > 0 && (
                        <p className="text-gray-600 text-xs">
                          {card.diary.symptoms.join(' · ')}
                        </p>
                      )}
                      {card.diary.memo && (
                        <p className="text-gray-600 line-clamp-2">
                          {card.diary.memo}
                        </p>
                      )}
                    </div>
                  </div>
                )}

                {/* Letters */}
                {card.letters.length > 0 && (
                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-base">💌</span>
                    <span className="text-gray-600">
                      편지 {card.letters.length}통
                    </span>
                    <span className="text-xs text-gray-400">
                      {card.letters.map((l) => l.title).join(', ')}
                    </span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
