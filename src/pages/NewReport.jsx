import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router';
import { toast } from 'sonner';
import { useReports } from '../context/ReportsContext';
import { categories, urgencies } from '../data/categories';

const inputClass = 'mt-1 w-full rounded-lg border border-gray-300 p-2.5 text-sm';
const errorClass = 'mt-1 text-sm text-red-600';

function NewReport() {
  const { reports, addReport } = useReports();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    const id = `WST-2026-${String(reports.length + 1).padStart(4, '0')}`;
    const now = new Date().toISOString();

    addReport({
      id,
      title: data.title,
      description: data.description,
      category: data.category,
      location: {
        region: 'Littoral',
        city: data.city,
        neighborhood: data.neighborhood,
        landmark: data.landmark,
      },
      image: '',
      urgency: data.urgency,
      status: 'submitted',
      createdAt: now,
      history: [{ status: 'submitted', date: now }],
      supporters: 0,
    });

    toast.success(`Signalement envoyé. Code de suivi : ${id}`);
    navigate(`/reports/${id}`);
  };

  return (
    <div className='mx-auto max-w-2xl px-6 py-10'>
      <h1 className='text-3xl font-bold text-primary'>Signaler un déchet</h1>

      <form onSubmit={handleSubmit(onSubmit)} className='mt-6 space-y-4' noValidate>
        <div>
          <label htmlFor='title'>Titre</label>
          <input
            id='title'
            className={inputClass}
            {...register('title', {
              required: 'Le titre est obligatoire',
              minLength: { value: 5, message: 'Au moins 5 caractères' },
            })}
          />
          {errors.title && <p className={errorClass}>{errors.title.message}</p>}
        </div>

        <div>
          <label htmlFor='category'>Catégorie de déchet</label>
          <select
            id='category'
            className={inputClass}
            {...register('category', { required: 'Choisis une catégorie' })}
          >
            <option value=''>-- Choisir --</option>
            {Object.entries(categories).map(([key, label]) => (
              <option key={key} value={key}>{label}</option>
            ))}
          </select>
          {errors.category && <p className={errorClass}>{errors.category.message}</p>}
        </div>

        <div>
          <label htmlFor='city'>Ville</label>
          <input
            id='city'
            className={inputClass}
            defaultValue='Douala'
            {...register('city', { required: 'La ville est obligatoire' })}
          />
          {errors.city && <p className={errorClass}>{errors.city.message}</p>}
        </div>

        <div>
          <label htmlFor='neighborhood'>Quartier</label>
          <input
            id='neighborhood'
            className={inputClass}
            {...register('neighborhood', { required: 'Le quartier est obligatoire' })}
          />
          {errors.neighborhood && <p className={errorClass}>{errors.neighborhood.message}</p>}
        </div>

        <div>
          <label htmlFor='landmark'>Repère (ex : près du marché)</label>
          <input id='landmark' className={inputClass} {...register('landmark')} />
        </div>

        <div>
          <label htmlFor='urgency'>Urgence</label>
          <select
            id='urgency'
            className={inputClass}
            {...register('urgency', { required: 'Choisis une urgence' })}
          >
            <option value=''>-- Choisir --</option>
            {Object.entries(urgencies).map(([key, label]) => (
              <option key={key} value={key}>{label}</option>
            ))}
          </select>
          {errors.urgency && <p className={errorClass}>{errors.urgency.message}</p>}
        </div>

        <div>
          <label htmlFor='description'>Description</label>
          <textarea
            id='description'
            rows='4'
            className={inputClass}
            {...register('description', {
              required: 'La description est obligatoire',
              minLength: { value: 20, message: 'Au moins 20 caractères' },
            })}
          />
          {errors.description && <p className={errorClass}>{errors.description.message}</p>}
        </div>

        <button
          type='submit'
          className='rounded-lg bg-primary px-5 py-2.5 font-medium text-white hover:bg-primary-dark'
        >
          Envoyer le signalement
        </button>
      </form>
    </div>
  );
}

export default NewReport;