import React from 'react'

function Button({
    children,
    type = 'button',
    bgColor = 'bg-indigo-500',
    textColor = 'text-white',
    className = '',
    ...props
}) {
  return (
    <button type={type} className={`px-6 py-2 rounded-xl font-medium transition-all duration-300 shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/40 hover:-translate-y-0.5 ${bgColor} ${textColor} ${className}`} {...props}>
        {children}
    </button>
  )
}

export default Button
