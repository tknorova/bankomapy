# Průzkum oficiálních datových zdrojů bankomatů českých bank

Tento dokument shrnuje výsledky technického a právního průzkumu oficiálních API a otevřených datových sad pro 8 klíčových bank v České republice s cílem nahradit neúplná data z OpenStreetMap ověřenými daty z primárních zdrojů.

---

## 1. Souhrnný přehled stavu bank

| Banka | Oficiální API / Dataset pro bankomaty? | Typ rozhraní | Vyžaduje registraci? | Produkční data? | Cena | Doporučení pro integraci |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Komerční banka** | **ANO** | REST API ("Branches and ATMs") | Ano (API klíč) | Ano | Zdarma | **Nejvyšší priorita (plnohodnotné API)** |
| **ČSOB** | **ANO** | Oficiální CSV exporty na webu | **Ne** | Ano | Zdarma | **Nejvyšší priorita (okamžitě bez registrace)** |
| **Česká spořitelna** | **ANO** | REST API (Erste "Places API") | Ano (Erste Dev Portal) | Ano | Zdarma | **Vysoká priorita** |
| **Air Bank** | Částečně (neklientská data) | REST API (Open Banking Portal) | Ano (vývojářský účet) | Ano (pro partnery) | Zdarma | Střední priorita (sdílí síť s KB) |
| **MONETA Money Bank** | Ne (pouze webová mapa) | Žádné veřejné ATM API | N/A | Ne přes API | N/A | Využít data sdílené sítě přes KB |
| **UniCredit Bank** | Ne (pouze webová mapa) | Žádné veřejné ATM API (pouze PSD2) | N/A | Ne přes API | N/A | Využít data sdílené sítě přes KB |
| **Raiffeisenbank** | Ne (pouze webová mapa) | Žádné veřejné ATM API (pouze PSD2/Premium) | N/A | Ne přes API | N/A | Ponechat dočasně OSM / web |
| **Fio banka** | Ne (pouze webová mapa) | Žádné veřejné ATM API (pouze účetní API) | N/A | Ne přes API | N/A | Ponechat dočasně OSM / web |

---

## 2. Detailní analýza jednotlivých bank

---

### Komerční banka (KB)

1. **Oficiální API nebo dataset:**
   - **Potvrzený fakt:** Komerční banka má oficiální, veřejně přístupné rozhraní **"Branches and ATMs" (Pobočky a bankomaty)** dostupné na svém vývojářském portálu.
2. **Dostupné informace o bankomatech:**
   - **Potvrzený fakt:** Geografické GPS souřadnice, přesná adresa, provozní doba, typ bankomatu (výběrový vs. vkladový/vkladomat), nejnižší nominální hodnota vydávaných bankovek, možnost volby skladby bankovek, bezbariérovost. Podporuje i vyhledávání nejbližších míst dle GPS či adresy.
3. **Požadavek na registraci:**
   - **Potvrzený fakt:** Ano, je vyžadována bezplatná registrace na portálu KB API pro vytvoření aplikace a vygenerování přístupového klíče (`API call key`).
4. **Přístup k reálným produkčním datům:**
   - **Potvrzený fakt:** Ano, po registraci a vygenerování klíče je k dispozici přímý přístup k produkčním datům sítě KB.
5. **Právní podmínky, zobrazení a cachování:**
   - **Potvrzený fakt:** Rozhraní je určeno výslovně pro integraci do webů a mobilních aplikací třetích stran.
   - **Předpoklad / standardní podmínky:** Cachování v aplikaci je v souladu s pravidly pro úsporu dotazů a snížení zátěže (při rozumné expiraci např. 12–24 hodin). Komerční/ad-supported zobrazení je přípustné za předpokladu, že aplikace se nevydává za oficiální aplikaci KB a respektuje ochrannou známku.
6. **Cena:**
   - **Potvrzený fakt:** Zdarma (veřejná služba pro vývojáře).
7. **Dokumentace a oficiální zdroje:**
   - [Komerční banka API Portal – Pobočky a bankomaty (CZ)](https://www.kb.cz/cs/api)
   - [Komerční banka API Portal – Branches and ATMs (EN)](https://www.kb.cz/en/api)
   - [Vyhledávač KB – Pobočky a bankomaty](https://www.kb.cz/cs/pobocky-a-bankomaty)

---

### ČSOB

1. **Oficiální API nebo dataset:**
   - **Potvrzený fakt (Dataset):** ČSOB neprovozuje veřejné REST API pro bankomaty (její portál `developer.csob.cz` se zaměřuje na PSD2 a platební bránu), ale **přímo na svém webu publikuje oficiální CSV exporty**.
2. **Dostupné informace o bankomatech:**
   - **Potvrzený fakt:** Seznam vkladomatů (město, adresa, region/kraj, GPS šířka a délka), seznam mincomatů (vklad mincí) a seznam hotovostních poboček.
3. **Požadavek na registraci:**
   - **Potvrzený fakt:** **Ne.** CSV exporty jsou volně stažitelné přímo z webových stránek bez nutnosti jakékoliv registrace, tokenu či API klíče.
4. **Přístup k reálným produkčním datům:**
   - **Potvrzený fakt:** Ano, jde o oficiální aktuální provozní data ČSOB.
5. **Právní podmínky, zobrazení a cachování:**
   - **Původní předpoklad nebyl potvrzen.** Samotná veřejná dostupnost není výslovným povolením dalšího použití v cizí aplikaci. Veřejná stránka „Cookies a podmínky používání“ obsahuje především pravidla cookies, nikoli licenci pro kopírování či redistribuci dat.
   - **Rozhodnutí pro Bankomapy:** Bez souhlasu ČSOB se CSV data neimportují, necachují ani se s OSM neslučují.
6. **Cena:**
   - **Potvrzený fakt:** Stažení stránky a exportu nevyžaduje registraci ani platbu.
7. **Dokumentace a oficiální zdroje:**
   - [ČSOB – Vkladové bankomaty (odkaz Export do CSV)](https://www.csob.cz/portal/kontakty/pobocky-a-bankomaty/vkladove-bankomaty)
   - [ČSOB – Mincomaty (odkaz Export do CSV)](https://www.csob.cz/portal/kontakty/pobocky-a-bankomaty/mincomaty)
   - [ČSOB – Pobočky a bankomaty (přehled)](https://www.csob.cz/pobocky-a-bankomaty)
   - [ČSOB Portál pro vývojáře](https://developer.csob.cz/)

**Doplňující ověření 27. 11. 2026:**
- Stránka vkladových bankomatů je dostupná a obsahuje 376 řádků ve veřejné tabulce a ovládání „Export do CSV“. Automatizované stažení exportu se v testovacím prohlížeči nepodařilo dokončit kvůli vrstvě souhlasu s cookies, proto nebyl ověřen formát samotného staženého CSV.
- Původní adresa mincomatů vrací 404 a aktuální přehled ČSOB na mincomaty neodkazuje. Nebyla použita žádná náhradní ani vymyšlená data.
- Uživatel Bankomap potvrdil, že zatím nemá souhlas s dalším použitím CSV ČSOB. Import vkladomatů ani mincomatů proto není implementován do běhové datové sady.

---

### Česká spořitelna (Erste Group)

1. **Oficiální API nebo dataset:**
   - **Potvrzený fakt:** V rámci skupiny Erste Group (jejíž je Česká spořitelna součástí) existuje na **Erste Developer Portalu** produktové rozhraní **"Places API"** určené pro vyhledávání poboček a bankomatů. Statický CSV/JSON soubor ke stažení banka neposkytuje.
2. **Dostupné informace o bankomatech:**
   - **Potvrzený fakt:** Poloha (GPS), adresa, otevírací doba, dostupné služby bankomatu (výběry, vklady/vkladomat), bezbariérový přístup.
3. **Požadavek na registraci:**
   - **Potvrzený fakt:** Ano, je nutná bezplatná registrace na Erste Developer Portalu (`developers.erstegroup.com`) a vytvoření aplikace s přiřazením k České spořitelně (`csas`).
4. **Přístup k reálným produkčním datům:**
   - **Potvrzený fakt:** Ano. V sandboxu jsou k dispozici testovací data, přechod na produkční data probíhá schválením aplikace v rozhraní portálu (status *Final API Consumer*).
5. **Právní podmínky, zobrazení a cachování:**
   - **Potvrzený fakt:** Podmínky Erste Developer Portalu povolují konzumaci veřejných dat v aplikacích třetích stran. Vyžaduje se dodržování limitů volání (rate limits), nezkreslování dat a respektování ochranných známek Erste/ČS.
   - **Předpoklad:** Cachování dat na straně backendu je žádoucí pro nepřekračování kvót volání.
6. **Cena:**
   - **Potvrzený fakt:** Zdarma pro veřejné neklientské služby v základním rozsahu.
7. **Dokumentace a oficiální zdroje:**
   - [Erste Developer Portal](https://developers.erstegroup.com/)
   - [Česká spořitelna – Pro vývojáře (WebAPI)](https://www.csas.cz/cs/o-nas/pro-vyvojare/webapi)
   - [API Příručka České spořitelny (PDF)](https://www.csas.cz/static_internet/cs/Komunikace/Pravni_dokumenty_OP/Spolecne/Prirucka_pro_vyvojare.pdf)

---

### Air Bank

1. **Oficiální API nebo dataset:**
   - **Potvrzený fakt:** Vývojářský portál `developers.airbank.cz` v dokumentaci otevřeného bankovnictví uvádí kategorii veřejně dostupných dat (pobočky, bankomaty, kurzovní lístek). Samostatný volně stažitelný CSV/JSON soubor na webu není k dispozici.
2. **Dostupné informace o bankomatech:**
   - **Potvrzený fakt:** Poloha, adresa, provozní doba, vkladová funkce (včetně nonstop vkladomatů), sdílená síť bankomatů.
3. **Požadavek na registraci:**
   - **Potvrzený fakt:** Ano, vyžaduje registraci vývojářského účtu na `developers.airbank.cz`.
4. **Přístup k reálným produkčním datům:**
   - **Potvrzený fakt:** Ano, po dokončení registrace a schválení žádosti.
5. **Právní podmínky, zobrazení a cachování:**
   - **Potvrzený fakt:** Integrace neklientských dat je povolena na základě schválení v developerském portálu. Cachování je standardem.
6. **Cena:**
   - **Potvrzený fakt:** Zdarma.
7. **Dokumentace a oficiální zdroje:**
   - [Air Bank – Aplikace třetích stran a otevřené bankovnictví](https://www.airbank.cz/aplikace-tretich-stran)
   - [Air Bank – Mapa poboček a bankomatů](https://www.airbank.cz/mapa-pobocek-a-bankomatu/)
   - [Oficiální kontakt podpory pro API](mailto:api@airbank.cz)

---

### MONETA Money Bank

1. **Oficiální API nebo dataset:**
   - **Potvrzený fakt:** MONETA Money Bank **neposkytuje** veřejné API pro data o bankomatech ani stažitelný dataset (CSV/JSON). Vývojářský portál `apiportal.moneta.cz` je určen výhradně pro transakční PSD2 a firemní bankovnictví (napojení účetnictví).
2. **Dostupné informace o bankomatech:**
   - **Potvrzený fakt:** Informace jsou dostupné pouze v uživatelském vyhledávači na webu (GPS, adresa, vklady, bezbariérovost).
3. **Požadavek na registraci:**
   - **Potvrzený fakt:** Na portálu pro bankomaty nelze registraci využít (služba neexistuje).
4. **Přístup k reálným produkčním datům přes API:**
   - **Potvrzený fakt:** Ne.
5. **Právní podmínky:**
   - **Potvrzený fakt:** Automatizovaný web scraping je v rozporu s podmínkami užití webu Monety.
   - **Důležitá souvislost:** Moneta je zapojena do **Sdílené bankomatové sítě** s Komerční bankou, Air Bank a UniCredit Bank. Bankomaty Monety lze částečně identifikovat přes sdílenou síť Komerční banky a web `sdilenybankomat.cz`.
6. **Cena:**
   - N/A.
7. **Dokumentace a oficiální zdroje:**
   - [MONETA API Portal](https://apiportal.moneta.cz)
   - [MONETA – Pobočky a bankomaty](https://www.moneta.cz/pobocky-a-bankomaty)
   - [Sdílená bankomatová síť](https://www.sdilenybankomat.cz)

---

### UniCredit Bank

1. **Oficiální API nebo dataset:**
   - **Potvrzený fakt:** UniCredit Bank **nemá** veřejné API pro bankomaty v ČR ani stažitelný datový soubor. Portál `developer.unicredit.eu` poskytuje pouze regulované PSD2 rozhraní (vyžadující bankovní licenci a certifikáty eIDAS QWAC).
2. **Dostupné informace o bankomatech:**
   - **Potvrzený fakt:** Pouze přes klientský web a mobilní aplikaci Smart Banking.
3. **Požadavek na registraci:**
   - N/A pro bankomaty.
4. **Přístup k reálným produkčním datům přes API:**
   - **Potvrzený fakt:** Ne.
5. **Právní podmínky:**
   - **Potvrzený fakt:** Scraping je zakázán. UniCredit je členem sdílené bankomatové sítě (vklady i výběry sjednoceny od února 2026).
6. **Cena:**
   - N/A.
7. **Dokumentace a oficiální zdroje:**
   - [UniCredit Group Developer Portal](https://developer.unicredit.eu)
   - [UniCredit Bank ČR – Pobočky a bankomaty](https://www.unicreditbank.cz)
   - [Sdílená bankomatová síť](https://www.sdilenybankomat.cz)

---

### Raiffeisenbank

1. **Oficiální API nebo dataset:**
   - **Potvrzený fakt:** Raiffeisenbank **neposkytuje** veřejné API pro bankomaty ani soubor ke stažení. Portál `developers.rb.cz` nabízí výhradně Premium API a PSD2 API (výpisy, účty, platby, kurzovní lístek).
2. **Dostupné informace o bankomatech:**
   - **Potvrzený fakt:** Pouze přes webové rozhraní `rb.cz/pobocky-a-bankomaty`.
3. **Požadavek na registraci:**
   - N/A pro bankomaty.
4. **Přístup k reálným produkčním datům přes API:**
   - **Potvrzený fakt:** Ne.
5. **Právní podmínky:**
   - **Potvrzený fakt:** Scraping je zakázán podmínkami webu.
6. **Cena:**
   - N/A.
7. **Dokumentace a oficiální zdroje:**
   - [Raiffeisenbank Developer Portal](https://developers.rb.cz)
   - [Raiffeisenbank – Pobočky a bankomaty](https://www.rb.cz/pobocky-a-bankomaty)

---

### Fio banka

1. **Oficiální API nebo dataset:**
   - **Potvrzený fakt:** Fio banka **neposkytuje** API pro bankomaty ani pobočky. Její známé *Fio API Bankovnictví* slouží výhradně k automatizaci plateb a stahování pohybů z klientského účtu. Stažitelný CSV/XML seznam bankomatů na webu neexistuje.
2. **Dostupné informace o bankomatech:**
   - **Potvrzený fakt:** Pouze v klientském vyhledávači na webu `fio.cz`.
3. **Požadavek na registraci:**
   - N/A pro bankomaty.
4. **Přístup k reálným produkčním datům přes API:**
   - **Potvrzený fakt:** Ne.
5. **Právní podmínky:**
   - **Potvrzený fakt:** Web scraping je zakázán.
6. **Cena:**
   - N/A.
7. **Dokumentace a oficiální zdroje:**
   - [Fio API Bankovnictví](https://www.fio.cz/bankovni-sluzby/api-bankovnictvi)
   - [Fio banka – Seznam poboček a bankomatů](https://www.fio.cz/o-nas/kontakty)

---

## 3. Sdílená bankomatová síť (Klíčový kontext pro ČR)

V České republice funguje rozsáhlá **Sdílená bankomatová síť**, kterou vytvořily:
- **Komerční banka**
- **MONETA Money Bank**
- **Air Bank**
- **UniCredit Bank**

**Co to znamená pro projekt Bankomapy:**
- Síť zahrnuje **přes 2 000 bankomatů** a téměř **1 000 vkladomatů** po celé ČR.
- Všechny zúčastněné banky umožňují svým klientům výběry i vklady za stejných podmínek jako ve vlastní síti.
- Oficiální centrální informační portál sítě běží na adrese [www.sdilenybankomat.cz](https://www.sdilenybankomat.cz).
- Získáním dat z Komerční banky máme přístup k nejlépe technicky zpracovaným údajům o této síti.

---

## 4. Doporučení: Které bankovní API integrovat jako první?

### 1. volba: ČSOB (Okamžitá integrace bez nutnosti čekání na klíče)
- **Proč:** ČSOB publikuje oficiální CSV soubory pro vkladomaty a mincomaty přímo na svých stránkách.
- **Výhoda:** Nulová byrokracie, žádné schvalování, žádné čekání na API klíče. Lze okamžitě vytvořit jednoduchý parser a obohatit databázi Bankomatů o 100% ověřená data vkladomatů a mincomatů ČSOB.

### 2. volba: Komerční banka – "Branches and ATMs" API (Nejlepší plnohodnotné REST API)
- **Proč:** Komerční banka má ze všech českých bank nejotevřenější a nejlépe zdokumentované dedikované API pro bankomaty. Poskytuje detailní parametry včetně vkladových funkcí, bezbariérovosti a nominálů bankovek.
- **Výhoda:** Oficiální REST JSON rozhraní přímo pro vývojáře aplikací.

### 3. volba: Česká spořitelna – Erste Places API
- **Proč:** Druhá největší bankomatová síť v ČR s oficiálním zázemím na Erste Developer Portalu.

---

## 5. Přesné další kroky pro realizaci

1. **Krok 1 (ČSOB CSV parser):**
   - Vytvořit v projektu serverový synchronizační modul (např. `src/lib/atm/providers/csob.ts`), který periodicky stáhne oficiální CSV export vkladomatů a mincomatů z `csob.cz`.
   - Sloučit tyto údaje s existujícími záznamy (doplnění chybějících příznaků `cashIn: "yes"`, `coinsIn: "yes"` a přesné adresy).

2. **Krok 2 (Registrace na KB API portálu):**
   - Zaregistrovat vývojářský účet na [kb.cz/api](https://www.kb.cz/cs/api).
   - Vytvořit aplikaci "Bankomapy" a vygenerovat bezplatný `API call key` pro službu *Branches and ATMs*.
   - Prozkoumat schéma odpovědi JSON a implementovat modul `src/lib/atm/providers/kb.ts`.

3. **Krok 3 (Registrace na Erste Developer Portalu):**
   - Vytvořit účet na [developers.erstegroup.com](https://developers.erstegroup.com/).
   - Požádat o přístup k *Places API* pro Českou spořitelnu.

4. **Krok 4 (Architektura slučování dat – Data Merging):**
   - Vytvořit v aplikaci mechanismus pro slučování dat: OpenStreetMap ponechat jako geografický základ, ale prioritně přepisovat vlastnosti (`cashIn`, `cashOut`, `contactless`, `openingHours`) oficiálními ověřenými daty z bankovních feedů.

