> **Superseded for v2 (2026-11-28).** This file lists the v1 copy, still live on the customer link.
> The v2 copy (Pani voice, new packages and page design) lives in code, not here:
> `lib/tovernet/quotes/copy.ts` (reusable Tovernet copy), `lib/tovernet/quotes/verticals/breeder.ts`
> (breeder panel and portfolio), `lib/tovernet/quotes/fortuna-per-bella-v2.ts` (offer data and story).
> Decisions behind it: ksiegai `docs/plans/tovernet/30-custom-offers.md` § 6c and D11–D19.

# Copy: personal offer for Fortuna per Bella (oferta indywidualna)

Version of the copy: 1 (2026-11-27). Live page: `https://tovernet.online/oferta-dla/fortuna-per-bella-w7k3qx/`
(without the `#…` part you see the public view with the enquiry form; the personal link shows checkout).

## For the copywriting agent: read this first

**What this is.** Every customer-facing text of a personalised website offer sent to one dog breeder:
Joanna, kennel *Fortuna per Bella (FCI)*, West Highland White Terrier, 1–5 dogs. She asked for a new
website in Polish and English with an admin panel, dog profiles, pedigrees and galleries. The page lets
her pick one of three versions, adjust features, choose how to pay (full, half/half, or 10 payments),
pick a monthly care plan, then enter her details and pay the first payment (BLIK/card or bank transfer).
Mobile first: most people will read this on a phone.

**Your task.** Rewrite and improve the copy below. Keep the structure of this file so it can be applied
back to the code automatically:

1. Edit only the text inside the ```` ```text ```` blocks. Do not rename the `###` IDs.
2. Keep every `{placeholder}` exactly as written (you may move it within the sentence). They are filled
   in by the code with amounts, names, dates and counts.
3. Lists (`- item` inside a block) may get items added, removed or reordered.
4. If a text should be removed, leave the block empty and say so in its "Uwaga" line.
5. If you want a new text somewhere, add a new `###` with an ID ending in `.NEW` and describe where it goes.
6. Questions or suggestions that are not copy (layout, prices, features) go in the last section,
   "Uwagi dla właściciela".

**Voice.** Natural Polish, warm and direct, no corporate language, no marketing clichés. Second person
singular ("Ty"), as on the rest of tovernet.online. The greeting uses "Pani Joanno". Short sentences.
The reader is a breeder, not a technical person: describe what she gets, not how it is built.

**Hard rules (commercial and legal, do not break):**
- The price of the website never changes with the payment method. Never call a payment towards the
  website "abonament" or "subskrypcja": it is "płatność" / "rata" towards buying the website. The monthly
  plan is the only subscription ("plan", "opieka") and is always described as separate from the website payments.
- Whenever a monthly payment amount is shown, the total price must be visible nearby.
- No interest and no extra fees: keep that promise, do not add any condition to it.
- **Guarantee** (`guarantee.*`): you may rephrase, but not widen it. It is not unlimited revisions and not
  an unconditional refund. It applies only before approval for publication, after the included revision
  rounds were used; refund of payments for the website within 14 days; once per customer; excludes
  third-party costs agreed by the customer (e.g. domain) and separately ordered new features; after a
  refund the design is not published and stays with Tovernet.
- **Consumer rights** (`checkout.early_start*`, `checkout.withdrawal_info`, `accept.withdrawal_info`): a
  private buyer may withdraw within 14 days without giving a reason; if they ask to start earlier and then
  withdraw, they pay only for the work done; without that request work starts after 14 days. Rephrase
  freely, keep the meaning. The early-start checkbox must stay optional and unticked.
- **Order consent** (`checkout.consent_offer`) must still say that she orders the chosen configuration and
  accepts scope, price, payment schedule and the guarantee rules.
- Payments after the first one start one month after she approves the finished website.
- Gender: the page is a template that will be reused for other customers. Avoid gendered verb forms
  ("zrobiłaś", "sama") unless you decide the page is for this customer only; note your choice at the end.
  One gendered form exists today: `plans.opieka.tagline` ("sama").

**Numbers in this offer (for context; do not change them in the copy):** Hodowla 2 990 zł, Hodowla PL + EN
4 490 zł (recommended), Hodowla Plus 6 490 zł. 10 payments: business 10 equal (e.g. 449 zł), private
buyer 700 zł first then 9 equal. Plans: Utrzymanie 49 zł, Opieka 99 zł (recommended), Rozwój i widoczność
399 zł per month. Extra revision round 290 zł. Prices are final, no VAT (seller exempt).

---

## 1. Top bar and page title

### meta.title
Uwaga: browser tab title.
```text
Oferta dla {kennel} | Tovernet
```

### bar.valid_until
Uwaga: top right, small. {date} e.g. "18 grudnia 2026".
```text
Oferta ważna do {date}
```

## 2. Hero

### hero.kicker
```text
Oferta dla hodowli {kennel}
```

### hero.title
Uwaga: main headline, H1. Max ~70 characters for phones.
```text
Strona, na której Twoje Westie wyglądają tak dobrze jak na wystawie
```

### hero.greeting
```text
Dzień dobry, {greetingName}.
```

### hero.intro_1
```text
Dziękujemy za zapytanie o stronę dla hodowli Fortuna per Bella. Przygotowaliśmy tę ofertę specjalnie dla Ciebie, na podstawie tego, o co prosisz: wersja polska i angielska, panel do samodzielnej edycji, profile psów z rodowodami i galerie.
```

### hero.intro_2
```text
Poniżej są trzy gotowe propozycje. Środkową polecamy dla hodowli Westie, która chce pokazywać mioty i trafiać także do kupujących z zagranicy. Każdą możesz dopasować, a cena zmienia się od razu, bez ukrytych kosztów.
```

## 3. Guarantee (shown right under the hero)

### guarantee.title
```text
Gwarantujemy, że Twoja strona będzie Ci się podobać
```

### guarantee.p1
Uwaga: {rounds} = e.g. "3 rundy poprawek" (number + correct Polish plural, generated).
```text
Zanim cokolwiek opublikujemy, zobaczysz prawdziwą stronę: działający podgląd na telefonie i komputerze, z Twoimi psami i zdjęciami. Uwagi zbierasz w jednym miejscu, my je wprowadzamy i pokazujemy nową wersję. W tej konfiguracji masz {rounds}.
```

### guarantee.p2
```text
Jeśli po wykorzystaniu rund strona nadal nie będzie taka, jak ustaliliśmy, możesz zrezygnować przed publikacją. Oddajemy wtedy wszystkie wpłaty za stronę w ciągu 14 dni. Kolejne płatności zaczynają się dopiero po Twojej akceptacji.
```

### guarantee.rules_toggle
Uwaga: link that expands the detailed rules.
```text
Dokładne zasady gwarancji
```

### guarantee.rules
```text
- Gwarancja działa do akceptacji strony do publikacji.
- Rundę uważamy za wykorzystaną także wtedy, gdy przez 14 dni od udostępnienia podglądu nie zgłosisz uwag.
- Nie obejmuje kosztów, które ponieśliśmy za Twoją zgodą u innych firm (np. rejestracji domeny na Ciebie), ani dodatkowo zamówionych nowych funkcji.
- Po zwrocie nie publikujemy strony, a projekt zostaje u nas. Twoje zdjęcia i materiały oddajemy albo usuwamy.
- Z gwarancji można skorzystać raz. Nie ogranicza ona Twoich praw wynikających z przepisów.
```

## 4. Step 1: choose the version

### step1.title
```text
Wybierz wersję strony
```

### badge.recommended
Uwaga: badge on the recommended version and plan.
```text
Polecamy
```

### package.price_hint
Uwaga: one line under each version's price.
```text
albo w 10 płatnościach · bez odsetek
```

### package.hodowla.name
```text
Hodowla
```

### package.hodowla.headline
```text
Elegancka wizytówka hodowli po polsku
```

### package.hodowla.facts
Uwaga: the code adds a last line "{n} rundy poprawek" automatically.
```text
- Strona główna, O nas, Nasze psy, Galeria, Kontakt
- Do 8 profili psów
- Wersja polska
```

### package.hodowla-pl-en.name
```text
Hodowla PL + EN
```

### package.hodowla-pl-en.headline
```text
Pełna strona hodowli, także dla kupujących z zagranicy
```

### package.hodowla-pl-en.facts
```text
- Wszystko z wersji Hodowla
- Do 15 profili psów
- Wersja polska i angielska
```

### package.hodowla-plus.name
```text
Hodowla Plus
```

### package.hodowla-plus.headline
```text
Wszystko, czego potrzebuje rozwinięta hodowla
```

### package.hodowla-plus.facts
```text
- Wszystko z wersji PL + EN
- Bez limitu profili psów
- Aktualności z hodowli
```

## 5. Step 2: adjust

### step2.title
```text
Dopasuj do swojej hodowli
```

### step2.note
```text
Wszystko w zaznaczonej wersji jest już w cenie. Resztę możesz dodać.
```

### feature.included_label
Uwaga: shown instead of a price when the feature is in the chosen version.
```text
w cenie
```

Features: name, then description. Which ones are included depends on the version (see "Numbers" above).

### feature.panel
```text
Panel do samodzielnej edycji
Dodajesz psy, zdjęcia i mioty z telefonu, bez pisania do nas.
```

### feature.dogs
```text
Profile psów
Zdjęcia, imię z przydomkiem, data urodzenia, umaszczenie, badania.
```

### feature.pedigrees
```text
Rodowody
Rodzice i dziadkowie przy każdym psie, skan rodowodu do pobrania.
```

### feature.gallery
```text
Galerie zdjęć
Albumy psów, miotów i wystaw, ładnie wyglądające na telefonie.
```

### feature.contact
```text
Formularz kontaktowy
Zapytania przychodzą prosto na Twój e-mail.
```

### feature.english
Uwaga: add-on for "Hodowla", 990 zł.
```text
Wersja angielska
Cała strona po angielsku, z przełącznikiem języka.
```

### feature.litters
Uwaga: add-on for "Hodowla", 690 zł.
```text
Mioty i szczenięta
Planowane i urodzone mioty, szczenięta ze statusem: dostępny, zarezerwowany.
```

### feature.achievements
Uwaga: add-on for "Hodowla", 390 zł.
```text
Osiągnięcia i wystawy
Tytuły, oceny i wyniki wystaw przy każdym psie.
```

### feature.plans
Uwaga: add-on below "Plus", 590 zł.
```text
Plany hodowlane i lista oczekujących
Zapowiedzi skojarzeń i formularz zapisu na szczenię.
```

### feature.tree
Uwaga: add-on below "Plus", 890 zł.
```text
Interaktywne drzewo rodowodu
Trzy pokolenia przodków, klikalne, tworzone z danych w panelu.
```

### feature.news
Uwaga: add-on below "Plus", 190 zł.
```text
Aktualności z hodowli
Krótkie wpisy o tym, co u Was słychać.
```

### extras.title
```text
Dodatki
```

### extra.email
Uwaga: 290 zł. The code appends " {price}." after the description.
```text
Poczta w domenie hodowli
Np. kontakt@fortunaperbella.pl, skonfigurowana u wybranego dostawcy.
```

### extra.import
Uwaga: 190 zł per 10 dogs, up to 5×. The code appends " {price} za 10 psów.".
```text
Przeniesienie danych psów
Wpisujemy psy, rodowody i zdjęcia za Ciebie, z Twoich plików lub skanów.
```

### extra.import.unit
```text
za 10 psów
```

### extra.page
Uwaga: 190 zł each, up to 5×.
```text
Dodatkowa podstrona
Np. o rasie, poradnik dla nowych właścicieli.
```

### extra.rounds
Uwaga: {included} = rounds in the chosen version (number), {price} = 290 zł.
```text
Dodatkowe rundy poprawek
W cenie masz {included}. Każda kolejna {price}. Możesz też dokupić ją później.
```

### extra.stepper_aria
Uwaga: screen-reader labels of the − / + buttons. {name} = extra name.
```text
{name}: mniej
{name}: więcej
```

### always_included.toggle
```text
Zawsze w cenie, w każdej wersji
```

### always_included.list
```text
- Projekt pod Twoją hodowlę, nie gotowy szablon
- Strona szybka i czytelna na telefonie
- Podstawowe SEO: opisy dla Google, mapa strony, szybkie ładowanie
- Domena rejestrowana na Ciebie, certyfikat SSL
- Podgląd przed publikacją i Gwarancja zadowolenia
```

## 6. Step 3: how to pay for the website

### step3.title
```text
Jak chcesz zapłacić za stronę
```

### step3.note
```text
Cena strony jest ta sama przy każdej formie płatności. Bez odsetek i bez dodatkowych opłat.
```

### buyer_type.consumer
Uwaga: toggle, also in checkout.
```text
Kupuję prywatnie
```

### buyer_type.business
```text
Kupuję jako firma
```

### payment.instalments.label
```text
W 10 płatnościach
```

### payment.instalments.hint_consumer
Uwaga: {first} = 700 zł.
```text
{first} na start, potem 9 płatności co miesiąc
```

### payment.instalments.hint_business
```text
10 równych płatności co miesiąc
```

### payment.split.label
```text
Połowa teraz, połowa po akceptacji
```

### payment.split.hint
```text
Drugą część płacisz, gdy strona Ci się podoba
```

### payment.full.label
```text
Całość od razu
```

### payment.full.hint
```text
Jedna płatność przy zamówieniu
```

### payment.instalments.note
Uwaga: shown only when "10 payments" is chosen.
```text
Kolejne płatności zaczynają się dopiero miesiąc po tym, jak zaakceptujesz gotową stronę. Resztę możesz spłacić w każdej chwili, bez opłat. To płatność za stronę, nie abonament: po 10 płatnościach strona jest w pełni opłacona.
```

### schedule.when
Uwaga: the payment list shows "{n}. {when}  {amount}". These are the {when} texts. {k} = months.
```text
przy zamówieniu
po akceptacji strony, przed publikacją
miesiąc po akceptacji strony
{k} mies. po akceptacji strony
```

### schedule.toggle
Uwaga: {count} = number of payments.
```text
Pokaż wszystkie {count} płatności
Zwiń harmonogram
```

## 7. Step 4: care plan after publication

### step4.title
```text
Opieka po publikacji
```

### step4.note
```text
Osobna, miesięczna usługa. Zaczyna się w dniu publikacji strony. Możesz ją zmienić albo zawiesić, a płatności za stronę biegną niezależnie.
```

### plan.per_month
Uwaga: suffix after the plan price.
```text
/mies.
```

### plans.utrzymanie
Uwaga: 49 zł. Line 1 = name, line 2 = tagline, then bullet points.
```text
Utrzymanie
Strona i panel działają. Zmiany zamawiasz osobno.
- Hosting strony i panelu, SSL
- Codzienna kopia zapasowa
- Aktualizacje bezpieczeństwa
- Odnowienie domeny
```

### plans.opieka
Uwaga: 99 zł, recommended. Tagline has a feminine form ("sama"), see gender rule.
```text
Opieka
Psy dodajesz sama w panelu, resztą zajmujemy się my.
- Wszystko z Utrzymania
- Do 30 minut zmian co miesiąc
- Pomoc techniczna, gdy czegoś nie wiesz
- Miesięczne podsumowanie odwiedzin
```

### plans.rozwoj
Uwaga: 399 zł.
```text
Rozwój i widoczność
Systematyczna praca, żeby kupujący znajdowali Was w Google.
- Wszystko z Opieki
- Co miesiąc nowa podstrona lub artykuł
- Wizytówka Google
- Raport z Google co miesiąc
```

### plans.pause_note
Uwaga: the part before the colon is bold.
```text
Przerwa: jeśli kiedyś zechcesz zrobić przerwę, plan możesz zawiesić za 0 zł. Strona jest wtedy wyłączona, ale konto, dane i domena czekają na Ciebie przez 12 miesięcy.
```

## 8. How we work together

### process.title
```text
Jak wygląda współpraca
```

### process.steps
Uwaga: 4 numbered steps, "title: text".
```text
- Materiały: Wysyłasz zdjęcia i informacje o psach w panelu klienta. Pomożemy, jeśli czegoś brakuje.
- Podgląd: Pokazujemy działającą stronę pod roboczym adresem, na telefonie i komputerze.
- Rundy poprawek: Zbierasz wszystkie uwagi, zrzuty ekranu i pomysły w jedno zgłoszenie. Wprowadzamy je i publikujemy nowy podgląd.
- Akceptacja i publikacja: Gdy strona Ci się podoba, akceptujesz ją, a my publikujemy ją pod Twoją domeną.
```

### process.kinds
Uwaga: three kinds of change requests; the word before the dash is bold.
```text
- Poprawka – zrobiliśmy coś inaczej, niż ustaliliśmy. Naprawiamy bezpłatnie, nie zużywa rundy.
- Runda poprawek – zmiany w ustalonym zakresie: kolory, układ, teksty, zdjęcia, kolejność.
- Nowa funkcja – coś spoza ustalonego zakresu. Wyceniamy osobno, zanim cokolwiek zrobimy.
```

## 9. Price summary (side panel on desktop, bottom sheet on phones)

### summary.bar
Uwaga: collapsed bottom bar on phones. {today} = first payment, {total} = website total.
```text
Dziś {today}
Strona {total}
```

### summary.website_heading
```text
Twoja strona
```

### summary.total_row
```text
Razem za stronę
```

### summary.total_small
Uwaga: {rounds} = e.g. "3 rundy poprawek".
```text
{rounds} · cena końcowa, bez VAT (zwolnienie podmiotowe)
```

### summary.line_labels
Uwaga: generated line labels in the price list. {n} = quantity.
```text
Dodatkowe rundy poprawek × {n}
{extra name} × {n}
```

### summary.pay_heading
```text
Jak płacisz
```

### summary.today_row
```text
Dziś
```

### summary.later_one
Uwaga: half/half option. {amount}, {when} from schedule.when.
```text
Potem {amount} {when}.
```

### summary.later_many
```text
Potem {count} płatności co miesiąc, od miesiąca po akceptacji strony.
```

### summary.plan_heading
```text
Plan po publikacji
```

### summary.plan_small
```text
Osobno od płatności za stronę. Od dnia publikacji.
```

### summary.cta_signed_in
Uwaga: button when opened from the personal link.
```text
Przejdź do zamówienia
```

### summary.cta_public
Uwaga: button in the public view; scrolls to the enquiry form.
```text
Wybieram tę wersję
```

## 10. Order section at the bottom (personal link)

### order_ready.title
```text
Gotowe? Zamów stronę
```

### order_ready.text
Uwaga: {first} = first payment.
```text
Podasz dane do zamówienia i zapłacisz pierwszą płatność, {first}. Potem od razu zaczynamy.
```

### order_ready.button
```text
Przejdź do zamówienia
```

## 11. Checkout: details and payment method

### checkout.back
```text
Wróć do konfiguracji
```

### checkout.kicker
```text
Zamówienie · {kennel}
```

### checkout.title
```text
Ostatni krok: dane i pierwsza płatność
```

### checkout.intro
```text
Po płatności od razu zaczynamy. W ciągu 1 dnia roboczego odezwiemy się, żeby ustalić materiały i termin pierwszego podglądu.
```

### checkout.buyer_type_hint
Uwaga: shown under the private/business toggle when 10 payments are chosen. {first} = 700 zł.
```text
Firma: 10 równych płatności. Pierwsza płatność obok się zaktualizowała.
Prywatnie: {first} na start, potem 9 płatności. Pierwsza płatność obok się zaktualizowała.
```

### checkout.signed_as
Uwaga: {email} is bold.
```text
Zamówienie dla konta {email}
```

### checkout.prefilled_note
Uwaga: shown when some fields were filled in from details we already have.
```text
Część danych uzupełniliśmy za Ciebie. Sprawdź, czy są aktualne.
```

### checkout.fields
Uwaga: form labels. "(opcjonalnie)" is shown small.
```text
Nazwa firmy
NIP
Imię i nazwisko
Telefon (opcjonalnie)
Ulica i numer
Kod pocztowy
Miejscowość
```

### checkout.nip_error
```text
Ten NIP się nie zgadza.
```

### checkout.consent_offer
Uwaga: required checkbox. {total} = website total. Keep the meaning (see hard rules).
```text
Zamawiam stronę w wybranej konfiguracji i akceptuję zakres, cenę ({total}), harmonogram płatności oraz zasady Gwarancji zadowolenia z tej oferty.
```

### checkout.early_start
Uwaga: private buyers only, optional, unticked. "(opcjonalnie)" small.
```text
Proszę o rozpoczęcie prac od razu, przed upływem 14 dni na odstąpienie od umowy. (opcjonalnie)
```

### checkout.withdrawal_info
Uwaga: private buyers only.
```text
Kupując prywatnie, możesz odstąpić od umowy w ciągu 14 dni bez podania przyczyny. Jeśli poprosisz o wcześniejszy start i odstąpisz, zapłacisz tylko za wykonaną część. Bez zaznaczenia zaczynamy po 14 dniach.
```

### checkout.method_title
Uwaga: {first} = first payment.
```text
Jak zapłacisz {first}?
```

### checkout.method.stripe
Uwaga: line 1 label, line 2 hint.
```text
BLIK albo karta
Od razu, w bezpiecznym oknie Stripe
```

### checkout.method.transfer
```text
Przelew bankowy
Dostaniesz dane do przelewu, zaczynamy po wpływie
```

### checkout.submit
Uwaga: button. Line 1 = card/BLIK, line 2 = transfer, line 3 = while loading.
```text
Zapłać {first} i zaczynamy
Zamawiam i płacę przelewem {first}
Przygotowujemy…
```

### checkout.submit_small
Uwaga: under the button. Line 1 = card/BLIK, line 2 = transfer.
```text
BLIK albo karta. Płatność obsługuje Stripe, nie widzimy danych Twojej karty.
Dane do przelewu zobaczysz w następnym kroku.
```

### checkout.summary
Uwaga: side panel in checkout. {n}/{count} = payment number and count.
```text
Twoja strona
Razem za stronę
Płacisz teraz
Płatność 1 z {count}
Potem {count_later} płatności po ok. {amount}, co miesiąc od miesiąca po akceptacji strony.
Po publikacji
Plan {plan}
Osobno, od dnia publikacji. Nie płacisz go teraz.
Nie spodoba się po rundach poprawek? Oddajemy wpłaty za stronę.
```

## 12. Card / BLIK payment window

Uwaga: the window itself (Stripe fields, "Potwierdzamy płatność", "Płatność w drodze") is a shared
component used across Tovernet; only these texts are specific to this offer.

### paywindow.texts
```text
Płatność 1 z {count}
Razem za stronę {total}. Kolejne płatności dopiero po akceptacji strony.
BLIK albo karta. Bez odsetek i dodatkowych opłat.
Zapłać {first}
```

### paywindow.success
Uwaga: after a successful payment. Line 1 title, line 2 text, line 3 button.
```text
Zaczynamy!
Płatność przyjęta. W ciągu 1 dnia roboczego napiszemy na {email}, żeby ustalić materiały i termin pierwszego podglądu. Dokument sprzedaży wyślemy e-mailem.
Gotowe
```

### paid_view
Uwaga: page shown after the payment window closes. Line 1 title, then paragraphs; {phone}, {email_link} are links.
```text
Dziękujemy, zaczynamy!
Pierwsza płatność jest opłacona. W ciągu 1 dnia roboczego odezwiemy się, żeby ustalić materiały i termin pierwszego podglądu strony.
Pytania? Zadzwoń: {phone} albo napisz: {email_link}.
```

## 13. Bank transfer

### transfer.back
```text
Wróć
```

### transfer.title
```text
Dane do przelewu
```

### transfer.intro
Uwaga: {first} = first payment, {total} = website total.
```text
Zrób przelew w swoim banku, a potem kliknij „Przelew wysłany”. Pierwsza płatność: {first} z {total} za stronę.
```

### transfer.fields
Uwaga: labels of the copyable rows.
```text
Kwota
Odbiorca
Numer konta
Tytuł przelewu
Adres odbiorcy
```

### transfer.copy_aria
Uwaga: screen-reader label of the copy buttons.
```text
Kopiuj: {label}
```

### transfer.reference_note
Uwaga: {reference} e.g. TN-1A2B3C4D.
```text
Ważne: wpisz tytuł {reference}, żebyśmy od razu przypisali wpłatę do Twojego zamówienia.
```

### transfer.button
Uwaga: line 1 button, line 2 while saving.
```text
Przelew wysłany
Zapisujemy…
```

### transfer.done
Uwaga: after "Przelew wysłany". Line 1 title, then paragraphs, then the button, then the small line.
```text
Dziękujemy!
Gdy przelew dotrze na nasze konto (zwykle w 1 dzień roboczy), potwierdzimy to e-mailem na {email} i zaczynamy pracę nad Twoją stroną.
Chcesz przyspieszyć? Wyślij nam potwierdzenie przelewu z banku.
Wyślij potwierdzenie przelewu
Albo prześlij je na contact@tovernet.online, w tytule: {reference}.
```

### transfer.proof_email
Uwaga: pre-filled e-mail the button opens. Line 1 = subject, the rest = body. {name} = buyer's name.
```text
Potwierdzenie przelewu {reference}
Dzień dobry,

w załączniku potwierdzenie przelewu {first} za stronę dla hodowli {kennel} (tytuł: {reference}).

{name}
```

## 14. Error messages (checkout)

### errors
Uwaga: one per line, "code: text". Keep the codes.
```text
quote_changed: Oferta została zaktualizowana. Odśwież stronę i sprawdź wybór.
price_changed: Cena się zmieniła. Odśwież stronę i sprawdź wybór.
quote_unavailable: Ta oferta jest niedostępna dla tego konta. Otwórz ją z linku w e-mailu od nas.
quote_already_paid: Ta oferta jest już opłacona. Dziękujemy!
invalid_nip: Sprawdź NIP i nazwę firmy.
invalid_buyer: Uzupełnij imię i nazwisko oraz pełny adres (kod pocztowy w formacie 00-000).
terms_not_accepted: Zaznacz akceptację warunków oferty.
invalid_selection: Coś jest nie tak z wybraną konfiguracją. Odśwież stronę.
rate_limited: Za dużo prób w krótkim czasie. Spróbuj za kilka minut.
checkout_disabled: Płatność BLIK i kartą jest chwilowo wyłączona. Wybierz przelew bankowy.
transfer_unavailable: Przelew jest chwilowo niedostępny. Wybierz BLIK albo kartę, albo napisz do nas.
order_cancelled: To zamówienie zostało zastąpione nowszym. Zacznij zamówienie jeszcze raz.
session_expired: Sesja wygasła. Otwórz ofertę ponownie z linku w e-mailu.
default: Nie udało się przygotować płatności. Spróbuj ponownie albo napisz do nas.
```

## 15. Public view: enquiry form (link opened without the personal part)

### accept.title
```text
Wybieram tę wersję
```

### accept.note_default
```text
Zamówić i zapłacić możesz z osobistego linku w e-mailu od nas. Możesz też wysłać nam swój wybór i pytania, nic nie płacisz.
```

### accept.note_link_failed
Uwaga: shown when the personal link expired or the offer is already paid.
```text
Ten osobisty link wygasł albo oferta jest już opłacona. Wyślij nam swój wybór, a odezwiemy się z nowym linkiem.
```

### accept.fields
```text
Imię i nazwisko
E-mail
Telefon (opcjonalnie)
Nazwa firmy
NIP
Adres firmy
Adres (do umowy i faktury)
Wiadomość (opcjonalnie)
```

### accept.message_placeholder
```text
Np. termin, na którym Ci zależy, albo pytanie
```

### accept.nip_error
```text
NIP ma 10 cyfr.
```

### accept.consent
Uwaga: required checkbox; "polityka prywatności" is a link.
```text
Proszę o przygotowanie umowy dla wybranej konfiguracji. Dane przetwarzamy, żeby odpowiedzieć na to zgłoszenie (polityka prywatności).
```

### accept.withdrawal_info
Uwaga: private buyers only.
```text
Jako osoba prywatna możesz odstąpić od umowy w ciągu 14 dni, zgodnie z przepisami. Szczegóły będą w umowie.
```

### accept.button
Uwaga: {package} = version name, {total} = price. Line 2 = while sending.
```text
Wybieram: {package}, {total}
Wysyłam…
```

### accept.error
```text
Nie udało się wysłać. Spróbuj ponownie albo napisz na contact@tovernet.online.
```

### accept.sent
Uwaga: line 1 title, line 2 text. {email} = address she typed, {first} = first payment.
```text
Dziękujemy!
Mamy Twój wybór. W ciągu 1 dnia roboczego wyślemy na {email} umowę do akceptacji i link do pierwszej płatności ({first}). Do tego czasu nic nie płacisz.
```

## 16. Footer

### footer
Uwaga: {phone} and the e-mail are links.
```text
Tovernet Sp. z o.o., KRS 0001211630, NIP 7322228540 · Pytania: {phone} · contact@tovernet.online
```

---

## Uwagi dla właściciela

(Copywriting agent: questions, suggestions about layout, prices or features, and your choice on gendered
forms go here.)
