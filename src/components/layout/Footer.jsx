
import {
  FaFacebook,
  FaLinkedin,
  FaTelegram,
  FaGithub
} from "react-icons/fa";

import { NavLink } from "react-router";

const Footer = () => {
  return (
    <footer className="relative bg-green-950/85 backdrop-blur-xl border-t border-white/10 text-white">

      <div className="mx-auto w-full max-w-screen-xl px-6 py-10 lg:py-12">

        {/* Partie supérieure */}
        <div className="flex flex-col gap-10 md:flex-row md:justify-between">

          {/* Logo */}
          <div className="mb-4 md:mb-0">
            <NavLink to="/" className="flex items-center gap-3">

              <img
                src="https://flowbite.com/docs/images/logo.svg"
                className="h-9"
                alt="TeamClean Logo"
              />

              <span className="text-2xl font-bold tracking-wide text-white">
                TeamClean
              </span>

            </NavLink>

            <p className="mt-4 max-w-xs text-sm leading-relaxed text-green-100/70">
              Together for a cleaner and healthier environment.
            </p>
          </div>

          {/* Colonnes */}
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 sm:gap-16">

            {/* Resources */}
            <div>
              <h2 className="mb-5 text-sm font-bold uppercase tracking-wider text-white">
                Resources
              </h2>

              <ul className="space-y-3 text-sm text-green-100/70">
                <li>
                  <NavLink to="/" className="transition hover:text-green-300">
                    TeamClean
                  </NavLink>
                </li>

                <li>
                  <NavLink to="#" className="transition hover:text-green-300">
                    Tailwind CSS
                  </NavLink>
                </li>
              </ul>
            </div>

            {/* Follow Us */}
            <div>
              <h2 className="mb-5 text-sm font-bold uppercase tracking-wider text-white">
                Follow Us
              </h2>

              <ul className="space-y-3 text-sm text-green-100/70">
                <li>
                  <a href="#" className="transition hover:text-green-300">
                    Github
                  </a>
                </li>

                <li>
                  <a href="#" className="transition hover:text-green-300">
                    Discord
                  </a>
                </li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h2 className="mb-5 text-sm font-bold uppercase tracking-wider text-white">
                Legal
              </h2>

              <ul className="space-y-3 text-sm text-green-100/70">
                <li>
                  <NavLink to="#" className="transition hover:text-green-300">
                    Privacy Policy
                  </NavLink>
                </li>

                <li>
                  <NavLink to="#" className="transition hover:text-green-300">
                    Terms & Conditions
                  </NavLink>
                </li>
              </ul>
            </div>

          </div>
        </div>

        {/* Séparateur */}
        <div className="my-8 border-t border-white/15"></div>

        {/* Partie inférieure */}
        <div className="flex flex-col items-center justify-between gap-5 sm:flex-row">

          <p className="text-center text-sm text-green-100/60 sm:text-left">
            © 2026 {" "}
            <NavLink to="/" className="font-semibold text-white hover:text-green-300">
              TeamClean™
            </NavLink>
            . All Rights Reserved.
          </p>

          {/* Réseaux sociaux */}
          <div className="flex items-center gap-5 text-green-100/70">

            <a href="#" aria-label="Facebook"
              className="transition hover:-translate-y-1 hover:text-white">
              <FaFacebook size={19} />
            </a>

            <a href="#" aria-label="LinkedIn"
              className="transition hover:-translate-y-1 hover:text-white">
              <FaLinkedin size={19} />
            </a>

            <a href="#" aria-label="Telegram"
              className="transition hover:-translate-y-1 hover:text-white">
              <FaTelegram size={19} />
            </a>

            <a href="#" aria-label="Github"
              className="transition hover:-translate-y-1 hover:text-white">
              <FaGithub size={19} />
            </a>

          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;








// import { FaFacebook } from "react-icons/fa";
// import { FaLinkedin } from "react-icons/fa";
// import { FaTelegram } from "react-icons/fa";
// import { FaGithub } from "react-icons/fa";
// import { NavLink } from 'react-router'


// const Footer = () => {
//   return (
    

// <footer className=" relative bg-green-950/85 backdrop-blur-xl border-t border-white/10 text-white">
//     <div className="mx-auto w-full max-w-screen-xl px-6 py-10 lg:py-12">
//         <div className="md:flex md:justify-between">
//           <div className="mb-6 md:mb-0">
//               <NavLink to="/" class="flex items-center">
//                   <img src="https://flowbite.com/docs/images/logo.svg" class="h-7 me-3" alt="FlowBite Logo" />
//                   <span class="text-heading self-center text-2xl font-semibold  hover:text-green-300 whitespace-nowrap text-white">TeamClean</span>
//               </NavLink>
//           </div>
//           <div className="grid grid-cols-2 gap-8 sm:gap-6 sm:grid-cols-3 text-white">
//               <div>
//                   <h2 className="mb-6 text-sm  text=white font-semibold text-heading uppercase">Resources</h2>
//                   <ul className="text-body font-medium">
//                       <li className="mb-4">
//                           <NavLink to="#" className="hover:text-green-300 ">TeamClean</NavLink>
//                       </li>
//                       <li>
//                           <NavLink to="#" className="hover:text-green-300">Tailwind CSS</NavLink>
//                       </li>
//                   </ul>
//               </div>
//               <div>
//                   <h2 className="mb-6 text-sm font-semibold  text-white text-heading uppercase">Follow us</h2>
//                   <ul className="text-body font-medium">
//                       <li className="mb-4">
//                           <NavLink to = "#" className= "hover:text-green-300">Github</NavLink>
//                       </li>
//                       <li>
//                           <NavLink to="#" className="hover:text-green-300">Discord</NavLink>
//                       </li>
//                   </ul>
//               </div>
//               <div>
//                   <h2 className="mb-6 text-sm font-semibold text-heading  text-white uppercase">Legal</h2>
//                   <ul className="text-body font-medium">
//                       <li className="mb-4">
//                           <NavLink to="#" className="hover:text-green-300">Privacy Policy</NavLink>
//                       </li>
//                       <li>
//                           <NavLink to="#" className="hover:text-green-300">Terms &amp; Conditions</NavLink>
//                       </li>
//                   </ul>
//               </div>
//           </div>
//       </div>
//       <hr className="my-6 border-default sm:mx-auto lg:my-8 text-gray-500 border-white/20" />
//       <div className="sm:flex sm:items-center sm:justify-between">
//           <span className="text-sm text-body sm:text-center">© 2026 <NavLink to="#" class="hover:underline">TeamClean™</NavLink>. All Rights Reserved.
//           </span>
//           <div claclassNamess="flex mt-4 sm:justify-center sm:mt-0">
//            <div className="mt-3 flex gap-8">

//                    <a href="" className="text-gray-300 hover:text-gray-900 dark:hover:text-white"> <FaFacebook  className="h-5 w-5"/> </a> 
//                    <a  href="" className="text-gray-300 hover:text-gray-900 dark:hover:text-white"> <FaLinkedin className="h-5 w-5" /> </a> 
//                    <a  href="" className="text-gray-300 hover:text-gray-900 dark:hover:text-white"> <FaTelegram className="h-5 w-5" /> </a> 
//                    <a  href="" className="text-gray-300 hover:text-gray-900 dark:hover:text-white">  <FaGithub className="h-5 w-5" /> </a> 
  
//                 </div>
//           </div>
//       </div>
//     </div>
// </footer>

//   )
// }

// export default Footer