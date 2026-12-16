 
import { Link } from 'react-router';
import { useReports } from '../context/ReportsContext';
import { categories } from '../data/categories';
import StatusBadge from '../components/reports/StatusBadge';

function Reports() {
  const { reports } = useReports();

  return (
    <div className='mx-auto max-w-6xl px-6 py-10'>
      <h1 className='text-3xl font-bold text-primary'>Liste des signalements</h1>

      {reports.length === 0 && (
        <p className='mt-6 text-gray-500'>Aucun signalement pour le moment.</p>
      )}

      <ul className='mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3'>
        {reports.map((report) => (
          <li key={report.id} className='rounded-lg bg-gray-50 p-5 shadow'>
            <StatusBadge status={report.status} />
            <h2 className='mt-3 text-lg font-bold text-ink'>{report.title}</h2>
            <p className='text-sm text-gray-500'>{categories[report.category]}</p>
            <p className='mt-2 text-sm text-gray-500'>
              {report.location.neighborhood}, {report.location.city}
            </p>
            <Link
              to={`/reports/${report.id}`}
              className='mt-4 inline-block font-semibold text-primary hover:underline'
            >
              Voir le détail
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Reports;
 