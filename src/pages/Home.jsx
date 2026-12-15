import { toast } from "sonner";

function Home() {
  
const promise = () => new Promise((resolve) => setTimeout(() => resolve({ name: 'Sonner' }), 2000));
const handleClick = () =>{
  toast.promise(promise, {
    loading: 'Loading...',
    success: (data) => {
      return `${data.name} toast has been added`;
    },
    error: 'Error',
  });
};
  return (
    <div >
      <h1 className='text-3xl font-bold text-green-700'>Accueil</h1>
      <button
        className='mt-4 rounded-lg bg-green-700 px-4 py-2 text-white'
        onClick={handleClick}
      >
        Tester la notification
      </button>
      
    </div>
  );
}

export default Home;