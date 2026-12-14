import React from 'react'
import { NavLink } from 'react-router'


const Navbar = () => {
  return (
    <nav>
        <NavLink to = '/' > ACCUEIL</NavLink>
        <NavLink to = '/reports' > SIGNALEMENT</NavLink>
        <NavLink to = '/new' > SIGNALER</NavLink>
        <NavLink to = '/track' > SUIVIE</NavLink>
    </nav>
    
  )
}

export default Navbar