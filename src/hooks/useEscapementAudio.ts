'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Synthesizes a subtle mechanical Swiss watch escapement beat at 28,800 vph
 * (4 Hz = 8 alternating tick/tock impulses per second) via the Web Audio API.
 */
export function useEscapementAudio() {
    const [enabled, setEnabled] = useState(false);
    const ctxRef = useRef<AudioContext | null>(null);
    const timerRef = useRef<number | null>(null);
    const pendingRef = useRef(false);
    const beatRef = useRef(0);

    const stop = useCallback(() => {
        pendingRef.current = false;
        if (timerRef.current !== null) {
            window.clearInterval(timerRef.current);
            timerRef.current = null;
        }
        setEnabled(false);
    }, []);

    const triggerBeat = useCallback((ctx: AudioContext, isPrimary: boolean) => {
        const now = ctx.currentTime;

        // Short filtered noise burst for the pallet fork impulse
        const bufferSize = Math.floor(ctx.sampleRate * 0.012);
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.18));
        }

        const noise = ctx.createBufferSource();
        noise.buffer = buffer;

        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(isPrimary ? 4600 : 3900, now);
        filter.Q.setValueAtTime(4.5, now);

        const gain = ctx.createGain();
        gain.gain.setValueAtTime(isPrimary ? 0.18 : 0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.015);

        noise.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        noise.start(now);

        // Faint metallic jewel resonance
        const osc = ctx.createOscillator();
        const oscGain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(isPrimary ? 2100 : 1850, now);
        oscGain.gain.setValueAtTime(isPrimary ? 0.018 : 0.012, now);
        oscGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.014);

        osc.connect(oscGain);
        oscGain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.016);
    }, []);

    const toggle = useCallback(() => {
        if (enabled) {
            stop();
            return;
        }
        if (pendingRef.current) return;

        const AudioCtx =
            window.AudioContext ||
            (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtx) return;

        if (!ctxRef.current) {
            ctxRef.current = new AudioCtx();
        }
        const ctx = ctxRef.current;

        const start = () => {
            if (ctxRef.current !== ctx || !pendingRef.current) return;
            pendingRef.current = false;
            if (timerRef.current !== null) window.clearInterval(timerRef.current);
            triggerBeat(ctx, true);
            beatRef.current = 1;
            // 28,800 vibrations/hour = 8 beats/sec = 125ms interval
            timerRef.current = window.setInterval(() => {
                if (!ctxRef.current || ctxRef.current.state !== 'running') return;
                triggerBeat(ctxRef.current, beatRef.current % 2 === 0);
                beatRef.current += 1;
            }, 125);
            setEnabled(true);
        };

        pendingRef.current = true;
        if (ctx.state === 'suspended') {
            ctx.resume().then(start, () => {
                pendingRef.current = false;
            });
        } else {
            start();
        }
    }, [enabled, stop, triggerBeat]);

    useEffect(() => {
        return () => {
            pendingRef.current = false;
            if (timerRef.current !== null) {
                window.clearInterval(timerRef.current);
                timerRef.current = null;
            }
            if (ctxRef.current) {
                ctxRef.current.close().catch(() => {});
                ctxRef.current = null;
            }
        };
    }, []);

    return { enabled, toggle, stop };
}
