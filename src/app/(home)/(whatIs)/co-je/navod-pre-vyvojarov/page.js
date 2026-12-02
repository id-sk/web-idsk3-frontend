export const metadata = {
  title: 'Návod pre vývojárov | IDSK',
  description: 'Inštalácia a použitie knižnice komponentov @id-sk/react vo vašom projekte – React aj vanilla JS.',
};

import React from 'react';
import InformationBanner from '@/app/(home)/_components/information-banner/informationBannerCustom';
import { Text, SectionBlock, Ul, Ol, H3, ExtLink, CodeBlock } from '@/app/(home)/_components/content-blocks/ContentBlocks';

const InlineCode = ({ children }) => (
  <code className="px-1.5 py-0.5 rounded bg-gray-100 text-[0.9em] font-mono text-black break-words">
    {children}
  </code>
);

export default function DeveloperPage() {
  return (
    <div className="flex flex-col max-w-[1120px] px-4 sm:px-0 my-8 min-[1160px]:px-4">

      <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-black leading-tight md:leading-[55px] mb-8">
        Pre vývojárov
      </h1>

      <Text>
        <InlineCode>@id-sk/react</InlineCode> je hlavná knižnica komponentov používateľského rozhrania pre digitálne služby štátu. Poskytuje sadu znovupoužiteľných a prístupných React komponentov založených na dizajnovom systéme IDSK. Pre projekty bez Reactu obsahuje knižnica aj <span lang="en">vanilla</span> JS verziu.
      </Text>

      <Text>
        Zdrojový kód nájdete v <ExtLink href="https://github.com/id-sk/idsk-react-ui">repozitári na GitHub-e</ExtLink>, balík je zverejnený v <ExtLink href="https://www.npmjs.com/package/@id-sk/react">registri NPM</ExtLink> a ukážky všetkých komponentov s dokumentáciou nájdete v <ExtLink href="https://komponenty.idsk3.gov.sk">knižnici komponentov</ExtLink>.
      </Text>

      <a
        href="https://github.com/id-sk/idsk-react-ui"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-2 self-start px-5 py-3 mt-8 mb-8 text-base font-bold tracking-wide leading-6 text-center text-white bg-blue-600 rounded-md outline-none hover:shadow-none hover:ring-[4px] hover:ring-[#757575] active:bg-[#072c66]"
      >
        <span>GitHub knižnica IDSK</span>
        <span className="sr-only"> (otvorí sa na novej karte)</span>
        <svg className="w-6 h-6 shrink-0" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
        </svg>
      </a>

      <H3>Použité technológie</H3>
      <Ul>
        <li><span lang="en">Framework</span>: React 19</li>
        <li>Štýlovanie: Tailwind CSS v4</li>
        <li>Základ komponentov: Radix UI <span lang="en">primitives</span></li>
        <li>Zostavenie: Vite</li>
        <li>Typovanie: TypeScript (knižnicu však môžete používať aj v projektoch v JavaScripte)</li>
      </Ul>

      <Text>
        Knižnicu môžete do projektu zapojiť dvoma spôsobmi:
      </Text>

      <Ol>
        <li>ako React komponenty (odporúčame)</li>
        <li>ako <span lang="en">vanilla</span> JS verziu pre projekty bez Reactu</li>
      </Ol>

      {/* --- SEKCIE --- */}

      <SectionBlock titleString="1. Inštalácia pomocou NPM">
        <Text>
          Balík nainštalujte pomocou správcu balíčkov, ktorý používate vo svojom projekte:
        </Text>

        <CodeBlock
          language="bash"
          title="Inštalácia balíka"
          subtitle="terminál"
          codeString={`pnpm add @id-sk/react
# alebo
npm install @id-sk/react`}
        />
      </SectionBlock>

      <SectionBlock titleString="2. Pripojenie štýlov">
        <Text>
          Na správne zobrazenie komponentov musíte do projektu načítať CSS štýly knižnice. Máte dve možnosti.
        </Text>

        <H3>Možnosť A: Integrácia s Tailwind CSS v4 (odporúčame)</H3>
        <Text>
          Ak vo svojom projekte používate Tailwind CSS v4, pridajte do hlavného CSS súboru direktívu <InlineCode>@reference</InlineCode>. Sprístupníte tým tému, premenné a všetky utility IDSK bez toho, aby sa CSS duplikovalo:
        </Text>

        <CodeBlock
          language="css"
          title="Tailwind CSS v4"
          subtitle="globals.css"
          codeString={`@import 'tailwindcss';

@reference "@id-sk/react";`}
        />

        <H3>Možnosť B: Manuálny import</H3>
        <Text>
          Ak Tailwind nepoužívate, importujte štýly v hlavnom vstupnom súbore aplikácie (napríklad <InlineCode>main.jsx</InlineCode>, <InlineCode>App.jsx</InlineCode> alebo v Next.js <InlineCode>app/layout.js</InlineCode>):
        </Text>

        <CodeBlock
          language="javascript"
          title="Import štýlov"
          subtitle="main.jsx"
          codeString={`import '@id-sk/react/style.css';`}
        />
      </SectionBlock>

      <SectionBlock titleString="3. Konflikty s vlastnými štýlmi">
        <Text>
          Štýly knižnice sú umiestnené v CSS vrstvách (<InlineCode>@layer</InlineCode>). Podľa pravidiel CSS majú štýly, ktoré nie sú v žiadnej vrstve, vždy prednosť pred štýlmi vo vrstvách – bez ohľadu na špecifickosť aj poradie načítania.
        </Text>
        <Text>
          Ak má váš projekt globálny reset mimo vrstvy (napríklad predvolený <InlineCode>globals.css</InlineCode> v Next.js), prebije štýly komponentov a typicky vynuluje ich vnútorné odsadenie:
        </Text>

        <CodeBlock
          language="css"
          title="Nesprávne – reset mimo vrstvy"
          subtitle="globals.css"
          codeString={`/* mimo vrstvy – prebije štýly knižnice */
* {
  box-sizing: border-box;
  padding: 0;
  margin: 0;
}`}
        />

        <Text>
          Vlastné resety a základné štýly preto vložte do vrstvy <InlineCode>base</InlineCode>:
        </Text>

        <CodeBlock
          language="css"
          title="Správne – reset vo vrstve base"
          subtitle="globals.css"
          codeString={`/* vo vrstve – štýly knižnice majú prednosť */
@layer base {
  * {
    box-sizing: border-box;
    padding: 0;
    margin: 0;
  }
}`}
        />
      </SectionBlock>

      <SectionBlock titleString="4. Vanilla JS verzia">
        <Text>
          Knižnica obsahuje aj <span lang="en">vanilla</span> verziu, ktorú môžete použiť v projektoch bez Reactu. Komponenty sa po načítaní stránky inicializujú automaticky. Stačí pripojiť štýly a ES modul z priečinka <InlineCode>dist</InlineCode> nainštalovaného balíka:
        </Text>

        <CodeBlock
          language="html"
          title="Ukážka HTML štruktúry"
          subtitle="index.html"
          codeString={`<!DOCTYPE html>
<html lang="sk">
<head>
  <meta charset="utf-8" />
  <title>Ukážka</title>

  <!-- 1. Import štýlov -->
  <link rel="stylesheet" href="node_modules/@id-sk/react/dist/style.css" />
</head>
<body>
  <!-- HTML štruktúru komponentov nájdete v knižnici komponentov -->

  <!-- 2. Import vanilla ES modulu -->
  <script type="module" src="node_modules/@id-sk/react/dist/vanilla.es.js"></script>
</body>
</html>`}
        />

        <Text>
          Cesty k súborom upravte podľa toho, odkiaľ vaša aplikácia servíruje statické súbory – napríklad ich pri zostavení skopírujte do verejného priečinka projektu.
        </Text>
      </SectionBlock>

      <SectionBlock titleString="Písmo">
        <Text>
          Knižnica používa ako predvolenú rodinu písma <span lang="en">Source Sans 3</span>. Fonty sú súčasťou balíka, takže ich nemusíte pripájať samostatne:
        </Text>

        <Ul>
          <li>rezy: <span lang="en">ExtraLight</span> (200), <span lang="en">Light</span> (300), <span lang="en">Regular</span> (400), <span lang="en">Medium</span> (500), <span lang="en">SemiBold</span> (600), <span lang="en">Bold</span> (700), <span lang="en">ExtraBold</span> (800), <span lang="en">Black</span> (900) a ich kurzívy,</li>
          <li>formát: TTF pre maximálnu kompatibilitu.</li>
        </Ul>

        <Text>
          Písmo sa aplikuje automaticky cez CSS premennú <InlineCode>--font-sans</InlineCode>.
        </Text>
      </SectionBlock>

      <SectionBlock titleString="Prispievanie do vývoja">
        <Text>
          Ak chcete pracovať na vývoji komponentov, naklonujte si <ExtLink href="https://github.com/id-sk/idsk-react-ui">repozitár</ExtLink> a príkazy spúšťajte z koreňa monorepa:
        </Text>

        <Ul>
          <li><InlineCode>pnpm dev</InlineCode> – spustí vývojový server Vite,</li>
          <li><InlineCode>pnpm build</InlineCode> – spustí lint, kontrolu typov a zostaví React aj <span lang="en">vanilla</span> verziu,</li>
          <li><InlineCode>pnpm test</InlineCode> – unit testy (Vitest v prostredí JSDOM),</li>
          <li><InlineCode>pnpm test-ct</InlineCode> – testy komponentov v reálnom prehliadači (Playwright <span lang="en">Component Testing</span>).</li>
        </Ul>

        <Text>
          Podrobný popis štruktúry balíka a postup pri pridávaní vlastných fontov nájdete v súbore README v repozitári.
        </Text>
      </SectionBlock>

      <div className="w-full overflow-hidden my-8">
        <InformationBanner
          ariaLabel="Informácia o staršej knižnici @idsk3-frontend"
          type="banner"
          variant="basic"
          hideCloseButton={true}
        >
          <div className="p-2 pt-4">
            <h3 className="text-lg sm:text-xl font-bold text-black leading-tight mb-2">
              Staršia knižnica @idsk3-frontend
            </h3>
            <p className="text-sm md:text-base tracking-wide leading-relaxed text-black">
              Pôvodný balík <InlineCode>@idsk3-frontend</InlineCode> (Nunjucks šablóny, SCSS a JavaScript) zostáva dostupný pre existujúce projekty. Pre nové projekty odporúčame knižnicu <InlineCode>@id-sk/react</InlineCode>.
            </p>
          </div>
        </InformationBanner>
      </div>

    </div>
  );
}