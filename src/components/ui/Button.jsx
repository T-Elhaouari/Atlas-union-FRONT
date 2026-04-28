const Button = ({ children, variant = 'primary', size = 'md', className = '', ...props }) => {
  const variants = {
    primary: 'bg-primary text-on-primary hover:bg-primary-container shadow-lg',
    secondary: 'bg-white/10 backdrop-blur-md text-white border border-white/20 hover:bg-white hover:text-primary',
    outline: 'bg-transparent border-2 border-white text-white hover:bg-white/10',
    glass: 'bg-surface-container-lowest/90 backdrop-blur-xl border border-outline-variant hover:bg-surface-container-lowest'
  }

  const sizes = {
    sm: 'px-6 py-3 text-xs',
    md: 'px-10 py-5 text-sm',
    lg: 'px-12 py-6 text-base'
  }

  return (
    <button
      className={`rounded-md font-bold tracking-widest transition-all ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button