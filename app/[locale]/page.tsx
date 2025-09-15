import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';

export default function HomePage() {
  const t = useTranslations('HomePage');
  return (
    <div>
      <div className='flex gap-3 m-1 p-2 rounded bg-slate-200 w-fit '>
        
        <Link className='hover:text-slate-500' href='/' locale='en'>EN</Link>
        <Link className='hover:text-slate-500'  href='/' locale='ar'>AR</Link>
      </div>
      <div className='m-6'>
      <h1>{t('title')}</h1>
     </div>
    </div>
  );
}