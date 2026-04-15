import { useState } from 'react'

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      {/* Toggle Button */}
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed right-0 top-1/2 -translate-y-1/2 z-40 bg-primary text-white p-3 rounded-l-lg shadow-lg hover:bg-primary-container transition-colors hidden lg:block"
      >
        <span className="material-symbols-outlined">chevron_left</span>
      </button>

      {/* Sidebar Panel */}
      <aside className={`fixed right-0 top-0 h-full w-96 z-[60] bg-stone-50 shadow-[-10px_0_30px_rgba(0,0,0,0.1)] flex flex-col p-6 transition-transform duration-500 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-lg font-bold text-stone-900 font-headline">Tournament Alerts</h2>
            <p className="text-xs text-stone-500">Morocco 2030</p>
          </div>
          <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-stone-200 rounded-full transition-colors">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <div className="flex-1 space-y-6 divide-y divide-stone-200">
          <div className="pt-4 flex items-start gap-4">
            <span className="material-symbols-outlined text-red-800">notifications_active</span>
            <div>
              <p className="text-sm font-semibold">Updates</p>
              <p className="text-xs text-stone-500">New fan zones added in Casablanca.</p>
            </div>
          </div>
          <div className="pt-4 flex items-start gap-4">
            <span className="material-symbols-outlined text-stone-500">event</span>
            <div>
              <p className="text-sm font-semibold">Schedule</p>
              <p className="text-xs text-stone-500">Match 45 shifted by 30 mins.</p>
            </div>
          </div>
          <div className="pt-4 flex items-start gap-4">
            <span className="material-symbols-outlined text-stone-500">local_activity</span>
            <div>
              <p className="text-sm font-semibold">Tickets</p>
              <p className="text-xs text-stone-500">Quarter-final seats now available.</p>
            </div>
          </div>
          <div className="pt-4 flex items-start gap-4">
            <span className="material-symbols-outlined text-stone-500">flight</span>
            <div>
              <p className="text-sm font-semibold">Travel</p>
              <p className="text-xs text-stone-500">New direct flights to Agadir added.</p>
            </div>
          </div>
        </div>

        <button className="mt-auto w-full bg-stone-900 text-white py-3 rounded-md font-bold text-sm tracking-wide hover:bg-stone-800 transition-colors">
          View All Notifications
        </button>
      </aside>
    </>
  )
}

export default Sidebar