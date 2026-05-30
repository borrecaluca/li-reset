type TimerCircleProps = {
  remainingSeconds: number;
  totalSeconds: number;
};

function formatTime(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

export function TimerCircle({ remainingSeconds, totalSeconds }: TimerCircleProps) {
  const progress = totalSeconds === 0 ? 0 : 1 - remainingSeconds / totalSeconds;
  const degrees = Math.round(progress * 360);

  return (
    <div
      className="mx-auto flex h-44 w-44 items-center justify-center rounded-full p-2"
      style={{
        background: `conic-gradient(#D9783D ${degrees}deg, rgba(7, 24, 38, 0.1) ${degrees}deg)`
      }}
      aria-label={`Timer: ${formatTime(remainingSeconds)}`}
    >
      <div className="flex h-full w-full flex-col items-center justify-center rounded-full bg-warm">
        <span className="text-4xl font-black tabular-nums text-navy">{formatTime(remainingSeconds)}</span>
        <span className="mt-1 text-xs font-bold uppercase tracking-[0.16em] text-sage">tempo</span>
      </div>
    </div>
  );
}
