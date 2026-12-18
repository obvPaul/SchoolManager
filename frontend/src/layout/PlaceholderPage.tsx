import { EmptyState, PageHeader, type IconName } from '@/ui';

type PlaceholderPageProps = { title: string; icon: IconName; text: string };

/** Platzhalter, bis die zuständige Person die Seite baut. */
export function PlaceholderPage({ title, icon, text }: PlaceholderPageProps) {
  return (
    <>
      <PageHeader title={title} />
      <EmptyState icon={icon} title="Noch in Arbeit" text={text} />
    </>
  );
}
