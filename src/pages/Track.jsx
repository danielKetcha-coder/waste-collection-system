import { useState } from 'react';
import { Link } from 'react-router';
import { useReports } from '../context/ReportsContext';
import StatusBadge from '../components/reports/StatusBadge';

function Track() {
  const { reports } = useReports();
  const [code, setCode] = useState('');
  const [query, setQuery] = useState('');

  const report = reports.find((r) => r.id === query);

  const handleSubmit = (event) => {
    event.preventDefault();
    setQuery(code.trim().toUpperCase());
  };

  return (
    <div className='mx-auto max-w-2xl px-6 py-10'>
      <h1 className='text-3xl font-bold text-primary'>Suivre ma demande</h1>

      <form onSubmit={handleSubmit} className='mt-6 flex gap-3'>
        <label htmlFor='code' className='sr-only'>Code de suivi</label>
        <input
          id='code'
          value={code}
          onChange={(event) => setCode(event.target.value)}
          placeholder='Ex : WST-2026-0001'
          className='w-full rounded-lg border border-gray-300 p-2.5 text-sm'
        />
        <button
          type='submit'
          className='rounded-lg bg-primary px-5 py-2.5 font-medium text-white hover:bg-primary-dark'
        >
          Rechercher
        </button>
      </form>

      {query && report && (
        <div className='mt-6 rounded-lg bg-gray-50 p-5 shadow'>
          <StatusBadge status={report.status} />
          <h2 className='mt-3 text-lg font-bold'>{report.title}</h2>
          <Link to={`/reports/${report.id}`} className='mt-3 inline-block text-primary hover:underline'>
            Voir le détail et l'historique
          </Link>
        </div>
      )}

      {query && !report && (
        <p className='mt-6 text-red-600'>Aucun signalement trouvé pour ce code.</p>
      )}
    </div>
  );
}

export default Track;