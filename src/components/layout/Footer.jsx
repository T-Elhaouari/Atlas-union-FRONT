const Footer = () => {
  return (
    <footer className="w-full py-12 px-8 mt-20 bg-stone-100">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-7xl mx-auto">
        <div className="col-span-1">
          <div className="font-headline font-black text-red-900 text-xl mb-6 uppercase tracking-tighter">
            The Atlas Horizon
          </div>
          <p className="text-stone-500 text-xs leading-relaxed">
            The official platform for the 2030 FIFA World Cup Morocco Experience.
          </p>
        </div>
        
        <div>
          <h5 className="font-body text-xs uppercase tracking-widest text-red-900 font-bold mb-6">
            Explore
          </h5>
          <ul className="space-y-4">
            <li><a href="#" className="font-body text-xs uppercase tracking-widest text-stone-500 hover:text-red-800 transition-colors">Official Sites</a></li>
            <li><a href="#" className="font-body text-xs uppercase tracking-widest text-stone-500 hover:text-red-800 transition-colors">Tickets</a></li>
            <li><a href="#" className="font-body text-xs uppercase tracking-widest text-stone-500 hover:text-red-800 transition-colors">Hospitality</a></li>
          </ul>
        </div>

        <div>
          <h5 className="font-body text-xs uppercase tracking-widest text-red-900 font-bold mb-6">
            Information
          </h5>
          <ul className="space-y-4">
            <li><a href="#" className="font-body text-xs uppercase tracking-widest text-stone-500 hover:text-red-800 transition-colors">Contact Us</a></li>
            <li><a href="#" className="font-body text-xs uppercase tracking-widest text-stone-500 hover:text-red-800 transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="font-body text-xs uppercase tracking-widest text-stone-500 hover:text-red-800 transition-colors">Terms of Service</a></li>
          </ul>
        </div>

        <div>
          <h5 className="font-body text-xs uppercase tracking-widest text-red-900 font-bold mb-6">
            Follow the Journey
          </h5>
          <div className="flex space-x-4">
            <div className="w-8 h-8 rounded-full border border-stone-200 flex items-center justify-center text-stone-500 hover:bg-red-900 hover:text-white transition-all cursor-pointer">
              <span className="material-symbols-outlined text-sm">public</span>
            </div>
            <div className="w-8 h-8 rounded-full border border-stone-200 flex items-center justify-center text-stone-500 hover:bg-red-900 hover:text-white transition-all cursor-pointer">
              <span className="material-symbols-outlined text-sm">alternate_email</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="border-t border-stone-200 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center max-w-7xl mx-auto">
        <p className="font-body text-xs uppercase tracking-widest text-stone-500">
          © 2030 FIFA World Cup Morocco. The Modern Artisan Experience.
        </p>
        <div className="mt-4 md:mt-0 flex items-center gap-2">
          <span className="text-red-900 font-bold text-xs uppercase tracking-tighter">Host City Network</span>
          <span className="w-2 h-2 rounded-full bg-primary"></span>
        </div>
      </div>
    </footer>
  )
}

export default Footer