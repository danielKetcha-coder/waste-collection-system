import { Link } from 'react-router';
import { useReports } from '../context/ReportsContext';

function Home() {
  const { reports } = useReports();
  const total = reports.length;
  const collected = reports.filter((r) => r.status === 'collected').length;
  const rate = total === 0 ? 0 : Math.round((collected / total) * 100);

  const stats = [
    { label: 'Signalements', value: total },
    { label: 'Déchets collectés', value: collected },
    { label: 'Taux de résolution', value: `${rate} %` },
  ];

  return (
    <div>
      <section className='bg-primary px-6 py-20 text-center text-white'>
        <h1 className='text-4xl font-extrabold'>Un quartier plus propre, ensemble</h1>
        <p className='mx-auto mt-4 max-w-xl text-lg'>
          Signalez les déchets accumulés près de chez vous et suivez leur collecte.
        </p>
        <div className='mt-8 flex flex-wrap justify-center gap-4'>
          <Link to='/new' className='rounded-lg bg-white px-6 py-3 font-semibold text-primary'>
            Signaler un déchet
          </Link>
          <Link to='/reports' className='rounded-lg border border-white px-6 py-3 font-semibold'>
            Voir les signalements
          </Link>
        </div>
      </section>

      <section className='mx-auto grid max-w-6xl gap-6 px-6 py-12 sm:grid-cols-3'>
        {stats.map((stat) => (
          <div key={stat.label} className='rounded-lg bg-gray-50 p-6 text-center shadow'>
            <p className='text-4xl font-extrabold text-primary'>{stat.value}</p>
            <p className='mt-2 text-gray-600'>{stat.label}</p>
          </div>
        ))}
      </section>
    </div>
  );
}

export default Home;