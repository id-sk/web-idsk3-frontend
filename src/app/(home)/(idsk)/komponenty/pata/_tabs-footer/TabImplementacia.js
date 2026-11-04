import React from 'react';

import InformationBanner from '@/app/(home)/_components/information-banner/informationBannerCustom';
import { SectionBlock, Text, ExtLink } from '@/app/(home)/_components/content-blocks/ContentBlocks';


const ImplementaciaPripravujeme = ({ nazov = 'tohto komponentu' }) => {
  const codeClass = 'bg-neutral-100 border border-neutral-200 font-mono text-sm px-1.5 py-0.5 rounded text-black';

  return (
    <div className="animate-fade-in text-black w-full min-w-0">
      <div className="w-full overflow-hidden mb-8">
        <InformationBanner
          ariaLabel="Implementácia sa pripravuje"
          type="banner"
          variant="basic"
          hideCloseButton={true}
        >
          <div className="p-2 pt-4">
            <h2 className="text-lg sm:text-xl font-bold text-black leading-tight mb-2">
              Implementáciu pripravujeme
            </h2>
            <p className="text-sm md:text-base tracking-wide leading-relaxed text-black">
              Kód {nazov} zatiaľ nie je súčasťou knižnice <code className={codeClass}>@id-sk/react</code>. Na jeho príprave pracujeme a návod na implementáciu doplníme po jeho zverejnení.
            </p>
          </div>
        </InformationBanner>
      </div>

      <SectionBlock titleString="Čo môžete urobiť teraz">
        <Text>
          Pôvodnú knižnicu <code className={codeClass}>@id-sk/frontend</code> už pre nové projekty nepoužívajte. Kým bude komponent dostupný, riaďte sa pri vlastnej implementácii pravidlami zo záložiek Použitie, Varianty a stavy a Prístupnosť.
        </Text>
        <Text>
          Aktuálny stav knižnice a zoznam dostupných komponentov nájdete v <ExtLink href="https://komponenty.idsk3.gov.sk">knižnici komponentov</ExtLink> a v <ExtLink href="https://github.com/id-sk/idsk-react-ui">repozitári na GitHub-e</ExtLink>.
        </Text>
      </SectionBlock>
    </div>
  );
};

export default ImplementaciaPripravujeme;
