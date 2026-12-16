import { statuses } from '../../data/categories';

function StatusBadge({ status }) {
  const info = statuses[status];

  return (
    <span
      className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${info.badge}`}
    >
      {info.label}
    </span>
  );
}

export default StatusBadge;