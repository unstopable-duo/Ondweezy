/**
 * ============================================================================
 * Glowing Blue Night Flowers — Lush Organic Botanical Art Style
 * Dedicated to: Onndwela
 * With love from: Alister
 * ============================================================================
 */

import React from 'react';

interface FlowersProps {
  isLoaded: boolean;
}

interface BloomSvgProps {
  idSuffix: string;
  variant: 'open' | 'cupped' | 'bud';
  tint: 'sky' | 'ice' | 'cerulean' | 'periwinkle';
}

const TINT_PALETTES = {
  sky: {
    deep: '#12468a',
    mid: '#2d8bf0',
    light: '#72cbff',
    pale: '#ccecff',
    tip: '#f5fbff',
    inner: '#e6f6ff',
    glow: '#7dd3fc',
  },
  ice: {
    deep: '#1d5d9e',
    mid: '#4ea8f5',
    light: '#99dcff',
    pale: '#dff4ff',
    tip: '#ffffff',
    inner: '#f2faff',
    glow: '#bae6fd',
  },
  cerulean: {
    deep: '#0f3b78',
    mid: '#2579de',
    light: '#5cb8ff',
    pale: '#bce4ff',
    tip: '#eef8ff',
    inner: '#d9f0ff',
    glow: '#60b8ff',
  },
  periwinkle: {
    deep: '#24458f',
    mid: '#4f82e6',
    light: '#8ebaff',
    pale: '#d2e5ff',
    tip: '#f5f9ff',
    inner: '#e8f1ff',
    glow: '#93c5fd',
  },
};

/**
 * Hand-crafted organic bezier SVG flower head — velvety translucent gradients,
 * delicate botanical veins, subtle glowing inner heart, and seamless green calyx.
 * Renders crisply in every browser with zero CSS 3D z-clipping glitches.
 */
const TulipBloomSvg: React.FC<BloomSvgProps> = ({ idSuffix, variant, tint }) => {
  const p = TINT_PALETTES[tint];
  const gMain = `tulip-main-${idSuffix}`;
  const gSide = `tulip-side-${idSuffix}`;
  const gFront = `tulip-front-${idSuffix}`;
  const gHeart = `tulip-heart-${idSuffix}`;
  const gCalyx = `tulip-calyx-${idSuffix}`;
  const gAura = `tulip-aura-${idSuffix}`;
  const gVein = `tulip-vein-${idSuffix}`;

  const spread = variant === 'open' ? 1.12 : variant === 'bud' ? 0.78 : 0.96;

  return (
    <svg
      className="flower__bloom-svg"
      viewBox="-90 -150 180 170"
      overflow="visible"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={gAura} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={p.glow} stopOpacity="0.52" />
          <stop offset="48%" stopColor={p.mid} stopOpacity="0.2" />
          <stop offset="100%" stopColor={p.mid} stopOpacity="0" />
        </radialGradient>

        <linearGradient id={gMain} x1="50%" y1="100%" x2="50%" y2="0%">
          <stop offset="0%" stopColor={p.deep} stopOpacity="0.96" />
          <stop offset="28%" stopColor={p.mid} stopOpacity="0.94" />
          <stop offset="64%" stopColor={p.light} stopOpacity="0.93" />
          <stop offset="88%" stopColor={p.pale} stopOpacity="0.96" />
          <stop offset="100%" stopColor={p.tip} stopOpacity="0.99" />
        </linearGradient>

        <linearGradient id={gSide} x1="50%" y1="100%" x2="50%" y2="0%">
          <stop offset="0%" stopColor={p.deep} stopOpacity="0.98" />
          <stop offset="24%" stopColor={p.mid} stopOpacity="0.92" />
          <stop offset="58%" stopColor={p.light} stopOpacity="0.9" />
          <stop offset="86%" stopColor={p.pale} stopOpacity="0.95" />
          <stop offset="100%" stopColor={p.tip} stopOpacity="0.98" />
        </linearGradient>

        <linearGradient id={gFront} x1="50%" y1="100%" x2="50%" y2="0%">
          <stop offset="0%" stopColor={p.deep} stopOpacity="0.96" />
          <stop offset="22%" stopColor={p.mid} stopOpacity="0.9" />
          <stop offset="56%" stopColor={p.light} stopOpacity="0.88" />
          <stop offset="84%" stopColor={p.pale} stopOpacity="0.94" />
          <stop offset="100%" stopColor={p.tip} stopOpacity="0.98" />
        </linearGradient>

        <radialGradient id={gHeart} cx="50%" cy="62%" r="55%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="35%" stopColor={p.inner} stopOpacity="0.72" />
          <stop offset="70%" stopColor={p.glow} stopOpacity="0.28" />
          <stop offset="100%" stopColor={p.mid} stopOpacity="0" />
        </radialGradient>

        <linearGradient id={gCalyx} x1="50%" y1="100%" x2="50%" y2="0%">
          <stop offset="0%" stopColor="#125438" />
          <stop offset="55%" stopColor="#1e8f5f" />
          <stop offset="100%" stopColor="#4dcc93" stopOpacity="0.85" />
        </linearGradient>

        <linearGradient id={gVein} x1="50%" y1="100%" x2="50%" y2="0%">
          <stop offset="0%" stopColor={p.tip} stopOpacity="0.08" />
          <stop offset="45%" stopColor="#ffffff" stopOpacity="0.46" />
          <stop offset="88%" stopColor="#ffffff" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Soft ethereal glowing aura around the bloom */}
      <circle cx="0" cy="-58" r="88" fill={`url(#${gAura})`} />

      {/* Back central tall curved petal */}
      <path
        d="M 0 0 C -26 -16, -34 -64, -20 -98 C -12 -116, -4 -124, 0 -128 C 4 -124, 12 -116, 20 -98 C 34 -64, 26 -16, 0 0 Z"
        fill={`url(#${gMain})`}
        opacity="0.94"
      />
      {/* Back petal soft silk veins */}
      <path
        d="M 0 -4 C -3 -38, -5 -76, 0 -116 M 0 -10 C -11 -42, -16 -72, -11 -102 M 0 -10 C 11 -42, 16 -72, 11 -102"
        stroke={`url(#${gVein})`}
        strokeWidth="1.1"
        fill="none"
        strokeLinecap="round"
      />

      {/* Sweeping left outer petal */}
      <g transform={`rotate(${-26 * spread} 0 -4)`}>
        <path
          d="M 2 2 C -18 -14, -42 -42, -40 -78 C -39 -100, -24 -116, -10 -124 C -2 -112, 8 -86, 12 -56 C 16 -30, 12 -10, 2 2 Z"
          fill={`url(#${gSide})`}
          opacity="0.94"
        />
        <path
          d="M 0 -4 C -10 -34, -22 -68, -14 -108 M -2 -8 C -18 -36, -30 -64, -24 -94"
          stroke={`url(#${gVein})`}
          strokeWidth="1"
          fill="none"
          strokeLinecap="round"
        />
      </g>

      {/* Sweeping right outer petal */}
      <g transform={`rotate(${26 * spread} 0 -4)`}>
        <path
          d="M -2 2 C 18 -14, 42 -42, 40 -78 C 39 -100, 24 -116, 10 -124 C 2 -112, -8 -86, -12 -56 C -16 -30, -12 -10, -2 2 Z"
          fill={`url(#${gSide})`}
          opacity="0.94"
        />
        <path
          d="M 0 -4 C 10 -34, 22 -68, 14 -108 M 2 -8 C 18 -36, 30 -64, 24 -94"
          stroke={`url(#${gVein})`}
          strokeWidth="1"
          fill="none"
          strokeLinecap="round"
        />
      </g>

      {/* Luminous inner pearl glow & delicate glowing filaments */}
      <ellipse cx="0" cy="-46" rx="28" ry="38" fill={`url(#${gHeart})`} />
      <g opacity="0.88">
        <path d="M 0 -10 C -4 -34, -8 -56, -11 -72" stroke="#fff7cf" strokeWidth="1.2" fill="none" strokeLinecap="round" />
        <circle cx="-11" cy="-73" r="2.2" fill="#fffbe6" />
        <path d="M 0 -10 C 0 -36, 0 -58, 0 -78" stroke="#ffffff" strokeWidth="1.3" fill="none" strokeLinecap="round" />
        <circle cx="0" cy="-79" r="2.4" fill="#fffde8" />
        <path d="M 0 -10 C 4 -34, 8 -56, 11 -72" stroke="#fff7cf" strokeWidth="1.2" fill="none" strokeLinecap="round" />
        <circle cx="11" cy="-73" r="2.2" fill="#fffbe6" />
      </g>

      {/* Front-left overlapping silky tulip petal */}
      <g transform={`rotate(${-11 * spread} -2 -2)`}>
        <path
          d="M 4 3 C -16 -8, -32 -32, -30 -66 C -28 -86, -14 -102, 2 -112 C 12 -96, 20 -70, 18 -40 C 16 -18, 12 -4, 4 3 Z"
          fill={`url(#${gFront})`}
          stroke="rgba(255,255,255,0.28)"
          strokeWidth="0.7"
          opacity="0.93"
        />
        <path
          d="M 2 -4 C -5 -30, -10 -64, -1 -98 M 0 -8 C -13 -32, -21 -58, -14 -86"
          stroke={`url(#${gVein})`}
          strokeWidth="0.95"
          fill="none"
          strokeLinecap="round"
        />
      </g>

      {/* Front-right overlapping silky tulip petal */}
      <g transform={`rotate(${11 * spread} 2 -2)`}>
        <path
          d="M -4 3 C 16 -8, 32 -32, 30 -66 C 28 -86, 14 -102, -2 -112 C -12 -96, -20 -70, -18 -40 C -16 -18, -12 -4, -4 3 Z"
          fill={`url(#${gFront})`}
          stroke="rgba(255,255,255,0.28)"
          strokeWidth="0.7"
          opacity="0.93"
        />
        <path
          d="M -2 -4 C 5 -30, 10 -64, 1 -98 M 0 -8 C 13 -32, 21 -58, 14 -86"
          stroke={`url(#${gVein})`}
          strokeWidth="0.95"
          fill="none"
          strokeLinecap="round"
        />
      </g>

      {/* Center embracing front petal (gentle heart-like tulip rim) */}
      <path
        d="M 0 4 C -20 -6, -27 -34, -22 -66 C -18 -88, -6 -102, 0 -106 C 6 -102, 18 -88, 22 -66 C 27 -34, 20 -6, 0 4 Z"
        fill={`url(#${gFront})`}
        stroke="rgba(255,255,255,0.34)"
        strokeWidth="0.8"
        opacity="0.88"
      />
      <path
        d="M 0 -2 L 0 -92 M 0 -10 C -8 -36, -13 -62, -9 -86 M 0 -10 C 8 -36, 13 -62, 9 -86"
        stroke={`url(#${gVein})`}
        strokeWidth="1"
        fill="none"
        strokeLinecap="round"
      />

      {/* Seamless organic green calyx cradling the bloom base into the stem */}
      <path
        d="M -7 8 C -10 -4, -20 -18, -22 -30 C -12 -22, -6 -12, -2 -2 C 0 -14, 0 -20, 0 -24 C 0 -20, 0 -14, 2 -2 C 6 -12, 12 -22, 22 -30 C 20 -18, 10 -4, 7 8 C 4 13, -4 13, -7 8 Z"
        fill={`url(#${gCalyx})`}
      />
    </svg>
  );
};

interface FlowerConfig {
  id: string;
  variant: 'open' | 'cupped' | 'bud';
  tint: 'sky' | 'ice' | 'cerulean' | 'periwinkle';
  leaves: number;
}

const FLOWERS: FlowerConfig[] = [
  { id: '1', variant: 'open', tint: 'sky', leaves: 6 },
  { id: '2', variant: 'cupped', tint: 'ice', leaves: 4 },
  { id: '3', variant: 'cupped', tint: 'cerulean', leaves: 4 },
  { id: '4', variant: 'open', tint: 'periwinkle', leaves: 4 },
  { id: '5', variant: 'bud', tint: 'ice', leaves: 4 },
  { id: '6', variant: 'cupped', tint: 'sky', leaves: 3 },
  { id: '7', variant: 'bud', tint: 'periwinkle', leaves: 3 },
];

export const Flowers: React.FC<FlowersProps> = ({ isLoaded }) => {
  return (
    <div id="flower-garden" className={`flowers ${!isLoaded ? 'not-loaded' : ''}`}>
      {/* Bouquet of 7 Lush Glowing Light-Blue Flowers */}
      {FLOWERS.map((fl) => (
        <div key={fl.id} className={`flower flower--${fl.id}`}>
          <div className="flower__line">
            <div className="flower__line__stem"></div>
            <div className={`flower__leafs flower__leafs--${fl.id}`}>
              <TulipBloomSvg idSuffix={fl.id} variant={fl.variant} tint={fl.tint} />
              <div className="flower__light flower__light--1"></div>
              <div className="flower__light flower__light--2"></div>
              <div className="flower__light flower__light--3"></div>
            </div>

            {Array.from({ length: fl.leaves }).map((_, idx) => {
              const leafNum = fl.leaves === 3 && idx >= 1 ? idx + 2 : idx + 1;
              return (
                <div
                  key={leafNum}
                  className={`flower__line__leaf flower__line__leaf--${leafNum}`}
                ></div>
              );
            })}
          </div>
        </div>
      ))}

      {/* Center Botanical Stalk */}
      <div className="grow-ans" style={{ '--d': '1.2s' } as React.CSSProperties}>
        <div className="flower__g-long">
          <div className="flower__g-long__top"></div>
          <div className="flower__g-long__bottom"></div>
        </div>
      </div>

      {/* Lush Meadow Grass Clusters framing the base */}
      <div className="growing-grass">
        <div className="flower__grass flower__grass--1">
          <div className="flower__grass--top"></div>
          <div className="flower__grass--bottom"></div>
          <div className="flower__grass__leaf flower__grass__leaf--1"></div>
          <div className="flower__grass__leaf flower__grass__leaf--2"></div>
          <div className="flower__grass__leaf flower__grass__leaf--3"></div>
          <div className="flower__grass__leaf flower__grass__leaf--4"></div>
          <div className="flower__grass__leaf flower__grass__leaf--5"></div>
          <div className="flower__grass__leaf flower__grass__leaf--6"></div>
          <div className="flower__grass__leaf flower__grass__leaf--7"></div>
          <div className="flower__grass__leaf flower__grass__leaf--8"></div>
          <div className="flower__grass__overlay"></div>
        </div>
      </div>

      <div className="growing-grass">
        <div className="flower__grass flower__grass--2">
          <div className="flower__grass--top"></div>
          <div className="flower__grass--bottom"></div>
          <div className="flower__grass__leaf flower__grass__leaf--1"></div>
          <div className="flower__grass__leaf flower__grass__leaf--2"></div>
          <div className="flower__grass__leaf flower__grass__leaf--3"></div>
          <div className="flower__grass__leaf flower__grass__leaf--4"></div>
          <div className="flower__grass__leaf flower__grass__leaf--5"></div>
          <div className="flower__grass__leaf flower__grass__leaf--6"></div>
          <div className="flower__grass__leaf flower__grass__leaf--7"></div>
          <div className="flower__grass__leaf flower__grass__leaf--8"></div>
          <div className="flower__grass__overlay"></div>
        </div>
      </div>

      {/* Botanical Arches */}
      <div className="grow-ans" style={{ '--d': '2.4s' } as React.CSSProperties}>
        <div className="flower__g-right flower__g-right--1">
          <div className="leaf"></div>
        </div>
      </div>

      <div className="grow-ans" style={{ '--d': '2.8s' } as React.CSSProperties}>
        <div className="flower__g-right flower__g-right--2">
          <div className="leaf"></div>
        </div>
      </div>

      {/* Front Foliage Shoot with Leaflets */}
      <div className="grow-ans" style={{ '--d': '2.8s' } as React.CSSProperties}>
        <div className="flower__g-front">
          <div className="flower__g-front__leaf-wrapper flower__g-front__leaf-wrapper--1">
            <div className="flower__g-front__leaf"></div>
          </div>
          <div className="flower__g-front__leaf-wrapper flower__g-front__leaf-wrapper--2">
            <div className="flower__g-front__leaf"></div>
          </div>
          <div className="flower__g-front__leaf-wrapper flower__g-front__leaf-wrapper--3">
            <div className="flower__g-front__leaf"></div>
          </div>
          <div className="flower__g-front__leaf-wrapper flower__g-front__leaf-wrapper--4">
            <div className="flower__g-front__leaf"></div>
          </div>
          <div className="flower__g-front__leaf-wrapper flower__g-front__leaf-wrapper--5">
            <div className="flower__g-front__leaf"></div>
          </div>
          <div className="flower__g-front__leaf-wrapper flower__g-front__leaf-wrapper--6">
            <div className="flower__g-front__leaf"></div>
          </div>
          <div className="flower__g-front__leaf-wrapper flower__g-front__leaf-wrapper--7">
            <div className="flower__g-front__leaf"></div>
          </div>
          <div className="flower__g-front__leaf-wrapper flower__g-front__leaf-wrapper--8">
            <div className="flower__g-front__leaf"></div>
          </div>
          <div className="flower__g-front__line"></div>
        </div>
      </div>

      {/* Cascading Frond Leaves */}
      <div className="grow-ans" style={{ '--d': '3.2s' } as React.CSSProperties}>
        <div className="flower__g-fr">
          <div className="leaf"></div>
          <div className="flower__g-fr__leaf flower__g-fr__leaf--1"></div>
          <div className="flower__g-fr__leaf flower__g-fr__leaf--2"></div>
          <div className="flower__g-fr__leaf flower__g-fr__leaf--3"></div>
          <div className="flower__g-fr__leaf flower__g-fr__leaf--4"></div>
          <div className="flower__g-fr__leaf flower__g-fr__leaf--5"></div>
          <div className="flower__g-fr__leaf flower__g-fr__leaf--6"></div>
          <div className="flower__g-fr__leaf flower__g-fr__leaf--7"></div>
          <div className="flower__g-fr__leaf flower__g-fr__leaf--8"></div>
        </div>
      </div>

      {/* Graceful Base Meadow Blades 0 to 7 */}
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <div key={i} className={`long-g long-g--${i}`}>
          <div className="grow-ans" style={{ '--d': `${3.0 + (i % 4) * 0.2}s` } as React.CSSProperties}>
            <div className="leaf leaf--0"></div>
          </div>
          <div className="grow-ans" style={{ '--d': `${2.4 + (i % 4) * 0.35}s` } as React.CSSProperties}>
            <div className="leaf leaf--1"></div>
          </div>
          <div className="grow-ans" style={{ '--d': `${3.2 + (i % 3) * 0.3}s` } as React.CSSProperties}>
            <div className="leaf leaf--2"></div>
          </div>
          <div className="grow-ans" style={{ '--d': `${3.5 + (i % 3) * 0.25}s` } as React.CSSProperties}>
            <div className="leaf leaf--3"></div>
          </div>
        </div>
      ))}
    </div>
  );
};
