import { useState, useEffect } from 'react'
import dayjs from 'dayjs'
import { addKick, deleteKick, getKicksByDate, getSettings } from '../lib/storage'
import type { KickEvent } from '../lib/storage'

export default function KickCounter() {
  const settings = getSettings()
  const [kicks, setKicks] = useState<KickEvent[]>([])
  const [historyDates, setHistoryDates] = useState<string[]>([])

  useEffect(() => {
    refresh()
  }, [])

  function refresh() {
    const today = dayjs().format('YYYY-MM-DD')
    setKicks(getKicksByDate(today))
    const dates: string[] = []
    for (let i = 1; i <= 7; i++) {
      dates.push(dayjs().subtract(i, 'day').format('YYYY-MM-DD'))
    }
    setHistoryDates(dates)
  }

  function handleKick(baby: 'A' | 'B') {
    addKick(baby)
    refresh()
  }

  function handleDelete(id: string) {
    deleteKick(id)
    refresh()
  }

  const kickA = kicks.filter((k) => k.baby === 'A')
  const kickB = kicks.filter((k) => k.baby === 'B')

  return (
    <div className="pt-6 space-y-4">
      <h1 className="text-xl font-bold text-rose-600">태동 카운터 👶</h1>

      {/* Big tap buttons */}
      <div className="grid grid-cols-2 gap-4">
        <button
          onClick={() => handleKick('A')}
          className="bg-gradient-to-br from-rose-400 to-rose-500 text-white rounded-3xl p-6 flex flex-col items-center gap-2 shadow-lg active:scale-95 transition-transform"
        >
          <span className="text-5xl font-bold">{kickA.length}</span>
          <span className="text-lg font-semibold">{settings.babyA}</span>
          <span className="text-rose-100 text-sm">탭해서 기록</span>
        </button>
        <button
          onClick={() => handleKick('B')}
          className="bg-gradient-to-br from-amber-400 to-amber-500 text-white rounded-3xl p-6 flex flex-col items-center gap-2 shadow-lg active:scale-95 transition-transform"
        >
          <span className="text-5xl font-bold">{kickB.length}</span>
          <span className="text-lg font-semibold">{settings.babyB}</span>
          <span className="text-amber-100 text-sm">탭해서 기록</span>
        </button>
      </div>

      {/* Today's timeline */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-rose-50">
        <h2 className="text-sm font-semibold text-gray-500 mb-3">
          오늘 타임라인 ({kicks.length}회)
        </h2>
        {kicks.length === 0 ? (
          <p className="text-center text-gray-400 text-sm py-4">
            아직 기록이 없어요. 위 버튼을 눌러 태동을 기록하세요!
          </p>
        ) : (
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {[...kicks]
              .sort((a, b) => b.time.localeCompare(a.time))
              .map((k) => (
                <div
                  key={k.id}
                  className="flex items-center justify-between py-1 border-b border-gray-50"
                >
                  <div className="flex items-center gap-2">
                    <span
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white ${
                        k.baby === 'A' ? 'bg-rose-400' : 'bg-amber-400'
                      }`}
                    >
                      {k.baby === 'A' ? settings.babyA[0] : settings.babyB[0]}
                    </span>
                    <span className="text-sm text-gray-700">
                      {k.baby === 'A' ? settings.babyA : settings.babyB}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-400">
                      {dayjs(k.time).format('HH:mm')}
                    </span>
                    <button
                      onClick={() => handleDelete(k.id)}
                      className="text-gray-300 hover:text-red-400 text-xs transition-colors"
                    >
                      ✕
                    </button>
                  </div>
                </div>
              ))}
          </div>
        )}
      </div>

      {/* 7-day history */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-rose-50">
        <h2 className="text-sm font-semibold text-gray-500 mb-3">7일 히스토리</h2>
        <div className="space-y-2">
          {historyDates.map((date) => {
            const dayKicks = getKicksByDate(date)
            const a = dayKicks.filter((k) => k.baby === 'A').length
            const b = dayKicks.filter((k) => k.baby === 'B').length
            return (
              <div key={date} className="flex items-center gap-3">
                <span className="text-xs text-gray-400 w-16">
                  {dayjs(date).format('M/D')}
                </span>
                <div className="flex-1 flex gap-1">
                  <div className="flex-1 bg-rose-50 rounded-lg px-2 py-1 text-center">
                    <span className="text-xs font-semibold text-rose-500">{a}</span>
                  </div>
                  <div className="flex-1 bg-amber-50 rounded-lg px-2 py-1 text-center">
                    <span className="text-xs font-semibold text-amber-500">{b}</span>
                  </div>
                </div>
                <span className="text-xs text-gray-400 w-8 text-right">{a + b}회</span>
              </div>
            )
          })}
        </div>
        <div className="flex gap-1 mt-2 text-xs text-gray-400">
          <div className="flex-1 text-center">{settings.babyA}</div>
          <div className="flex-1 text-center">{settings.babyB}</div>
          <div className="w-8"></div>
        </div>
      </div>
    </div>
  )
}
