import { metadataFor, pageLanguage, type PageProps } from '@/lib/public-seo';
import { AtlasPage } from '@/components/atlas-page';

export async function generateMetadata(props: PageProps) {
  return metadataFor('/observatorio', await pageLanguage(props));
}

export default async function Page(props: PageProps) {
  const language = await pageLanguage(props);
  return <AtlasPage section="observatorio" initialLanguage={language} />;
}
