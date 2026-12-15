
import { NavLink } from 'react-router'

const Navbar = () => {
const linkClass = ({ isActive }) =>
    isActive
      ? 'block py-2 px-3 font-semibold text-white underline underline-offset-8 md:p-0'
      : 'block py-2 px-3 text-white/80 hover:text-white md:p-0';

  return (

<nav className="bg-primary-dark fixed w-full z-20 top-0 start-0 border-b border-primary">
 <div className="max-w-screen-xl flex items-center mx-auto py-6 px-4">

  {/* Bloc 1 : logo, à gauche */}
  <div className="flex-1">
    <NavLink to="/" className="inline-flex items-center space-x-3">
      <img src="https://flowbite.com/docs/images/logo.svg" className="h-9" alt="Logo TeamClean" />
      <span className="text-xl text-white font-semibold whitespace-nowrap">TeamClean</span>
    </NavLink>
  </div>

  {/* Bloc 2 : liens, au centre */}
  <ul className="hidden md:flex md:space-x-8 font-medium">
    <li><NavLink to="/" end className={linkClass}>Accueil</NavLink></li>
    <li><NavLink to="/reports" className={linkClass}>Signalement</NavLink></li>
    <li><NavLink to="/new" className={linkClass}>Signaler</NavLink></li>
    <li><NavLink to="/track" className={linkClass}>Suivie</NavLink></li>
    <li><NavLink to="/about" className={linkClass}>About</NavLink></li>
  </ul>

  {/* Bloc 3 : boutons, à droite */}
  <div className="flex flex-1 justify-end gap-4">
    <NavLink
      to="/login"
      className="rounded-md border border-white px-5 py-2.5 text-sm font-medium text-white hover:bg-white hover:text-primary-dark"
    >
      Login
    </NavLink>
    <NavLink
      to="/register"
      className="rounded-md bg-white px-5 py-2.5 text-sm font-medium text-primary-dark hover:bg-green-400 hover:text-white"
    >
      Register
    </NavLink>
  </div>

</div>
</nav> 

  );
};

export default Navbar;