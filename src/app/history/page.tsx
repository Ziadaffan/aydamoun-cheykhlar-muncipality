import type { Metadata } from 'next';
import HistoryPage from '@/packages/history/components/HistoryPage';

export const metadata: Metadata = {
  title: 'حكاية بلدتنا | Our Village History',
  description:
    'اكتشف تاريخ عيدمون وشيخلار وتراثهما في قضاء عكار شمال لبنان. Explore the history and heritage of Aydamoun and Cheikh Lahr in Akkar, northern Lebanon.',
  alternates: { canonical: '/history' },
};

export default function page() {
  return <HistoryPage />;
}
