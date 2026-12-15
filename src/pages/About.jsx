import { FaFacebook } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { FaTelegram } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";


const team = [
  {id: 1,nom: 'NGONGANG KETCHADJI Daniel Jaures',role: 'Développeur',photo: '/team/daniel.jpeg',description: 'Cette partie a ete faites avec Flowbite ,',},
  {id: 2,nom: 'TEM Brayan',role: 'Développeur',photo: '/team/Tem.jpeg',description: 'On a juste importer une maquette deja existante de team',},
  { id: 3,nom: 'TIENTCHEU Regina Marina',role: 'Développeur',photo: '/team/daniel.jpeg',description: 'Dans le model Ccommunity components.',},
  { id: 4,nom: 'ANJA SERI',role: 'Cybersécurité',photo: '/team/daniel.jpeg',description: 'Ainsi va la vie du poulet',},
];

const About = () => {
  return (
    <section className='bg-white'>
      <div className='mx-auto max-w-screen-xl px-4 py-8 lg:px-6 lg:py-16'>
        <div className='mx-auto mb-8 max-w-screen-sm text-center lg:mb-16'>
          <h1 className='mb-4 text-4xl font-extrabold tracking-tight text-primary'>
            Notre équipe
          </h1>
          <p className='font-light text-gray-500 sm:text-xl'>
            Nous sommes quatre étudiants de Seven International University.
            Nous avons conçu cette plateforme pour aider les habitants à
            signaler les déchets de leur quartier et à suivre leur collecte.
          </p>
        </div>

        <ul className='mb-4 grid gap-8 md:grid-cols-2 lg:mb-16'>
          {team.map((member) => (
            <li
              key={member.id}
              className='items-center rounded-lg bg-gray-50 shadow sm:flex'
            >
              <img
                className='h-42 w-full rounded-t-lg object-cover sm:w-40 sm:shrink-0 sm:rounded-none sm:rounded-l-lg'
                src={member.photo}
                alt={`Photo de ${member.nom}`}
                loading='lazy'
              />
              <div className='p-5'>
                <h2 className='text-xl font-bold tracking-tight text-ink'>
                  {member.nom}
                </h2>
                <span className='text-gray-500'>{member.role}</span>
                <p className='mt-3 font-light text-gray-500'>
                  {member.description}
                </p>
                <div className="mt-3 flex gap-3">

                   <a href="" className="text-gray-500 hover:text-gray-900 dark:hover:text-white"> <FaFacebook  className="h-5 w-5"/> </a> 
                   <a  href="" className="text-gray-500 hover:text-gray-900 dark:hover:text-white"> <FaLinkedin className="h-5 w-5" /> </a> 
                   <a  href="" className="text-gray-500 hover:text-gray-900 dark:hover:text-white"> <FaTelegram className="h-5 w-5" /> </a> 
                   <a  href="" className="text-gray-500 hover:text-gray-900 dark:hover:text-white">  <FaGithub className="h-5 w-5" /> </a> 
  
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default About;