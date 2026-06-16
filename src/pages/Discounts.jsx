import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import { promoCodes } from '../data/wallet'
import { TASKS } from '../data/tasks'

const STORAGE_KEY = 'tez_completed_tasks'

function loadCompleted() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]') } catch { return [] }
}
function saveCompleted(ids) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(ids))
}

function RewardBadge({ reward }) {
  const colors = {
    percent: 'bg-tg-accent/15 text-tg-accent',
    stars:   'bg-yellow-500/15 text-yellow-400',
    fixed:   'bg-tg-green/15 text-tg-green',
  }
  return (
    <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${colors[reward.type]}`}>
      +{reward.label}
    </span>
  )
}

function TaskCard({ task, done, onClaim }) {
  const navigate = useNavigate()
  const [checking, setChecking] = useState(false)

  const handleAction = async () => {
    if (done) return

    if (task.url) {
      if (task.url.startsWith('/')) {
        navigate(task.url)
        return
      }
      window.open(task.url, '_blank')
    }

    // Kanalga a'zo bo'lganini tekshirish simulyatsiyasi
    // Haqiqiy loyihada backend /api/tasks/check/{task.id} ga so'rov yuboriladi
    setChecking(true)
    await new Promise(r => setTimeout(r, 1800))
    setChecking(false)
    onClaim(task.id)
  }

  return (
    <div className={`rounded-xl2 bg-tg-card p-4 shadow-soft transition-opacity ${done ? 'opacity-70' : ''}`}>
      <div className="flex items-start gap-3">
        <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-[22px] ${done ? 'bg-tg-green/15' : 'bg-tg-card2'}`}>
          {done ? '✅' : task.icon}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[14px] font-semibold text-tg-text leading-snug">{task.title}</p>
          <p className="mt-0.5 text-[12px] text-tg-subtext">{task.description}</p>
          <div className="mt-2">
            <RewardBadge reward={task.reward} />
          </div>
        </div>
      </div>

      <div className="mt-3">
        {done ? (
          <div className="flex items-center gap-1.5 rounded-xl bg-tg-green/10 px-3 py-2 text-[12px] font-medium text-tg-green">
            <span>✓</span>
            <span>Bajarildi — mukofot qo'shildi</span>
          </div>
        ) : (
          <button
            onClick={handleAction}
            disabled={checking}
            className="tap-scale flex w-full items-center justify-center gap-2 rounded-xl bg-tg-accent py-2.5 text-[13px] font-semibold text-white disabled:opacity-60"
          >
            {checking ? (
              <>
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                Tekshirilmoqda...
              </>
            ) : task.type === 'channel' ? (
              "A'zo bo'lish →"
            ) : task.type === 'share' ? (
              'Ulashish →'
            ) : (
              'Bajarish →'
            )}
          </button>
        )}
      </div>
    </div>
  )
}

export default function Discounts() {
  const [completed, setCompleted] = useState(loadCompleted)
  const [tab, setTab] = useState('tasks') // 'tasks' | 'promo'

  const doneCount = TASKS.filter(t => completed.includes(t.id)).length

  const claim = (id) => {
    const next = [...new Set([...completed, id])]
    setCompleted(next)
    saveCompleted(next)
  }

  return (
    <div className="page-fade">
      <Header title="Chegirmalar" subtitle="Topshiriqlar va promokodlar" showBack />

      {/* Progress bar */}
      <div className="px-4 pt-3 pb-1">
        <div className="rounded-xl2 bg-tg-card p-4 shadow-soft">
          <div className="flex items-center justify-between mb-2">
            <p className="text-[13px] font-semibold text-tg-text">Topshiriqlar</p>
            <p className="text-[12px] text-tg-muted">{doneCount} / {TASKS.length}</p>
          </div>
          <div className="h-2 w-full rounded-full bg-tg-card2 overflow-hidden">
            <div
              className="h-full rounded-full bg-tg-accent transition-all duration-500"
              style={{ width: `${(doneCount / TASKS.length) * 100}%` }}
            />
          </div>
          {doneCount === TASKS.length && (
            <p className="mt-2 text-center text-[12px] font-semibold text-tg-green">🎉 Barcha topshiriqlar bajarildi!</p>
          )}
        </div>
      </div>

      {/* Tab switcher */}
      <div className="flex gap-2 px-4 py-3">
        {[['tasks', '🎯 Topshiriqlar'], ['promo', '🏷️ Promokodlar']].map(([key, label]) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className={`tap-scale flex-1 rounded-xl py-2.5 text-[13px] font-semibold transition-colors ${
              tab === key ? 'bg-tg-accent text-white' : 'bg-tg-card text-tg-muted'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="px-4 pb-6 space-y-3">
        {tab === 'tasks' && TASKS.map(task => (
          <TaskCard
            key={task.id}
            task={task}
            done={completed.includes(task.id)}
            onClaim={claim}
          />
        ))}

        {tab === 'promo' && (
          <>
            {Object.entries(promoCodes).map(([code, info]) => (
              <div key={code} className="rounded-xl2 bg-tg-card p-4 shadow-soft">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[15px] font-semibold text-tg-text font-mono tracking-wider">{code}</p>
                    <p className="mt-0.5 text-[12px] text-tg-subtext">{info.label}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[17px] font-bold text-tg-accent">
                      {info.type === 'percent' ? `${info.value}%` : `${info.value.toLocaleString()} so'm`}
                    </p>
                    <p className="text-[10px] text-tg-muted">chegirma</p>
                  </div>
                </div>
              </div>
            ))}
            <p className="text-center text-[12px] text-tg-muted pt-1">
              Promokodni to'lov qilishda kiritasiz
            </p>
          </>
        )}
      </div>
    </div>
  )
}
