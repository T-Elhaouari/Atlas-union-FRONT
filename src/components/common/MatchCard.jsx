const MatchCard = ({ match }) => {
  const statusColors = {
    Confirmed: 'bg-emerald-100 text-emerald-800',
    Review: 'bg-amber-100 text-amber-800',
    'Selling Fast': 'bg-red-100 text-red-800'
  }

  return (
    <div className="bg-surface-container-low rounded-xl p-6 flex flex-col justify-between hover:bg-surface-container transition-colors">
      <div className="flex justify-between items-start mb-6">
        <div className="space-y-1">
          <p className="text-xs font-bold text-secondary uppercase tracking-tighter">{match.group}</p>
          <h4 className="font-headline text-xl font-bold">{match.team1} vs {match.team2}</h4>
        </div>
        <div className="bg-white px-3 py-1 rounded-full text-xs font-bold shadow-sm">
          {match.date}
        </div>
      </div>
      <div className="space-y-3 mb-6">
        <div className="flex items-center gap-3 text-sm text-on-surface-variant">
          <span className="material-symbols-outlined text-lg">location_on</span>
          <span>{match.city} • {match.stadium}</span>
        </div>
        <div className="flex items-center gap-3 text-sm text-on-surface-variant">
          <span className="material-symbols-outlined text-lg">confirmation_number</span>
          <span>{match.availability}</span>
        </div>
      </div>
      <div className="flex items-center justify-between border-t border-outline-variant pt-4">
        <span className="font-headline text-lg font-bold">${match.price}</span>
        <button className="text-primary font-bold hover:underline transition-colors">
          Add to Selection
        </button>
      </div>
    </div>
  )
}

export default MatchCard