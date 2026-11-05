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

      <SectionBlock titleString="Implementácia viacriadkového textového poľa z knižnice @id-sk/react">
        <Text>
          Viacriadkové textové pole môžete do svojho projektu zapojiť dvoma spôsobmi:
        </Text>
        <Ul>
          <li><strong>React komponent</strong> – pre aplikácie v Reacte alebo Next.js (odporúčame).</li>
          <li><strong>Vanilla JS verzia</strong> – pre projekty bez Reactu. Skript obsluhuje počítadlo znakov; samotné pole je natívny prvok <code className={codeClass}>&lt;textarea&gt;</code>.</li>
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
                Komponent vždy zobrazuje počítadlo znakov, preto je vlastnosť <code className={codeClass}>maxLength</code> povinná. Pole funguje v riadenom (<code className={codeClass}>value</code> + <code className={codeClass}>onChange</code>) aj neriadenom režime (<code className={codeClass}>defaultValue</code>). Ostatné atribúty (<code className={codeClass}>name</code>, <code className={codeClass}>rows</code>, <code className={codeClass}>placeholder</code>…) sa odovzdajú prvku <code className={codeClass}>&lt;textarea&gt;</code>.
              </Text>
              <CodeBlock
                language="javascript"
                title="Ukážka použitia"
                subtitle="Sprava.jsx"
                codeString={`import { Textarea } from '@id-sk/react';

export default function Sprava({ chyba }) {
  return (
    <Textarea
      id="sprava"
      name="sprava"
      label="Vaša správa"
      description="Opíšte problém čo najpresnejšie."
      maxLength={500}
      rows={5}
      required
      variant={chyba ? 'error' : 'default'}
      errorDescription={chyba}
    />
  );
}`}
              />
            </StepItem>
          </Ol>

          <H4>Vlastnosti komponentu Textarea</H4>
          <Ul>
            <li><code className={codeClass}>label</code> – text nad poľom. Technicky je nepovinný, ale pole bez neho nemá prístupný názov – uvádzajte ho vždy.</li>
            <li><code className={codeClass}>maxLength</code> – maximálny počet znakov a zároveň hodnota počítadla (povinné).</li>
            <li><code className={codeClass}>required</code> – povinné pole, za textom sa zobrazí hviezdička. Pri nepovinnom poli sa automaticky doplní text „(nepovinné pole)“.</li>
            <li><code className={codeClass}>subheading</code> – doplňujúci text hneď pod nadpisom poľa.</li>
            <li><code className={codeClass}>description</code> – nápoveda pod poľom.</li>
            <li><code className={codeClass}>variant</code> – <code className={codeClass}>default</code> alebo <code className={codeClass}>error</code>; chybový stav zobrazí ikonu a červený rámik.</li>
            <li><code className={codeClass}>errorDescription</code> – text chybovej hlášky (zobrazí sa iba pri <code className={codeClass}>variant=&quot;error&quot;</code>).</li>
            <li><code className={codeClass}>disabled</code> – neaktívne pole.</li>
            <li><code className={codeClass}>tooltip</code> – vysvetlivka pri nadpise; prijíma rovnaké vlastnosti ako komponent <code className={codeClass}>Tooltip</code>.</li>
            <li><code className={codeClass}>id</code> – identifikátor poľa; ak ho nezadáte, vygeneruje sa automaticky.</li>
          </Ul>

          <Text>
            Všetky varianty si môžete vyskúšať v <ExtLink href="https://komponenty.idsk3.gov.sk/?path=/docs/atoms-textarea--docs">knižnici komponentov</ExtLink>.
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
    <title>Ukážka textového poľa</title>
    <link rel="stylesheet" href="/idsk/style.css" />
  </head>
  <body>
    <!-- sem vložte HTML textového poľa -->

    <script type="module" src="/idsk/vanilla.es.js"></script>
  </body>
</html>`}
              />
            </StepItem>

            <StepItem title="Vložte HTML kód" className="mt-6">
              <Text className="mb-4">
                Skript nájde každý obal <code className={codeClass}>idsk-textarea-container</code>, ktorý obsahuje počítadlo, a pri písaní aktualizuje viditeľné počítadlo aj text pre čítačky obrazovky. Limit znakov načíta z atribútu <code className={codeClass}>maxlength</code>. Hodnoty <code className={codeClass}>id</code> musia byť na stránke unikátne a zhodovať sa s <code className={codeClass}>for</code> a <code className={codeClass}>aria-describedby</code>.
              </Text>
              <CodeBlock
                language="html"
                title="Povinné pole s počítadlom"
                codeString={`<div class="idsk-textarea-container">
  <label for="sprava" class="idsk-textarea__label">
    <span class="idsk-textarea__label-text">
      Vaša správa
      <span class="idsk-textarea__label-required" aria-hidden="true">
        <svg width="7" height="7" viewBox="0 0 8 7" fill="none" focusable="false" xmlns="http://www.w3.org/2000/svg">
          <path d="M1.92 7.008L0.96 6.312L2.328 4.056L0 3.096L0.36 1.992L2.808 2.592L3.024 0H4.2L4.416 2.568L6.888 1.992L7.248 3.096L4.92 4.056L6.264 6.312L5.328 7.008L3.624 4.944L1.92 7.008Z" fill="currentColor"/>
        </svg>
      </span>
    </span>
  </label>

  <div class="idsk-textarea__wrapper">
    <textarea
      id="sprava"
      name="sprava"
      rows="5"
      maxlength="500"
      required
      class="idsk-textarea idsk-textarea--default"
      aria-describedby="sprava-hint sprava-counter-sr"
    ></textarea>
    <span class="idsk-character-count" aria-hidden="true">0/500</span>
    <span id="sprava-counter-sr" class="idsk-character-count-sr sr-only" aria-live="polite">
      Napísaných 0 znakov z maximálne 500.
    </span>
  </div>

  <div class="idsk-textarea__footer">
    <div class="idsk-textarea__footer-left">
      <span id="sprava-hint" class="idsk-textarea__description">Opíšte problém čo najpresnejšie.</span>
    </div>
  </div>
</div>`}
              />
            </StepItem>

            <StepItem title="Chybový stav" className="mt-6">
              <Text className="mb-4">
                Pri chybe zmeňte triedu poľa na <code className={codeClass}>idsk-textarea--error</code>, za pole vložte ikonu a do pätičky chybovú hlášku s <code className={codeClass}>role=&quot;alert&quot;</code>. Hlášku prepojte s poľom cez <code className={codeClass}>aria-describedby</code>, aby ju čítačka prečítala aj pri neskoršom návrate do poľa:
              </Text>
              <CodeBlock
                language="html"
                codeString={`<div class="idsk-textarea__wrapper">
  <textarea
    id="sprava"
    name="sprava"
    rows="5"
    maxlength="500"
    required
    class="idsk-textarea idsk-textarea--error"
    aria-invalid="true"
    aria-describedby="sprava-hint sprava-error sprava-counter-sr"
  ></textarea>
  <span class="idsk-textarea__wrapper__error-icon">
    <svg width="20" height="20" viewBox="0 0 25 25" fill="none" focusable="false" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <path d="M1.04175 22.3958H23.9584L12.5001 2.60413L1.04175 22.3958ZM13.5417 19.2708H11.4584V17.1875H13.5417V19.2708ZM13.5417 15.1041H11.4584V10.9375H13.5417V15.1041Z" fill="currentColor"/>
    </svg>
  </span>
  <span class="idsk-character-count" aria-hidden="true">0/500</span>
  <span id="sprava-counter-sr" class="idsk-character-count-sr sr-only" aria-live="polite">
    Napísaných 0 znakov z maximálne 500.
  </span>
</div>

<div class="idsk-textarea__footer">
  <div class="idsk-textarea__footer-left">
    <span id="sprava-hint" class="idsk-textarea__description">Opíšte problém čo najpresnejšie.</span>
    <span id="sprava-error" class="idsk-textarea__error-description" role="alert">Zadajte správu</span>
  </div>
</div>`}
              />
            </StepItem>

            <StepItem title="Ďalšie úpravy (voliteľné)" className="mt-6">
              <Ul>
                <li>Nepovinné pole: namiesto hviezdičky vložte do <code className={codeClass}>idsk-textarea__label-text</code> prvok <code className={codeClass}>&lt;span class=&quot;idsk-textarea__label-not-required&quot;&gt;(nepovinné pole)&lt;/span&gt;</code> a vynechajte atribút <code className={codeClass}>required</code>.</li>
                <li>Podnadpis: hneď za <code className={codeClass}>&lt;label&gt;</code> vložte <code className={codeClass}>&lt;span id=&quot;sprava-subheading&quot; class=&quot;idsk-textarea__subheading&quot;&gt;…&lt;/span&gt;</code> a jeho <code className={codeClass}>id</code> pridajte na začiatok <code className={codeClass}>aria-describedby</code>.</li>
                <li>Bez počítadla: vynechajte oba prvky počítadla aj ich <code className={codeClass}>id</code> v <code className={codeClass}>aria-describedby</code>; skript také pole preskočí.</li>
                <li>Polia vložené do stránky neskôr (napr. cez AJAX) inicializujete atribútom <code className={codeClass}>data-idsk=&quot;textarea&quot;</code> na obale <code className={codeClass}>idsk-textarea-container</code>.</li>
              </Ul>
            </StepItem>
          </Ol>
        </div>

      </SectionBlock>
    </div>
  );
};

export default TabImplementacia;