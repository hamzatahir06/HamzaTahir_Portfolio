'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Check, LoaderCircle } from 'lucide-react'
import { EASE } from '@/lib/utils'

// One run of Inbox Intelligence, replayed on a loop: each line lands a beat
// after the last, holds once the run is done, then the log starts over.
const run = [
  { t: '09:41:02', text: 'New email from j.chen@northwind.co' },
  { t: '09:41:02', text: 'Intent: pricing request · 0.94 confidence' },
  { t: '09:41:03', text: 'Classified as hot lead · priority P1' },
  { t: '09:41:03', text: 'Posted to #sales on Slack' },
  { t: '09:41:04', text: 'Done in 1.8s · nobody had to touch it' },
]
const STEP_MS = 900
const HOLD_STEPS = 4

export function AgentConsole() {
  const reduceMotion = useReducedMotion()
  const [step, setStep] = useState(0)

  useEffect(() => {
    if (reduceMotion) return
    const id = setInterval(
      () => setStep((s) => (s + 1) % (run.length + HOLD_STEPS)),
      STEP_MS,
    )
    return () => clearInterval(id)
  }, [reduceMotion])

  const shown = reduceMotion ? run.length : Math.min(step, run.length)
  const done = shown === run.length

  return (
    <div className="surface-purple relative overflow-hidden rounded-2xl border border-border font-mono text-xs shadow-2xl shadow-black/60 sm:text-sm">
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <span className="size-2.5 rounded-full bg-white/20" />
        <span className="size-2.5 rounded-full bg-white/20" />
        <span className="size-2.5 rounded-full bg-white/20" />
        <span className="ml-2 text-muted-foreground">
          inbox-intelligence · live run
        </span>
        <span className="ml-auto flex items-center gap-1.5 text-emerald-300">
          <span className="size-1.5 animate-pulse rounded-full bg-emerald-300" />
          running
        </span>
      </div>

      <ol className="min-h-60 space-y-3 p-5" aria-label="Example agent run">
        <AnimatePresence initial={false}>
          {run.slice(0, shown).map((line, i) => (
            <motion.li
              key={line.text}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="flex gap-3"
            >
              <span className="shrink-0 text-muted-foreground/60">
                {line.t}
              </span>
              <Check className="mt-0.5 size-4 shrink-0 text-emerald-300" />
              <span
                className={
                  i === run.length - 1 ? 'text-emerald-200' : 'text-foreground'
                }
              >
                {line.text}
              </span>
            </motion.li>
          ))}
        </AnimatePresence>
        {!done && (
          <li className="flex items-center gap-3 text-muted-foreground">
            <span className="w-[8ch] shrink-0" />
            <LoaderCircle className="size-4 animate-spin" />
            thinking…
          </li>
        )}
      </ol>
    </div>
  )
}
