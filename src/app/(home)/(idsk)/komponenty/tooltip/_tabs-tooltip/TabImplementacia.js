'use client';

import React from 'react';
import {
  SectionBlock,
  H3,
  H4,
  Text,
  Ul,
  Ol,
  StepItem,
  ExtLink,
  CodeBlock
} from '@/app/(home)/_components/content-blocks/ContentBlocks';

const TabImplementacia = () => {
  const codeClass = "bg-neutral-100 border border-neutral-200 font-mono text-sm px-1.5 py-0.5 rounded text-black";

  return (
    <div className="animate-fade-in text-black w-full min-w-0">

      <SectionBlock titleString="Implementácia vysvetlivky z knižnice @id-sk/react">
        <Text>
          Vysvetlivku (<span lang="en">tooltip</span>) môžete do svojho projektu zapojiť dvoma spôsobmi:
        </Text>
        <Ul>
          <li><strong>React komponent</strong> – pre aplikácie v Reacte alebo Next.js (odporúčame).</li>
          <li><strong>Vanilla JS verzia</strong> – pre projekty bez Reactu. Skript sám vytvorí bublinu s textom a postará sa o jej otváranie a umiestnenie.</li>
        </Ul>
        <Text>
          V oboch prípadoch najprv nainštalujte balík a pripojte štýly podľa návodu na stránke Pre vývojárov.
        </Text>
      </SectionBlock>

      <SectionBlock titleString="Základné požiadavky">
        <Ul>
          <li><strong className="font-semibold">React verzia:</strong> React a React DOM vo verzii 19.2 alebo vyššej.</li>
          <li><strong className="font-semibold">Vanilla verzia:</strong> moderný prehliadač s podporou ES modulov. React nepotrebujete.</li>
        </Ul>
      </SectionBlock>

      <SectionBlock titleString="Obsah vysvetlivky">
        <Ul>
          <li>Text vysvetlivky musí byť <strong>iba čistý text</strong> s dĺžkou najviac 290 znakov. Pri dlhšom texte vypíše React komponent vo vývojovom režime upozornenie do konzoly.</li>
          <li>Do vysvetlivky nevkladajte odkazy, tlačidlá ani iné interaktívne prvky. Porušuje to kritérium WCAG 2.1 – 1.4.13 a znemožňuje ovládanie klávesnicou a čítačkou obrazovky. Ak potrebujete dlhší alebo interaktívny obsah, použite napríklad akordeón.</li>
          <li>Tlačidlo vysvetlivky má vždy mať zrozumiteľný prístupný názov (<code className={codeClass}>aria-label</code>), napríklad „Viac o rodnom čísle“. Predvolený názov je „Zobraziť informácie“.</li>
        </Ul>
      </SectionBlock>

      <SectionBlock titleString="Možnosti implementácie">

        {/* REACT */}
        <div className="mt-4">
          <H3>1. React komponent</H3>

          <Ol>
            <StepItem title="Nainštalujte balík">
              <CodeBlock
                language="bash"
                codeString={`npm install @id-sk/react
# alebo
pnpm add @id-sk/react`}
              />
            </StepItem>

            <StepItem title="Importujte a použite komponent" className="mt-6">
              <CodeBlock
                language="javascript"
                title="Ukážka použitia"
                subtitle="RodneCislo.jsx"
                codeString={`import { Tooltip } from '@id-sk/react';

export default function RodneCislo() {
  return (
    <Tooltip
      label="Rodné číslo"
      ariaLabel="Viac o rodnom čísle"
      content="Rodné číslo nájdete na zadnej strane občianskeho preukazu. Zadajte ho bez lomky."
      preferredPosition="right"
    />
  );
}`}
              />
            </StepItem>
          </Ol>

          <H4>Vlastnosti komponentu Tooltip</H4>
          <Ul>
            <li><code className={codeClass}>content</code> – text vysvetlivky, iba čistý text do 290 znakov (povinné).</li>
            <li><code className={codeClass}>label</code> – viditeľný text vľavo od ikony.</li>
            <li><code className={codeClass}>ariaLabel</code> – prístupný názov tlačidla pre čítačky obrazovky (predvolene „Zobraziť informácie“).</li>
            <li><code className={codeClass}>preferredPosition</code> – <code className={codeClass}>top</code> (predvolené), <code className={codeClass}>bottom</code>, <code className={codeClass}>left</code>, <code className={codeClass}>right</code>. Ak na zvolenej strane nie je dosť miesta, bublina sa automaticky presunie.</li>
            <li><code className={codeClass}>defaultOpen</code> – vysvetlivka je na začiatku otvorená (užitočné pri dokumentácii a testovaní).</li>
            <li><code className={codeClass}>className</code> – doplňujúca CSS trieda vonkajšieho obalu.</li>
          </Ul>

          <Text>
            Všetky varianty si môžete vyskúšať v <ExtLink href="https://komponenty.idsk3.gov.sk/?path=/docs/atoms-tooltip--docs">knižnici komponentov</ExtLink>.
          </Text>
        </div>

        {/* VANILLA */}
        <div>
          <H3>2. Vanilla JS verzia</H3>

          <Ol>
            <StepItem title="Pripojte štýly a skript">
              <Text className="mb-4">
                S bundlerom (Vite, Webpack…) vo vstupnom súbore:
              </Text>
              <CodeBlock
                language="javascript"
                subtitle="main.js"
                codeString={`import '@id-sk/react/style.css';
import '@id-sk/react/vanilla';`}
              />
              <Text className="mb-4 mt-4">
                Bez bundlera skopírujte súbory <code className={codeClass}>dist/style.css</code> a <code className={codeClass}>dist/vanilla.es.js</code> z balíka do verejného priečinka projektu:
              </Text>
              <CodeBlock
                language="html"
                subtitle="index.html"
                codeString={`<!DOCTYPE html>
<html lang="sk">
  <head>
    <meta charset="utf-8" />
    <title>Ukážka vysvetlivky</title>
    <link rel="stylesheet" href="/idsk/style.css" />
  </head>
  <body>
    <!-- sem vložte HTML vysvetlivky -->

    <script type="module" src="/idsk/vanilla.es.js"></script>
  </body>
</html>`}
              />
            </StepItem>

            <StepItem title="Vložte HTML kód" className="mt-6">
              <Text className="mb-4">
                Text vysvetlivky zapíšte do atribútu <code className={codeClass}>data-content</code> tlačidla – bublinu s textom vytvorí skript sám. Tlačidlo bez <code className={codeClass}>data-content</code> skript ignoruje. Atribút <code className={codeClass}>data-idsk=&quot;tooltip&quot;</code> na obale zabezpečí, že sa automaticky inicializujú aj vysvetlivky pridané do stránky neskôr.
              </Text>
              <CodeBlock
                language="html"
                title="Vysvetlivka"
                codeString={`<div class="idsk-tooltip__wrapper" data-idsk="tooltip">
  <span class="idsk-tooltip__label">Rodné číslo</span>
  <button
    type="button"
    class="idsk-tooltip__trigger"
    aria-label="Viac o rodnom čísle"
    data-content="Rodné číslo nájdete na zadnej strane občianskeho preukazu. Zadajte ho bez lomky."
    data-side="right"
  >
    <span aria-hidden="true">
      <svg width="25" height="25" viewBox="0 0 25 25" fill="none" focusable="false" xmlns="http://www.w3.org/2000/svg">
        <path d="M11.45 7.25H13.55V9.35H11.45V7.25ZM12.5 17.75C13.0775 17.75 13.55 17.2775 13.55 16.7V12.5C13.55 11.9225 13.0775 11.45 12.5 11.45C11.9225 11.45 11.45 11.9225 11.45 12.5V16.7C11.45 17.2775 11.9225 17.75 12.5 17.75ZM12.5 2C6.704 2 2 6.704 2 12.5C2 18.296 6.704 23 12.5 23C18.296 23 23 18.296 23 12.5C23 6.704 18.296 2 12.5 2ZM12.5 20.9C7.8695 20.9 4.1 17.1305 4.1 12.5C4.1 7.8695 7.8695 4.1 12.5 4.1C17.1305 4.1 20.9 7.8695 20.9 12.5C20.9 17.1305 17.1305 20.9 12.5 20.9Z" fill="currentColor"/>
      </svg>
      <span class="idsk-tooltip__trigger-text">i</span>
    </span>
  </button>
</div>`}
              />
            </StepItem>

            <StepItem title="Upravte správanie (voliteľné)" className="mt-6">
              <Ul>
                <li><code className={codeClass}>data-side</code> – preferovaná strana bubliny: <code className={codeClass}>top</code> (predvolené), <code className={codeClass}>bottom</code>, <code className={codeClass}>left</code>, <code className={codeClass}>right</code>. Ak nie je dosť miesta, bublina sa presunie na opačnú stranu.</li>
                <li>Prvok <code className={codeClass}>idsk-tooltip__label</code> je voliteľný.</li>
                <li>Atribúty <code className={codeClass}>aria-expanded</code>, <code className={codeClass}>aria-controls</code> a <code className={codeClass}>aria-describedby</code> doplní skript sám.</li>
              </Ul>
            </StepItem>
          </Ol>

          <H4>Ovládanie</H4>
          <Ul>
            <li>Myš: vysvetlivka sa otvorí po 200 ms nad ikonou a zostane otvorená, kým je kurzor nad ikonou alebo bublinou.</li>
            <li>Klávesnica: otvorí sa pri zameraní tlačidla, zatvorí sa klávesom <kbd>Esc</kbd> alebo pri presune zamerania.</li>
            <li>Dotyk a kliknutie: prepína otvorenie, kliknutie mimo vysvetlivku ju zatvorí.</li>
          </Ul>
        </div>

      </SectionBlock>
    </div>
  );
};

export default TabImplementacia;