import { describe, expect, it } from 'vitest'
import { CSS } from '../src/inspect/style.ts'

/**
 * Above a thread's messages, the inspector lists its facts: where it syncs, and each pending
 * schedule. A busy thread can have a dozen schedules, each a paragraph long. The facts must
 * never push the messages out of the panel: they scroll on their own, and each schedule is one line.
 */

/** The declarations of every top-level rule whose selector list names `selector`, merged in order. */
function declarations(selector: string): Record<string, string> {
  const text = CSS.replace(/\/\*[\s\S]*?\*\//g, '')
  const out: Record<string, string> = {}
  for (const [, head, body] of text.matchAll(/([^{}@]+)\{([^{}]*)\}/g)) {
    if (!head!.split(',').some((s) => s.trim().replace(/\s+/g, ' ') === selector)) continue
    for (const decl of body!.split(';')) {
      const [name, ...value] = decl.split(':')
      if (name?.trim() && value.length) out[name.trim()] = value.join(':').trim()
    }
  }
  return out
}

describe("a thread's facts in the inspector", () => {
  it('scroll on their own past a share of the screen, so the messages stay in reach', () => {
    const facts = declarations('.thread-facts')
    expect(facts['max-height']).toMatch(/^\d+(vh|%|px)$/)
    expect(facts['overflow-y']).toBe('auto')
  })

  it('give each schedule one line, cut with an ellipsis', () => {
    expect(declarations('.thread-facts .schedule-text')).toMatchObject({ 'white-space': 'nowrap', overflow: 'hidden', 'text-overflow': 'ellipsis', 'min-width': '0' })
    expect(declarations('.thread-facts .schedule')).toMatchObject({ display: 'flex', 'min-width': '0' })
  })
})
