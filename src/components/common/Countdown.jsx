const Countdown = ({ days, hours, minutes, seconds }) => {
  return (
    <div className="bg-surface-container-highest/90 backdrop-blur-xl p-10 rounded-xl shadow-2xl space-y-6 lg:ml-auto max-w-md w-full">
      <h3 className="text-primary font-headline font-bold text-center tracking-widest uppercase text-sm">
        Kickoff Countdown
      </h3>
      <div className="grid grid-cols-4 gap-4 text-center">
        <div>
          <span className="block text-4xl font-black text-on-surface">{days}</span>
          <span className="text-[10px] uppercase font-bold text-stone-500 tracking-widest">Days</span>
        </div>
        <div>
          <span className="block text-4xl font-black text-on-surface">{hours}</span>
          <span className="text-[10px] uppercase font-bold text-stone-500 tracking-widest">Hrs</span>
        </div>
        <div>
          <span className="block text-4xl font-black text-on-surface">{minutes}</span>
          <span className="text-[10px] uppercase font-bold text-stone-500 tracking-widest">Min</span>
        </div>
        <div>
          <span className="block text-4xl font-black text-on-surface">{seconds}</span>
          <span className="text-[10px] uppercase font-bold text-stone-500 tracking-widest">Sec</span>
        </div>
      </div>
      <div className="h-[2px] bg-outline-variant/30"></div>
      <p className="text-xs text-center text-on-surface-variant font-medium">
        Opening Match: Casablanca Grand Stade
      </p>
    </div>
  )
}

export default Countdown