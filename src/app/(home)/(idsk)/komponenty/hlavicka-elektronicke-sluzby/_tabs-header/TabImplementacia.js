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
      <SectionBlock titleString="Implementácia hlavičky z knižnice @id-sk/react">
        <Text>
          Hlavička sa skladá z niekoľkých samostatných komponentov, ktoré vkladáte do obalového
          komponentu <code className={codeClass}>Header</code>:
        </Text>

        <Ul>
          <li>
            <code className={codeClass}>TopBar</code> – horný pás „Oficiálna stránka verejnej správy SR“
            s rozbaľovacím vysvetlením a voliteľným výberom jazyka.
          </li>
          <li>
            <code className={codeClass}>HeaderMainSection</code> – hlavná časť s logom, názvom služby,
            vyhľadávaním, ikonami (pošta, notifikácie), prihlásením alebo avatarom používateľa
            a tlačidlom Menu pre mobil.
          </li>
          <li>
            <code className={codeClass}>WebsiteNavigation</code> – hlavná navigácia webového sídla
            s odkazmi a rozbaľovacími položkami.
          </li>
          <li>
            <code className={codeClass}>HeaderDrawer</code> – mobilná zásuvka s menu, profilom
            a vyhľadávaním, ktorú otvára tlačidlo Menu.
          </li>
        </Ul>

        <Text>
          Hlavičku môžete do projektu zapojiť ako React komponent (odporúčame) alebo ako statické HTML
          s <span lang="en">vanilla</span> skriptom. V oboch prípadoch najprv nainštalujte balík
          a pripojte štýly podľa návodu na stránke Pre vývojárov.
        </Text>
      </SectionBlock>

      <SectionBlock titleString="Základné požiadavky">
        <Ul>
          <li>
            <strong className="font-semibold">React verzia:</strong> React a React DOM vo verzii 19.2
            alebo vyššej.
          </li>
          <li>
            <strong className="font-semibold">Vanilla verzia:</strong> moderný prehliadač s podporou
            ES modulov. React nepotrebujete.
          </li>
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

            <StepItem title="Poskladajte hlavičku" className="mt-6">
              <Text className="mb-4">
                Stav mobilnej zásuvky (otvorená / zatvorená) spravuje váš komponent, preto súbor
                začína direktívou <code className={codeClass}>&quot;use client&quot;</code>. Položky navigácie
                je vhodné definovať raz a použiť ich v navigácii aj v zásuvke.
              </Text>

              <CodeBlock
                language="javascript"
                title="Hlavička elektronickej služby"
                subtitle="SiteHeader.jsx"
                codeString={`'use client';

import { useState } from 'react';
import {
  Header,
  TopBar,
  HeaderMainSection,
  WebsiteNavigation,
  HeaderDrawer,
} from '@id-sk/react';

const navigacia = [
  { label: 'Sekcia 1', href: '/sekcia-1', active: true },
  { label: 'Sekcia 2', href: '/sekcia-2' },
  {
    label: 'Služby',
    variant: 'dropdown',
    dropdownItems: [
      { label: 'Služba A', href: '/sluzby/a' },
      { label: 'Služba B', href: '/sluzby/b' },
    ],
  },
];

const pouzivatel = { name: 'Martin Mrkva', caption: 'Občan', initials: 'MM' };

export default function SiteHeader() {
  const [menuOtvorene, setMenuOtvorene] = useState(false);

  return (
    <>
      <Header sticky>
        <TopBar websiteListLinkHref="https://www.slovensko.sk" />

        <HeaderMainSection
          logoHref="/"
          logoAriaLabel="Odkaz na domovskú stránku"
          orgName="Názov elektronickej služby"
          orgSubtitle="Ministerstvo investícií, regionálneho rozvoja a informatizácie SR"
          onSearch={() => {/* otvorenie vyhľadávania */}}
          showNotifications
          notificationsHasNew
          onNotifications={() => {/* zoznam notifikácií */}}
          user={pouzivatel}
          menuDrawerId="hlavne-menu"
          menuDrawerOpen={menuOtvorene}
          onMenuClick={() => setMenuOtvorene(true)}
        />

        <WebsiteNavigation ariaLabel="Hlavná navigácia" items={navigacia} />
      </Header>

      <HeaderDrawer
        open={menuOtvorene}
        onOpenChange={setMenuOtvorene}
        user={pouzivatel}
        navItems={navigacia}
        onLogout={() => {/* odhlásenie */}}
      />
    </>
  );
}`}
              />
            </StepItem>
          </Ol>

          <H4>Header</H4>
          <Ul>
            <li>
              <code className={codeClass}>variant</code> – <code className={codeClass}>default</code>{' '}
              alebo <code className={codeClass}>transparent</code> (priehľadná hlavička bez tieňa,
              napr. nad úvodným obrázkom).
            </li>
            <li>
              <code className={codeClass}>sticky</code> – hlavička zostáva pri posúvaní stránky hore.
            </li>
            <li>
              <code className={codeClass}>hasNavigation</code> – nastavte na{' '}
              <code className={codeClass}>false</code>, ak hlavička nemá{' '}
              <code className={codeClass}>WebsiteNavigation</code> (typicky elektronická služba).
            </li>
            <li>Ostatné atribúty sa odovzdajú prvku <code className={codeClass}>&lt;header&gt;</code>.</li>
          </Ul>

          <H4>TopBar</H4>
          <Ul>
            <li>
              <code className={codeClass}>govDisclaimer</code> – vlastný text vysvetlenia oficiálnej
              stránky.
            </li>
            <li>
              <code className={codeClass}>websiteListLinkHref</code>,{' '}
              <code className={codeClass}>websiteListLinkLabel</code>,{' '}
              <code className={codeClass}>showWebsiteListLink</code> – odkaz na zoznam webových sídiel
              (predvolená adresa je <code className={codeClass}>#</code>, preto ju vždy nastavte).
            </li>
            <li>
              <code className={codeClass}>showLanguagePicker</code>,{' '}
              <code className={codeClass}>languages</code>,{' '}
              <code className={codeClass}>languageValue</code>,{' '}
              <code className={codeClass}>onLanguageChange</code> – výber jazyka.
            </li>
            <li>
              <code className={codeClass}>expanded</code>,{' '}
              <code className={codeClass}>defaultExpanded</code>,{' '}
              <code className={codeClass}>onExpandedChange</code> – stav rozbalenia vysvetlenia.
            </li>
          </Ul>

          <H4>HeaderMainSection</H4>
          <Ul>
            <li>
              <code className={codeClass}>logo</code>, <code className={codeClass}>logoHref</code>,{' '}
              <code className={codeClass}>logoAriaLabel</code> – predvolene štátny znak SR; hodnotou{' '}
              <code className={codeClass}>null</code> logo skryjete.
            </li>
            <li>
              <code className={codeClass}>orgName</code>, <code className={codeClass}>orgSubtitle</code>,{' '}
              <code className={codeClass}>orgNameAsHeading</code> – názov služby alebo organizácie;
              s <code className={codeClass}>orgNameAsHeading</code> sa vykreslí ako{' '}
              <code className={codeClass}>&lt;h1&gt;</code>.
            </li>
            <li>
              <code className={codeClass}>showSearch</code> (predvolene zapnuté),{' '}
              <code className={codeClass}>onSearch</code>,{' '}
              <code className={codeClass}>searchAriaLabel</code> – tlačidlo vyhľadávania.
            </li>
            <li>
              <code className={codeClass}>showMail</code>, <code className={codeClass}>mailHasNew</code>,{' '}
              <code className={codeClass}>onMail</code> a{' '}
              <code className={codeClass}>showNotifications</code>,{' '}
              <code className={codeClass}>notificationsHasNew</code>,{' '}
              <code className={codeClass}>onNotifications</code> – ikony pošty a notifikácií
              s červeným odznakom.
            </li>
            <li>
              <code className={codeClass}>user</code> – prihlásený používateľ (
              <code className={codeClass}>name</code>, <code className={codeClass}>caption</code>,{' '}
              <code className={codeClass}>initials</code> alebo{' '}
              <code className={codeClass}>avatarSrc</code>, <code className={codeClass}>onClick</code>
              ). Keď je zadaný, namiesto tlačidla prihlásenia sa zobrazí avatar.
            </li>
            <li>
              <code className={codeClass}>showLogin</code>, <code className={codeClass}>loginLabel</code>,{' '}
              <code className={codeClass}>onLogin</code> – tlačidlo prihlásenia.
            </li>
            <li>
              <code className={codeClass}>actions</code> – vlastné prvky medzi ikonami a tlačidlom
              prihlásenia / avatarom.
            </li>
            <li>
              <code className={codeClass}>menuLabel</code>,{' '}
              <code className={codeClass}>onMenuClick</code>,{' '}
              <code className={codeClass}>menuDrawerOpen</code>,{' '}
              <code className={codeClass}>menuDrawerId</code> – mobilné tlačidlo Menu (do šírky 520 px).
            </li>
          </Ul>

          <H4>WebsiteNavigation</H4>
          <Ul>
            <li>
              <code className={codeClass}>items</code> – položky s <code className={codeClass}>label</code>,{' '}
              <code className={codeClass}>href</code> a <code className={codeClass}>active</code>.
              Rozbaľovacia položka má <code className={codeClass}>variant=&quot;dropdown&quot;</code>{' '}
              a <code className={codeClass}>dropdownItems</code>.
            </li>
            <li>
              <code className={codeClass}>ariaLabel</code> – názov navigácie pre čítačky obrazovky.
            </li>
          </Ul>

          <H4>HeaderDrawer</H4>
          <Ul>
            <li>
              <code className={codeClass}>open</code>, <code className={codeClass}>onOpenChange</code> –
              stav zásuvky (povinné).
            </li>
            <li>
              <code className={codeClass}>navItems</code>, <code className={codeClass}>navLabel</code> –
              navigácia; <code className={codeClass}>actionItems</code>,{' '}
              <code className={codeClass}>actionZoneLabel</code> – ďalšie akcie s ikonami.
            </li>
            <li>
              <code className={codeClass}>user</code>, <code className={codeClass}>profileDetails</code>,{' '}
              <code className={codeClass}>onMyZone</code>,{' '}
              <code className={codeClass}>onSwitchRepresentation</code>,{' '}
              <code className={codeClass}>onLogout</code>, <code className={codeClass}>onLogin</code> –
              profil a prihlásenie (texty tlačidiel cez vlastnosti{' '}
              <code className={codeClass}>…Label</code>).
            </li>
            <li>
              <code className={codeClass}>showSearch</code>, <code className={codeClass}>onSearch</code> –
              vyhľadávanie v zásuvke; funkcia dostane zadaný text.
            </li>
          </Ul>

          <Text>
            Jednotlivé časti môžete použiť aj samostatne – napríklad{' '}
            <code className={codeClass}>UserAvatar</code>,{' '}
            <code className={codeClass}>NotificationButton</code>,{' '}
            <code className={codeClass}>HeaderMenuItem</code> alebo{' '}
            <code className={codeClass}>LanguagePicker</code>. Všetky varianty si môžete vyskúšať
            v <ExtLink href="https://komponenty.idsk3.gov.sk/?path=/docs/organisms-header--docs">knižnici komponentov</ExtLink>.
          </Text>
        </div>

        {/* VANILLA */}
        <div>
          <H3>2. Vanilla JS verzia</H3>

          <Text className="mb-4">
            V projektoch bez Reactu použijete hlavičku ako statické HTML. Vanilla skript sa automaticky
            stará o rozbaľovanie horného pásu <code className={codeClass}>TopBar</code>. Ostatné
            interakcie – tlačidlá vyhľadávania a notifikácií, tlačidlo Menu a mobilnú zásuvku či
            rozbaľovacie položky navigácie – si obslúžte vlastným JavaScriptom.
          </Text>

          <Ol>
            <StepItem title="Pripojte štýly a skript">
              <Text className="mb-4">S bundlerom (Vite, Webpack…) vo vstupnom súbore:</Text>
              <CodeBlock
                language="javascript"
                subtitle="main.js"
                codeString={`import '@id-sk/react/style.css';
import '@id-sk/react/vanilla';`}
              />
              <Text className="mb-4 mt-4">
                Bez bundlera skopírujte súbory <code className={codeClass}>dist/style.css</code>{' '}
                a <code className={codeClass}>dist/vanilla.es.js</code> z balíka do verejného priečinka
                projektu:
              </Text>
              <CodeBlock
                language="html"
                subtitle="index.html"
                codeString={`<!DOCTYPE html>
<html lang="sk">
  <head>
    <meta charset="utf-8" />
    <title>Ukážka hlavičky</title>
    <link rel="stylesheet" href="/idsk/style.css" />
  </head>
  <body>
    <!-- sem vložte HTML hlavičky -->

    <script type="module" src="/idsk/vanilla.es.js"></script>
  </body>
</html>`}
              />
            </StepItem>

            <StepItem title="Vložte HTML kód" className="mt-6">
              <Text className="mb-4">
                Ukážka obsahuje horný pás, hlavnú časť s logom, vyhľadávaním, notifikáciami a avatarom
                používateľa a navigáciu s dvoma odkazmi. Texty, odkazy a{' '}
                <code className={codeClass}>aria-label</code> upravte podľa svojej služby. Ak hlavička
                nemá navigáciu, odstráňte prvok <code className={codeClass}>&lt;nav&gt;</code> a do
                triedy hlavičky doplňte <code className={codeClass}>idsk-header--no-navigation</code>.
              </Text>

              <CodeBlock
                language="html"
                title="Hlavička"
                codeString={`<header data-idsk="header" class="idsk-header idsk-header--default">

  <!-- Horný pás -->
  <div data-idsk="top-bar" class="idsk-top-bar">
    <div class="idsk-top-bar__bar">
      <div class="idsk-top-bar__bar-inner">
        <button type="button"
          class="idsk-button idsk-button--tertiary idsk-button--color-white idsk-button--sm idsk-top-bar__toggle-btn"
          aria-expanded="false" aria-controls="idsk-top-bar-panel">
          <span>
            <span class="idsk-top-bar__toggle-label--regular">Oficiálna stránka</span>
            <span class="idsk-top-bar__toggle-label--bold"> verejnej správy SR</span>
          </span>
          <span aria-hidden="true">
            <svg width="25" height="25" viewBox="0 0 25 25" fill="none" focusable="false" xmlns="http://www.w3.org/2000/svg">
              <path d="M7.29175 9.896L12.5001 15.1043L17.7084 9.896H7.29175Z" fill="currentColor"/>
            </svg>
          </span>
        </button>
      </div>
    </div>
    <div id="idsk-top-bar-panel" class="idsk-top-bar__panel" hidden>
      <div class="idsk-top-bar__panel-inner">
        <div class="idsk-top-bar__columns">
          <div class="idsk-top-bar__col">
            <p class="idsk-top-bar__disclaimer">
              Toto je oficiálna webová stránka orgánu verejnej moci SR. Webové stránky, ktoré využívajú
              doménu .gov.sk, sú oficiálne webové stránky orgánov verejnej moci alebo elektronických služieb štátu.
            </p>
          </div>
          <div class="idsk-top-bar__col">
            <p class="idsk-top-bar__security-title">Táto stránka je zabezpečená</p>
            <p class="idsk-top-bar__security-body">
              Buďte pozorní a vždy sa uistite, že zdieľate informácie iba cez zabezpečenú webovú stránku
              verejnej správy SR. Zabezpečenú webovú stránku spoznáte podľa webovej adresy začínajúcej https://.
            </p>
          </div>
        </div>
        <a href="https://www.slovensko.sk" class="idsk-top-bar__link idsk-focus-outline">
          Zoznam adries webových sídiel orgánov verejnej moci.
        </a>
      </div>
    </div>
  </div>

  <!-- Hlavná časť -->
  <div data-idsk="header-main-section" class="idsk-header-main">
    <div class="idsk-header-main__container">
      <div class="idsk-header-main__owner">
        <div class="idsk-header-main__logo">
          <a href="/" aria-label="Odkaz na domovskú stránku" class="idsk-header-main__logo-link">
            <svg width="33" height="41" viewBox="0 0 33 41" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
              <path d="M16.4974 41C9.71641 37.7539 0 31.3075 0 18.5519C0 5.79618 0.613668 0 0.613668 0H32.3812C32.3812 0 33 5.80126 33 18.5519C33 31.3024 23.2836 37.7539 16.4974 41Z" fill="#C3112B"/>
              <path d="M17.9503 15.2091C19.7913 15.2396 23.3762 15.3107 26.5673 14.249C26.5673 14.249 26.4854 15.3818 26.4854 16.7077C26.4854 18.0335 26.5673 19.1613 26.5673 19.1613C23.6421 18.1758 20.0215 18.1758 17.9503 18.1758V25.2368H15.0507V18.1758C12.9745 18.1758 9.35898 18.1758 6.42871 19.1409C6.42871 19.1409 6.51565 18.0081 6.51565 16.6873C6.51565 15.3666 6.42871 14.2287 6.42871 14.2287C9.6249 15.2904 13.2097 15.2192 15.0507 15.1888V10.7845C12.7379 10.7223 10.4312 11.0504 8.2288 11.7547C8.2288 11.7547 8.31574 10.6219 8.31574 9.30115C8.31574 7.98037 8.2288 6.84247 8.2288 6.84247C10.4276 7.54701 12.731 7.87511 15.0405 7.81273C14.9112 5.68207 14.6085 3.56531 14.1354 1.48315C14.1354 1.48315 15.8229 1.61523 16.498 1.61523C17.173 1.61523 18.8657 1.48315 18.8657 1.48315C18.3926 3.56531 18.0899 5.68207 17.9606 7.81273C20.2701 7.87481 22.5734 7.54672 24.7723 6.84247C24.7723 6.84247 24.6853 7.98037 24.6853 9.30115C24.6853 10.6219 24.7723 11.7547 24.7723 11.7547C22.5699 11.0504 20.2632 10.7223 17.9503 10.7845V15.2091Z" fill="white"/>
              <path d="M16.498 24.4749C19.9059 24.4749 21.7412 29.1613 21.75 29.1838C22.1136 28.495 22.6639 27.9207 23.3389 27.5266C24.014 27.1325 24.7875 26.9337 25.5703 26.9534C27.4529 26.9535 28.8416 28.613 29.7256 30.1526C26.2911 35.5867 20.8047 38.9397 16.4974 41C12.1958 38.9408 6.71468 35.5928 3.28027 30.1643C4.16473 28.6213 5.55653 26.9534 7.44141 26.9534C8.22239 26.9362 8.99299 27.1366 9.66602 27.5305C10.3389 27.9245 10.8877 28.497 11.251 29.1838C11.2556 29.172 13.0863 24.4749 16.498 24.4749Z" fill="#1E4E9D"/>
            </svg>
          </a>
        </div>
        <div class="idsk-header-main__brand">
          <span class="idsk-header-main__org-name">Názov elektronickej služby</span>
          <span class="idsk-header-main__org-subtitle">Ministerstvo investícií, regionálneho rozvoja a informatizácie SR</span>
        </div>
      </div>

      <div class="idsk-header-main__actions">
        <!-- Mobilné tlačidlo Menu – otvorenie zásuvky obslúžte vlastným skriptom -->
        <button type="button"
          class="idsk-button idsk-button--secondary idsk-button--md idsk-header-main__menu-btn"
          aria-expanded="false" aria-controls="hlavne-menu" aria-haspopup="dialog">
          <span aria-hidden="true">
            <svg width="25" height="25" viewBox="0 0 25 25" fill="none" focusable="false" xmlns="http://www.w3.org/2000/svg">
              <path d="M3.125 18.75H21.875V16.6667H3.125V18.75ZM3.125 13.5417H21.875V11.4583H3.125V13.5417ZM3.125 6.25V8.33333H21.875V6.25H3.125Z" fill="currentColor"/>
            </svg>
          </span>
          <span>Menu</span>
        </button>

        <!-- Vyhľadávanie -->
        <button type="button" data-idsk="notification-button"
          class="idsk-notification-btn idsk-focus-outline idsk-hover-outline" aria-label="Hľadať">
          <span class="idsk-notification-btn__icon-wrap">
            <span aria-hidden="true" class="idsk-notification-btn__icon">
              <svg width="25" height="25" viewBox="0 0 25 25" fill="none" focusable="false" xmlns="http://www.w3.org/2000/svg">
                <path d="M16.4115 14.849H15.5885L15.2969 14.5677C16.3177 13.3802 16.9323 11.8385 16.9323 10.1615C16.9323 6.42188 13.901 3.39062 10.1615 3.39062C6.42188 3.39062 3.39062 6.42188 3.39062 10.1615C3.39062 13.901 6.42188 16.9323 10.1615 16.9323C11.8385 16.9323 13.3802 16.3177 14.5677 15.2969L14.849 15.5885V16.4115L20.0573 21.6094L21.6094 20.0573L16.4115 14.849ZM10.1615 14.849C7.56771 14.849 5.47396 12.7552 5.47396 10.1615C5.47396 7.56771 7.56771 5.47396 10.1615 5.47396C12.7552 5.47396 14.849 7.56771 14.849 10.1615C14.849 12.7552 12.7552 14.849 10.1615 14.849Z" fill="currentColor"/>
              </svg>
            </span>
          </span>
        </button>

        <!-- Notifikácie s odznakom novej notifikácie -->
        <button type="button" data-idsk="notification-button"
          class="idsk-notification-btn idsk-focus-outline idsk-hover-outline" aria-label="Notifikácie - Nová notifikácia">
          <span class="idsk-notification-btn__icon-wrap">
            <span aria-hidden="true" class="idsk-notification-btn__icon">
              <svg width="25" height="25" viewBox="0 0 25 25" fill="none" focusable="false" xmlns="http://www.w3.org/2000/svg">
                <path d="M12.5001 22.6562C13.6459 22.6562 14.5834 21.7188 14.5834 20.5729H10.4167C10.4167 21.7188 11.3438 22.6562 12.5001 22.6562ZM18.7501 16.4062V11.1979C18.7501 8 17.0417 5.32292 14.0626 4.61458V3.90625C14.0626 3.04167 13.3647 2.34375 12.5001 2.34375C11.6355 2.34375 10.9376 3.04167 10.9376 3.90625V4.61458C7.948 5.32292 6.25008 7.98958 6.25008 11.1979V16.4062L4.16675 18.4896V19.5312H20.8334V18.4896L18.7501 16.4062Z" fill="currentColor"/>
              </svg>
            </span>
            <span class="idsk-notification-btn__badge" aria-hidden="true"></span>
          </span>
        </button>

        <!-- Prihlásený používateľ -->
        <div class="idsk-user-avatar">
          <span class="idsk-user-avatar__circle" aria-hidden="true">
            <span class="idsk-user-avatar__initials">MM</span>
          </span>
          <span class="idsk-user-avatar__details">
            <span class="idsk-user-avatar__name">Martin Mrkva</span>
          </span>
        </div>
      </div>
    </div>
  </div>

  <!-- Navigácia -->
  <nav data-idsk="website-navigation" class="idsk-website-nav" aria-label="Hlavná navigácia">
    <div class="idsk-website-nav__container">
      <ul class="idsk-website-nav__list">
        <li class="idsk-website-nav__list-item">
          <a href="/sekcia-1" aria-current="page" data-idsk="header-menu-item"
            class="idsk-header-menu-item idsk-header-menu-item--link idsk-header-menu-item--active">
            <span class="idsk-header-menu-item__content">
              <span class="idsk-header-menu-item__label">Sekcia 1</span>
            </span>
          </a>
        </li>
        <li class="idsk-website-nav__list-item">
          <a href="/sekcia-2" data-idsk="header-menu-item"
            class="idsk-header-menu-item idsk-header-menu-item--link">
            <span class="idsk-header-menu-item__content">
              <span class="idsk-header-menu-item__label">Sekcia 2</span>
            </span>
          </a>
        </li>
      </ul>
    </div>
  </nav>
</header>`}
              />
            </StepItem>

            <StepItem title="Upravte obsah (voliteľné)" className="mt-6">
              <Ul>
                <li>
                  Sticky hlavičku zapnete triedou <code className={codeClass}>idsk-header--sticky</code>,
                  priehľadnú triedou <code className={codeClass}>idsk-header--transparent</code> namiesto{' '}
                  <code className={codeClass}>idsk-header--default</code>.
                </li>
                <li>
                  Aktívnu položku navigácie označte triedou{' '}
                  <code className={codeClass}>idsk-header-menu-item--active</code> a atribútom{' '}
                  <code className={codeClass}>aria-current=&quot;page&quot;</code>.
                </li>
                <li>
                  Odznak novej notifikácie odstránite vymazaním prvku{' '}
                  <code className={codeClass}>idsk-notification-btn__badge</code>; zároveň upravte{' '}
                  <code className={codeClass}>aria-label</code> tlačidla.
                </li>
                <li>
                  Pri zmene stavu mobilného menu vo vlastnom skripte prepínajte na tlačidle Menu
                  atribút <code className={codeClass}>aria-expanded</code>.
                </li>
              </Ul>
            </StepItem>
          </Ol>
        </div>
      </SectionBlock>
    </div>
  );
};

export default TabImplementacia;