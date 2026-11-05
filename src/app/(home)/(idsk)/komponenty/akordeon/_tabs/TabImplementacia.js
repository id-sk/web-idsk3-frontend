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

      <SectionBlock titleString="Implementácia akordeónu z knižnice @id-sk/react">
        <Text>
          Komponent akordeón môžete do svojho projektu zapojiť dvoma spôsobmi v závislosti od technológie, ktorú používate:
        </Text>
        <Ul>
          <li><strong>React komponent</strong> – pre aplikácie v Reacte alebo Next.js (odporúčame).</li>
          <li><strong>Vanilla JS verzia</strong> – pre projekty bez Reactu (čisté HTML, šablóny na serveri, iné frameworky).</li>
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

      <SectionBlock titleString="Možnosti implementácie">

        {/* REACT */}
        <div>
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
              <Text className="mb-4">
                Položky akordeónu odovzdajte cez vlastnosť <code className={codeClass}>items</code>. Každá položka má nadpis <code className={codeClass}>title</code> a obsah <code className={codeClass}>children</code>. Komponent je označený ako klientsky, takže ho v Next.js (App Router) môžete vložiť aj priamo do serverového komponentu.
              </Text>
              <CodeBlock
                language="javascript"
                title="Ukážka použitia"
                subtitle="Ziadost.jsx"
                codeString={`import { Accordion } from '@id-sk/react';

const polozky = [
  {
    id: 'statna-prislusnost',
    title: 'Štátna príslušnosť',
    children: (
      <p>
        Potrebujeme poznať vašu štátnu príslušnosť, aby sme mohli zistiť,
        v ktorých voľbách máte právo voliť.
      </p>
    ),
  },
  {
    id: 'adresa',
    title: 'Adresa trvalého pobytu',
    description: 'Adresa, na ktorej ste prihlásený k trvalému pobytu',
    children: <p>Obsah sekcie.</p>,
  },
];

export default function Ziadost() {
  return <Accordion items={polozky} showToggleAll />;
}`}
              />
            </StepItem>
          </Ol>

          <H4>Vlastnosti komponentu Accordion</H4>
          <Ul>
            <li><code className={codeClass}>items</code> – pole položiek (povinné).</li>
            <li><code className={codeClass}>showToggleAll</code> – zobrazí tlačidlo &quot;Otvoriť všetko / Zavrieť všetko&quot;.</li>
            <li><code className={codeClass}>singleOpen</code> – naraz môže byť rozbalená iba jedna položka.</li>
            <li><code className={codeClass}>expandedItems</code> a <code className={codeClass}>onExpandedChange</code> – riadený režim: stav rozbalenia (množina <code className={codeClass}>Set</code> indexov položiek) spravuje nadradený komponent.</li>
            <li><code className={codeClass}>className</code> – vlastná CSS trieda koreňového prvku.</li>
          </Ul>

          <H4>Vlastnosti položky</H4>
          <Ul>
            <li><code className={codeClass}>title</code> – nadpis položky (povinné).</li>
            <li><code className={codeClass}>children</code> – obsah, ktorý sa zobrazí po rozbalení (povinné).</li>
            <li><code className={codeClass}>id</code> – identifikátor obsahu; musí byť na stránke unikátny.</li>
            <li><code className={codeClass}>description</code> – doplňujúci popis pod nadpisom.</li>
            <li><code className={codeClass}>defaultOpen</code> – položka je na začiatku rozbalená.</li>
            <li><code className={codeClass}>disabled</code> – položku nie je možné rozbaliť.</li>
          </Ul>

          <Text>
            Ak potrebujete zoznam akordeónov s vlastným nadpisom a nápovedou, použite komponent <code className={codeClass}>AccordionList</code> (vlastnosti <code className={codeClass}>title</code>, <code className={codeClass}>items</code>, <code className={codeClass}>singleOpen</code>, <code className={codeClass}>hint</code>, <code className={codeClass}>hintText</code>). Všetky varianty si môžete vyskúšať v <ExtLink href="https://komponenty.idsk3.gov.sk">knižnici komponentov</ExtLink>.
          </Text>
        </div>

        {/* VANILLA */}
        <div>
          <H3>2. Vanilla JS verzia</H3>

          <Ol>
            <StepItem title="Pripojte štýly a skript">
              <Text className="mb-4">
                Ak používate bundler (Vite, Webpack…), importujte štýly a vanilla modul vo vstupnom súbore:
              </Text>
              <CodeBlock
                language="javascript"
                subtitle="main.js"
                codeString={`import '@id-sk/react/style.css';
import '@id-sk/react/vanilla';`}
              />
              <Text className="mb-4 mt-4">
                Bez bundlera skopírujte súbory <code className={codeClass}>dist/style.css</code> a <code className={codeClass}>dist/vanilla.es.js</code> z balíka do verejného priečinka projektu a pripojte ich do HTML:
              </Text>
              <CodeBlock
                language="html"
                subtitle="index.html"
                codeString={`<!DOCTYPE html>
<html lang="sk">
  <head>
    <meta charset="utf-8" />
    <title>Ukážka akordeónu</title>
    <link rel="stylesheet" href="/idsk/style.css" />
  </head>
  <body>
    <!-- sem vložte HTML akordeónu -->

    <script type="module" src="/idsk/vanilla.es.js"></script>
  </body>
</html>`}
              />
            </StepItem>

            <StepItem title="Vložte HTML kód" className="mt-6">
              <Text className="mb-4">
                Skript automaticky nájde a inicializuje každý prvok s atribútom <code className={codeClass}>data-idsk=&quot;accordion&quot;</code>. Hodnoty atribútov <code className={codeClass}>id</code> a <code className={codeClass}>aria-controls</code> musia byť na stránke unikátne a navzájom prepojené.
              </Text>
              <CodeBlock
                language="html"
                title="Akordeón"
                codeString={`<div class="idsk-accordion" data-idsk="accordion">
  <div class="idsk-accordion__toggle-row">
    <button type="button" class="idsk-accordion__toggle-all">Otvoriť všetko</button>
  </div>

  <div class="idsk-accordion__item">
    <button id="statna-prislusnost-button" class="idsk-accordion__button" type="button"
            aria-expanded="false" aria-controls="statna-prislusnost">
      <div class="idsk-accordion__title-row">
        <h3 class="idsk-accordion__title">Štátna príslušnosť</h3>
        <svg class="idsk-accordion__chevron" width="32" height="32" viewBox="0 0 25 25"
             fill="none" focusable="false" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
          <path d="M7.71875 8.64062L12.5 13.4115L17.2812 8.64062L18.75 10.1094L12.5 16.3594L6.25 10.1094L7.71875 8.64062Z" fill="currentColor"/>
        </svg>
      </div>
    </button>
    <div id="statna-prislusnost" class="idsk-accordion__content" hidden>
      <div class="idsk-accordion__inner">
        <p>Potrebujeme poznať vašu štátnu príslušnosť, aby sme mohli zistiť, v ktorých voľbách máte právo voliť.</p>
      </div>
    </div>
  </div>

  <div class="idsk-accordion__item">
    <button id="adresa-button" class="idsk-accordion__button" type="button"
            aria-expanded="false" aria-controls="adresa">
      <div class="idsk-accordion__title-row">
        <h3 class="idsk-accordion__title">Adresa trvalého pobytu</h3>
        <svg class="idsk-accordion__chevron" width="32" height="32" viewBox="0 0 25 25"
             fill="none" focusable="false" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
          <path d="M7.71875 8.64062L12.5 13.4115L17.2812 8.64062L18.75 10.1094L12.5 16.3594L6.25 10.1094L7.71875 8.64062Z" fill="currentColor"/>
        </svg>
      </div>
      <div class="idsk-accordion__meta">
        <span class="idsk-accordion__description">Adresa, na ktorej ste prihlásený k trvalému pobytu</span>
      </div>
    </button>
    <div id="adresa" class="idsk-accordion__content" hidden>
      <div class="idsk-accordion__inner">
        <p>Obsah sekcie.</p>
      </div>
    </div>
  </div>
</div>`}
              />
            </StepItem>

            <StepItem title="Upravte správanie (voliteľné)" className="mt-6">
              <Ul>
                <li>Riadok s tlačidlom <code className={codeClass}>idsk-accordion__toggle-row</code> vynechajte, ak nechcete tlačidlo „Otvoriť všetko“.</li>
                <li>Atribút <code className={codeClass}>data-single-open=&quot;true&quot;</code> na koreňovom prvku zabezpečí, že naraz bude rozbalená iba jedna položka.</li>
                <li>Položku rozbalíte už pri načítaní nastavením <code className={codeClass}>aria-expanded=&quot;true&quot;</code> na tlačidle a odstránením atribútu <code className={codeClass}>hidden</code> z obsahu.</li>
                <li>Položku zablokujete atribútom <code className={codeClass}>disabled</code> na tlačidle.</li>
              </Ul>
            </StepItem>

            <StepItem title="Dynamicky pridaný obsah" className="mt-6">
              <Text className="mb-4">
                Akordeóny, ktoré pribudnú do stránky neskôr (napríklad po načítaní cez AJAX), sa inicializujú automaticky. Ak potrebujete inicializáciu spustiť ručne, použite funkciu <code className={codeClass}>initIDSK</code>:
              </Text>
              <CodeBlock
                language="javascript"
                codeString={`import { initIDSK } from '@id-sk/react/vanilla';

initIDSK(document.querySelector('#moj-obsah'));`}
              />
            </StepItem>
          </Ol>
        </div>

      </SectionBlock>
    </div>
  );
};

export default TabImplementacia;