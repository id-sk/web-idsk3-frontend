import PageLayout from '@/app/(home)/_components/page_layout';
import { Text, SectionBlock } from '@/app/(home)/_components/content-blocks/ContentBlocks';
import legislativeData from './legislativeData';

export const metadata = {
  title: 'Legislatíva a záväzné požiadavky | IDSK',
  description: 'Prehľad najdôležitejších právnych predpisov súvisiacich s používaním ID-SK.',
};

const navData = legislativeData.map((item) => ({
  name: item.title,
  link: `#${item.id}`,
}));

export default function LegislativePage() {
  return (
    <PageLayout
      title="Legislatíva a záväzné požiadavky"
      intro={
        <Text>
            Pri navrhovaní a vytváraní elektronických služieb verejnej správy je potrebné dodržiavať požiadavky na používateľskú skúsenosť, prístupnosť, používateľské rozhranie, testovanie a riadenie projektu.
            Na tejto stránke nájdete prehľad najdôležitejších právnych predpisov súvisiacich s používaním ID-SK a s návrhom používateľsky prívetivých elektronických služieb.
        </Text>
      }
      navData={navData}
      navLabel="Obsah stránky"
    >
      <div className="flex flex-col max-w-[740px] gap-12 text-black">
        {legislativeData.map((item) => (
          <SectionBlock key={item.id} id={item.id} titleString={item.title}>
            {item.content}
          </SectionBlock>
        ))}
      </div>
    </PageLayout>
  );
}