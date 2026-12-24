// Keep the heading as text. The two scripts share the same paint strokes except for 門.
export function PaintedQuestions({ traditional }: { traditional: boolean }) {
  return (
    <svg className="painted-questions" aria-hidden="true" viewBox="0 0 236 132" fill="currentColor">
      <BrushGrain />
      <g filter="url(#brush-grain)">
        {/* 十 */}
        <path d="M10 48Q39 46 105 39L101 42L111 41L106 44L109 52L104 53L110 55Q64 56 7 66L11 63L5 64L8 60L6 52L17 49Z" />
        <path d="M55 11L62 13L62 9L75 13Q67 52 62 100L60 95L57 106L54 102L52 105L51 97L47 102Q48 65 55 11" />
        {traditional ? <>
          <path fillRule="evenodd" d="M122 13L166 10L162 48L132 51L127 104L124 101L122 105L113 103ZM135 22L135 27L153 25L154 20ZM134 36L133 41L152 39L152 34Z" />
          <path fillRule="evenodd" d="M173 10L217 8Q216 51 211 97L206 104L182 96L192 91L196 46L169 48ZM184 20L183 25L199 24L200 19ZM182 34L181 39L198 37L198 33Z" />
        </> : <>
          <path d="M133 14L146 7L161 24L147 34L140 24L142 29Z" />
          <path d="M123 35L127 39L127 34L140 37L126 105L123 102L120 108L118 103L111 106Z" />
          <path d="M166 16L208 12L218 16L214 24L207 96Q204 110 176 94L184 91L177 90L190 88L197 29L163 32L167 29L162 28Z" />
        </>}
        {/* 口 */}
        <path fillRule="evenodd" transform={traditional ? "translate(2 13) scale(1 .9)" : undefined}
          d="M144 45L184 41L187 46L180 82L152 85L151 89L138 90ZM156 56L153 72L168 70L171 54Z" />
        {/* A second pass of the brush, with a few loose bristles and paint drops. */}
        <path d="M10 123Q61 107 222 111L200 113L214 115Q76 116 21 129L25 126L7 128L18 123Z" />
        <path d="M6 120Q75 104 186 109Q72 108 6 120M33 129Q108 116 199 118Q111 119 33 129M14 46L74 39L33 45ZM45 95L51 22L49 60ZM65 100L69 51L69 72ZM209 93L217 33L214 75Z" />
        <path d="M86 56Q90 56 89 70C89 75 94 75 92 69Q91 59 95 54ZM197 96Q200 96 199 107C198 112 204 112 202 106L203 97Z" />
      </g>
      <g>
        <circle cx="47" cy="13" r="1.6"/><circle cx="44" cy="7" r=".8"/>
        <circle cx="15" cy="41" r="1.3"/><circle cx="7" cy="37" r=".8"/>
        <circle cx="32" cy="71" r="2"/><circle cx="28" cy="76" r=".8"/>
        <circle cx="222" cy="28" r="2"/><circle cx="229" cy="23" r="1.1"/>
        <circle cx="225" cy="34" r=".7"/><circle cx="107" cy="100" r="1.4"/>
      </g>
    </svg>
  );
}

// Keep translated glyphs in the browser's shaping engine, including joined scripts.
export function BrushGrain({ scale = 4.2 }: { scale?: number }) {
  return (
    <defs>
      <filter id="brush-grain" x="-10%" y="-30%" width="120%" height="160%" colorInterpolationFilters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency=".42" numOctaves="3" seed="9" result="grain" />
        <feDisplacementMap in="SourceGraphic" in2="grain" scale={scale} xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </defs>
  );
}

export function PaintStroke() {
  return (
    <svg className="paint-stroke" aria-hidden="true" viewBox="0 0 236 18" preserveAspectRatio="none" fill="currentColor">
      <BrushGrain scale={2.6} />
      <path d="M4 12Q61 -1 231 4L210 6L226 8Q86 7 16 17L19 14L1 16L13 12Z" />
      <path d="M2 10Q85 -2 214 2Q80 1 2 10M28 17Q111 7 207 10Q111 9 28 17" />
    </svg>
  );
}
