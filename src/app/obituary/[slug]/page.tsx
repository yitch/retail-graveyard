import { getBusinessBySlug, getBusinesses } from '@/lib/data';
import ObituaryPage from '@/components/obituary/ObituaryPage';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const business = await getBusinessBySlug(slug);
  if (!business) {
    return { title: 'This page has also ceased operations.' };
  }

  return {
    title: `${business.name} | Retail Graveyard`,
    description: business.obituary?.subheadline || business.death_summary,
    openGraph: {
      title: business.obituary?.headline || `${business.name} - Obituary`,
      description: business.obituary?.narrative_short || business.death_summary,
      type: 'article',
    },
  };
}

export async function generateStaticParams() {
  const businesses = await getBusinesses();
  return businesses.map((b) => ({ slug: b.slug }));
}

export default async function ObituaryRoute({ params }: PageProps) {
  const { slug } = await params;
  const business = await getBusinessBySlug(slug);

  if (!business) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#141210] text-center px-4">
        <span className="text-6xl mb-4">🪦</span>
        <h1
          className="text-3xl font-black text-[#E8E0D0] uppercase tracking-tight mb-2"
          style={{ fontFamily: '"Oswald", system-ui, sans-serif' }}
        >
          404
        </h1>
        <p className="text-[#8B8072] italic mb-6">This page has also ceased operations.</p>
        <a
          href="/"
          className="text-sm text-[#C41E3A] hover:text-[#E8E0D0] transition-colors underline underline-offset-4"
        >
          Return to the shelf
        </a>
      </div>
    );
  }

  const allBusinesses = await getBusinesses();

  return (
    <ObituaryPage
      business={business}
      allBusinesses={allBusinesses}
    />
  );
}
