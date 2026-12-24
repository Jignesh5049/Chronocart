'use client';

import { useEffect, useId, useState } from 'react';

export interface WatchDialTheme {
    casePrimary: string;
    caseLight: string;
    caseDark: string;
    dialBg: string;
    dialEdge: string;
    dialAccent: string;
    markerColor: string;
    strapColor: string;
    strapStitch: string;
}

export const DEFAULT_WATCH_THEME: WatchDialTheme = {
    casePrimary: '#c9a55c',
    caseLight: '#eed69e',
    caseDark: '#7a5d22',
    dialBg: '#0e151e',
    dialEdge: '#070a0f',
    dialAccent: '#c9a55c',
    markerColor: '#f5f1e8',
    strapColor: '#1a1412',
    strapStitch: '#6e5224',
};

export type ComplicationType = 'tourbillon' | 'moonphase' | 'chronograph';

interface LiveWatchDialProps {
    theme?: WatchDialTheme;
    complication?: ComplicationType;
    lumeMode?: boolean;
    size?: number;
    showStrap?: boolean;
    className?: string;
    label?: string;
}

function getWatchAngles(date: Date) {
    const ms = date.getMilliseconds();
    // Quantize to 8 beats/sec (28,800 vph) for an authentic mechanical sweep
    const quantizedSec = date.getSeconds() + Math.floor(ms / 125) / 8;
    const min = date.getMinutes() + quantizedSec / 60;
    const hour = (date.getHours() % 12) + min / 60;
    return {
        second: quantizedSec * 6,
        minute: min * 6,
        hour: hour * 30,
        tourbillon: (date.getSeconds() + ms / 1000) * 6,
        balance: Math.sin((date.getTime() / 1000) * Math.PI * 8) * 145,
    };
}

const DEFAULT_ANGLES = {
    second: 60,
    minute: 50,
    hour: 305,
    tourbillon: 0,
    balance: 0,
};

export default function LiveWatchDial({
    theme = DEFAULT_WATCH_THEME,
    complication = 'tourbillon',
    lumeMode = false,
    size = 420,
    showStrap = true,
    className = '',
    label = 'ChronoCart Calibre CC-T01',
}: LiveWatchDialProps) {
    const uid = useId().replace(/:/g, '');
    const [angles, setAngles] = useState(DEFAULT_ANGLES);

    useEffect(() => {
        let frameId = 0;
        const tick = () => {
            setAngles(getWatchAngles(new Date()));
            frameId = window.requestAnimationFrame(tick);
        };
        tick();
        return () => window.cancelAnimationFrame(frameId);
    }, []);

    const lumeColor = '#64f2d6';
    const isLightDial =
        !lumeMode &&
        (theme.dialBg.toLowerCase() === '#f4efe6' ||
            theme.dialBg.toLowerCase() === '#f7f5f0');
    const handFill = lumeMode ? lumeColor : isLightDial ? '#0d131a' : '#f4f0e6';
    const indexFill = lumeMode ? lumeColor : isLightDial ? '#0d131a' : theme.markerColor;
    const dialInner = lumeMode ? '#05080b' : theme.dialBg;
    const dialOuter = lumeMode ? '#020305' : theme.dialEdge;
    const accent = lumeMode ? lumeColor : theme.dialAccent;
    const secondHandColor = lumeMode ? lumeColor : '#c9a55c';
    const strapTopY = 20;
    const strapBottomY = 398;

    return (
        <svg
            viewBox="0 0 400 540"
            width={size}
            height={Math.round(size * 1.35)}
            className={className}
            role="img"
            aria-label={label}
        >
            <defs>
                <linearGradient id={`case-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor={theme.caseLight} />
                    <stop offset="45%" stopColor={theme.casePrimary} />
                    <stop offset="100%" stopColor={theme.caseDark} />
                </linearGradient>

                <linearGradient id={`bezel-${uid}`} x1="100%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor={theme.caseLight} />
                    <stop offset="50%" stopColor={theme.caseDark} />
                    <stop offset="100%" stopColor={theme.casePrimary} />
                </linearGradient>

                <radialGradient id={`dial-${uid}`} cx="50%" cy="42%" r="60%">
                    <stop offset="0%" stopColor={dialInner} />
                    <stop offset="100%" stopColor={dialOuter} />
                </radialGradient>

                <linearGradient id={`glass-${uid}`} x1="15%" y1="0%" x2="85%" y2="100%">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity={lumeMode ? 0.05 : 0.16} />
                    <stop offset="35%" stopColor="#ffffff" stopOpacity="0.02" />
                    <stop offset="55%" stopColor="#ffffff" stopOpacity="0" />
                    <stop offset="100%" stopColor="#000000" stopOpacity="0.18" />
                </linearGradient>

                <linearGradient id={`strap-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#000000" stopOpacity="0.45" />
                    <stop offset="22%" stopColor={theme.strapColor} />
                    <stop offset="50%" stopColor={theme.strapColor} />
                    <stop offset="78%" stopColor={theme.strapColor} />
                    <stop offset="100%" stopColor="#000000" stopOpacity="0.55" />
                </linearGradient>

                <filter id={`drop-${uid}`} x="-20%" y="-20%" width="140%" height="140%">
                    <feDropShadow dx="0" dy="14" stdDeviation="16" floodColor="#000000" floodOpacity="0.55" />
                </filter>

                <clipPath id={`dial-clip-${uid}`}>
                    <circle cx="200" cy="270" r="142" />
                </clipPath>
            </defs>

            {/* Strap */}
            {showStrap && (
                <g>
                    {/* Top strap */}
                    <rect x="132" y={strapTopY} width="136" height="122" rx="14" fill={theme.strapColor} />
                    <rect x="132" y={strapTopY} width="136" height="122" rx="14" fill={`url(#strap-${uid})`} opacity="0.65" />
                    <line x1="146" y1={strapTopY + 8} x2="146" y2="128" stroke={theme.strapStitch} strokeWidth="1.5" strokeDasharray="5 5" opacity="0.85" />
                    <line x1="254" y1={strapTopY + 8} x2="254" y2="128" stroke={theme.strapStitch} strokeWidth="1.5" strokeDasharray="5 5" opacity="0.85" />

                    {/* Bottom strap */}
                    <rect x="132" y={strapBottomY} width="136" height="122" rx="14" fill={theme.strapColor} />
                    <rect x="132" y={strapBottomY} width="136" height="122" rx="14" fill={`url(#strap-${uid})`} opacity="0.65" />
                    <line x1="146" y1="412" x2="146" y2={strapBottomY + 114} stroke={theme.strapStitch} strokeWidth="1.5" strokeDasharray="5 5" opacity="0.85" />
                    <line x1="254" y1="412" x2="254" y2={strapBottomY + 114} stroke={theme.strapStitch} strokeWidth="1.5" strokeDasharray="5 5" opacity="0.85" />
                </g>
            )}

            {/* Lugs */}
            <g filter={`url(#drop-${uid})`}>
                <path d="M126 112 L152 108 L152 162 L116 174 Z" fill={`url(#case-${uid})`} />
                <path d="M274 112 L248 108 L248 162 L284 174 Z" fill={`url(#case-${uid})`} />
                <path d="M126 428 L152 432 L152 378 L116 366 Z" fill={`url(#case-${uid})`} />
                <path d="M274 428 L248 432 L248 378 L284 366 Z" fill={`url(#case-${uid})`} />
            </g>

            {/* Chronograph pushers */}
            {complication === 'chronograph' && (
                <g>
                    <rect x="348" y="192" width="22" height="18" rx="4" transform="rotate(-24 348 192)" fill={`url(#case-${uid})`} />
                    <rect x="356" y="328" width="22" height="18" rx="4" transform="rotate(24 356 328)" fill={`url(#case-${uid})`} />
                </g>
            )}

            {/* Fluted crown */}
            <g>
                <rect x="364" y="250" width="18" height="40" rx="5" fill={`url(#case-${uid})`} />
                {[256, 262, 268, 274, 280, 286].map((y) => (
                    <line key={y} x1="367" y1={y} x2="380" y2={y} stroke={theme.caseDark} strokeWidth="1" opacity="0.65" />
                ))}
            </g>

            {/* Case & Bezel */}
            <g filter={`url(#drop-${uid})`}>
                <circle cx="200" cy="270" r="168" fill={`url(#case-${uid})`} />
                <circle cx="200" cy="270" r="158" fill={`url(#bezel-${uid})`} />
                <circle cx="200" cy="270" r="147" fill="#070a0e" />
            </g>

            {/* Dial */}
            <g clipPath={`url(#dial-clip-${uid})`}>
                <circle cx="200" cy="270" r="142" fill={`url(#dial-${uid})`} />

                {/* Subtle guilloché concentric rings */}
                {[136, 128, 120, 102, 86, 70].map((r) => (
                    <circle
                        key={r}
                        cx="200"
                        cy="270"
                        r={r}
                        fill="none"
                        stroke={lumeMode ? '#64f2d6' : isLightDial ? '#0d131a' : '#c9a55c'}
                        strokeWidth="0.4"
                        opacity={lumeMode ? 0.08 : 0.14}
                    />
                ))}

                {/* Minute track */}
                {Array.from({ length: 60 }).map((_, i) => {
                    const rad = ((i * 6 - 90) * Math.PI) / 180;
                    const isHour = i % 5 === 0;
                    const r1 = isHour ? 131 : 134;
                    const r2 = 138;
                    return (
                        <line
                            key={i}
                            x1={200 + Math.cos(rad) * r1}
                            y1={270 + Math.sin(rad) * r1}
                            x2={200 + Math.cos(rad) * r2}
                            y2={270 + Math.sin(rad) * r2}
                            stroke={isHour ? accent : indexFill}
                            strokeWidth={isHour ? 1.8 : 0.7}
                            opacity={isHour ? 0.95 : 0.45}
                        />
                    );
                })}

                {/* Applied baton hour indices */}
                {Array.from({ length: 12 }).map((_, i) => {
                    if (complication === 'tourbillon' && i === 6) return null;
                    if (complication === 'moonphase' && i === 6) return null;
                    const angle = i * 30;
                    const isQuarter = i % 3 === 0;
                    return (
                        <g key={i} transform={`rotate(${angle} 200 270)`}>
                            {i === 0 ? (
                                <>
                                    <rect
                                        x="194"
                                        y="146"
                                        width="4.5"
                                        height="22"
                                        rx="1"
                                        fill={indexFill}
                                        className={lumeMode ? 'lume-glow' : ''}
                                    />
                                    <rect
                                        x="201.5"
                                        y="146"
                                        width="4.5"
                                        height="22"
                                        rx="1"
                                        fill={indexFill}
                                        className={lumeMode ? 'lume-glow' : ''}
                                    />
                                </>
                            ) : (
                                <rect
                                    x={isQuarter ? 196.5 : 197.7}
                                    y="146"
                                    width={isQuarter ? 7 : 4.6}
                                    height={isQuarter ? 20 : 16}
                                    rx="1"
                                    fill={indexFill}
                                    className={lumeMode ? 'lume-glow' : ''}
                                />
                            )}
                        </g>
                    );
                })}

                {/* Brand wordmark */}
                <text
                    x="200"
                    y="206"
                    textAnchor="middle"
                    fill={isLightDial ? '#0d131a' : '#f4f0e6'}
                    fontSize="11.5"
                    letterSpacing="4.2"
                    fontFamily="var(--font-cormorant), Georgia, serif"
                    opacity={lumeMode ? 0.55 : 0.95}
                >
                    CHRONOCART
                </text>
                <text
                    x="200"
                    y="220"
                    textAnchor="middle"
                    fill={accent}
                    fontSize="6.5"
                    letterSpacing="3"
                    fontFamily="var(--font-dm-sans), system-ui, sans-serif"
                    opacity="0.85"
                >
                    GENÈVE · 28,800 VPH
                </text>

                {/* Complication: Flying Tourbillon */}
                {complication === 'tourbillon' && (
                    <g transform="translate(200 342)">
                        <circle r="39" fill="#06090d" stroke={accent} strokeWidth="1.5" />
                        <circle r="35" fill="none" stroke={accent} strokeWidth="0.5" opacity="0.4" strokeDasharray="2 3" />

                        {/* Escapement gear base */}
                        <g transform={`rotate(${angles.tourbillon})`}>
                            {Array.from({ length: 12 }).map((_, i) => (
                                <line
                                    key={i}
                                    x1="0"
                                    y1="-30"
                                    x2="0"
                                    y2="-24"
                                    stroke="#b89448"
                                    strokeWidth="1.4"
                                    transform={`rotate(${i * 30})`}
                                />
                            ))}
                            <circle r="24" fill="none" stroke="#c9a55c" strokeWidth="1.5" />
                            <line x1="-24" y1="0" x2="24" y2="0" stroke="#c9a55c" strokeWidth="1.4" />
                            <line x1="0" y1="-24" x2="0" y2="24" stroke="#c9a55c" strokeWidth="1.4" />
                            {/* Blued steel pointer on cage */}
                            <polygon points="0,-34 -3,-25 3,-25" fill={lumeMode ? lumeColor : '#4f86c6'} />
                        </g>

                        {/* Oscillating balance wheel */}
                        <g transform={`rotate(${angles.balance})`}>
                            <circle r="15" fill="none" stroke="#e8cf94" strokeWidth="1.8" />
                            <line x1="-15" y1="0" x2="15" y2="0" stroke="#d4b26a" strokeWidth="1" />
                            {Array.from({ length: 8 }).map((_, i) => (
                                <circle
                                    key={i}
                                    cx="0"
                                    cy="-15"
                                    r="1.3"
                                    fill="#c9a55c"
                                    transform={`rotate(${i * 45})`}
                                />
                            ))}
                        </g>

                        {/* Curved bridge */}
                        <path d="M-38 0 L38 0" stroke={theme.caseLight} strokeWidth="2.2" opacity="0.8" />
                        <circle r="4.2" fill="#9c2238" stroke="#e8cf94" strokeWidth="0.9" />
                    </g>
                )}

                {/* Complication: Perpetual Moonphase */}
                {complication === 'moonphase' && (
                    <g transform="translate(200 342)">
                        <circle r="38" fill="#0b1830" stroke={accent} strokeWidth="1.4" />
                        {/* Stars */}
                        {[
                            [-18, -14, 1.1],
                            [16, -18, 0.9],
                            [-10, 12, 0.8],
                            [22, -2, 1],
                            [-24, 4, 0.7],
                            [8, -24, 0.8],
                        ].map(([x, y, r], i) => (
                            <circle key={i} cx={x} cy={y} r={r} fill={lumeMode ? lumeColor : '#f5e4aa'} />
                        ))}
                        {/* Golden moon */}
                        <circle cx="-4" cy="-6" r="11" fill={lumeMode ? lumeColor : '#e5c16c'} />
                        <circle cx="1" cy="-9" r="9.5" fill="#0b1830" opacity="0.4" />
                        {/* Lower horizon cutout */}
                        <path d="M-36 10 Q-18 -2 0 12 Q18 -2 36 10 L36 36 L-36 36 Z" fill={dialInner} />
                        <path d="M-36 10 Q-18 -2 0 12 Q18 -2 36 10" fill="none" stroke={accent} strokeWidth="1" />
                        <text x="0" y="26" textAnchor="middle" fontSize="6" letterSpacing="2" fill={accent}>
                            122 YR
                        </text>
                    </g>
                )}

                {/* Complication: Chronograph Subdials */}
                {complication === 'chronograph' && (
                    <g>
                        {[
                            { cx: 140, label: '30 MIN' },
                            { cx: 260, label: '12 HR' },
                        ].map(({ cx, label: subLabel }, idx) => (
                            <g key={cx} transform={`translate(${cx} 272)`}>
                                <circle r="33" fill={dialOuter} stroke={accent} strokeWidth="0.9" opacity="0.9" />
                                {Array.from({ length: 12 }).map((_, i) => (
                                    <line
                                        key={i}
                                        x1="0"
                                        y1="-28"
                                        x2="0"
                                        y2={i % 3 === 0 ? -22 : -25}
                                        stroke={indexFill}
                                        strokeWidth={i % 3 === 0 ? 1.2 : 0.7}
                                        transform={`rotate(${i * 30})`}
                                        opacity="0.7"
                                    />
                                ))}
                                <text y="19" textAnchor="middle" fontSize="5" letterSpacing="1.2" fill={accent}>
                                    {subLabel}
                                </text>
                                <line
                                    x1="0"
                                    y1="6"
                                    x2="0"
                                    y2="-24"
                                    stroke={secondHandColor}
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    transform={`rotate(${idx === 0 ? angles.minute : angles.hour})`}
                                />
                                <circle r="2.2" fill={accent} />
                            </g>
                        ))}
                        <text x="200" y="348" textAnchor="middle" fontSize="6" letterSpacing="2.4" fill={accent} opacity="0.85">
                            CHRONOGRAPH
                        </text>
                    </g>
                )}

                {/* Swiss Made */}
                <text
                    x="200"
                    y="396"
                    textAnchor="middle"
                    fill={isLightDial ? '#0d131a' : '#f4f0e6'}
                    fontSize="5.8"
                    letterSpacing="2.2"
                    opacity="0.55"
                >
                    SWISS MADE
                </text>

                {/* Hour hand */}
                <g transform={`rotate(${angles.hour} 200 270)`} className={lumeMode ? 'lume-glow' : ''}>
                    <polygon points="200,192 206,270 200,286 194,270" fill={handFill} />
                </g>

                {/* Minute hand */}
                <g transform={`rotate(${angles.minute} 200 270)`} className={lumeMode ? 'lume-glow' : ''}>
                    <polygon points="200,154 204.5,270 200,290 195.5,270" fill={handFill} />
                </g>

                {/* Sweeping mechanical second hand */}
                <g transform={`rotate(${angles.second} 200 270)`} className={lumeMode ? 'lume-glow' : ''}>
                    <line x1="200" y1="306" x2="200" y2="144" stroke={secondHandColor} strokeWidth="1.5" strokeLinecap="round" />
                    <circle cx="200" cy="296" r="3.5" fill={secondHandColor} />
                </g>

                {/* Center pinion */}
                <circle cx="200" cy="270" r="6" fill={`url(#case-${uid})`} />
                <circle cx="200" cy="270" r="2.2" fill="#0d131a" />

                {/* Sapphire AR glass sheen */}
                <circle cx="200" cy="270" r="142" fill={`url(#glass-${uid})`} pointerEvents="none" />
            </g>
        </svg>
    );
}
