import { useState } from 'react';

const POS = { top: 'top-6', middle: 'top-1/2 -translate-y-1/2', bottom: 'bottom-10' };

export default function VideoPlayer({ src, subtitles = [], style, onTime }) {
  const [time, setTime] = useState(0);
  const active = subtitles.find((s) => time >= s.start && time <= s.end);

  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-black">
      <video
        src={src}
        controls
        className="aspect-video w-full"
        onTimeUpdate={(e) => { setTime(e.currentTarget.currentTime); onTime?.(e.currentTarget.currentTime); }}
      />
      {active && style && (
        <div className={`pointer-events-none absolute inset-x-0 flex justify-center px-6 ${POS[style.position]}`}>
          <span
            className="rounded-md px-3 py-1 text-center font-bold"
            style={{
              fontSize: `${style.fontSize}px`,
              color: style.color,
              fontFamily: style.font,
              background: style.box ? 'rgba(0,0,0,0.65)' : 'transparent',
              textShadow: style.box ? 'none' : '0 2px 6px #000',
            }}
          >
            {active.text}
          </span>
        </div>
      )}
    </div>
  );
}