'use client'

import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import Image from 'next/image'
import { ArrowRight, CalendarDays, Clock, Cloud, Code2, Database, Layers, MapPin, Package, Search, Server, Terminal, Users } from 'lucide-react'
import type { ProjectDemoSpec } from '@/data/project-demos'
import './project-demo.css'

const reducedMotionQuery = '(prefers-reduced-motion: reduce)'

function subscribeToMotion(listener: () => void) {
  const preference = matchMedia(reducedMotionQuery)
  preference.addEventListener('change', listener)
  return () => preference.removeEventListener('change', listener)
}

function prefersReducedMotion() { return matchMedia(reducedMotionQuery).matches }
function serverMotionPreference() { return false }

function CarBellScene({ step }: { step: number }) {
  return (
    <div className="carbell-stage" aria-hidden="true">
      <div className="parking-line" />
      <div className="demo-car">
        <div className="car-roof" />
        <div className="car-body" />
        <span className="car-wheel" /><span className="car-wheel car-wheel-back" />
        <div className="car-sticker"><Image src="/carbell-demo-qr.png" alt="" width={205} height={205} /></div>
      </div>
      <div className="demo-driver">
        <div className="driver-head" /><div className="driver-body" /><div className="driver-legs" />
        <div className="driver-arm"><span className="scan-phone" /></div>
      </div>
      {step === 0 && <span className="carbell-callout">QR tag</span>}
      {step === 1 && <span className="scan-beam" />}
      {step === 2 && <div className="owner-alert"><span>✓</span><div><strong>CarBell</strong><small>Parking alert sent</small></div></div>}
    </div>
  )
}

const promotionStages = [
  { label: 'Basket', lines: ['Product A × 3', 'Product B × 1'] },
  { label: 'Promotion rules', lines: ['✓ Products eligible', '✓ Quantity met'] },
  { label: 'API result', lines: ['Promotion applied', 'Basket synchronized'] },
]

function PromotionScene({ step }: { step: number }) {
  return (
    <div className="promotion-stage" aria-hidden="true">
      {promotionStages.map(({ label, lines }, index) => (
        <div className="promo-node" data-current={index === step} key={label}>
          <strong>{label}</strong>
          {lines.map((line) => <span key={line}>{line}</span>)}
        </div>
      ))}
      <div className="promo-track"><i /></div>
    </div>
  )
}

function SalesScene({ step }: { step: number }) {
  return (
    <div className="sales-stage" key={step} aria-hidden="true">
      {step === 0 && (
        <div className="sales-order">
          <div className="sales-ticket"><strong>Retail order</strong><span>Product A <b>×12</b></span><span>Product B <b>×6</b></span></div>
          <div className="sales-status"><span>✓</span><strong>Order captured</strong><small>Ready for dispatch</small></div>
        </div>
      )}
      {step === 1 && (
        <div className="delivery-stage">
          <span>Warehouse</span><span>Retailer</span>
          <div className="delivery-route"><div className="delivery-truck"><i /><i /></div></div>
          <strong>Order delivered</strong>
        </div>
      )}
      {step === 2 && (
        <div className="sales-report">
          <div className="sales-report-title"><strong>Sales report</strong><small>Illustrative order activity</small></div>
          <div className="sales-bars">
            <i /><i /><i /><i /><i />
          </div>
          <div className="sales-days"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span></div>
        </div>
      )}
    </div>
  )
}

const workflowIcons = {
  api: Code2,
  services: Server,
  database: Database,
  calendar: CalendarDays,
  screen: Terminal,
  search: Search,
  map: MapPin,
  package: Package,
  clock: Clock,
  person: Users,
  cloud: Cloud,
  layers: Layers,
}

function WorkflowScene({ spec, step }: { spec: ProjectDemoSpec; step: number }) {
  return (
    <div className="workflow-stage" aria-hidden="true">
      {spec.steps.map((item, index) => {
        if (!('icon' in item)) return null
        const Icon = workflowIcons[item.icon]
        return (
          <div className="workflow-slot" key={item.label}>
            <div className="workflow-node" data-current={step === index}>
              <span className="workflow-icon"><Icon size={24} /></span>
              <strong>{item.title}</strong>
              <span>{item.detail}</span>
            </div>
            {index < spec.steps.length - 1 && <span className="workflow-arrow" data-current={index === step}><ArrowRight size={18} /></span>}
          </div>
        )
      })}
    </div>
  )
}

export default function ProjectDemo({ project, spec }: { project: string; spec: ProjectDemoSpec }) {
  const [step, setStep] = useState(0)
  const [mode, setMode] = useState<'playing' | 'paused' | 'manual'>('playing')
  const [visible, setVisible] = useState(false)
  const figure = useRef<HTMLElement>(null)
  const reducedMotion = useSyncExternalStore(subscribeToMotion, prefersReducedMotion, serverMotionPreference)
  const playing = mode === 'playing'
  const active = visible && playing && !reducedMotion

  useEffect(() => {
    if (!figure.current || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: .2 })
    observer.observe(figure.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!active) return
    const timer = window.setTimeout(() => setStep((current) => (current + 1) % spec.steps.length), 2800)
    return () => window.clearTimeout(timer)
  }, [active, spec.steps.length, step])

  return (
    <figure className={`project-demo demo-${spec.theme}`} ref={figure} data-step={step} data-playing={active} data-manual={visible && mode === 'manual' && !reducedMotion}>
      <div className="demo-heading">
        <p className="eyebrow"><span aria-hidden="true">{'//'}</span> {project} walkthrough</p>
        {!reducedMotion && (
          <button className="demo-play" type="button" aria-label={`${playing ? 'Pause' : 'Play'} ${project} walkthrough`} onClick={() => setMode(playing ? 'paused' : 'playing')}>
            {playing ? 'Pause' : 'Play'}
          </button>
        )}
      </div>
      <div className="demo-scene">
        {spec.theme === 'carbell' && <CarBellScene step={step} />}
        {spec.theme === 'promotion' && <PromotionScene step={step} />}
        {spec.theme === 'sales' && <SalesScene step={step} />}
        {spec.theme !== 'carbell' && spec.theme !== 'promotion' && spec.theme !== 'sales' && <WorkflowScene spec={spec} step={step} />}
      </div>
      <div className="demo-steps" role="group" aria-label={`${project} walkthrough steps`}>
        {spec.steps.map(({ label }, index) => (
          <button type="button" key={label} aria-pressed={step === index} onClick={() => { setMode('manual'); setStep(index) }}>
            {label}
          </button>
        ))}
      </div>
      <figcaption aria-live={active ? 'off' : 'polite'}>{spec.steps[step].description}</figcaption>
    </figure>
  )
}
