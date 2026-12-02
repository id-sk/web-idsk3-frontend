import {
  Text,
  Ul,
  H3,
  SectionBlock,
} from '@/app/(home)/_components/content-blocks/ContentBlocks';

export const metadata = {
  title: 'Úvod a ciele | IDSK',
  description:
    'Čo je Informačný a dizajnový systém verejnej správy (IDSK3), aké má ciele a čo poskytuje.',
};

export default function UvodPage() {
  return (
    <main
      id="main-content"
      className="mx-auto w-full max-w-[1120px] flex-1 px-4 pb-14 sm:px-8 min-[1160px]:px-4"
    >
      <div className="flex max-w-[740px] flex-col text-black">
        <header className="flex flex-col gap-3.5 pt-8">
          <h1 className="text-2xl font-black leading-tight sm:text-3xl md:text-4xl md:leading-10">
            Čo je IDSK3
          </h1>
          <Text>
            Informačný a dizajnový systém verejnej správy (IDSK3) je oficiálny štandard pre tvorbu
            používateľských rozhraní a digitálnych služieb. Poskytuje ucelenú knižnicu prístupných
            komponentov, dizajnové vzory, typografiu a metodické pravidlá, ktoré spájajú webové
            sídla a elektronické služby štátu do jedného funkčného celku.
          </Text>
        </header>

        <SectionBlock id="ciele-systemu" titleString="Ciele systému" className="mt-7">
          <Ul>
            <li>
              <strong>Konzistentnosť a dôvera:</strong> Zjednotiť vizuál a správanie štátnych
              webov, používať zrozumiteľnú terminológiu a budovať dôveru občanov v e-Government.
            </li>
            <li>
              <strong>Efektivita vývoja:</strong> Poskytnúť hotové dizajnové podklady a zdrojový
              kód, čím sa skracuje čas dodania služieb a šetria verejné zdroje.
            </li>
            <li>
              <strong>Vysoká použiteľnosť:</strong> Garantovať, že všetky stavebné prvky spĺňajú
              štandardy prístupnosti (WCAG 2.1 AA) a fungujú na rôznych typoch zariadení.
            </li>
          </Ul>
        </SectionBlock>

        <SectionBlock id="rozsah-idsk3" titleString="Rozsah IDSK3" className="mt-7">
          <Text>
            Pre úspešný vývoj služby je dôležité rozlišovať, aké úlohy dizajn systém plní
            v celkovom procese:
          </Text>

          <H3>Čo IDSK3 poskytuje</H3>
          <Ul>
            <li>Štandardizované UI komponenty (tlačidlá, formulárové prvky, navigácie, karty).</li>
            <li>Otestovanú prístupnosť, responzivitu a pravidlá použiteľnosti.</li>
            <li>Zdrojový kód (HTML/CSS/JS) a dizajnové knižnice pre návrhové nástroje.</li>
          </Ul>
        </SectionBlock>
      </div>
    </main>
  );
}