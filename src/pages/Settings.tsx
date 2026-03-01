import { useState } from 'react'
import { getSettings, saveSettings, exportData, importData } from '../lib/storage'

export default function Settings() {
  const [settings, setSettings] = useState(getSettings())
  const [saved, setSaved] = useState(false)
  const [importMsg, setImportMsg] = useState('')

  function handleSave() {
    saveSettings(settings)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  function handleExport() {
    const json = exportData()
    const blob = new Blob([json], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `bump-diary-backup-${new Date().toISOString().split('T')[0]}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  function handleImport(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      try {
        importData(ev.target?.result as string)
        setImportMsg('✓ 데이터를 불러왔어요! 페이지를 새로고침하세요.')
      } catch {
        setImportMsg('오류: 올바른 백업 파일이 아닙니다.')
      }
    }
    reader.readAsText(file)
    e.target.value = ''
  }

  return (
    <div className="pt-6 space-y-4">
      <h1 className="text-xl font-bold text-rose-600">설정 ⚙️</h1>

      {/* Basic settings */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-rose-50 space-y-4">
        <h2 className="text-sm font-semibold text-gray-500">기본 정보</h2>

        <div>
          <label className="text-xs text-gray-400 block mb-1">엄마 이름/별명</label>
          <input
            value={settings.momName}
            onChange={(e) => setSettings((s) => ({ ...s, momName: e.target.value }))}
            className="w-full border border-rose-100 rounded-xl px-3 py-2 text-sm outline-none focus:border-rose-300"
          />
        </div>

        <div>
          <label className="text-xs text-gray-400 block mb-1">출산 예정일</label>
          <input
            type="date"
            value={settings.dueDate}
            onChange={(e) => setSettings((s) => ({ ...s, dueDate: e.target.value }))}
            className="w-full border border-rose-100 rounded-xl px-3 py-2 text-sm outline-none focus:border-rose-300"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs text-gray-400 block mb-1">첫째 태명</label>
            <input
              value={settings.babyA}
              onChange={(e) => setSettings((s) => ({ ...s, babyA: e.target.value }))}
              className="w-full border border-rose-100 rounded-xl px-3 py-2 text-sm outline-none focus:border-rose-300"
            />
          </div>
          <div>
            <label className="text-xs text-gray-400 block mb-1">둘째 태명</label>
            <input
              value={settings.babyB}
              onChange={(e) => setSettings((s) => ({ ...s, babyB: e.target.value }))}
              className="w-full border border-rose-100 rounded-xl px-3 py-2 text-sm outline-none focus:border-rose-300"
            />
          </div>
        </div>

        <button
          onClick={handleSave}
          className={`w-full py-3 rounded-2xl font-semibold text-white transition-colors ${
            saved ? 'bg-green-400' : 'bg-rose-400 active:bg-rose-500'
          }`}
        >
          {saved ? '✓ 저장됐어요!' : '저장하기'}
        </button>
      </div>

      {/* Data management */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-rose-50 space-y-3">
        <h2 className="text-sm font-semibold text-gray-500">데이터 관리</h2>
        <p className="text-xs text-gray-400">
          모든 데이터는 이 기기의 브라우저에만 저장됩니다. 백업 파일로 내보내거나 다른 기기로 가져올 수 있어요.
        </p>

        <button
          onClick={handleExport}
          className="w-full py-3 rounded-2xl font-semibold text-rose-500 border-2 border-rose-200 bg-rose-50 active:bg-rose-100"
        >
          📤 데이터 내보내기 (백업)
        </button>

        <label className="w-full py-3 rounded-2xl font-semibold text-amber-600 border-2 border-amber-200 bg-amber-50 active:bg-amber-100 flex items-center justify-center cursor-pointer">
          📥 데이터 가져오기 (복원)
          <input
            type="file"
            accept=".json"
            onChange={handleImport}
            className="hidden"
          />
        </label>

        {importMsg && (
          <p className="text-sm text-center text-gray-600 bg-gray-50 rounded-xl p-2">
            {importMsg}
          </p>
        )}
      </div>

      {/* App info */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-rose-50 text-center">
        <p className="text-2xl mb-1">🌸</p>
        <p className="font-semibold text-gray-700">아둥이 바둥이 임신일기</p>
        <p className="text-xs text-gray-400 mt-1">v1.0 · LocalStorage 기반 프라이빗 앱</p>
        <p className="text-xs text-rose-300 mt-2">힘내요, 막달도 잘 버텨낼 수 있어요 💕</p>
      </div>
    </div>
  )
}
