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

      <SectionBlock titleString="Implementácia tlačidla z knižnice @id-sk/react">
        <Text>
          Tlačidlo môžete do svojho projektu zapojiť dvoma spôsobmi:
        </Text>
        <Ul>
          <li><strong>React komponent</strong> – pre aplikácie v Reacte alebo Next.js (odporúčame).</li>
          <li><strong>HTML a CSS</strong> – pre projekty bez Reactu. Tlačidlo nepotrebuje žiadny JavaScript, stačia štýly knižnice.</li>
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
                Predvolené je primárne tlačidlo veľkosti <code className={codeClass}>lg</code>. Vzhľad meníte vlastnosťami <code className={codeClass}>variant</code>, <code className={codeClass}>size</code> a <code className={codeClass}>colorScheme</code>. Ostatné atribúty (<code className={codeClass}>type</code>, <code className={codeClass}>disabled</code>, <code className={codeClass}>aria-*</code>…) sa odovzdajú prvku <code className={codeClass}>&lt;button&gt;</code>.
              </Text>
              <CodeBlock
                language="javascript"
                title="Ukážka použitia"
                subtitle="Formular.jsx"
                codeString={`import { Button, SearchIcon } from '@id-sk/react';

export default function Formular() {
  return (
    <>
      {/* Primárne tlačidlo na odoslanie formulára */}
      <Button type="submit">Pokračovať</Button>

      {/* Sekundárne tlačidlo strednej veľkosti */}
      <Button type="button" variant="secondary" size="md">
        Uložiť rozpracované
      </Button>

      {/* Terciárne tlačidlo pre deštruktívnu akciu */}
      <Button type="button" variant="tertiary" colorScheme="error">
        Zmazať prílohu
      </Button>

      {/* Tlačidlo s ikonou */}
      <Button type="button" rightIcon={<SearchIcon />}>
        Hľadať
      </Button>

      {/* Tlačidlo iba s ikonou – aria-label je povinný */}
      <Button type="button" iconOnly aria-label="Hľadať" leftIcon={<SearchIcon />} />
    </>
  );
}`}
              />
            </StepItem>

            <StepItem title="Tlačidlo ako odkaz" className="mt-6">
              <Text className="mb-4">
                Ak tlačidlo vedie na inú stránku, vykreslite ho ako odkaz pomocou <code className={codeClass}>asChild</code>. Štýly tlačidla sa prenesú na vnorený prvok – napríklad <code className={codeClass}>&lt;a&gt;</code> alebo <code className={codeClass}>Link</code> z Next.js. Ikony vtedy vložte priamo do vnoreného prvku.
              </Text>
              <CodeBlock
                language="javascript"
                codeString={`import Link from 'next/link';
import { Button } from '@id-sk/react';

<Button asChild>
  <Link href="/ziadost">Začať žiadosť</Link>
</Button>`}
              />
            </StepItem>
          </Ol>

          <H4>Vlastnosti komponentu Button</H4>
          <Ul>
            <li><code className={codeClass}>variant</code> – <code className={codeClass}>primary</code> (predvolené), <code className={codeClass}>secondary</code>, <code className={codeClass}>tertiary</code>, <code className={codeClass}>tertiaryNoPadding</code>.</li>
            <li><code className={codeClass}>size</code> – <code className={codeClass}>sm</code>, <code className={codeClass}>md</code>, <code className={codeClass}>lg</code> (predvolené).</li>
            <li><code className={codeClass}>colorScheme</code> – <code className={codeClass}>primary</code>, <code className={codeClass}>error</code>, <code className={codeClass}>success</code>, <code className={codeClass}>white</code> (na tmavé pozadie).</li>
            <li><code className={codeClass}>leftIcon</code>, <code className={codeClass}>rightIcon</code> – ikona pred textom alebo za ním; automaticky sa skryje pred čítačkami obrazovky.</li>
            <li><code className={codeClass}>iconOnly</code> – tlačidlo iba s ikonou a rovnakým odsadením zo všetkých strán; vyžaduje <code className={codeClass}>aria-label</code>.</li>
            <li><code className={codeClass}>asChild</code> – vykreslí tlačidlo ako vnorený prvok (napr. odkaz).</li>
            <li><code className={codeClass}>className</code> – doplňujúca CSS trieda.</li>
          </Ul>

          <H4>Na čo myslieť</H4>
          <Ul>
            <li>Atribút <code className={codeClass}>type</code> uvádzajte vždy. Tlačidlo bez neho sa vo formulári správa ako <code className={codeClass}>type=&quot;submit&quot;</code> a formulár odošle.</li>
            <li>Komponent blokuje opakované kliknutie počas 300 ms, aby sa formulár omylom neodoslal dvakrát.</li>
            <li>Ikony <code className={codeClass}>SearchIcon</code>, <code className={codeClass}>MailIcon</code>, <code className={codeClass}>MenuIcon</code>, <code className={codeClass}>NotificationsIcon</code>, <code className={codeClass}>PersonIcon</code> a <code className={codeClass}>CloseIcon</code> sú súčasťou balíka.</li>
          </Ul>

          <Text>
            Všetky varianty si môžete vyskúšať v <ExtLink href="https://komponenty.idsk3.gov.sk/?path=/docs/atoms-button--docs">knižnici komponentov</ExtLink>.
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
                Text tlačidla vložte do prvku <code className={codeClass}>&lt;span&gt;</code>. Varianty kombinujete triedami podľa tabuľky nižšie.
              </Text>
              <CodeBlock
                language="html"
                title="Tlačidlá"
                codeString={`<!-- Primárne tlačidlo -->
<button type="submit" class="idsk-button idsk-button--primary idsk-button--lg">
  <span>Pokračovať</span>
</button>

<!-- Sekundárne tlačidlo strednej veľkosti -->
<button type="button" class="idsk-button idsk-button--secondary idsk-button--md">
  <span>Uložiť rozpracované</span>
</button>

<!-- Terciárne tlačidlo pre deštruktívnu akciu -->
<button type="button" class="idsk-button idsk-button--tertiary idsk-button--color-error idsk-button--lg">
  <span>Zmazať prílohu</span>
</button>

<!-- Neaktívne tlačidlo -->
<button type="button" class="idsk-button idsk-button--primary idsk-button--lg" disabled>
  <span>Neaktívne</span>
</button>

<!-- Odkaz vo vzhľade tlačidla -->
<a href="/ziadost" class="idsk-button idsk-button--primary idsk-button--lg" draggable="false">
  Začať žiadosť
</a>`}
              />
            </StepItem>

            <StepItem title="Tlačidlo s ikonou" className="mt-6">
              <Text className="mb-4">
                Ikonu obaľte do <code className={codeClass}>&lt;span aria-hidden=&quot;true&quot;&gt;</code>. Pri tlačidle iba s ikonou pridajte triedu <code className={codeClass}>idsk-button--icon-only</code> a popis cez <code className={codeClass}>aria-label</code>.
              </Text>
              <CodeBlock
                language="html"
                title="Tlačidlo iba s ikonou"
                codeString={`<button type="button" class="idsk-button idsk-button--primary idsk-button--lg idsk-button--icon-only" aria-label="Hľadať">
  <span aria-hidden="true">
    <svg width="1em" height="1em" viewBox="0 0 25 25" fill="none" focusable="false" xmlns="http://www.w3.org/2000/svg">
      <path d="M16.4115 14.849H15.5885L15.2969 14.5677C16.3177 13.3802 16.9323 11.8385 16.9323 10.1615C16.9323 6.42188 13.901 3.39062 10.1615 3.39062C6.42188 3.39062 3.39062 6.42188 3.39062 10.1615C3.39062 13.901 6.42188 16.9323 10.1615 16.9323C11.8385 16.9323 13.3802 16.3177 14.5677 15.2969L14.849 15.5885V16.4115L20.0573 21.6094L21.6094 20.0573L16.4115 14.849ZM10.1615 14.849C7.56771 14.849 5.47396 12.7552 5.47396 10.1615C5.47396 7.56771 7.56771 5.47396 10.1615 5.47396C12.7552 5.47396 14.849 7.56771 14.849 10.1615C14.849 12.7552 12.7552 14.849 10.1615 14.849Z" fill="currentColor"/>
    </svg>
  </span>
</button>`}
              />
            </StepItem>
          </Ol>

          <H4>Triedy</H4>
          <Ul>
            <li>Základ: <code className={codeClass}>idsk-button</code> (vždy).</li>
            <li>Variant: <code className={codeClass}>idsk-button--primary</code>, <code className={codeClass}>--secondary</code>, <code className={codeClass}>--tertiary</code>, <code className={codeClass}>--tertiary-nopadding</code>.</li>
            <li>Veľkosť: <code className={codeClass}>idsk-button--sm</code>, <code className={codeClass}>--md</code>, <code className={codeClass}>--lg</code>.</li>
            <li>Farba: <code className={codeClass}>idsk-button--color-primary</code>, <code className={codeClass}>--color-error</code>, <code className={codeClass}>--color-success</code>, <code className={codeClass}>--color-white</code>.</li>
            <li>Iba ikona: <code className={codeClass}>idsk-button--icon-only</code>.</li>
          </Ul>
        </div>

      </SectionBlock>
    </div>
  );
};

export default TabImplementacia;