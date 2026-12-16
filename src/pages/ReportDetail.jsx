import { Link, useParams } from 'react-router';
import { useReports } from '../context/ReportsContext';
import { categories, urgencies, statuses } from '../data/categories';
import StatusBadge from '../components/reports/StatusBadge';

function ReportDetail() {
  const { id } = useParams();
  const { reports } = useReports();
  const report = reports.find((r) => r.id === id);

  if (!report) {
    return (
      <div className='mx-auto max-w-3xl px-6 py-10'>
        <p>Signalement introuvable.</p>
        <Link to='/reports' className='text-primary underline'>Retour à la liste</Link>
      </div>
    );
  }

  return (
    <div className='mx-auto max-w-3xl px-6 py-10'>
      <Link to='/reports' className='text-primary hover:underline'>← Retour à la liste</Link>

      <h1 className='mt-4 text-3xl font-bold text-ink'>{report.title}</h1>
      <p className='mt-1 text-sm text-gray-500'>Code de suivi : {report.id}</p>
      <div className='mt-3'>
        <StatusBadge status={report.status} />
      </div>

      <p className='mt-6 text-gray-700'>{report.description}</p>

      <ul className='mt-6 space-y-1 text-gray-700'>
        <li><strong>Catégorie :</strong> {categories[report.category]}</li>
        <li><strong>Urgence :</strong> {urgencies[report.urgency]}</li>
        <li>
          <strong>Lieu :</strong> {report.location.neighborhood}, {report.location.city}
          {report.location.landmark && ` (${report.location.landmark})`}
        </li>
      </ul>

      <h2 className='mt-8 text-xl font-semibold'>Historique</h2>
      <ol className='mt-3 space-y-2 border-l-2 border-primary pl-4'>
        {report.history.map((step) => (
          <li key={step.status}>
            <strong>{statuses[step.status].label}</strong>
            <span className='ml-2 text-sm text-gray-500'>
              {new Date(step.date).toLocaleDateString('fr-FR')}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default ReportDetail;