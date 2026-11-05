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

      <SectionBlock titleString="Implementácia textového poľa z knižnice @id-sk/react">
        <Text>
          Textové pole môžete do svojho projektu zapojiť dvoma spôsobmi:
        </Text>
        <Ul>
          <li><strong>React komponent</strong> – pre aplikácie v Reacte alebo Next.js (odporúčame).</li>
          <li><strong>HTML a CSS</strong> – pre projekty bez Reactu. Pole je postavené na natívnom prvku <code className={codeClass}>&lt;input&gt;</code>, takže nepotrebuje žiadny JavaScript knižnice.</li>
        </Ul>
        <Text>
          V oboch prípadoch najprv nainštalujte balík a pripojte štýly podľa návodu na stránke Pre vývojárov.
        </Text>
      </SectionBlock>

      <SectionBlock titleString="Základné požiadavky">
        <Ul>
          <li><strong className="font-semibold">React verzia:</strong> React a React DOM vo verzii 19.2 alebo vyššej.</li>
          <li><strong className="font-semibold">HTML verzia:</strong> iba štýly knižnice (<code className={codeClass}>style.css</code>).</li>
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
                Predvolený typ poľa je <code className={codeClass}>text</code>. Ostatné atribúty (<code className={codeClass}>type</code>, <code className={codeClass}>name</code>, <code className={codeClass}>value</code>, <code className={codeClass}>onChange</code>, <code className={codeClass}>autoComplete</code>, <code className={codeClass}>inputMode</code>…) sa odovzdajú prvku <code className={codeClass}>&lt;input&gt;</code>.
              </Text>
              <CodeBlock
                language="javascript"
                title="Ukážka použitia"
                subtitle="Kontakt.jsx"
                codeString={`import { Input } from '@id-sk/react';

export default function Kontakt({ chyba }) {
  return (
    <>
      <Input
        id="email"
        name="email"
        type="email"
        autoComplete="email"
        label="E-mailová adresa"
        description="Na túto adresu vám pošleme potvrdenie o prijatí žiadosti."
        required
        variant={chyba ? 'error' : 'default'}
        errorDescription={chyba}
      />

      <Input
        id="telefon"
        name="telefon"
        type="tel"
        autoComplete="tel"
        label="Telefónne číslo"
        size="sm"
      />
    </>
  );
}`}
              />
            </StepItem>
          </Ol>

          <H4>Vlastnosti komponentu Input</H4>
          <Ul>
            <li><code className={codeClass}>label</code> – text nad poľom. Technicky je nepovinný, ale pole bez neho nemá prístupný názov – uvádzajte ho vždy.</li>
            <li><code className={codeClass}>required</code> – povinné pole, za textom sa zobrazí hviezdička. Pri nepovinnom poli sa automaticky doplní text „(nepovinné pole)“.</li>
            <li><code className={codeClass}>subheading</code> – doplňujúci text pod nadpisom poľa (stáva sa súčasťou názvu poľa).</li>
            <li><code className={codeClass}>description</code> – nápoveda pod poľom.</li>
            <li><code className={codeClass}>variant</code> – <code className={codeClass}>default</code> alebo <code className={codeClass}>error</code>; chybový stav zobrazí ikonu a červený rámik.</li>
            <li><code className={codeClass}>errorDescription</code> – text chybovej hlášky (zobrazí sa iba pri <code className={codeClass}>variant=&quot;error&quot;</code>).</li>
            <li><code className={codeClass}>size</code> – <code className={codeClass}>default</code> alebo <code className={codeClass}>sm</code>.</li>
            <li><code className={codeClass}>disabled</code> – neaktívne pole.</li>
            <li><code className={codeClass}>tooltip</code> – vysvetlivka pri nadpise; prijíma rovnaké vlastnosti ako komponent <code className={codeClass}>Tooltip</code>.</li>
            <li><code className={codeClass}>id</code> – identifikátor poľa; ak ho nezadáte, vygeneruje sa automaticky.</li>
          </Ul>

          <H4>Na čo myslieť</H4>
          <Ul>
            <li>Typ poľa (<code className={codeClass}>email</code>, <code className={codeClass}>tel</code>, <code className={codeClass}>number</code>…) a atribút <code className={codeClass}>autoComplete</code> nastavujte podľa obsahu. Prehliadač tak ponúkne vhodnú klávesnicu na mobile a automatické vyplnenie (WCAG 1.3.5).</li>
            <li>Vlastný atribút <code className={codeClass}>aria-describedby</code> komponent prepíše – na doplňujúci text použite vlastnosť <code className={codeClass}>description</code>.</li>
          </Ul>

          <Text>
            Všetky varianty si môžete vyskúšať v <ExtLink href="https://komponenty.idsk3.gov.sk/?path=/docs/atoms-input--docs">knižnici komponentov</ExtLink>.
          </Text>
        </div>

        {/* HTML */}
        <div>
          <H3>2. HTML a CSS (bez Reactu)</H3>

          <Ol>
            <StepItem title="Pripojte štýly">
              <Text className="mb-4">
                S bundlerom (Vite, Webpack…) importujte štýly vo vstupnom súbore:
              </Text>
              <CodeBlock
                language="javascript"
                subtitle="main.js"
                codeString={`import '@id-sk/react/style.css';`}
              />
              <Text className="mb-4 mt-4">
                Bez bundlera skopírujte súbor <code className={codeClass}>dist/style.css</code> z balíka do verejného priečinka projektu a pripojte ho v hlavičke stránky:
              </Text>
              <CodeBlock
                language="html"
                subtitle="index.html"
                codeString={`<link rel="stylesheet" href="/idsk/style.css" />`}
              />
            </StepItem>

            <StepItem title="Vložte HTML kód" className="mt-6">
              <Text className="mb-4">
                Hodnoty <code className={codeClass}>id</code> musia byť na stránke unikátne a zhodovať sa s <code className={codeClass}>for</code> a <code className={codeClass}>aria-describedby</code>.
              </Text>
              <CodeBlock
                language="html"
                title="Povinné pole s nápovedou"
                codeString={`<div class="idsk-input-container">
  <label for="email" class="idsk-input__label">
    <span class="idsk-input__label-text">
      E-mailová adresa
      <span class="idsk-input__label-required" aria-hidden="true">
        <svg width="7" height="7" viewBox="0 0 8 7" fill="none" focusable="false" xmlns="http://www.w3.org/2000/svg">
          <path d="M1.92 7.008L0.96 6.312L2.328 4.056L0 3.096L0.36 1.992L2.808 2.592L3.024 0H4.2L4.416 2.568L6.888 1.992L7.248 3.096L4.92 4.056L6.264 6.312L5.328 7.008L3.624 4.944L1.92 7.008Z" fill="currentColor"/>
        </svg>
      </span>
    </span>
  </label>

  <div class="idsk-input__input-wrapper">
    <input
      id="email"
      name="email"
      type="email"
      autocomplete="email"
      required
      class="idsk-input idsk-input--default idsk-input--lg"
      aria-describedby="email-hint"
    />
  </div>

  <span id="email-hint" class="idsk-input__description">
    Na túto adresu vám pošleme potvrdenie o prijatí žiadosti.
  </span>
</div>`}
              />
            </StepItem>

            <StepItem title="Chybový stav" className="mt-6">
              <Text className="mb-4">
                Pri chybe zmeňte triedu poľa na <code className={codeClass}>idsk-input--error</code>, za pole vložte ikonu a pod nápovedu chybovú hlášku s <code className={codeClass}>role=&quot;alert&quot;</code>. Hlášku prepojte s poľom cez <code className={codeClass}>aria-describedby</code>, aby ju čítačka prečítala aj pri neskoršom návrate do poľa:
              </Text>
              <CodeBlock
                language="html"
                codeString={`<div class="idsk-input__input-wrapper">
  <input
    id="email"
    name="email"
    type="email"
    autocomplete="email"
    required
    class="idsk-input idsk-input--error idsk-input--lg"
    aria-invalid="true"
    aria-describedby="email-hint email-error"
  />
  <span class="idsk-input__input-wrapper__error-icon" aria-hidden="true">
    <svg width="20" height="20" viewBox="0 0 25 25" fill="none" focusable="false" xmlns="http://www.w3.org/2000/svg">
      <path d="M1.04175 22.3958H23.9584L12.5001 2.60413L1.04175 22.3958ZM13.5417 19.2708H11.4584V17.1875H13.5417V19.2708ZM13.5417 15.1041H11.4584V10.9375H13.5417V15.1041Z" fill="currentColor"/>
    </svg>
  </span>
</div>

<span id="email-hint" class="idsk-input__description">
  Na túto adresu vám pošleme potvrdenie o prijatí žiadosti.
</span>
<span id="email-error" class="idsk-input__error-description" role="alert">
  Zadajte e-mailovú adresu v tvare meno@domena.sk
</span>`}
              />
            </StepItem>

            <StepItem title="Ďalšie úpravy (voliteľné)" className="mt-6">
              <Ul>
                <li>Nepovinné pole: namiesto hviezdičky vložte do <code className={codeClass}>idsk-input__label-text</code> prvok <code className={codeClass}>&lt;span class=&quot;idsk-input__label-not-required&quot;&gt;(nepovinné pole)&lt;/span&gt;</code> a vynechajte atribút <code className={codeClass}>required</code>.</li>
                <li>Podnadpis: za <code className={codeClass}>idsk-input__label-text</code> vložte do <code className={codeClass}>&lt;label&gt;</code> prvok <code className={codeClass}>&lt;span class=&quot;idsk-input__subheading&quot;&gt;…&lt;/span&gt;</code>.</li>
                <li>Malé pole: triedu <code className={codeClass}>idsk-input--lg</code> nahraďte triedou <code className={codeClass}>idsk-input--sm</code>.</li>
                <li>Neaktívne pole: atribút <code className={codeClass}>disabled</code> na <code className={codeClass}>&lt;input&gt;</code>.</li>
              </Ul>
            </StepItem>
          </Ol>
        </div>

      </SectionBlock>
    </div>
  );
};

export default TabImplementacia;