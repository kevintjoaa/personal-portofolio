import { services } from '@/data/portfolioData';
import ServiceDetailsContent from '@/components/ServiceDetailsContent';

interface PageProps {
  params: {
    id: string;
  };
}

export function generateStaticParams() {
  return services.map((service) => ({
    id: service.id.toString(),
  }));
}

export default function ExpertiseDetailPage({ params }: PageProps) {
  return <ServiceDetailsContent id={Number(params.id)} />;
}
