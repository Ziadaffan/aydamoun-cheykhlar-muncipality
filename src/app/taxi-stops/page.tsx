import type { Metadata } from 'next';
import TaxiStopsPage from '@/packages/taxiStops/components/TaxiStopsPage';
import ServerData from '@/lib/server-data';
import { TaxiStopsService } from '@/packages/taxiStops/services/taxiStops.service';

export const metadata: Metadata = {
  title: 'مواقف التاكسي | Taxi Stops',
  description: 'مواقف التاكسي وخطوطها ومواعيدها في عيدمون شيخلار. Taxi stops, routes and times in Aydamoun Cheikh Lahr, Akkar, Lebanon.',
  alternates: { canonical: '/taxi-stops' },
};

export const revalidate = 60;

export default function page() {
  return (
    <ServerData queries={[{ queryKey: ['taxiStops'], load: () => TaxiStopsService.instance().getTaxiStops() }]}>
      <TaxiStopsPage />
    </ServerData>
  );
}
