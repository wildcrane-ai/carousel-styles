import React from 'react'
import {
  ACCENTS,
  CanvasFrame,
  FONTS,
  NEUTRALS,
  NumberedMatrixCard,
  SlideFooter,
  SlideHeader,
  TONES,
} from '../primitives'

export const previewCanvas = { width: 1080, height: 1350 }

interface RuleItem {
  index: number
  title: string
  caption: string
  graphic: React.ReactNode
}

const RULES: RuleItem[] = [
  {
    index: 1,
    title: 'Pre-Stage All GSE',
    caption: 'Park gear at ERA ring 5m pre-arrival.',
    graphic: (
      <svg width="268" height="162" viewBox="0 0 246 148" fill="none">
        <ellipse cx="123" cy="76" rx="78" ry="50" fill="#F8FAFC" stroke={TONES.cobalt.border} strokeWidth="2" strokeDasharray="6 4" />
        {/* Mini Plane */}
        <path d="M 88 76 L 154 76 M 118 52 L 130 76 L 118 100" stroke={NEUTRALS.ink} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        {/* 3 Staged Trucks outside ring */}
        <rect x="14" y="24" width="52" height="24" rx="6" fill={TONES.orange.tint} stroke={TONES.orange.border} strokeWidth="1.8" />
        <text x="40" y="40" textAnchor="middle" fill={TONES.orange.ink} fontSize="11" fontWeight="800">BELT</text>
        <path d="M 66 42 L 82 54" stroke={TONES.orange.header} strokeWidth="2" strokeDasharray="4 3" />

        <rect x="180" y="24" width="52" height="24" rx="6" fill={TONES.violet.tint} stroke={TONES.violet.border} strokeWidth="1.8" />
        <text x="206" y="40" textAnchor="middle" fill={TONES.violet.ink} fontSize="11" fontWeight="800">FUEL</text>
        <path d="M 180 42 L 164 54" stroke={TONES.violet.header} strokeWidth="2" strokeDasharray="4 3" />

        <rect x="176" y="102" width="56" height="24" rx="6" fill={TONES.emerald.tint} stroke={TONES.emerald.border} strokeWidth="1.8" />
        <text x="204" y="118" textAnchor="middle" fill={TONES.emerald.ink} fontSize="11" fontWeight="800">GALLEY</text>
        <path d="M 176 108 L 160 96" stroke={TONES.emerald.header} strokeWidth="2" strokeDasharray="4 3" />

        <text x="123" y="140" textAnchor="middle" fill={NEUTRALS.inkSubtle} fontSize="11" fontWeight="700" fontFamily={FONTS.mono}>READY BEFORE CHOCKS</text>
      </svg>
    ),
  },
  {
    index: 2,
    title: '90-Sec GPU Hookup',
    caption: 'Plug ground power & PCA immediately.',
    graphic: (
      <svg width="268" height="162" viewBox="0 0 246 148" fill="none">
        {/* Progress Gauge */}
        <rect x="14" y="34" width="218" height="28" rx="14" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1.8" />
        <rect x="16" y="36" width="134" height="24" rx="12" fill={TONES.emerald.header} />
        <text x="83" y="52" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="800" fontFamily={FONTS.mono}>0s → 90s TARGET</text>
        <text x="190" y="52" textAnchor="middle" fill={TONES.rose.ink} fontSize="11" fontWeight="800" fontFamily={FONTS.mono}>APU BURN</text>

        {/* Plug to Nose */}
        <rect x="16" y="84" width="88" height="36" rx="9" fill={TONES.amber.tint} stroke={TONES.amber.border} strokeWidth="1.8" />
        <text x="60" y="106" textAnchor="middle" fill={TONES.amber.ink} fontSize="12.2" fontWeight="800">400Hz GPU</text>
        <line x1="106" y1="102" x2="140" y2="102" stroke={TONES.amber.header} strokeWidth="2.6" strokeDasharray="5 4" />
        <polygon points="136,96 146,102 136,108" fill={TONES.amber.header} />
        <rect x="146" y="84" width="84" height="36" rx="9" fill={TONES.emerald.tint} stroke={TONES.emerald.border} strokeWidth="1.8" />
        <text x="188" y="106" textAnchor="middle" fill={TONES.emerald.ink} fontSize="12.5" fontWeight="800">APU OFF</text>
      </svg>
    ),
  },
  {
    index: 3,
    title: 'Dual-Door Flow',
    caption: 'Front + rear doors cut boarding 35%.',
    graphic: (
      <svg width="268" height="162" viewBox="0 0 246 148" fill="none">
        {/* Fuselage Tube */}
        <rect x="30" y="54" width="186" height="44" rx="22" fill="#FFFFFF" stroke={NEUTRALS.ink} strokeWidth="2.4" />
        <line x1="123" y1="54" x2="123" y2="98" stroke="#CBD5E1" strokeWidth="2" strokeDasharray="4 4" />
        <text x="78" y="80" textAnchor="middle" fill={TONES.cobalt.ink} fontSize="12" fontWeight="800">ROWS 1–15</text>
        <text x="168" y="80" textAnchor="middle" fill={TONES.emerald.ink} fontSize="12" fontWeight="800">ROWS 16–30</text>

        {/* Front Entry Arrow */}
        <path d="M 52 20 L 52 46" stroke={TONES.cobalt.header} strokeWidth="2.6" strokeDasharray="4 3" />
        <polygon points="46,43 52,53 58,43" fill={TONES.cobalt.header} />
        <rect x="24" y="8" width="56" height="20" rx="6" fill={TONES.cobalt.header} />
        <text x="52" y="22" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800">L1 FWD</text>

        {/* Rear Entry Arrow */}
        <path d="M 194 20 L 194 46" stroke={TONES.emerald.header} strokeWidth="2.6" strokeDasharray="4 3" />
        <polygon points="188,43 194,53 200,43" fill={TONES.emerald.header} />
        <rect x="166" y="8" width="56" height="20" rx="6" fill={TONES.emerald.header} />
        <text x="194" y="22" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800">L2 AFT</text>

        {/* Savings Tag */}
        <rect x="44" y="114" width="158" height="24" rx="12" fill={TONES.emerald.tint} stroke={TONES.emerald.border} strokeWidth="1.5" />
        <text x="123" y="130" textAnchor="middle" fill={TONES.emerald.ink} fontSize="11.5" fontWeight="800" fontFamily={FONTS.mono}>-6 TO -8 MIN SAVED</text>
      </svg>
    ),
  },
  {
    index: 4,
    title: 'Gate-Check Early',
    caption: 'Tag roller bags at 70% bin capacity.',
    graphic: (
      <svg width="268" height="162" viewBox="0 0 246 148" fill="none">
        {/* Bin Fill Bars */}
        <text x="20" y="28" fill={NEUTRALS.inkMuted} fontSize="11.5" fontWeight="800" fontFamily={FONTS.mono}>OVERHEAD BIN LOAD</text>
        <rect x="20" y="38" width="206" height="22" rx="7" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1.5" />
        <rect x="22" y="40" width="144" height="18" rx="5" fill={TONES.amber.header} />
        <line x1="166" y1="32" x2="166" y2="68" stroke={TONES.rose.header} strokeWidth="2.4" strokeDasharray="4 3" />
        <text x="166" y="82" textAnchor="middle" fill={TONES.rose.ink} fontSize="11.5" fontWeight="800" fontFamily={FONTS.mono}>70% TRIGGER</text>

        {/* Gate Tag -> Hold */}
        <rect x="20" y="96" width="84" height="34" rx="8" fill={TONES.orange.tint} stroke={TONES.orange.border} strokeWidth="1.8" />
        <text x="62" y="117" textAnchor="middle" fill={TONES.orange.ink} fontSize="12" fontWeight="800">TAG AT GATE</text>
        <line x1="106" y1="113" x2="136" y2="113" stroke={TONES.orange.header} strokeWidth="2.2" strokeDasharray="4 3" />
        <polygon points="133,108 142,113 133,118" fill={TONES.orange.header} />
        <rect x="142" y="96" width="84" height="34" rx="8" fill={TONES.cobalt.tint} stroke={TONES.cobalt.border} strokeWidth="1.8" />
        <text x="184" y="117" textAnchor="middle" fill={TONES.cobalt.ink} fontSize="12" fontWeight="800">AFT CHUTE</text>
      </svg>
    ),
  },
  {
    index: 5,
    title: 'Hot-Tail Priority',
    caption: 'Load tight transfers last for first off.',
    graphic: (
      <svg width="268" height="162" viewBox="0 0 246 148" fill="none">
        {/* Hold Stack LIFO */}
        <rect x="22" y="20" width="110" height="106" rx="12" fill="#F8FAFC" stroke={TONES.cobalt.border} strokeWidth="2" strokeDasharray="5 4" />
        <text x="77" y="38" textAnchor="middle" fill={TONES.cobalt.ink} fontSize="11" fontWeight="800">AFT HOLD</text>
        <rect x="34" y="46" width="86" height="22" rx="6" fill={TONES.rose.header} />
        <text x="77" y="61" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800">HOT TRANSFER</text>
        <rect x="34" y="73" width="86" height="20" rx="6" fill={TONES.cobalt.chipBg} stroke={TONES.cobalt.border} strokeWidth="1.2" />
        <text x="77" y="87" textAnchor="middle" fill={TONES.cobalt.ink} fontSize="11" fontWeight="700">LOCAL BAGS</text>
        <rect x="34" y="98" width="86" height="20" rx="6" fill="#E2E8F0" />
        <text x="77" y="112" textAnchor="middle" fill={NEUTRALS.inkMuted} fontSize="11" fontWeight="700">FREIGHT</text>

        {/* Fast Pull Arrow */}
        <path d="M 122 57 Q 152 57 162 57" stroke={TONES.rose.header} strokeWidth="2.4" strokeDasharray="4 3" />
        <polygon points="158,52 167,57 158,62" fill={TONES.rose.header} />
        <rect x="168" y="38" width="62" height="38" rx="9" fill={TONES.rose.tint} stroke={TONES.rose.border} strokeWidth="1.8" />
        <text x="199" y="55" textAnchor="middle" fill={TONES.rose.ink} fontSize="11.5" fontWeight="800">FIRST</text>
        <text x="199" y="69" textAnchor="middle" fill={TONES.rose.ink} fontSize="11.5" fontWeight="800">OFF T+05</text>

        <text x="199" y="106" textAnchor="middle" fill={NEUTRALS.inkMuted} fontSize="11" fontWeight="700">LIFO ORDER</text>
      </svg>
    ),
  },
  {
    index: 6,
    title: 'Clean-As-You-Row',
    caption: 'Start cabin sweep behind last deplaning row.',
    graphic: (
      <svg width="268" height="162" viewBox="0 0 246 148" fill="none">
        {/* 3 Cabin Wave Rows */}
        {[
          { y: 20, label: 'Rows 1–10', status: 'CLEANED', tone: 'emerald' as const, w: 136 },
          { y: 58, label: 'Rows 11–20', status: 'SWEEPING', tone: 'cobalt' as const, w: 108 },
          { y: 96, label: 'Rows 21–30', status: 'EXITING', tone: 'orange' as const, w: 88 },
        ].map((r) => (
          <g key={r.label}>
            <rect x="18" y={r.y} width="210" height="28" rx="8" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.4" />
            <rect x="20" y={r.y + 2} width={r.w} height="24" rx="6" fill={TONES[r.tone].chipBg} stroke={TONES[r.tone].border} strokeWidth="1.2" />
            <text x="28" y={r.y + 18} fill={TONES[r.tone].ink} fontSize="11.5" fontWeight="800">{r.label}</text>
            <text x="220" y={r.y + 18} textAnchor="end" fill={TONES[r.tone].ink} fontSize="11" fontWeight="800" fontFamily={FONTS.mono}>{r.status}</text>
          </g>
        ))}
        <text x="123" y="140" textAnchor="middle" fill={TONES.emerald.ink} fontSize="11.5" fontWeight="800" fontFamily={FONTS.mono}>OVERLAPS DEPLANE BY 4m</text>
      </svg>
    ),
  },
  {
    index: 7,
    title: 'Fueling Escape Path',
    caption: 'Keep slide lanes clear to fuel while boarding.',
    graphic: (
      <svg width="268" height="162" viewBox="0 0 246 148" fill="none">
        {/* Wing + Fuel Truck */}
        <path d="M 24 74 L 222 74" stroke={NEUTRALS.ink} strokeWidth="4" strokeLinecap="round" />
        <rect x="18" y="20" width="92" height="32" rx="8" fill={TONES.violet.tint} stroke={TONES.violet.border} strokeWidth="1.8" />
        <text x="64" y="40" textAnchor="middle" fill={TONES.violet.ink} fontSize="12" fontWeight="800">HYDRANT</text>
        <line x1="64" y1="52" x2="64" y2="70" stroke={TONES.violet.header} strokeWidth="2.4" strokeDasharray="4 3" />

        {/* Clear Exit Corridor */}
        <rect x="132" y="18" width="96" height="36" rx="8" fill={TONES.emerald.tint} stroke={TONES.emerald.header} strokeWidth="2" strokeDasharray="5 3" />
        <text x="180" y="34" textAnchor="middle" fill={TONES.emerald.ink} fontSize="11.5" fontWeight="800">SLIDE EXIT</text>
        <text x="180" y="48" textAnchor="middle" fill={TONES.emerald.ink} fontSize="11" fontWeight="700">CLEAR LANE ✓</text>

        {/* Bottom Check Bar */}
        <rect x="14" y="96" width="218" height="32" rx="9" fill="#F8FAFC" stroke={TONES.violet.border} strokeWidth="1.6" />
        <text x="123" y="116" textAnchor="middle" fill={NEUTRALS.ink} fontSize="11.2" fontWeight="800">BELTS OFF · CREW AT DOORS</text>
      </svg>
    ),
  },
  {
    index: 8,
    title: 'T-15 Standby Cutoff',
    caption: 'Lock manifest early for bag reconciliation.',
    graphic: (
      <svg width="268" height="162" viewBox="0 0 246 148" fill="none">
        {/* Countdown Dial */}
        <circle cx="62" cy="74" r="42" fill={TONES.rose.tint} stroke={TONES.rose.border} strokeWidth="2.4" />
        <path d="M 62 32 A 42 42 0 0 1 104 74" stroke={TONES.rose.header} strokeWidth="6" strokeLinecap="round" />
        <text x="62" y="70" textAnchor="middle" fill={TONES.rose.ink} fontSize="18" fontWeight="800" fontFamily={FONTS.mono}>T-15</text>
        <text x="62" y="88" textAnchor="middle" fill={NEUTRALS.inkMuted} fontSize="10.5" fontWeight="700">LOCK GATE</text>

        {/* Arrow to Checklist */}
        <line x1="108" y1="74" x2="128" y2="74" stroke={TONES.rose.header} strokeWidth="2.4" strokeDasharray="4 3" />
        <polygon points="125,69 134,74 125,79" fill={TONES.rose.header} />

        <rect x="134" y="34" width="98" height="34" rx="8" fill="#FFFFFF" stroke={TONES.cobalt.border} strokeWidth="1.6" />
        <text x="183" y="55" textAnchor="middle" fill={TONES.cobalt.ink} fontSize="11.2" fontWeight="800">CLEAR STBY</text>

        <rect x="134" y="80" width="98" height="34" rx="8" fill="#FFFFFF" stroke={TONES.rose.border} strokeWidth="1.6" />
        <text x="183" y="101" textAnchor="middle" fill={TONES.rose.ink} fontSize="10.8" fontWeight="800">PULL NO-SHOW</text>
      </svg>
    ),
  },
  {
    index: 9,
    title: 'Zero-Wait Pushback',
    caption: 'Hook tug at T-05 & pre-request ATC slot.',
    graphic: (
      <svg width="268" height="162" viewBox="0 0 246 148" fill="none">
        {/* 3 Readiness Checks converging */}
        {[
          { y: 20, label: 'TUG HOOKED (T-05)', tone: 'cobalt' as const },
          { y: 58, label: 'LOADSHEET SIGNED', tone: 'emerald' as const },
          { y: 96, label: 'ATC TSAT ACTIVE', tone: 'orange' as const },
        ].map((row) => (
          <g key={row.label}>
            <rect x="16" y={row.y} width="144" height="28" rx="8" fill={TONES[row.tone].tint} stroke={TONES[row.tone].border} strokeWidth="1.6" />
            <text x="26" y={row.y + 18} fill={TONES[row.tone].ink} fontSize="11.2" fontWeight="800">{row.label}</text>
            <line x1="162" y1={row.y + 14} x2="184" y2="72" stroke={ACCENTS.forwardFlow} strokeWidth="2" strokeDasharray="4 3" />
          </g>
        ))}

        {/* Release Badge */}
        <circle cx="208" cy="72" r="24" fill={TONES.emerald.header} />
        <text x="208" y="69" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800">PUSH</text>
        <text x="208" y="82" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="800" fontFamily={FONTS.mono}>T+45</text>
      </svg>
    ),
  },
]

export default function Slide06DelayRules() {
  return (
    <CanvasFrame ratio="4:5" surface="board" dotGrid>
      <SlideHeader
        title="9 Delay-Prevention Rules"
        highlightPill="ZERO SLIP"
        subtitle="Field-tested ground discipline that eliminates micro-delays before they compound across the schedule."
        seriesTag="PLAYBOOK"
        compact
      />

      {/* Soft Neutral Tray Holding 3x3 Numbered Matrix */}
      <div
        style={{
          flex: 1,
          backgroundColor: NEUTRALS.tray,
          borderRadius: 24,
          padding: 18,
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gridTemplateRows: 'repeat(3, 1fr)',
          gap: 16,
          minHeight: 0,
        }}
      >
        {RULES.map((rule) => (
          <NumberedMatrixCard
            key={rule.index}
            index={rule.index}
            title={rule.title}
            borderColor={NEUTRALS.matrixBlue}
          >
            <div
              style={{
                width: '100%',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 4,
              }}
            >
              <div style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                {rule.graphic}
              </div>
              <div
                style={{
                  fontSize: 13.5,
                  fontWeight: 600,
                  color: NEUTRALS.inkMuted,
                  textAlign: 'center',
                  lineHeight: 1.25,
                }}
              >
                {rule.caption}
              </div>
            </div>
          </NumberedMatrixCard>
        ))}
      </div>

      <SlideFooter left="GROUND OPERATIONS BLUEPRINT" right="06 / 07" />
    </CanvasFrame>
  )
}
