import { projects } from '@/data/portfolioData';
import ProjectDetailsContent from '@/components/ProjectDetailsContent';

interface PageProps {
  params: {
    id: string;
  };
}

export function generateStaticParams() {
  return projects.map((project) => ({
    id: project.id.toString(),
  }));
}

export default function ProjectDetailsPage({ params }: PageProps) {
  return <ProjectDetailsContent id={Number(params.id)} />;
}
