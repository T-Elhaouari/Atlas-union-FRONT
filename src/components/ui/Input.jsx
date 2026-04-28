const Input = ({ label, type = 'text', placeholder, className = '', ...props }) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-2">
          {label}
        </label>
      )}
      <input
        type={type}
        placeholder={placeholder}
        className={`w-full bg-transparent border-b-2 border-outline-variant focus:border-primary outline-none py-2 px-1 font-semibold transition-colors ${className}`}
        {...props}
      />
    </div>
  )
}

export default Input