// Long-form guides for search and AI answers. English and German, one object per guide.
// Write calmly and factually: say who found what, link the source, and never present Ingred's rating as a
// regulator's verdict. "Best avoided", "worth watching", "considered safe" are Ingred's words; keep them.
// Review the facts when a source changes, then bump `reviewed`.

export const reviewed = '2026-12-19';

const src = {
  efsaAmaranth: 'https://www.efsa.europa.eu/en/press/news/100726',
  fdaRed3: 'https://www.fda.gov/industry/color-additives/fdc-red-no-3',
  euTio2: 'https://eur-lex.europa.eu/eli/reg/2022/63/oj/eng',
  efsaNitrite: 'https://www.efsa.europa.eu/en/press/news/170615',
  euNitrite2023: 'https://eur-lex.europa.eu/eli/reg/2023/2108/oj/eng',
  ukNitrite: 'https://www.gov.uk/government/publications/nitrates-and-nitrites-the-science-explained/nitrates-and-nitrites-the-science-explained',
  efsaBha: 'https://www.efsa.europa.eu/en/efsajournal/pub/2392',
  efsaBht: 'https://www.efsa.europa.eu/en/efsajournal/pub/2588',
  bfrCyclamate: 'https://www.bfr.bund.de/cm/343/suessstoff_cyclamat_in_lebensmitteln__.pdf',
  euReevaluation: 'https://food.ec.europa.eu/food-safety/food-improvement-agents/additives/re-evaluation_en',
  euAdditivesLaw: 'https://eur-lex.europa.eu/eli/reg/2008/1333/oj/eng',
  efsaAdditives: 'https://www.efsa.europa.eu/en/topics/topic/food-additives',
  fsaENumbers: 'https://www.food.gov.uk/business-guidance/approved-additives-and-e-numbers',
};

const e = (code, lang) => lang === 'de' ? `/de/e-nummern/${code}/` : `/e-numbers/${code}/`;
const code = (c, lang) => `<a href="${e(c.toLowerCase(), lang)}"><strong>${c}</strong></a>`;

export const guides = [
  {
    key: 'avoid',
    en: {
      slug: 'e-numbers-to-avoid',
      title: 'E-numbers to avoid? 10 additives and what the evidence says',
      description: '10 additives people ask about most, where you’ll find them and what EFSA, the WHO cancer agency and the US FDA have said about each one.',
      kicker: 'Guide',
      h1: 'E-numbers to avoid',
      sub: '10 additives and what the evidence says',
      intro: 'Most E-numbers are well studied and considered safe in the amounts people normally eat. A small group is different: regulators have restricted them, removed them or are still looking at them. This guide covers ten of them: what each one is, where you’re likely to see it and what the authorities say.',
      body: (l) => `
      <h2>How Ingred rates them</h2>
      <p>Ingred’s ratings follow official decisions. “Best avoided” is only for additives that a food authority has banned, withdrawn or advised against. On this page that is titanium dioxide (E171). “Worth watching” means the EU allows the additive, but there is a published concern or warning. That applies to eight of the others. BHA (E320) is rated “considered safe”, because EFSA found typical intakes below the acceptable amount. The <a href="/e-numbers-to-avoid/">full list of banned and withdrawn E-numbers</a> names the authority behind each one.</p>

      <h2>Colours</h2>
      <h3>${code('E123', l)} Amaranth</h3>
      <p>A synthetic red azo dye. In the EU it is only allowed in a few products, such as aperitif wines and fish roe. It has not been permitted in US food since 1976. When EFSA re-evaluated it in 2010, it lowered the acceptable daily intake (ADI) to 0.15 mg per kg of body weight, well below earlier values.</p>
      <h3>${code('E127', l)} Erythrosine</h3>
      <p>A red dye that contains iodine. In the EU it is limited to cocktail and candied cherries. In January 2025 the US FDA revoked its use in food because high doses caused tumours in male rats; US manufacturers must remove it by 15 January 2027. The FDA notes that this effect works through a hormonal mechanism specific to male rats.</p>
      <h3>${code('E171', l)} Titanium dioxide</h3>
      <p>A white pigment once common in sweets, chewing gum and icing. The EU stopped allowing it in food in 2022, after EFSA concluded in 2021 that a concern about damage to genetic material (genotoxicity) could not be ruled out. It is still allowed in some other countries, so imported sweets may still list it.</p>

      <h2>Preservatives in cured meat</h2>
      <h3>${code('E249', l)} and ${code('E250', l)} Potassium and sodium nitrite</h3>
      <p>Nitrites keep ham, bacon and sausages pink and protect against the bacteria that cause botulism. The concern is that nitrite can form nitrosamines, some of which raise cancer risk, especially when cured meat is fried at high heat. IARC classes processed meat as carcinogenic to humans (bowel cancer). EFSA concluded in 2017 that nitrites added at permitted levels are safe, but that total intake from all sources can be too high for some children. The EU lowered the maximum amounts allowed in meat; the new limits apply from 9 October 2025. Our <a href="${l === 'de' ? '/de/ratgeber/nitritpoekelsalz-e250/' : '/guides/nitrite-in-cured-meat/'}">nitrite guide</a> goes into more detail.</p>
      <h3>${code('E251', l)} and ${code('E252', l)} Sodium and potassium nitrate</h3>
      <p>Nitrates are used in some cured meats and cheeses and are slowly turned into nitrite. Most of the nitrate people eat actually comes from vegetables, which is not a reason to eat fewer vegetables. Ingred rates the additive “worth watching” because of EFSA’s 2017 assessment.</p>

      <h2>Antioxidants</h2>
      <h3>${code('E320', l)} BHA</h3>
      <p>Butylated hydroxyanisole keeps fats from going rancid in some snacks, chewing gum and fats for frying. IARC lists it as possibly carcinogenic to humans, based on stomach tumours in rodents. EFSA set an ADI of 1 mg per kg of body weight in 2011 and found typical intakes below it.</p>
      <h3>${code('E321', l)} BHT</h3>
      <p>Butylated hydroxytoluene is a related antioxidant used in fats, oils and chewing gum. The evidence is mixed. EFSA set an ADI of 0.25 mg per kg in 2012 and found that adults stay below it, but children who eat a lot of foods containing it can exceed it in some countries.</p>

      <h2>Sweeteners</h2>
      <h3>${code('E952', l)} Cyclamate</h3>
      <p>A sweetener used in some soft drinks and table-top sweeteners. The US banned it in 1969 after a rat study linked it to bladder tumours; later studies did not confirm this, but the ban remains. The EU allows it with an ADI of 7 mg per kg. Germany’s risk assessment agency (BfR) has warned that people, especially younger people, who drink a lot of cyclamate-sweetened drinks can go over that amount.</p>

      <h2>How to spot them on a label</h2>
      <p>Additives are listed by their job and then by name or E-number, for example “Preservative: E250” or “Preservative: sodium nitrite”. In cured meat, look for “curing salt” (in German, “Nitritpökelsalz”). The quickest way is to scan the barcode with Ingred, which marks every additive and its rating.</p>

      <h2>Keep it in proportion</h2>
      <p>ADIs are set with large safety margins, usually 100 times below the lowest level that had an effect in studies. One product with one of these additives is not a reason to worry. The list is most useful for things you eat often: if your daily ham, soft drink or chewing gum contains one of them, switching to a version without it is an easy change.</p>`,
      faq: [
        ['Are E-numbers bad for you?', 'Not as a group. An E-number simply means an additive is authorised in the EU, and many are harmless or even natural, such as E300 (vitamin C) or E330 (citric acid). A small number, like the ten on this page, are restricted or still debated.'],
        ['Which E-numbers are banned in the EU?', 'The most recent example is titanium dioxide (E171), which the EU stopped allowing in food in 2022. Authorisations can also be withdrawn or narrowed after EFSA re-evaluates an additive.'],
        ['Is nitrite-free ham better?', 'Not always. Many “nitrite-free” products use vegetable extracts such as celery powder, which are natural sources of nitrate and nitrite, so the finished product can still contain nitrite.'],
      ],
      sources: [
        ['EFSA: amaranth (E123) re-evaluation, 2010', src.efsaAmaranth],
        ['US FDA: FD&C Red No. 3 (erythrosine)', src.fdaRed3],
        ['EU Regulation 2022/63 on titanium dioxide (E171)', src.euTio2],
        ['EFSA: nitrites and nitrates added to food, 2017', src.efsaNitrite],
        ['EU Regulation 2023/2108 lowering nitrite and nitrate limits', src.euNitrite2023],
        ['UK government: nitrates and nitrites, the science explained', src.ukNitrite],
        ['EFSA: BHA (E320) re-evaluation, 2011', src.efsaBha],
        ['EFSA: BHT (E321) re-evaluation, 2012', src.efsaBht],
        ['BfR: cyclamate in food (German)', src.bfrCyclamate],
      ],
    },
    de: {
      slug: 'e-nummern-meiden',
      title: 'Welche E-Nummern meiden? 10 Zusatzstoffe und was die Behörden sagen',
      description: '10 Zusatzstoffe, nach denen oft gefragt wird: wo sie vorkommen und was EFSA, die Krebsforschungsagentur der WHO und die US-Behörde FDA dazu sagen.',
      kicker: 'Ratgeber',
      h1: 'Welche E-Nummern meiden?',
      sub: '10 Zusatzstoffe und was die Behörden sagen',
      intro: 'Die meisten E-Nummern sind gut untersucht und gelten in üblichen Mengen als unbedenklich. Eine kleine Gruppe ist anders: Behörden haben sie eingeschränkt, verboten oder prüfen sie noch. Hier geht es um zehn davon: was jeder Stoff ist, wo er dir begegnet und was die Behörden dazu sagen.',
      body: (l) => `
      <h2>So bewertet Ingred sie</h2>
      <p>Die Bewertungen in Ingred folgen offiziellen Entscheidungen. „Am besten meiden“ steht nur bei Stoffen, die eine Lebensmittelbehörde verboten oder zurückgezogen hat oder von denen sie abrät. Auf dieser Seite ist das Titandioxid (E171). „Im Blick behalten“ heißt: Der Stoff ist in der EU erlaubt, aber es gibt ein veröffentlichtes Bedenken oder einen Warnhinweis. Das gilt für acht der anderen. BHA (E320) ist „als sicher eingestuft“, weil die EFSA übliche Aufnahmen unter der erlaubten Menge fand. Die <a href="/e-numbers-to-avoid/">vollständige Liste verbotener und zurückgezogener E-Nummern</a> (englisch) nennt zu jedem Stoff die Behörde.</p>

      <h2>Farbstoffe</h2>
      <h3>${code('E123', l)} Amaranth</h3>
      <p>Ein synthetischer roter Azofarbstoff. In der EU ist er nur in wenigen Produkten erlaubt, etwa in Aperitifweinen und Fischrogen. In den USA ist er seit 1976 nicht mehr in Lebensmitteln zugelassen. Bei der Neubewertung 2010 senkte die EFSA die erlaubte Tagesdosis (ADI) auf 0,15 mg pro kg Körpergewicht, deutlich unter frühere Werte.</p>
      <h3>${code('E127', l)} Erythrosin</h3>
      <p>Ein jodhaltiger roter Farbstoff. In der EU ist er auf Cocktail- und kandierte Kirschen beschränkt. Im Januar 2025 hat die US-Behörde FDA ihn für Lebensmittel widerrufen, weil hohe Dosen bei männlichen Ratten Tumore auslösten; Hersteller müssen ihn bis 15. Januar 2027 ersetzen. Die FDA weist darauf hin, dass dieser Effekt über einen Hormonmechanismus läuft, der nur bei männlichen Ratten vorkommt.</p>
      <h3>${code('E171', l)} Titandioxid</h3>
      <p>Ein weißes Pigment, früher häufig in Süßigkeiten, Kaugummi und Zuckerguss. Seit 2022 ist es in der EU in Lebensmitteln nicht mehr erlaubt, nachdem die EFSA 2021 eine Schädigung des Erbguts (Genotoxizität) nicht ausschließen konnte. In manchen anderen Ländern ist es weiter zugelassen, daher kann es auf importierten Süßigkeiten noch stehen.</p>

      <h2>Konservierungsstoffe in Wurst und Schinken</h2>
      <h3>${code('E249', l)} und ${code('E250', l)} Kalium- und Natriumnitrit</h3>
      <p>Nitrit hält Schinken, Speck und Würstchen rosa und schützt vor den Bakterien, die Botulismus auslösen. Die Sorge: Aus Nitrit können Nitrosamine entstehen, von denen einige das Krebsrisiko erhöhen, besonders wenn Gepökeltes stark erhitzt wird. Die IARC stuft verarbeitetes Fleisch als krebserregend für den Menschen ein (Darmkrebs). Die EFSA kam 2017 zu dem Schluss, dass Nitrit in den erlaubten Mengen sicher ist, die Gesamtaufnahme aus allen Quellen bei manchen Kindern aber zu hoch sein kann. Die EU hat die Höchstmengen für Fleisch gesenkt; die neuen Grenzwerte gelten seit 9. Oktober 2025. Mehr dazu im <a href="/de/ratgeber/nitritpoekelsalz-e250/">Ratgeber zu Nitritpökelsalz</a>.</p>
      <h3>${code('E251', l)} und ${code('E252', l)} Natrium- und Kaliumnitrat</h3>
      <p>Nitrat steckt in manchen Rohpökelwaren und Käsesorten und wird langsam zu Nitrit umgewandelt. Das meiste Nitrat, das wir essen, stammt übrigens aus Gemüse, und das ist kein Grund, weniger Gemüse zu essen. Ingred bewertet den Zusatzstoff wegen der EFSA-Einschätzung von 2017 mit „im Blick behalten“.</p>

      <h2>Antioxidationsmittel</h2>
      <h3>${code('E320', l)} BHA</h3>
      <p>Butylhydroxyanisol verhindert, dass Fett ranzig wird, etwa in manchen Snacks, Kaugummis und Frittierfetten. Die IARC stuft es als möglicherweise krebserregend ein, gestützt auf Magentumore bei Nagetieren. Die EFSA legte 2011 einen ADI von 1 mg pro kg Körpergewicht fest und fand übliche Aufnahmen darunter.</p>
      <h3>${code('E321', l)} BHT</h3>
      <p>Butylhydroxytoluol ist ein verwandtes Antioxidationsmittel in Fetten, Ölen und Kaugummi. Die Studienlage ist gemischt. Die EFSA legte 2012 einen ADI von 0,25 mg pro kg fest: Erwachsene bleiben darunter, Kinder mit hohem Verzehr können ihn in einigen Ländern überschreiten.</p>

      <h2>Süßungsmittel</h2>
      <h3>${code('E952', l)} Cyclamat</h3>
      <p>Ein Süßstoff in manchen Erfrischungsgetränken und Tafelsüßen. Die USA haben ihn 1969 verboten, nachdem eine Rattenstudie ihn mit Blasentumoren in Verbindung brachte; spätere Studien bestätigten das nicht, das Verbot gilt aber weiter. In der EU ist er mit einem ADI von 7 mg pro kg erlaubt. Das BfR hat gewarnt, dass vor allem junge Menschen, die viele mit Cyclamat gesüßte Getränke trinken, diese Menge überschreiten können.</p>

      <h2>So erkennst du sie auf dem Etikett</h2>
      <p>Zusatzstoffe stehen mit ihrer Funktion und dann mit Namen oder E-Nummer in der Zutatenliste, zum Beispiel „Konservierungsstoff: E250“ oder „Konservierungsstoff: Natriumnitrit“. Bei Wurst steht oft „Nitritpökelsalz“. Am schnellsten geht es, wenn du den Barcode mit Ingred scannst: Die App markiert jeden Zusatzstoff mit seiner Bewertung.</p>

      <h2>Mit Augenmaß</h2>
      <p>ADI-Werte haben große Sicherheitsabstände, meist das Hundertfache unter der niedrigsten Menge, die in Studien eine Wirkung zeigte. Ein einzelnes Produkt mit einem dieser Stoffe ist kein Grund zur Sorge. Die Liste hilft vor allem bei Dingen, die du oft isst: Wenn dein täglicher Schinken, dein Softdrink oder dein Kaugummi einen davon enthält, ist ein Wechsel zu einer Variante ohne ihn eine einfache Änderung.</p>`,
      faq: [
        ['Sind E-Nummern ungesund?', 'Nicht pauschal. Eine E-Nummer bedeutet nur, dass ein Zusatzstoff in der EU zugelassen ist, und viele sind harmlos oder sogar natürlich, etwa E300 (Vitamin C) oder E330 (Citronensäure). Nur wenige, wie die zehn auf dieser Seite, sind eingeschränkt oder umstritten.'],
        ['Welche E-Nummern sind in der EU verboten?', 'Das jüngste Beispiel ist Titandioxid (E171), das seit 2022 nicht mehr in Lebensmitteln erlaubt ist. Zulassungen können auch eingeschränkt oder widerrufen werden, wenn die EFSA einen Stoff neu bewertet.'],
        ['Ist Schinken ohne Nitritpökelsalz besser?', 'Nicht unbedingt. Viele Produkte „ohne Nitritpökelsalz“ verwenden Gemüseextrakte wie Selleriepulver, die von Natur aus Nitrat und Nitrit enthalten. Das fertige Produkt kann also trotzdem Nitrit enthalten.'],
      ],
      sources: [
        ['EFSA: Neubewertung von Amaranth (E123), 2010 (englisch)', src.efsaAmaranth],
        ['US-FDA: FD&C Red No. 3, Erythrosin (englisch)', src.fdaRed3],
        ['EU-Verordnung 2022/63 zu Titandioxid (E171)', src.euTio2],
        ['EFSA: Nitrit und Nitrat als Zusatzstoffe, 2017 (englisch)', src.efsaNitrite],
        ['EU-Verordnung 2023/2108: niedrigere Höchstmengen für Nitrit und Nitrat', src.euNitrite2023],
        ['Britische Regierung: Nitrat und Nitrit erklärt (englisch)', src.ukNitrite],
        ['EFSA: Neubewertung von BHA (E320), 2011 (englisch)', src.efsaBha],
        ['EFSA: Neubewertung von BHT (E321), 2012 (englisch)', src.efsaBht],
        ['BfR: Süßstoff Cyclamat in Lebensmitteln', src.bfrCyclamate],
      ],
    },
  },
  {
    key: 'what',
    en: {
      slug: 'what-are-e-numbers',
      title: 'What are E-numbers? How food additives are approved and labelled',
      description: 'What the E in E-numbers means, how the EU approves food additives, what the code ranges stand for and how to read them on an ingredient list.',
      kicker: 'Guide',
      h1: 'What are E-numbers?',
      sub: 'How food additives are approved and labelled',
      intro: 'An E-number is a code for a food additive that is authorised in the European Union. The “E” stands for Europe. The code lets the same additive be recognised on labels in every EU language: E330 is citric acid whether the packet is from Spain or Sweden.',
      body: (l) => `
      <h2>How an additive gets an E-number</h2>
      <p>Before an additive can be used in the EU, the European Food Safety Authority (EFSA) assesses its safety. Where it can, EFSA sets an acceptable daily intake (ADI): the amount a person could eat every day for a lifetime without appreciable risk. ADIs usually include a safety margin of 100 below the lowest dose that had any effect in studies. The European Commission and the member states then decide whether to authorise it, in which foods and up to what amount. All approved additives and their conditions of use are listed in Regulation (EC) No 1333/2008.</p>
      <p>Approval is not permanent. All additives authorised before 2009 are being re-evaluated by EFSA. By September 2026, EFSA had published opinions covering 245 of them, with about 70 still to go. Re-evaluations have led to lower limits, as with amaranth (E123), and to withdrawals, as with titanium dioxide (E171) in 2022.</p>

      <h2>What the numbers mean</h2>
      <ul class="guide-list guide-ranges">
        <li><strong>E100–E199</strong> Colours</li>
        <li><strong>E200–E299</strong> Preservatives</li>
        <li><strong>E300–E399</strong> Antioxidants and acidity regulators</li>
        <li><strong>E400–E499</strong> Thickeners, stabilisers and emulsifiers</li>
        <li><strong>E500–E599</strong> Acidity regulators and anti-caking agents</li>
        <li><strong>E600–E699</strong> Flavour enhancers</li>
        <li><strong>E900–E999</strong> Glazing agents, sweeteners and packaging gases</li>
        <li><strong>E1000 and above</strong> Other additives, such as modified starches</li>
      </ul>
      <p>The ranges are a rough guide, not a strict rule; some additives sit outside the range of their main job.</p>

      <h2>Natural or synthetic?</h2>
      <p>Many E-numbers are substances found in nature: E300 is vitamin C, E160a is carotene (the orange in carrots), E948 is oxygen. Others are made in a lab. Neither tells you much about safety on its own. What matters is how well the additive has been studied and how much of it you eat.</p>

      <h2>How additives appear on a label</h2>
      <p>EU rules require each additive to be listed with its function, followed by its name or its E-number, for example “Emulsifier: E322” or “Emulsifier: lecithins”. Six colours (E102, E104, E110, E122, E124 and E129) must also carry the warning “may have an adverse effect on activity and attention in children”.</p>
      <p>Outside the EU, labels often use the name only. Many countries use the international INS numbering, which matches E-numbers without the “E”. In the US, additives are listed by name.</p>

      <h2>Which ones are worth watching?</h2>
      <p>Most E-numbers are considered safe at normal intakes. Ingred rates additives as “considered safe”, “worth watching” or “best avoided” and explains why. Ten additives that are often discussed are in our guide <a href="${l === 'de' ? '/de/ratgeber/e-nummern-meiden/' : '/guides/e-numbers-to-avoid/'}">E-numbers to avoid</a>, and every code is explained in the <a href="${l === 'de' ? '/de/e-nummern/' : '/e-numbers/'}">E-number library</a>.</p>`,
      faq: [
        ['What does the E in E-number stand for?', 'Europe. An E-number means the additive is authorised for use in food in the European Union.'],
        ['Does “no E-numbers” on a label mean no additives?', 'No. A manufacturer can write the additive’s full name instead of its number, for example “citric acid” instead of E330. It is the same substance.'],
        ['Are E-numbers safe?', 'Each one has been assessed for safety before approval, and older ones are being re-evaluated by EFSA. Most are considered safe at normal intakes, but a few are restricted or still debated.'],
      ],
      sources: [
        ['EU Regulation (EC) No 1333/2008 on food additives', src.euAdditivesLaw],
        ['EFSA: food additives', src.efsaAdditives],
        ['European Commission: re-evaluation of food additives', src.euReevaluation],
        ['UK Food Standards Agency: approved additives and E-numbers', src.fsaENumbers],
      ],
    },
    de: {
      slug: 'was-sind-e-nummern',
      title: 'Was sind E-Nummern? So werden Zusatzstoffe zugelassen und gekennzeichnet',
      description: 'Wofür das E in E-Nummern steht, wie die EU Zusatzstoffe zulässt, was die Nummernbereiche bedeuten und wie du sie in der Zutatenliste liest.',
      kicker: 'Ratgeber',
      h1: 'Was sind E-Nummern?',
      sub: 'So werden Zusatzstoffe zugelassen und gekennzeichnet',
      intro: 'Eine E-Nummer ist ein Code für einen Lebensmittelzusatzstoff, der in der Europäischen Union zugelassen ist. Das „E“ steht für Europa. Mit dem Code ist derselbe Stoff auf Etiketten in jeder EU-Sprache erkennbar: E330 ist Citronensäure, egal ob die Packung aus Spanien oder Schweden kommt.',
      body: (l) => `
      <h2>Wie ein Zusatzstoff eine E-Nummer bekommt</h2>
      <p>Bevor ein Zusatzstoff in der EU verwendet werden darf, prüft die Europäische Behörde für Lebensmittelsicherheit (EFSA) seine Sicherheit. Wo möglich, legt sie eine erlaubte Tagesdosis (ADI) fest: die Menge, die ein Mensch ein Leben lang täglich essen könnte, ohne dass ein nennenswertes Risiko entsteht. Meist liegt der ADI um das Hundertfache unter der niedrigsten Dosis, die in Studien eine Wirkung zeigte. Danach entscheiden die EU-Kommission und die Mitgliedstaaten, ob der Stoff zugelassen wird, in welchen Lebensmitteln und in welcher Höchstmenge. Alle zugelassenen Zusatzstoffe stehen in der Verordnung (EG) Nr. 1333/2008.</p>
      <p>Eine Zulassung gilt nicht für immer. Alle Zusatzstoffe, die vor 2009 zugelassen wurden, prüft die EFSA neu. Bis September 2026 hatte sie Gutachten zu 245 davon veröffentlicht, rund 70 standen noch aus. Neubewertungen führten zu niedrigeren Grenzwerten, etwa bei Amaranth (E123), und zu Verboten, etwa bei Titandioxid (E171) im Jahr 2022.</p>

      <h2>Was die Nummern bedeuten</h2>
      <ul class="guide-list guide-ranges">
        <li><strong>E100–E199</strong> Farbstoffe</li>
        <li><strong>E200–E299</strong> Konservierungsstoffe</li>
        <li><strong>E300–E399</strong> Antioxidationsmittel und Säureregulatoren</li>
        <li><strong>E400–E499</strong> Verdickungsmittel, Stabilisatoren und Emulgatoren</li>
        <li><strong>E500–E599</strong> Säureregulatoren und Trennmittel</li>
        <li><strong>E600–E699</strong> Geschmacksverstärker</li>
        <li><strong>E900–E999</strong> Überzugsmittel, Süßungsmittel und Packgase</li>
        <li><strong>ab E1000</strong> Weitere Zusatzstoffe, etwa modifizierte Stärken</li>
      </ul>
      <p>Die Bereiche sind eine grobe Orientierung, keine feste Regel; manche Stoffe liegen außerhalb des Bereichs ihrer Hauptaufgabe.</p>

      <h2>Natürlich oder künstlich?</h2>
      <p>Viele E-Nummern sind Stoffe aus der Natur: E300 ist Vitamin C, E160a ist Carotin (das Orange in Karotten), E948 ist Sauerstoff. Andere werden im Labor hergestellt. Beides sagt allein wenig über die Sicherheit. Entscheidend ist, wie gut ein Stoff untersucht ist und wie viel du davon isst.</p>

      <h2>So stehen Zusatzstoffe auf dem Etikett</h2>
      <p>Nach EU-Recht steht jeder Zusatzstoff mit seiner Funktion und dann mit Namen oder E-Nummer in der Zutatenliste, zum Beispiel „Emulgator: E322“ oder „Emulgator: Lecithine“. Sechs Farbstoffe (E102, E104, E110, E122, E124 und E129) brauchen zusätzlich den Hinweis „Kann Aktivität und Aufmerksamkeit bei Kindern beeinträchtigen“.</p>
      <p>Außerhalb der EU steht oft nur der Name. Viele Länder nutzen die internationalen INS-Nummern, die den E-Nummern ohne „E“ entsprechen. In den USA werden Zusatzstoffe mit Namen angegeben.</p>

      <h2>Auf welche lohnt es sich zu achten?</h2>
      <p>Die meisten E-Nummern gelten in üblichen Mengen als unbedenklich. Ingred bewertet Zusatzstoffe mit „als sicher eingestuft“, „im Blick behalten“ oder „am besten meiden“ und erklärt, warum. Zehn oft diskutierte Stoffe stehen im Ratgeber <a href="/de/ratgeber/e-nummern-meiden/">Welche E-Nummern meiden?</a>, und jede Nummer ist in der <a href="/de/e-nummern/">E-Nummern-Liste</a> erklärt.</p>`,
      faq: [
        ['Wofür steht das E in E-Nummer?', 'Für Europa. Eine E-Nummer bedeutet, dass der Zusatzstoff in der Europäischen Union für Lebensmittel zugelassen ist.'],
        ['Heißt „ohne E-Nummern“, dass keine Zusatzstoffe drin sind?', 'Nein. Hersteller dürfen statt der Nummer den vollen Namen schreiben, zum Beispiel „Citronensäure“ statt E330. Es ist derselbe Stoff.'],
        ['Sind E-Nummern sicher?', 'Jeder Stoff wurde vor der Zulassung auf Sicherheit geprüft, ältere werden von der EFSA neu bewertet. Die meisten gelten in üblichen Mengen als unbedenklich, einige wenige sind eingeschränkt oder umstritten.'],
      ],
      sources: [
        ['Verordnung (EG) Nr. 1333/2008 über Lebensmittelzusatzstoffe', src.euAdditivesLaw],
        ['EFSA: Lebensmittelzusatzstoffe (englisch)', src.efsaAdditives],
        ['EU-Kommission: Neubewertung von Zusatzstoffen (englisch)', src.euReevaluation],
        ['Britische Lebensmittelbehörde FSA: zugelassene Zusatzstoffe (englisch)', src.fsaENumbers],
      ],
    },
  },
  {
    key: 'nitrite',
    en: {
      slug: 'nitrite-in-cured-meat',
      title: 'Nitrite in ham and sausages (E249–E252): what it does and how to eat less',
      description: 'Why nitrite and nitrate (E249–E252) are added to cured meat, what the concern about nitrosamines is, what changed in EU rules in 2025 and simple ways to eat less.',
      kicker: 'Guide',
      h1: 'Nitrite in ham and sausages',
      sub: 'E249–E252: what it does and how to eat less',
      intro: 'Nitrite and nitrate are the preservatives that make ham pink and salami safe to keep. They are also why so many cured meats show a “worth watching” additive when you scan them in Ingred. Here is what they do, what the concern is and how to cut down without giving up the foods you like.',
      body: (l) => `
      <h2>Why nitrite is added</h2>
      <p>Four additives are involved: potassium nitrite (${code('E249', l)}), sodium nitrite (${code('E250', l)}), sodium nitrate (${code('E251', l)}) and potassium nitrate (${code('E252', l)}). Nitrite protects cured meat against <em>Clostridium botulinum</em>, the bacterium behind botulism. It also gives ham, bacon and sausages their pink colour and cured flavour. Nitrate works more slowly: it is turned into nitrite during curing.</p>

      <h2>What the concern is</h2>
      <p>Nitrite can react with substances in meat to form nitrosamines, some of which increase the risk of cancer. This can happen in the stomach and when cured meat is cooked at high heat, for example fried bacon. The WHO’s cancer agency (IARC) classes processed meat as carcinogenic to humans, based on bowel cancer, and ingested nitrite as probably carcinogenic under conditions that lead to nitrosamines.</p>
      <p>EFSA looked at nitrite and nitrate as additives in 2017. It concluded that the amounts allowed are safe, but that some children who eat a lot can slightly exceed the safe level from additives alone, and that total intake from all sources can be too high for some people.</p>

      <h2>What changed in 2025</h2>
      <p>The EU lowered the maximum amounts of nitrite and nitrate that may be added to meat and fish products. The new limits apply from 9 October 2025. Products made before that date may be sold until their use-by date.</p>

      <h2>What about vegetables?</h2>
      <p>Most of the nitrate people eat comes from vegetables such as spinach, lettuce and beetroot. That is not a reason to eat fewer vegetables: the concern centres on processed meat, and vegetables bring many benefits of their own.</p>

      <h2>How to spot it</h2>
      <p>Look for “Preservative: E250” or “sodium nitrite” in the ingredients, or “curing salt”, which is salt mixed with nitrite (in German, “Nitritpökelsalz”). Products sold as “without nitrite” often use celery powder or other vegetable extracts, which also supply nitrate and nitrite.</p>

      <h2>Simple ways to eat less</h2>
      <ul class="guide-list guide-tips">
        <li>Treat ham, bacon, salami and sausages as an occasional food rather than a daily one. UK advice is to eat no more than 70 g of red and processed meat a day; a slice of ham is about 23 g.</li>
        <li>Swap some cold cuts for fresh roast chicken, egg, hummus or cheese on bread.</li>
        <li>Avoid charring or burning cured meat; cook bacon gently rather than very crisp.</li>
        <li>Compare labels: the same product type can be made with or without added nitrite.</li>
      </ul>`,
      faq: [
        ['Is E250 banned in the EU?', 'No. Sodium nitrite is allowed in meat and some fish and cheese products, within maximum amounts that the EU lowered in 2025.'],
        ['Is nitrite-free bacon safe?', 'It can still contain nitrite if it is made with celery powder or other vegetable extracts. Read the ingredient list rather than relying on the front of the pack.'],
        ['What is curing salt?', 'Curing salt is table salt mixed with a small amount of sodium nitrite (E250). In German it is called Nitritpökelsalz.'],
      ],
      sources: [
        ['EFSA: nitrites and nitrates added to food, 2017', src.efsaNitrite],
        ['EU Regulation 2023/2108 lowering nitrite and nitrate limits', src.euNitrite2023],
        ['UK government: nitrates and nitrites, the science explained', src.ukNitrite],
      ],
    },
    de: {
      slug: 'nitritpoekelsalz-e250',
      title: 'Nitritpökelsalz und E250 in Wurst und Schinken: was es macht und wie du weniger isst',
      description: 'Warum Nitrit und Nitrat (E249–E252) in Wurst und Schinken stecken, was die Sorge um Nitrosamine ist, was sich 2025 bei den EU-Grenzwerten geändert hat und wie du weniger davon isst.',
      kicker: 'Ratgeber',
      h1: 'Nitritpökelsalz und E250',
      sub: 'Was es in Wurst und Schinken macht und wie du weniger isst',
      intro: 'Nitrit und Nitrat sind die Konservierungsstoffe, die Schinken rosa und Salami haltbar machen. Sie sind auch der Grund, warum beim Scannen von Wurst und Schinken in Ingred so oft ein Zusatzstoff mit „im Blick behalten“ auftaucht. Hier steht, was sie tun, was die Sorge ist und wie du weniger davon isst, ohne auf alles zu verzichten.',
      body: (l) => `
      <h2>Warum Nitrit zugesetzt wird</h2>
      <p>Es geht um vier Zusatzstoffe: Kaliumnitrit (${code('E249', l)}), Natriumnitrit (${code('E250', l)}), Natriumnitrat (${code('E251', l)}) und Kaliumnitrat (${code('E252', l)}). Nitrit schützt Gepökeltes vor <em>Clostridium botulinum</em>, dem Bakterium, das Botulismus auslöst. Außerdem sorgt es für die rosa Farbe und den typischen Pökelgeschmack von Schinken, Speck und Würstchen. Nitrat wirkt langsamer: Es wird beim Pökeln zu Nitrit umgewandelt. Nitritpökelsalz ist Kochsalz mit einem kleinen Anteil Natriumnitrit.</p>

      <h2>Was die Sorge ist</h2>
      <p>Nitrit kann mit Stoffen im Fleisch zu Nitrosaminen reagieren, von denen einige das Krebsrisiko erhöhen. Das passiert im Magen und beim starken Erhitzen von Gepökeltem, etwa bei gebratenem Speck. Die Krebsforschungsagentur der WHO (IARC) stuft verarbeitetes Fleisch als krebserregend für den Menschen ein (Darmkrebs) und aufgenommenes Nitrit als wahrscheinlich krebserregend, wenn dabei Nitrosamine entstehen.</p>
      <p>Die EFSA hat Nitrit und Nitrat als Zusatzstoffe 2017 bewertet. Ihr Ergebnis: Die erlaubten Mengen sind sicher, aber Kinder mit hohem Verzehr können den sicheren Wert schon durch Zusatzstoffe leicht überschreiten, und die Gesamtaufnahme aus allen Quellen kann bei manchen Menschen zu hoch sein.</p>

      <h2>Was sich 2025 geändert hat</h2>
      <p>Die EU hat die Höchstmengen für Nitrit und Nitrat in Fleisch- und Fischprodukten gesenkt. Die neuen Grenzwerte gelten seit 9. Oktober 2025. Produkte, die vorher hergestellt wurden, dürfen bis zum Verbrauchsdatum verkauft werden.</p>

      <h2>Und Gemüse?</h2>
      <p>Das meiste Nitrat, das wir essen, stammt aus Gemüse wie Spinat, Salat und Roter Bete. Das ist kein Grund, weniger Gemüse zu essen: Die Sorge betrifft verarbeitetes Fleisch, und Gemüse bringt viele eigene Vorteile.</p>

      <h2>So erkennst du es</h2>
      <p>Achte in der Zutatenliste auf „Nitritpökelsalz“, „Konservierungsstoff: E250“ oder „Natriumnitrit“. Produkte „ohne Nitritpökelsalz“ verwenden oft Selleriepulver oder andere Gemüseextrakte, die ebenfalls Nitrat und Nitrit liefern.</p>

      <h2>So isst du weniger davon</h2>
      <ul class="guide-list guide-tips">
        <li>Mach Schinken, Speck, Salami und Würstchen zu etwas Gelegentlichem statt etwas Täglichem. Die Deutsche Gesellschaft für Ernährung (DGE) empfiehlt Erwachsenen höchstens 300 g Fleisch und Wurst pro Woche.</li>
        <li>Ersetze einen Teil des Aufschnitts durch frisch gebratenes Hähnchen, Ei, Hummus oder Käse.</li>
        <li>Lass Gepökeltes nicht verkohlen; brate Speck lieber sanft als sehr knusprig.</li>
        <li>Vergleiche Etiketten: Dieselbe Wurstsorte gibt es oft mit und ohne zugesetztes Nitrit.</li>
      </ul>`,
      faq: [
        ['Ist E250 in der EU verboten?', 'Nein. Natriumnitrit ist in Fleisch und einigen Fisch- und Käseprodukten erlaubt, mit Höchstmengen, die die EU 2025 gesenkt hat.'],
        ['Ist Wurst ohne Nitritpökelsalz nitritfrei?', 'Nicht unbedingt. Wird sie mit Selleriepulver oder anderen Gemüseextrakten hergestellt, kann sie trotzdem Nitrit enthalten. Lies die Zutatenliste, nicht nur die Vorderseite.'],
        ['Was ist Nitritpökelsalz?', 'Kochsalz, gemischt mit einem kleinen Anteil Natriumnitrit (E250). Es wird zum Pökeln von Wurst und Schinken verwendet.'],
      ],
      sources: [
        ['EFSA: Nitrit und Nitrat als Zusatzstoffe, 2017 (englisch)', src.efsaNitrite],
        ['EU-Verordnung 2023/2108: niedrigere Höchstmengen für Nitrit und Nitrat', src.euNitrite2023],
        ['Britische Regierung: Nitrat und Nitrit erklärt (englisch)', src.ukNitrite],
        ['Verbraucherzentrale: Wie viel Fleisch ist das richtige Maß? (DGE-Empfehlung)', 'https://www.verbraucherzentrale.de/wissen/lebensmittel/lebensmittelproduktion/wie-viel-fleisch-ist-das-richtige-mass-5535'],
      ],
    },
  },
];
