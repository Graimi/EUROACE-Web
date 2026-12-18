import { metadataFor, pageLanguage, type PageProps } from '@/lib/public-seo';
import { HomeClaude } from '@/components/home-claude';

export async function generateMetadata(props: PageProps) {
  return metadataFor('/', await pageLanguage(props));
}

export default async function Page(props: PageProps) {
  const language = await pageLanguage(props);
  return (
    <>
      <script type="application/ld+json">{JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'Observatorio de Cooperación Transfronteriza EUROACE',
        url: 'https://observatorioeuroace.com/',
      })}</script>
      <HomeClaude initialLanguage={language} />
    </>
  );
}
