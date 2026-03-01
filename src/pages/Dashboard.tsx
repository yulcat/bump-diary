import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import dayjs from 'dayjs'
import { getSettings, getTodayKicks } from '../lib/storage'

export default function Dashboard() {
  const navigate = useNavigate()
  const settings = getSettings()
  const [daysLeft, setDaysLeft] = useState(0)
  const todayKicks = getTodayKicks()

  useEffect(() => {
    const due = dayjs(settings.dueDate)
    const today = dayjs().startOf('day')
    setDaysLeft(due.diff(today, 'day'))
  }, [settings.dueDate])

  const kickA = todayKicks.filter((k) => k.baby === 'A').length
  const kickB = todayKicks.filter((k) => k.baby === 'B').length

  return (
    <div className="pt-6 space-y-4">
      {/* Header */}
      <div className="text-center mb-2">
        <p className="text-rose-400 text-sm font-medium">오늘도 잘 버텨줘서 고마워 💕</p>
        <h1 className="text-2xl font-bold text-rose-600">{settings.momName}의 임신일기</h1>
      </div>

      {/* D-day Card */}
      <div className="bg-gradient-to-br from-rose-400 to-rose-500 rounded-3xl p-6 text-white shadow-lg">
        <p className="text-rose-100 text-sm mb-1">출산 예정일까지</p>
        <div className="flex items-baseline gap-2">
          <span className="text-6xl font-bold">D-{daysLeft}</span>
        </div>
        <p className="text-rose-100 text-sm mt-2">
          예정일: {dayjs(settings.dueDate).format('YYYY년 M월 D일')}
        </p>
        <div className="mt-3 flex gap-3">
          <span className="bg-white/20 rounded-full px-3 py-1 text-sm">
            {settings.babyA} 🌱
          </span>
          <span className="bg-white/20 rounded-full px-3 py-1 text-sm">
            {settings.babyB} 🌿
          </span>
        </div>
      </div>

      {/* Today's kicks */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-rose-50">
        <h2 className="text-sm font-semibold text-gray-500 mb-3">오늘 태동 현황</h2>
        <div className="flex gap-4">
          <div className="flex-1 bg-rose-50 rounded-xl p-3 text-center">
            <p className="text-3xl font-bold text-rose-500">{kickA}</p>
            <p className="text-xs text-gray-500 mt-1">{settings.babyA} 태동</p>
          </div>
          <div className="flex-1 bg-amber-50 rounded-xl p-3 text-center">
            <p className="text-3xl font-bold text-amber-500">{kickB}</p>
            <p className="text-xs text-gray-500 mt-1">{settings.babyB} 태동</p>
          </div>
        </div>
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={() => navigate('/kick')}
          className="bg-white rounded-2xl p-4 shadow-sm border border-rose-50 flex flex-col items-center gap-2 active:scale-95 transition-transform"
        >
          <span className="text-3xl">👶</span>
          <span className="text-sm font-medium text-gray-700">태동 기록</span>
        </button>
        <button
          onClick={() => navigate('/diary')}
          className="bg-white rounded-2xl p-4 shadow-sm border border-rose-50 flex flex-col items-center gap-2 active:scale-95 transition-transform"
        >
          <span className="text-3xl">📝</span>
          <span className="text-sm font-medium text-gray-700">오늘 일지</span>
        </button>
        <button
          onClick={() => navigate('/letters')}
          className="bg-white rounded-2xl p-4 shadow-sm border border-rose-50 flex flex-col items-center gap-2 active:scale-95 transition-transform"
        >
          <span className="text-3xl">💌</span>
          <span className="text-sm font-medium text-gray-700">편지 쓰기</span>
        </button>
        <button
          onClick={() => navigate('/timeline')}
          className="bg-white rounded-2xl p-4 shadow-sm border border-rose-50 flex flex-col items-center gap-2 active:scale-95 transition-transform"
        >
          <span className="text-3xl">📅</span>
          <span className="text-sm font-medium text-gray-700">타임라인</span>
        </button>
      </div>

      {/* Week progress */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-rose-50">
        <h2 className="text-sm font-semibold text-gray-500 mb-2">임신 주수</h2>
        <p className="text-lg font-bold text-rose-600">
          {Math.max(0, Math.floor((280 - daysLeft) / 7))}주{' '}
          {Math.max(0, (280 - daysLeft) % 7)}일
        </p>
        <div className="mt-2 bg-rose-100 rounded-full h-2">
          <div
            className="bg-rose-400 h-2 rounded-full transition-all"
            style={{ width: `${Math.min(100, Math.max(0, ((280 - daysLeft) / 280) * 100))}%` }}
          />
        </div>
        <p className="text-xs text-gray-400 mt-1">
          총 280일 중 {Math.min(280, 280 - daysLeft)}일 경과
        </p>
      </div>
    </div>
  )
}
