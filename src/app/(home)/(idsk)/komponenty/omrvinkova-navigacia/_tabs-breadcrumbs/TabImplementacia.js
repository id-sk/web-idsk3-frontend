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
  CodeBlock,
} from '@/app/(home)/_components/content-blocks/ContentBlocks';

const TabImplementacia = () => {
  const codeClass =
    'bg-neutral-100 border border-neutral-200 font-mono text-sm px-1.5 py-0.5 rounded text-black';

  return (
    <div className="animate-fade-in text-black w-full min-w-0">

      <SectionBlock titleString="Implementácia omrvinkovej navigácie z knižnice @id-sk/react">
        <Text>
          Omrvinkovú navigáciu (<span lang="en">breadcrumbs</span>) môžete do svojho projektu zapojiť dvoma spôsobmi:
        </Text>
        <Ul>
          <li><strong>React komponent</strong> – pre aplikácie v Reacte alebo Next.js (odporúčame).</li>
          <li><strong>Vanilla JS verzia</strong> – pre projekty bez Reactu. Bežná navigácia nepotrebuje žiadny skript; skript knižnice obsluhuje iba tlačidlo na rozbalenie skrátenej cesty na mobile.</li>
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
              <Text className="mb-4">
                Položky odovzdajte cez <code className={codeClass}>items</code> v poradí od domovskej stránky po aktuálnu. Posledná položka sa vždy zobrazí ako aktuálna stránka (bez odkazu, s <code className={codeClass}>aria-current=&quot;page&quot;</code>), jej <code className={codeClass}>href</code> sa preto nepoužije.
              </Text>
              <CodeBlock
                language="javascript"
                title="Ukážka použitia"
                subtitle="Navigacia.jsx"
                codeString={`import { Breadcrumbs } from '@id-sk/react';

const cesta = [
  { label: 'Domov', href: '/' },
  { label: 'Služby', href: '/sluzby' },
  { label: 'Doprava', href: '/sluzby/doprava' },
  { label: 'Vodičské preukazy', href: '/sluzby/doprava/vodicske-preukazy' },
  { label: 'Výmena vodičského preukazu' },
];

export default function Navigacia() {
  return <Breadcrumbs items={cesta} collapseMobile />;
}`}
              />
            </StepItem>
          </Ol>

          <H4>Vlastnosti komponentu Breadcrumbs</H4>
          <Ul>
            <li><code className={codeClass}>items</code> – pole položiek s <code className={codeClass}>label</code> a voliteľne <code className={codeClass}>href</code> (povinné). Položka bez <code className={codeClass}>href</code> sa zobrazí ako text bez odkazu.</li>
            <li><code className={codeClass}>collapseMobile</code> – na obrazovkách užších ako 730 px skráti dlhú cestu: zobrazí prvú položku, tlačidlo „…“, poslednú nadradenú položku a aktuálnu stránku. Uplatní sa iba vtedy, ak má cesta aspoň štyri položky (tri odkazy a aktuálnu stránku).</li>
            <li><code className={codeClass}>aria-label</code> – názov navigácie pre čítačky obrazovky (predvolene „Omrvinková navigácia“). Zmeňte ho napríklad pri anglickej verzii stránky.</li>
            <li>Ostatné atribúty (<code className={codeClass}>className</code>, <code className={codeClass}>id</code>…) sa odovzdajú prvku <code className={codeClass}>&lt;nav&gt;</code>.</li>
          </Ul>

          <Text>
            Komponent používa vlastné odkazy <code className={codeClass}>&lt;a&gt;</code>, takže v Next.js vedie prechod na stránku cez bežné načítanie, nie cez klientsku navigáciu <code className={codeClass}>next/link</code>. Všetky varianty si môžete vyskúšať v <ExtLink href="https://komponenty.idsk3.gov.sk/?path=/docs/molecules-breadcrumbs--docs">knižnici komponentov</ExtLink>.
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
                Bez bundlera skopírujte súbory <code className={codeClass}>dist/style.css</code> a <code className={codeClass}>dist/vanilla.es.js</code> z balíka do verejného priečinka projektu. Skript potrebujete iba pri skrátenej ceste na mobile; bez nej stačia štýly.
              </Text>
              <CodeBlock
                language="html"
                subtitle="index.html"
                codeString={`<!DOCTYPE html>
<html lang="sk">
  <head>
    <meta charset="utf-8" />
    <title>Ukážka omrvinkovej navigácie</title>
    <link rel="stylesheet" href="/idsk/style.css" />
  </head>
  <body>
    <!-- sem vložte HTML navigácie -->

    <script type="module" src="/idsk/vanilla.es.js"></script>
  </body>
</html>`}
              />
            </StepItem>

            <StepItem title="Vložte HTML kód" className="mt-6">
              <Text className="mb-4">
                Za každou položkou okrem aktuálnej stránky nasleduje oddeľovač. Aktuálna stránka je posledná položka s <code className={codeClass}>aria-current=&quot;page&quot;</code> a bez odkazu.
              </Text>
              <CodeBlock
                language="html"
                title="Omrvinková navigácia"
                codeString={`<nav aria-label="Omrvinková navigácia" data-idsk="breadcrumbs" class="idsk-breadcrumbs">
  <ol class="idsk-breadcrumbs__list">
    <li class="idsk-breadcrumbs__item">
      <a href="/" class="idsk-breadcrumbs__link idsk-focus-outline">Domov</a>
      <span aria-hidden="true" class="idsk-breadcrumbs__separator">
        <svg width="5" height="10" viewBox="0 0 5 10" fill="none" aria-hidden="true" focusable="false">
          <path d="M1 1.5L4 5L1 8.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </span>
    </li>
    <li class="idsk-breadcrumbs__item">
      <a href="/sluzby" class="idsk-breadcrumbs__link idsk-focus-outline">Služby</a>
      <span aria-hidden="true" class="idsk-breadcrumbs__separator">
        <svg width="5" height="10" viewBox="0 0 5 10" fill="none" aria-hidden="true" focusable="false">
          <path d="M1 1.5L4 5L1 8.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </span>
    </li>
    <li class="idsk-breadcrumbs__item idsk-breadcrumbs__item--current" aria-current="page">
      Doprava
    </li>
  </ol>
</nav>`}
              />
            </StepItem>

            <StepItem title="Skrátená cesta na mobile (voliteľné)" className="mt-6">
              <Text className="mb-4">
                Pri dlhej ceste pridajte na <code className={codeClass}>&lt;nav&gt;</code> atribút <code className={codeClass}>data-collapse</code>. Za prvú položku vložte položku s tlačidlom „…“ a stredné položky (všetky okrem prvej a poslednej nadradenej) označte triedou <code className={codeClass}>idsk-breadcrumbs__item--middle</code>. Na obrazovkách užších ako 730 px sa stredné položky skryjú; po kliknutí na „…“ skript doplní atribút <code className={codeClass}>data-expanded</code> a zobrazí celú cestu. Na širších obrazovkách sa cesta zobrazuje vždy celá.
              </Text>
              <CodeBlock
                language="html"
                title="Skrátená cesta"
                codeString={`<nav aria-label="Omrvinková navigácia" data-idsk="breadcrumbs" class="idsk-breadcrumbs" data-collapse>
  <ol class="idsk-breadcrumbs__list">
    <li class="idsk-breadcrumbs__item">
      <a href="/" class="idsk-breadcrumbs__link idsk-focus-outline">Domov</a>
      <span aria-hidden="true" class="idsk-breadcrumbs__separator">
        <svg width="5" height="10" viewBox="0 0 5 10" fill="none" aria-hidden="true" focusable="false">
          <path d="M1 1.5L4 5L1 8.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </span>
    </li>

    <!-- Tlačidlo na rozbalenie -->
    <li class="idsk-breadcrumbs__item idsk-breadcrumbs__item--expand">
      <button type="button" class="idsk-breadcrumbs__expand-btn idsk-focus-outline"
        aria-expanded="false" aria-label="Zobraziť celú navigačnú cestu">&hellip;</button>
      <span aria-hidden="true" class="idsk-breadcrumbs__separator">
        <svg width="5" height="10" viewBox="0 0 5 10" fill="none" aria-hidden="true" focusable="false">
          <path d="M1 1.5L4 5L1 8.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </span>
    </li>

    <!-- Stredné položky – na mobile skryté -->
    <li class="idsk-breadcrumbs__item idsk-breadcrumbs__item--middle">
      <a href="/sluzby" class="idsk-breadcrumbs__link idsk-focus-outline">Služby</a>
      <span aria-hidden="true" class="idsk-breadcrumbs__separator">
        <svg width="5" height="10" viewBox="0 0 5 10" fill="none" aria-hidden="true" focusable="false">
          <path d="M1 1.5L4 5L1 8.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </span>
    </li>
    <li class="idsk-breadcrumbs__item idsk-breadcrumbs__item--middle">
      <a href="/sluzby/doprava" class="idsk-breadcrumbs__link idsk-focus-outline">Doprava</a>
      <span aria-hidden="true" class="idsk-breadcrumbs__separator">
        <svg width="5" height="10" viewBox="0 0 5 10" fill="none" aria-hidden="true" focusable="false">
          <path d="M1 1.5L4 5L1 8.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </span>
    </li>

    <!-- Posledná nadradená položka – vždy viditeľná -->
    <li class="idsk-breadcrumbs__item">
      <a href="/sluzby/doprava/vodicske-preukazy" class="idsk-breadcrumbs__link idsk-focus-outline">Vodičské preukazy</a>
      <span aria-hidden="true" class="idsk-breadcrumbs__separator">
        <svg width="5" height="10" viewBox="0 0 5 10" fill="none" aria-hidden="true" focusable="false">
          <path d="M1 1.5L4 5L1 8.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </span>
    </li>

    <li class="idsk-breadcrumbs__item idsk-breadcrumbs__item--current" aria-current="page">
      Výmena vodičského preukazu
    </li>
  </ol>
</nav>`}
              />
            </StepItem>
          </Ol>
        </div>

      </SectionBlock>
    </div>
  );
};

export default TabImplementacia;
