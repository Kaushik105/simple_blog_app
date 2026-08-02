import React from 'react'

function Logo({width = 'auto', className = ''}) {
  return (
    <div style={{width}} className={`font-bold text-2xl tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400 whitespace-nowrap ${className}`}>
      MegaBlog
    </div>
  )
}

export default Logo
