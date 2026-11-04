import {
  H3,
  Text,
  Ul,
  ExtLink,
} from '@/app/(home)/_components/content-blocks/ContentBlocks';

const legislativeData = [
  {
    id: 'princip-1',
    title: 'Vyhláška č. 78/2020 Z. z. o štandardoch pre informačné technológie verejnej správy',
    shortLabel: 'Stavajte na reálnych potrebách používateľov',
    content: (
      <>
        <H3>Čo upravuje</H3>
        <Text>
          Je to základný predpis pre štandardy informačných technológií verejnej správy.
          Obsahuje požiadavky na:
        </Text>
        <Ul>
          <li>prístupnosť webových sídel a mobilných aplikácií,</li>
          <li>používateľské rozhranie,</li>
          <li>webové technológie a formáty,</li>
          <li>elektronické formuláre,</li>
          <li>jazyk, navigáciu a zobrazovanie informácií,</li>
          <li>technické a obsahové štandardy digitálnych služieb.</li>
        </Ul>
        <Text>
          Pre ID-SK je to jeden z najdôležitejších predpisov, pretože určuje záväzné štandardy,
          ktoré má používateľské rozhranie verejnej správy spĺňať.
        </Text>
        <Text>
          Aktuálne konsolidované znenie zahŕňa aj zmeny vyhlášok č. 546/2021 Z. z.,
          č. 62/2024 Z. z. a č. 82/2026 Z. z.
        </Text>

        <H3>Čo to znamená v praxi</H3>
        <Text>Pri návrhu je potrebné riešiť najmä:</Text>
        <Ul>
          <li>prístupnosť podľa platných pravidiel WCAG a harmonizovaných európskych štandardov,</li>
          <li>ovládanie klávesnicou,</li>
          <li>dostatočný kontrast,</li>
          <li>správnu štruktúru nadpisov,</li>
          <li>popisy formulárových polí,</li>
          <li>zrozumiteľné chybové hlásenia,</li>
          <li>responzívne zobrazenie,</li>
          <li>konzistentnú navigáciu a názvy prvkov.</li>
        </Ul>
        <Text>
          <ExtLink href="https://www.slov-lex.sk/ezbierky/pravne-predpisy/SK/ZZ/2020/78/" icon>
            Vyhláška č. 78/2020 Z. z.
          </ExtLink>
        </Text>
      </>
    ),
  },
  {
    id: 'princip-2',
    title: 'Vyhláška č. 547/2021 Z. z. o elektronizácii agendy verejnej správy',
    shortLabel: 'Garantujte prístupnosť a inklúziu pre všetkých',
    content: (
      <>
        <H3>Čo upravuje</H3>
        <Text>
          Táto vyhláška sa priamo venuje vytváraniu a zmenám elektronických služieb určených
          koncovým používateľom a ich používateľskému rozhraniu.
        </Text>
        <Text>Z pohľadu UX upravuje najmä:</Text>
        <Ul>
          <li>používateľský prieskum,</li>
          <li>identifikovanie potrieb koncových používateľov,</li>
          <li>návrh elektronickej služby,</li>
          <li>prototypovanie používateľského rozhrania,</li>
          <li>formatívne používateľské testovanie,</li>
          <li>používateľské testy funkčného rozhrania,</li>
          <li>vyhodnotenie používateľskej spokojnosti,</li>
          <li>požiadavky na elektronické formuláre a priebeh služby.</li>
        </Ul>
        <Text>
          Je to hlavný predpis, z ktorého vyplýva, že elektronická služba sa nemá navrhovať iba
          podľa interných požiadaviek úradu, ale na základe poznania reálnych používateľov
          a overovania návrhu testovaním.
        </Text>

        <H3>Čo to znamená v praxi</H3>
        <Text>Projekt má preukázať, že:</Text>
        <Ul>
          <li>preskúmal potreby používateľov,</li>
          <li>pozná hlavné používateľské skupiny,</li>
          <li>navrhol a opakovane overoval prototyp,</li>
          <li>zapracoval výsledky používateľských testov,</li>
          <li>otestoval funkčné používateľské rozhranie,</li>
          <li>vyhodnotil zistené problémy a ich odstránenie.</li>
        </Ul>
        <Text>
          <ExtLink href="https://www.slov-lex.sk/ezbierky/pravne-predpisy/SK/ZZ/2021/547/" icon>
            Vyhláška č. 547/2021 Z. z.
          </ExtLink>
        </Text>
      </>
    ),
  },
  {
    id: 'princip-3',
    title: 'Vyhláška č. 401/2023 Z. z. o riadení projektov a zmenových požiadaviek v prevádzke ITVS',
    shortLabel: 'Digitalizáciou zjednodušujte procesy',
    content: (
      <>
        <H3>Čo upravuje</H3>
        <Text>
          Vyhláška určuje spôsob riadenia projektov informačných technológií verejnej správy
          a povinné projektové výstupy.
        </Text>
        <Text>
          Z pohľadu UX prepája používateľský výskum a testovanie s projektovým riadením.
          Medzi projektové aktivity a výstupy zaraďuje najmä:
        </Text>
        <Ul>
          <li>používateľský prieskum,</li>
          <li>definovanie požiadaviek koncových používateľov,</li>
          <li>detailný návrh riešenia,</li>
          <li>iteratívne vytváranie prototypu,</li>
          <li>používateľské testy funkčného používateľského rozhrania,</li>
          <li>funkčné, integračné a výkonové testovanie.</li>
        </Ul>
        <Text>Vyhláška výslovne odkazuje na postupy podľa vyhlášky č. 547/2021 Z. z.</Text>

        <H3>Čo to znamená v praxi</H3>
        <Text>
          UX nie je samostatná aktivita vykonaná až pred spustením služby. Musí byť súčasťou:
        </Text>
        <Ul>
          <li>prípravnej fázy,</li>
          <li>analýzy a dizajnu,</li>
          <li>implementácie,</li>
          <li>testovania,</li>
          <li>akceptácie výsledku projektu.</li>
        </Ul>
        <Text>
          <ExtLink href="https://www.slov-lex.sk/ezbierky/pravne-predpisy/SK/ZZ/2023/401/" icon>
            Vyhláška č. 401/2023 Z. z.
          </ExtLink>
        </Text>
      </>
    ),
  },
  {
    id: 'princip-4',
    title: 'Zákon č. 95/2019 Z. z. o informačných technológiách vo verejnej správe',
    shortLabel: 'Chráňte súkromie a bezpečnosť od prvého návrhu',
    content: (
      <>
        <H3>Čo upravuje</H3>
        <Text>
          Zákon tvorí základný právny rámec pre informačné technológie verejnej správy. Upravuje:
        </Text>
        <Ul>
          <li>správu a riadenie IT verejnej správy,</li>
          <li>povinnosť dodržiavať štandardy,</li>
          <li>riadenie projektov,</li>
          <li>prevádzku a bezpečnosť informačných systémov,</li>
          <li>dohľad nad dodržiavaním povinností.</li>
        </Ul>
        <Text>
          Na jeho základe boli vydané aj vyhlášky č. 78/2020 Z. z., č. 401/2023 Z. z.
          a č. 547/2021 Z. z. Zákon bol naposledy významnejšie novelizovaný aj zákonom
          č. 67/2026 Z. z.
        </Text>

        <H3>Čo to znamená v praxi</H3>
        <Text>
          Orgány verejnej správy nemajú štandardy, prístupnosť alebo povinné projektové postupy
          považovať iba za odporúčania. Ide o povinnosti nadväzujúce na zákon o ITVS.
        </Text>
        <Text>
          <ExtLink href="https://www.slov-lex.sk/ezbierky/pravne-predpisy/SK/ZZ/2019/95/" icon>
            Zákon č. 95/2019 Z. z.
          </ExtLink>
        </Text>
      </>
    ),
  },
];

export default legislativeData;
