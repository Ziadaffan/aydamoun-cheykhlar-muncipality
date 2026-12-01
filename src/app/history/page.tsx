import type { Metadata } from 'next';
import HistoryPage from '@/packages/history/components/HistoryPage';

export const metadata: Metadata = {
  title: 'حكاية بلدتنا وتاريخ عيدمون وشيخلار',
  description: 'اكتشف تاريخ عيدمون وشيخلار، محطات من حياة البلدة وتراثها في قضاء عكار شمال لبنان.',
  alternates: { canonical: '/history' },
};

export default function page() {
  return <HistoryPage />;
}
