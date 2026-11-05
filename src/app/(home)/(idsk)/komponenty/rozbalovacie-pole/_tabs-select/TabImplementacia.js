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

      <SectionBlock titleString="Implementácia rozbaľovacieho zoznamu z knižnice @id-sk/react">
        <Text>
          Rozbaľovací zoznam môžete do svojho projektu zapojiť dvoma spôsobmi:
        </Text>
        <Ul>
          <li><strong>React komponent</strong> – pre aplikácie v Reacte alebo Next.js (odporúčame).</li>
          <li><strong>Vanilla JS verzia</strong> – pre projekty bez Reactu. Do stránky vložíte bežný prvok <code className={codeClass}>&lt;select&gt;</code> a skript ho nahradí zoznamom v dizajne IDSK. Ak sa skript nenačíta, používateľ uvidí natívny zoznam, ktorý funguje rovnako.</li>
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
                Možnosti odovzdajte cez <code className={codeClass}>options</code>, prípadne zoskupené cez <code className={codeClass}>groups</code>. Na zmenu hodnoty reagujte cez <code className={codeClass}>onValueChange</code> – dostanete priamo vybranú hodnotu, nie udalosť. S atribútom <code className={codeClass}>name</code> sa hodnota odošle aj v bežnom HTML formulári.
              </Text>
              <CodeBlock
                language="javascript"
                title="Ukážka použitia"
                subtitle="Kraj.jsx"
                codeString={`'use client';

import { useState } from 'react';
import { Select } from '@id-sk/react';

const kraje = [
  { value: 'ba', label: 'Bratislavský kraj' },
  { value: 'tt', label: 'Trnavský kraj' },
  { value: 'tn', label: 'Trenčiansky kraj' },
  { value: 'nr', label: 'Nitriansky kraj' },
];

export default function Kraj({ chyba }) {
  const [kraj, setKraj] = useState('');

  return (
    <Select
      id="kraj"
      name="kraj"
      label="Kraj trvalého pobytu"
      placeholder="Vyberte kraj"
      options={kraje}
      value={kraj}
      onValueChange={setKraj}
      required
      variant={chyba ? 'error' : 'default'}
      errorDescription={chyba}
    />
  );
}`}
              />
            </StepItem>

            <StepItem title="Zoskupené možnosti" className="mt-6">
              <Text className="mb-4">
                Ak odovzdáte <code className={codeClass}>groups</code>, vlastnosť <code className={codeClass}>options</code> sa ignoruje:
              </Text>
              <CodeBlock
                language="javascript"
                codeString={`<Select
  label="Úrad"
  placeholder="Vyberte úrad"
  groups={[
    {
      label: 'Bratislavský kraj',
      options: [
        { value: 'ou-ba', label: 'Okresný úrad Bratislava' },
        { value: 'ou-ma', label: 'Okresný úrad Malacky' },
      ],
    },
    {
      label: 'Trnavský kraj',
      options: [
        { value: 'ou-tt', label: 'Okresný úrad Trnava' },
        { value: 'ou-pn', label: 'Okresný úrad Piešťany', disabled: true },
      ],
    },
  ]}
/>`}
              />
            </StepItem>
          </Ol>

          <H4>Vlastnosti komponentu Select</H4>
          <Ul>
            <li><code className={codeClass}>label</code> – text nad zoznamom. Uvádzajte ho vždy, inak zoznam nemá prístupný názov.</li>
            <li><code className={codeClass}>labelDescription</code> – doplňujúci text pod nadpisom (stáva sa súčasťou názvu poľa).</li>
            <li><code className={codeClass}>options</code> – pole možností s <code className={codeClass}>value</code>, <code className={codeClass}>label</code> a voliteľne <code className={codeClass}>disabled</code>. Ak <code className={codeClass}>value</code> chýba, použije sa <code className={codeClass}>label</code>.</li>
            <li><code className={codeClass}>groups</code> – skupiny možností s nadpisom (obdoba <code className={codeClass}>&lt;optgroup&gt;</code>).</li>
            <li><code className={codeClass}>placeholder</code> – text zobrazený, kým nie je nič vybrané.</li>
            <li><code className={codeClass}>value</code> + <code className={codeClass}>onValueChange</code> (riadený režim) alebo <code className={codeClass}>defaultValue</code> (neriadený režim). Prázdny reťazec znamená „nič nevybrané“.</li>
            <li><code className={codeClass}>name</code>, <code className={codeClass}>autoComplete</code> – pre odoslanie vo formulári a automatické dopĺňanie.</li>
            <li><code className={codeClass}>required</code> – povinné pole, za nadpisom sa zobrazí hviezdička. Pri nepovinnom poli sa automaticky doplní text „(nepovinné pole)“.</li>
            <li><code className={codeClass}>inputDescription</code> – nápoveda pod zoznamom.</li>
            <li><code className={codeClass}>variant</code> – <code className={codeClass}>default</code> alebo <code className={codeClass}>error</code>; <code className={codeClass}>errorDescription</code> – text chybovej hlášky.</li>
            <li><code className={codeClass}>size</code> – <code className={codeClass}>default</code> alebo <code className={codeClass}>sm</code>.</li>
            <li><code className={codeClass}>disabled</code>, <code className={codeClass}>tooltip</code>, <code className={codeClass}>className</code>, <code className={codeClass}>id</code>.</li>
            <li><code className={codeClass}>open</code>, <code className={codeClass}>defaultOpen</code>, <code className={codeClass}>onOpenChange</code> – riadenie otvorenia zoznamu.</li>
          </Ul>

          <Text>
            Vlastnosť <code className={codeClass}>onChange</code> je zastaraná a komponent ju nevolá – použite <code className={codeClass}>onValueChange</code>. Všetky varianty si môžete vyskúšať v <ExtLink href="https://komponenty.idsk3.gov.sk/?path=/docs/atoms-select--docs">knižnici komponentov</ExtLink>.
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
    <title>Ukážka rozbaľovacieho zoznamu</title>
    <link rel="stylesheet" href="/idsk/style.css" />
  </head>
  <body>
    <!-- sem vložte HTML zoznamu -->

    <script type="module" src="/idsk/vanilla.es.js"></script>
  </body>
</html>`}
              />
            </StepItem>

            <StepItem title="Vložte HTML kód" className="mt-6">
              <Text className="mb-4">
                Skript v každom obale <code className={codeClass}>idsk-select-container</code> vyhľadá prvok <code className={codeClass}>select.idsk-select</code> v <code className={codeClass}>idsk-select__wrapper</code>, vizuálne ho skryje a vytvorí nad ním tlačidlo so zoznamom. Pôvodný <code className={codeClass}>&lt;select&gt;</code> zostáva vo formulári a pri výbere sa mu nastaví hodnota a odošle udalosť <code className={codeClass}>change</code> – na zmenu teda reagujete ako pri bežnom zozname.
              </Text>
              <CodeBlock
                language="html"
                title="Rozbaľovací zoznam"
                codeString={`<div class="idsk-select-container">
  <label for="kraj" class="idsk-select__label">
    <span class="idsk-select__label-text">
      Kraj trvalého pobytu
      <span class="idsk-select__label-not-required">(nepovinné pole)</span>
    </span>
  </label>

  <div class="idsk-select__wrapper">
    <select id="kraj" name="kraj" class="idsk-select idsk-select--default idsk-select--lg"
      aria-describedby="kraj-hint">
      <option value="">Vyberte kraj</option>
      <option value="ba">Bratislavský kraj</option>
      <option value="tt">Trnavský kraj</option>
      <option value="tn">Trenčiansky kraj</option>
      <option value="nr" disabled>Nitriansky kraj</option>
    </select>
  </div>

  <span id="kraj-hint" class="idsk-select__description">Kraj, v ktorom máte trvalý pobyt.</span>
</div>`}
              />
              <Ul>
                <li>Možnosť s prázdnou hodnotou (<code className={codeClass}>value=&quot;&quot;</code>) sa nezobrazí v zozname – jej text sa použije ako zástupný text (<span lang="en">placeholder</span>).</li>
                <li>Predvolene vybranú možnosť označte atribútom <code className={codeClass}>selected</code>.</li>
                <li>Skupiny zapíšete bežnými prvkami <code className={codeClass}>&lt;optgroup label=&quot;…&quot;&gt;</code>.</li>
                <li>Atribúty <code className={codeClass}>aria-describedby</code>, <code className={codeClass}>aria-invalid</code>, <code className={codeClass}>aria-errormessage</code> a <code className={codeClass}>aria-label</code> zo <code className={codeClass}>&lt;select&gt;</code> skript prenesie na nové tlačidlo. Tlačidlo prevezme aj <code className={codeClass}>id</code>, takže prepojenie s <code className={codeClass}>&lt;label for&gt;</code> zostane funkčné.</li>
                <li>Malý zoznam: triedu <code className={codeClass}>idsk-select--lg</code> nahraďte triedou <code className={codeClass}>idsk-select--sm</code>.</li>
              </Ul>
            </StepItem>

            <StepItem title="Povinné pole a chybový stav" className="mt-6">
              <Text className="mb-4">
                Pri povinnom poli nahraďte text „(nepovinné pole)“ hviezdičkou. Pri chybe pridajte k prvku <code className={codeClass}>&lt;select&gt;</code> triedu <code className={codeClass}>idsk-select--error</code> (skript podľa nej doplní ikonu) a chybovú hlášku prepojte cez <code className={codeClass}>aria-describedby</code>:
              </Text>
              <CodeBlock
                language="html"
                codeString={`<div class="idsk-select-container">
  <label for="kraj" class="idsk-select__label">
    <span class="idsk-select__label-text">
      Kraj trvalého pobytu
      <span class="idsk-select__label-required" aria-hidden="true">
        <svg width="7" height="7" viewBox="0 0 8 7" fill="none" focusable="false" xmlns="http://www.w3.org/2000/svg">
          <path d="M1.92 7.008L0.96 6.312L2.328 4.056L0 3.096L0.36 1.992L2.808 2.592L3.024 0H4.2L4.416 2.568L6.888 1.992L7.248 3.096L4.92 4.056L6.264 6.312L5.328 7.008L3.624 4.944L1.92 7.008Z" fill="currentColor"/>
        </svg>
      </span>
    </span>
  </label>

  <div class="idsk-select__wrapper">
    <select id="kraj" name="kraj" class="idsk-select idsk-select--error idsk-select--lg"
      aria-invalid="true" aria-describedby="kraj-hint kraj-error">
      <option value="">Vyberte kraj</option>
      <option value="ba">Bratislavský kraj</option>
      <option value="tt">Trnavský kraj</option>
    </select>
  </div>

  <span id="kraj-hint" class="idsk-select__description">Kraj, v ktorom máte trvalý pobyt.</span>
  <span id="kraj-error" class="idsk-select__error-description" role="alert">Vyberte kraj trvalého pobytu</span>
</div>`}
              />
              <Text className="mb-4 mt-4">
                Povinnosť výberu overujte vlastným skriptom alebo na serveri a zobrazte chybový stav podľa ukážky. Natívnu kontrolu prehliadača (atribút <code className={codeClass}>required</code>) nepoužívajte ako jedinú – jej chybová bublina sa viaže na skrytý pôvodný <code className={codeClass}>&lt;select&gt;</code>, nie na viditeľný zoznam, takže sa nemusí zobraziť správne.
              </Text>
            </StepItem>
          </Ol>
        </div>

      </SectionBlock>
    </div>
  );
};

export default TabImplementacia;