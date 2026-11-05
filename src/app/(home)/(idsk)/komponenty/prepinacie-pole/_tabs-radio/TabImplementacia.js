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

      <SectionBlock titleString="Implementácia prepínacieho poľa z knižnice @id-sk/react">
        <Text>
          Prepínacie pole (<span lang="en">radio button</span>) môžete do svojho projektu zapojiť dvoma spôsobmi:
        </Text>
        <Ul>
          <li><strong>React komponent</strong> – pre aplikácie v Reacte alebo Next.js (odporúčame).</li>
          <li><strong>HTML a CSS</strong> – pre projekty bez Reactu. Pole je postavené na natívnom prvku <code className={codeClass}>&lt;input type=&quot;radio&quot;&gt;</code>, takže nepotrebuje žiadny JavaScript knižnice.</li>
        </Ul>
        <Text>
          Knižnica obsahuje dva komponenty: <code className={codeClass}>RadioGroup</code>, ktorý zoskupí možnosti pod spoločnú otázku, a <code className={codeClass}>Radio</code> pre jednotlivé možnosti. Prepínacie polia používajte vždy v skupine – používateľ z nich vyberá práve jednu možnosť. V oboch prípadoch najprv nainštalujte balík a pripojte štýly podľa návodu na stránke Pre vývojárov.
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
                <code className={codeClass}>RadioGroup</code> vykreslí prvok <code className={codeClass}>&lt;fieldset&gt;</code> s otázkou v <code className={codeClass}>&lt;legend&gt;</code>. Všetky polia v skupine musia mať rovnaký atribút <code className={codeClass}>name</code>. Ostatné atribúty (<code className={codeClass}>value</code>, <code className={codeClass}>checked</code>, <code className={codeClass}>defaultChecked</code>, <code className={codeClass}>onChange</code>…) sa odovzdajú prvku <code className={codeClass}>&lt;input&gt;</code>.
              </Text>
              <CodeBlock
                language="javascript"
                title="Ukážka použitia"
                subtitle="MiestoPobytu.jsx"
                codeString={`'use client';

import { useState } from 'react';
import { RadioGroup, Radio } from '@id-sk/react';

export default function MiestoPobytu({ chyba }) {
  const [miesto, setMiesto] = useState('');
  const zmena = (e) => setMiesto(e.target.value);

  return (
    <RadioGroup
      legend="Kde žijete?"
      hint="Vyberte krajinu, v ktorej máte trvalý pobyt."
      required
      errorMessage={chyba}
    >
      <Radio
        id="pobyt-sk"
        name="pobyt"
        value="slovensko"
        label="Slovensko"
        checked={miesto === 'slovensko'}
        onChange={zmena}
      />
      <Radio
        id="pobyt-zahranicie"
        name="pobyt"
        value="zahranicie"
        label="Zahraničie"
        hint="Aj ak žijete v zahraničí len časť roka"
        checked={miesto === 'zahranicie'}
        onChange={zmena}
      />
    </RadioGroup>
  );
}`}
              />
            </StepItem>
          </Ol>

          <H4>Vlastnosti komponentu Radio</H4>
          <Ul>
            <li><code className={codeClass}>label</code> – text možnosti (povinné).</li>
            <li><code className={codeClass}>name</code>, <code className={codeClass}>value</code> – názov skupiny a hodnota možnosti.</li>
            <li><code className={codeClass}>id</code> – identifikátor poľa; ak ho nezadáte, vygeneruje sa automaticky.</li>
            <li><code className={codeClass}>hint</code> – doplňujúci text pod možnosťou.</li>
            <li><code className={codeClass}>size</code> – <code className={codeClass}>default</code> (na väčších obrazovkách väčšie pole) alebo <code className={codeClass}>sm</code> (vždy malé).</li>
            <li><code className={codeClass}>errorMessage</code> – chybová hláška pri konkrétnej možnosti; v bežných formulároch ju uvádzajte na skupine.</li>
            <li><code className={codeClass}>tooltip</code> – vysvetlivka pri texte možnosti; prijíma rovnaké vlastnosti ako komponent <code className={codeClass}>Tooltip</code>.</li>
            <li><code className={codeClass}>className</code>, <code className={codeClass}>containerClassName</code>, <code className={codeClass}>labelClassName</code> – doplňujúce CSS triedy pre pole, obal a text.</li>
          </Ul>

          <H4>Vlastnosti komponentu RadioGroup</H4>
          <Ul>
            <li><code className={codeClass}>legend</code> – otázka skupiny (povinné).</li>
            <li><code className={codeClass}>children</code> – polia <code className={codeClass}>Radio</code> (povinné).</li>
            <li><code className={codeClass}>hint</code>, <code className={codeClass}>errorMessage</code>, <code className={codeClass}>tooltip</code> – nápoveda, chybová hláška a vysvetlivka pre celú skupinu.</li>
            <li><code className={codeClass}>required</code> – zobrazí hviezdičku pri otázke. Ide iba o vizuálne označenie; povinnosť výberu overte vo validácii formulára.</li>
            <li><code className={codeClass}>className</code> – doplňujúca CSS trieda.</li>
          </Ul>

          <Text>
            Vlastnosť <code className={codeClass}>required</code> na jednotlivých poliach <code className={codeClass}>Radio</code> nepoužívajte – zobrazila by hviezdičku pri každej možnosti. Všetky varianty si môžete vyskúšať v <ExtLink href="https://komponenty.idsk3.gov.sk/?path=/docs/atoms-radio--docs">knižnici komponentov</ExtLink>.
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
                V prvku <code className={codeClass}>idsk-radio</code> musí byť najprv <code className={codeClass}>&lt;input&gt;</code> a hneď za ním <code className={codeClass}>&lt;label&gt;</code> – štýly sa na toto poradie spoliehajú. Hodnoty <code className={codeClass}>id</code> musia byť na stránke unikátne a zhodovať sa s <code className={codeClass}>for</code> a <code className={codeClass}>aria-describedby</code>.
              </Text>
              <CodeBlock
                language="html"
                title="Skupina prepínacích polí"
                codeString={`<fieldset class="idsk-radio-group" aria-describedby="pobyt-hint">
  <legend class="idsk-radio-group__legend">
    <span class="idsk-radio-group__legend-content">
      Kde žijete?
      <span aria-hidden="true" class="idsk-radio__required">*</span>
    </span>
  </legend>
  <div id="pobyt-hint" class="idsk-radio-group__hint">
    Vyberte krajinu, v ktorej máte trvalý pobyt.
  </div>

  <div class="idsk-radio-group__items">
    <div class="idsk-radio">
      <input type="radio" id="pobyt-sk" name="pobyt" value="slovensko" required class="idsk-radio__input" />
      <label for="pobyt-sk" class="idsk-radio__label">Slovensko</label>
    </div>

    <div class="idsk-radio">
      <input type="radio" id="pobyt-zahranicie" name="pobyt" value="zahranicie" required
        class="idsk-radio__input" aria-describedby="pobyt-zahranicie-hint" />
      <label for="pobyt-zahranicie" class="idsk-radio__label">Zahraničie</label>
      <div id="pobyt-zahranicie-hint" class="idsk-radio__hint">
        Aj ak žijete v zahraničí len časť roka
      </div>
    </div>
  </div>
</fieldset>`}
              />
              <Text className="mb-4 mt-4">
                Atribút <code className={codeClass}>required</code> na poliach zabezpečí, že prehliadač aj čítačky obrazovky budú skupinu považovať za povinnú. Hviezdičku zobrazujte iba pri otázke v <code className={codeClass}>&lt;legend&gt;</code>.
              </Text>
            </StepItem>

            <StepItem title="Chybový stav" className="mt-6">
              <Text className="mb-4">
                Pri chybe pridajte za nápovedu hlášku s <code className={codeClass}>role=&quot;alert&quot;</code>, aby ju čítačka obrazovky oznámila, a prepojte ju so skupinou cez <code className={codeClass}>aria-describedby</code>:
              </Text>
              <CodeBlock
                language="html"
                codeString={`<fieldset class="idsk-radio-group" aria-describedby="pobyt-hint pobyt-error">
  ...
  <div id="pobyt-error" class="idsk-radio-group__error-message" role="alert">
    Vyberte, kde žijete
  </div>
  <div class="idsk-radio-group__items">
    ...
  </div>
</fieldset>`}
              />
            </StepItem>

            <StepItem title="Ďalšie úpravy (voliteľné)" className="mt-6">
              <Ul>
                <li>Malé pole: pridajte triedu <code className={codeClass}>idsk-radio--sm</code> k prvku <code className={codeClass}>idsk-radio</code>.</li>
                <li>Predvolene vybraná možnosť: atribút <code className={codeClass}>checked</code> na <code className={codeClass}>&lt;input&gt;</code>.</li>
                <li>Neaktívna možnosť: atribút <code className={codeClass}>disabled</code> na <code className={codeClass}>&lt;input&gt;</code>.</li>
              </Ul>
            </StepItem>
          </Ol>
        </div>

      </SectionBlock>
    </div>
  );
};

export default TabImplementacia;