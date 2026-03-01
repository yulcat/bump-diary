import { useState, useEffect } from 'react'
import dayjs from 'dayjs'
import { getLetters, saveLetter, deleteLetter, getSettings } from '../lib/storage'
import type { Letter } from '../lib/storage'

type Tab = 'A' | 'B' | 'both'

export default function Letters() {
  const settings = getSettings()
  const [tab, setTab] = useState<Tab>('both')
  const [letters, setLetters] = useState<Letter[]>([])
  const [writing, setWriting] = useState(false)
  const [form, setForm] = useState<Letter>({
    id: '',
    target: 'both',
    date: dayjs().format('YYYY-MM-DD'),
    title: '',
    content: '',
  })
  const [viewing, setViewing] = useState<Letter | null>(null)

  useEffect(() => {
    setLetters(getLetters())
  }, [])

  function refresh() {
    setLetters(getLetters())
  }

  const tabs: { key: Tab; label: string }[] = [
    { key: 'both', label: '둘 다에게' },
    { key: 'A', label: `${settings.babyA}에게` },
    { key: 'B', label: `${settings.babyB}에게` },
  ]

  const filtered = letters.filter((l) => l.target === tab)

  function openNew() {
    setForm({
      id: Date.now().toString(),
      target: tab,
      date: dayjs().format('YYYY-MM-DD'),
      title: '',
      content: '',
    })
    setWriting(true)
  }

  function handleSave() {
    if (!form.title.trim() || !form.content.trim()) return
    saveLetter(form)
    refresh()
    setWriting(false)
  }

  function handleDelete(id: string) {
    if (confirm('편지를 삭제할까요?')) {
      deleteLetter(id)
      refresh()
      setViewing(null)
    }
  }

  if (writing) {
    return (
      <div className="pt-6 space-y-4">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setWriting(false)}
            className="text-gray-400 p-1"
          >
            ← 뒤로
          </button>
          <h1 className="text-lg font-bold text-rose-600">새 편지 쓰기 💌</h1>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-rose-50 space-y-3">
          <div>
            <label className="text-xs text-gray-400">받는 아이</label>
            <div className="flex gap-2 mt-1">
              {tabs.map((t) => (
                <button
                  key={t.key}
                  onClick={() => setForm((f) => ({ ...f, target: t.key }))}
                  className={`flex-1 py-1.5 rounded-lg text-sm transition-colors ${
                    form.target === t.key
                      ? 'bg-rose-400 text-white'
                      : 'bg-rose-50 text-rose-400'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="text-xs text-gray-400">제목</label>
            <input
              value={form.title}
              onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
              placeholder="편지 제목"
              className="w-full mt-1 border border-rose-100 rounded-xl px-3 py-2 text-sm outline-none focus:border-rose-300"
            />
          </div>
          <div>
            <label className="text-xs text-gray-400">내용</label>
            <textarea
              value={form.content}
              onChange={(e) => setForm((f) => ({ ...f, content: e.target.value }))}
              placeholder="사랑하는 아이에게 하고 싶은 말을 적어주세요 💕"
              rows={10}
              className="w-full mt-1 border border-rose-100 rounded-xl px-3 py-2 text-sm outline-none focus:border-rose-300 resize-none"
            />
          </div>
        </div>
        <button
          onClick={handleSave}
          className="w-full py-3 rounded-2xl font-semibold text-white bg-rose-400 active:bg-rose-500"
        >
          편지 저장 💌
        </button>
      </div>
    )
  }

  if (viewing) {
    return (
      <div className="pt-6 space-y-4">
        <div className="flex items-center justify-between">
          <button onClick={() => setViewing(null)} className="text-gray-400 p-1">
            ← 뒤로
          </button>
          <button
            onClick={() => handleDelete(viewing.id)}
            className="text-red-300 text-sm"
          >
            삭제
          </button>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-rose-50">
          <p className="text-xs text-gray-400 mb-1">{viewing.date}</p>
          <p className="text-xs text-rose-400 mb-3">
            {viewing.target === 'both'
              ? `${settings.babyA} & ${settings.babyB}에게`
              : viewing.target === 'A'
              ? `${settings.babyA}에게`
              : `${settings.babyB}에게`}
          </p>
          <h2 className="text-xl font-bold text-gray-800 mb-4">{viewing.title}</h2>
          <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">
            {viewing.content}
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="pt-6 space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-rose-600">편지함 💌</h1>
        <button
          onClick={openNew}
          className="bg-rose-400 text-white rounded-full px-4 py-1.5 text-sm font-medium"
        >
          + 쓰기
        </button>
      </div>

      {/* Tabs */}
      <div className="flex bg-rose-50 rounded-xl p-1 gap-1">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`flex-1 py-2 rounded-lg text-sm transition-colors ${
              tab === t.key ? 'bg-white text-rose-500 font-semibold shadow-sm' : 'text-gray-400'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Letter list */}
      {filtered.length === 0 ? (
        <div className="text-center py-12 text-gray-400">
          <p className="text-4xl mb-3">💌</p>
          <p className="text-sm">아직 편지가 없어요</p>
          <p className="text-xs mt-1">위 버튼을 눌러 첫 편지를 써보세요</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((l) => (
            <button
              key={l.id}
              onClick={() => setViewing(l)}
              className="w-full bg-white rounded-2xl p-4 shadow-sm border border-rose-50 text-left active:scale-95 transition-transform"
            >
              <p className="text-xs text-gray-400 mb-1">{l.date}</p>
              <p className="font-semibold text-gray-800">{l.title}</p>
              <p className="text-sm text-gray-500 mt-1 line-clamp-2">{l.content}</p>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
