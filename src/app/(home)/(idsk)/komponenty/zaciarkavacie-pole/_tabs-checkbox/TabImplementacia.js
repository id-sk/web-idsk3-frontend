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

      <SectionBlock titleString="Implementácia začiarkavacieho poľa z knižnice @id-sk/react">
        <Text>
          Začiarkavacie pole môžete do svojho projektu zapojiť dvoma spôsobmi:
        </Text>
        <Ul>
          <li><strong>React komponent</strong> – pre aplikácie v Reacte alebo Next.js (odporúčame).</li>
          <li><strong>HTML a CSS</strong> – pre projekty bez Reactu. Pole je postavené na natívnom prvku <code className={codeClass}>&lt;input type=&quot;checkbox&quot;&gt;</code>, takže nepotrebuje žiadny JavaScript knižnice.</li>
        </Ul>
        <Text>
          Knižnica obsahuje dva komponenty: <code className={codeClass}>Checkbox</code> pre jedno pole a <code className={codeClass}>CheckboxGroup</code>, ktorý zoskupí viac polí pod spoločnú otázku. V oboch prípadoch najprv nainštalujte balík a pripojte štýly podľa návodu na stránke Pre vývojárov.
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

            <StepItem title="Skupina začiarkavacích polí" className="mt-6">
              <Text className="mb-4">
                <code className={codeClass}>CheckboxGroup</code> vykreslí prvok <code className={codeClass}>&lt;fieldset&gt;</code> s otázkou v <code className={codeClass}>&lt;legend&gt;</code>. Jednotlivé polia vložte ako <code className={codeClass}>children</code>. Ostatné atribúty poľa (<code className={codeClass}>name</code>, <code className={codeClass}>value</code>, <code className={codeClass}>checked</code>, <code className={codeClass}>onChange</code>…) sa odovzdajú prvku <code className={codeClass}>&lt;input&gt;</code>.
              </Text>
              <CodeBlock
                language="javascript"
                title="Ukážka použitia"
                subtitle="StatnaPrislusnost.jsx"
                codeString={`import { CheckboxGroup, Checkbox } from '@id-sk/react';

export default function StatnaPrislusnost({ chyba }) {
  return (
    <CheckboxGroup
      legend="Akú máte štátnu príslušnosť?"
      hint="Vyberte všetky možnosti, ktoré platia."
      required
      errorMessage={chyba}
    >
      <Checkbox id="prislusnost-sk" name="prislusnost" value="sk" label="Slovenská" />
      <Checkbox
        id="prislusnost-cz"
        name="prislusnost"
        value="cz"
        label="Česká"
        hint="Aj v prípade dvojitého občianstva"
      />
      <Checkbox id="prislusnost-ina" name="prislusnost" value="ina" label="Iná" />
    </CheckboxGroup>
  );
}`}
              />
            </StepItem>

            <StepItem title="Samostatné pole" className="mt-6">
              <Text className="mb-4">
                Samostatné pole použite napríklad na súhlas s podmienkami:
              </Text>
              <CodeBlock
                language="javascript"
                codeString={`import { Checkbox } from '@id-sk/react';

<Checkbox
  id="suhlas"
  name="suhlas"
  label="Súhlasím so spracovaním osobných údajov"
  required
  errorMessage={chyba}
/>`}
              />
            </StepItem>
          </Ol>

          <H4>Vlastnosti komponentu Checkbox</H4>
          <Ul>
            <li><code className={codeClass}>label</code> – text poľa (povinné).</li>
            <li><code className={codeClass}>id</code> – identifikátor poľa; ak ho nezadáte, vygeneruje sa automaticky.</li>
            <li><code className={codeClass}>hint</code> – doplňujúci text pod poľom.</li>
            <li><code className={codeClass}>errorMessage</code> – chybová hláška; pole sa označí ako neplatné (<code className={codeClass}>aria-invalid</code>).</li>
            <li><code className={codeClass}>required</code> – povinné pole, za textom sa zobrazí hviezdička.</li>
            <li><code className={codeClass}>size</code> – <code className={codeClass}>default</code> (na väčších obrazovkách väčšie pole) alebo <code className={codeClass}>sm</code> (vždy malé).</li>
            <li><code className={codeClass}>indeterminate</code> – neurčitý stav (napr. pole „Vybrať všetko“, keď sú vybrané len niektoré položky).</li>
            <li><code className={codeClass}>tooltip</code> – vysvetlivka pri texte poľa; prijíma rovnaké vlastnosti ako komponent <code className={codeClass}>Tooltip</code>.</li>
            <li><code className={codeClass}>className</code>, <code className={codeClass}>containerClassName</code>, <code className={codeClass}>labelClassName</code> – doplňujúce CSS triedy pre pole, obal a text.</li>
          </Ul>

          <H4>Vlastnosti komponentu CheckboxGroup</H4>
          <Ul>
            <li><code className={codeClass}>legend</code> – otázka skupiny (povinné).</li>
            <li><code className={codeClass}>children</code> – polia <code className={codeClass}>Checkbox</code> (povinné).</li>
            <li><code className={codeClass}>hint</code>, <code className={codeClass}>errorMessage</code>, <code className={codeClass}>required</code>, <code className={codeClass}>tooltip</code> – nápoveda, chybová hláška, povinnosť a vysvetlivka pre celú skupinu.</li>
            <li><code className={codeClass}>className</code> – doplňujúca CSS trieda.</li>
          </Ul>

          <Text>
            Všetky varianty si môžete vyskúšať v <ExtLink href="https://komponenty.idsk3.gov.sk/?path=/docs/atoms-checkbox--docs">knižnici komponentov</ExtLink>.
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
                Poradie prvkov v <code className={codeClass}>idsk-checkbox</code> je dôležité: najprv <code className={codeClass}>&lt;input&gt;</code>, hneď za ním <code className={codeClass}>&lt;label&gt;</code> a potom ikony. Štýly sa na toto poradie spoliehajú. Hodnoty <code className={codeClass}>id</code> musia byť na stránke unikátne a zhodovať sa s <code className={codeClass}>for</code> a <code className={codeClass}>aria-describedby</code>.
              </Text>
              <CodeBlock
                language="html"
                title="Skupina začiarkavacích polí"
                codeString={`<fieldset class="idsk-checkbox-group" aria-describedby="prislusnost-hint">
  <legend class="idsk-checkbox-group__legend">
    <span class="idsk-checkbox-group__legend-content">
      Akú máte štátnu príslušnosť?
    </span>
  </legend>
  <div id="prislusnost-hint" class="idsk-checkbox-group__hint">
    Vyberte všetky možnosti, ktoré platia.
  </div>

  <div class="idsk-checkbox-group__items">

    <div class="idsk-checkbox">
      <input type="checkbox" id="prislusnost-sk" name="prislusnost" value="sk" class="idsk-checkbox__input" />
      <label for="prislusnost-sk" class="idsk-checkbox__label">Slovenská</label>
      <span aria-hidden="true" class="idsk-checkbox__indicator idsk-checkbox__indicator--check">
        <svg width="25" height="25" viewBox="0 0 25 25" fill="none" focusable="false" xmlns="http://www.w3.org/2000/svg">
          <path d="M9.16154 16.5365L4.81779 12.1927L3.33862 13.6615L9.16154 19.4844L21.6615 6.98437L20.1928 5.51562L9.16154 16.5365Z" fill="currentColor"/>
        </svg>
      </span>
      <span aria-hidden="true" class="idsk-checkbox__indicator idsk-checkbox__indicator--indeterminate">
        <svg width="25" height="25" viewBox="0 0 25 25" fill="none" focusable="false" xmlns="http://www.w3.org/2000/svg">
          <path d="M19.7917 13.5416H5.20837V11.4583H19.7917V13.5416Z" fill="currentColor"/>
        </svg>
      </span>
    </div>

    <div class="idsk-checkbox">
      <input type="checkbox" id="prislusnost-cz" name="prislusnost" value="cz" class="idsk-checkbox__input"
        aria-describedby="prislusnost-cz-hint" />
      <label for="prislusnost-cz" class="idsk-checkbox__label">Česká</label>
      <span aria-hidden="true" class="idsk-checkbox__indicator idsk-checkbox__indicator--check">
        <svg width="25" height="25" viewBox="0 0 25 25" fill="none" focusable="false" xmlns="http://www.w3.org/2000/svg">
          <path d="M9.16154 16.5365L4.81779 12.1927L3.33862 13.6615L9.16154 19.4844L21.6615 6.98437L20.1928 5.51562L9.16154 16.5365Z" fill="currentColor"/>
        </svg>
      </span>
      <span aria-hidden="true" class="idsk-checkbox__indicator idsk-checkbox__indicator--indeterminate">
        <svg width="25" height="25" viewBox="0 0 25 25" fill="none" focusable="false" xmlns="http://www.w3.org/2000/svg">
          <path d="M19.7917 13.5416H5.20837V11.4583H19.7917V13.5416Z" fill="currentColor"/>
        </svg>
      </span>
      <div id="prislusnost-cz-hint" class="idsk-checkbox__hint">Aj v prípade dvojitého občianstva</div>
    </div>

  </div>
</fieldset>`}
              />
            </StepItem>

            <StepItem title="Chybový stav" className="mt-6">
              <Text className="mb-4">
                Pri chybe pridajte za nápovedu hlášku s <code className={codeClass}>role=&quot;alert&quot;</code>, aby ju čítačka obrazovky oznámila, a prepojte ju so skupinou cez <code className={codeClass}>aria-describedby</code>:
              </Text>
              <CodeBlock
                language="html"
                codeString={`<fieldset class="idsk-checkbox-group" aria-invalid="true"
  aria-describedby="prislusnost-hint prislusnost-error">
  ...
  <div id="prislusnost-error" class="idsk-checkbox-group__error-message" role="alert">
    Vyberte aspoň jednu štátnu príslušnosť
  </div>
  <div class="idsk-checkbox-group__items">
    ...
  </div>
</fieldset>`}
              />
              <Text className="mb-4 mt-4">
                Pri samostatnom poli použite triedu <code className={codeClass}>idsk-checkbox__error-message</code> na konci prvku <code className={codeClass}>idsk-checkbox</code> a na <code className={codeClass}>&lt;input&gt;</code> doplňte <code className={codeClass}>aria-invalid=&quot;true&quot;</code> a <code className={codeClass}>aria-describedby</code> s <code className={codeClass}>id</code> hlášky.
              </Text>
            </StepItem>

            <StepItem title="Ďalšie úpravy (voliteľné)" className="mt-6">
              <Ul>
                <li>Malé pole: pridajte triedu <code className={codeClass}>idsk-checkbox--sm</code> k prvku <code className={codeClass}>idsk-checkbox</code> a ikonám nastavte <code className={codeClass}>width=&quot;16&quot; height=&quot;16&quot;</code>.</li>
                <li>Povinné pole: za text v <code className={codeClass}>&lt;legend&gt;</code> alebo <code className={codeClass}>&lt;label&gt;</code> doplňte <code className={codeClass}>&lt;span aria-hidden=&quot;true&quot; class=&quot;idsk-checkbox__required&quot;&gt;*&lt;/span&gt;</code> a povinnosť uveďte aj textom (napr. v nápovede), keďže hviezdičku čítačky neprečítajú.</li>
                <li>Neaktívne pole: atribút <code className={codeClass}>disabled</code> na <code className={codeClass}>&lt;input&gt;</code>.</li>
                <li>Vnorené polia (napr. podkategórie) vložte do prvku s triedou <code className={codeClass}>idsk-checkbox-group__subgroup</code>.</li>
                <li>Neurčitý stav sa v HTML nedá zapísať atribútom, nastavte ho skriptom: <code className={codeClass}>input.indeterminate = true</code>.</li>
              </Ul>
            </StepItem>
          </Ol>
        </div>

      </SectionBlock>
    </div>
  );
};

export default TabImplementacia;
