// Immutable v4: Free capacity is shared by test and production environments.
import type { OfferTemplate } from '../types';

export const zwiazkiV4: OfferTemplate = {
  "key": "zwiazki",
  "version": 4,
  "productLine": "zwiazki",
  "engine": "service-v1",
  "title": "Tovernet Związki v4: jeden pakiet Free",
  "description": "Wdrożenie 7 000 zł, Free do 1 000 zwierząt i 75 hodowców, identyczne limity testowe i produkcyjne, wyższe pakiety od 99 zł.",
  "defaults": {
    "id": "zwiazki",
    "faq": [
      {
        "a": "Tak. Środowisko testowe korzysta z tych samych limitów Free: 1 000 zwierząt, 75 aktywnych hodowców i 500 MB plików. Jest bezpłatne, bez limitu czasu i bez podawania danych płatniczych. Dokumenty i płatności pozostają testowe.",
        "q": "Czy możemy przetestować system przed podpisaniem umowy?"
      },
      {
        "a": "Nie. Free nie ma limitu czasu. Po wdrożeniu abonament pozostaje bezpłatny, dopóki wystarczają zasoby pakietu. Płatny pakiet wybiera się dopiero, gdy jest potrzebny.",
        "q": "Czy po trzech miesiącach musimy zacząć płacić abonament?"
      },
      {
        "a": "Tak. Etapowo (2 000 zł i 5 × 1 000 zł) albo elastycznie (1 400 zł i 8 × 700 zł). Każdy wariant to łącznie 7 000 zł, bez odsetek i dopłat, z tym samym zakresem wdrożenia.",
        "q": "Czy wdrożenie można opłacić w ratach?"
      },
      {
        "a": "Po wdrożeniu można korzystać z pełnego systemu w ramach limitów Free za 0 zł miesięcznie. Wyższe pakiety zwiększają pojemność i limity dokumentów oraz kont. Opłaty transakcyjne są osobne.",
        "q": "Co obejmuje abonament?"
      },
      {
        "a": "System informuje o zbliżaniu się do limitów. Dotychczasowe dane pozostają dostępne; zwiększenie limitu wymaga uzgodnienia pakietu. Sama data ani wykorzystanie zasobów Free nie uruchamiają automatycznie płatnego abonamentu.",
        "q": "Co się stanie po przekroczeniu limitu?"
      },
      {
        "a": "Tak, w każdej chwili, w górę lub w dół, od kolejnego okresu rozliczeniowego.",
        "q": "Czy można zmienić pakiet?"
      },
      {
        "a": "Tak, w uzgodnionym zakresie. Przed podpisaniem umowy wspólnie ustalamy, które rejestry przenosimy.",
        "q": "Czy dotychczasowe dane zostaną przeniesione?"
      },
      {
        "a": "Nie. Panel hodowcy działa w przeglądarce, na telefonie i komputerze.",
        "q": "Czy hodowcy muszą instalować dodatkowe oprogramowanie?"
      },
      {
        "a": "Hodowca płaci BLIK-iem lub kartą przez link albo w panelu. Płatność przetwarza Stripe, środki trafiają na konto płatności Związku, a KsięgaI Pay automatycznie oznacza należność jako opłaconą. Opłaty za transakcje są podane w sekcji „Płatności”.",
        "q": "Jak działają płatności online?"
      },
      {
        "a": "Dane należą do Związku. Przekazujemy pełny eksport rejestru, a po jego potwierdzeniu usuwamy dane zgodnie z umową powierzenia.",
        "q": "Co stanie się z naszymi danymi po zakończeniu współpracy?"
      }
    ],
    "demo": null,
    "hero": {
      "lead": "Cyfrowa obsługa hodowców, zwierząt, dokumentacji i płatności — bez konieczności utrzymywania własnej infrastruktury informatycznej.",
      "title": "Cały związek. Jeden system.",
      "kicker": "Tovernet Związki",
      "outcomes": [
        "Kompleksowe wdrożenie: 7 000 zł, także w ratach bez dopłat.",
        "Po wdrożeniu: 0 zł abonamentu aż do wykorzystania limitów pakietu Free.",
        "Do 1 000 zwierząt, 75 aktywnych hodowców i 500 MB plików — bez limitu czasu.",
        "Wyższe pakiety od 99 zł miesięcznie, dopiero gdy potrzebują Państwo więcej zasobów."
      ]
    },
    "risk": [
      "Mogą Państwo sprawdzić system przed podpisaniem umowy, bez opłat.",
      "Akceptacja oferty nie pobiera opłat. Wiążąca jest dopiero umowa zatwierdzona przez Zarząd.",
      "Raty bez odsetek i bez dopłat. Każdy wariant płatności to łącznie 7 000 zł.",
      "Dane Związku należą do Związku. Rejestr można wyeksportować do pliku.",
      "Przetwarzanie danych osobowych na podstawie umowy powierzenia (RODO)."
    ],
    "terms": [
      "Ceny są cenami końcowymi. Tovernet sp. z o.o. korzysta ze zwolnienia z VAT (art. 113 ust. 1 ustawy o VAT): faktury bez VAT.",
      "Akceptacja oferty jest prośbą o przygotowanie umowy. Wiążące warunki określa umowa zatwierdzona przez Zarząd.",
      "Raty wdrożenia są bez odsetek i dodatkowych opłat. Przy rezygnacji przed końcem rat pozostała część wdrożenia jest płatna zgodnie z umową.",
      "Pakiet Free nie ma opłaty abonamentowej ani limitu czasu. Płatny abonament jest fakturowany od uzgodnionego uruchomienia płatnego pakietu.",
      "Opłaty za płatności online są niezależne od wdrożenia i abonamentu, także w pakiecie Free.",
      "Rozwój poza uzgodnionym zakresem wdrożenia jest wyceniany osobno, aneksem.",
      "Pojemność pakietów Plus, Pro i Enterprise potwierdzamy przed ich uruchomieniem dla danego Związku."
    ],
    "trial": {
      "days": null,
      "limits": {
        "animals": 1000,
        "breeders": 75,
        "storageMb": 500
      },
      "points": [
        "Bez limitu czasu i bez podawania danych płatniczych. Obowiązują te same limity pakietu Free.",
        "Pełna podstawowa funkcjonalność: rejestr, panel hodowcy, dokumenty, płatności.",
        "Dokumenty testowe są wyraźnie oznaczone jako nieprodukcyjne.",
        "Płatności wyłącznie w trybie testowym: żadne prawdziwe pieniądze nie są pobierane.",
        "Po osiągnięciu limitu albo gdy zechcą Państwo pracować na prawdziwych danych, proponujemy uruchomienie produkcyjne. Nic nie pobieramy automatycznie."
      ],
      "limitLabels": {
        "animals": "zwierząt",
        "breeders": "hodowców",
        "storageMb": "MB plików"
      },
      "automaticCharges": false
    },
    "engine": "service-v1",
    "stages": [
      {
        "text": "Potwierdzamy zakres migracji, wzory dokumentów i sposób płatności.",
        "when": "grudzień 2026",
        "title": "Uzgodnienie zakresu i podpisanie umowy"
      },
      {
        "text": "Ustawienia, role, wygląd i płatności online.",
        "title": "Konfiguracja związku"
      },
      {
        "text": "Przenosimy uzgodnione rejestry i przygotowujemy wzory dokumentów.",
        "title": "Migracja danych i konfiguracja dokumentacji"
      },
      {
        "text": "Biuro i zarząd sprawdzają system na własnych danych, zanim zastąpi dotychczasową pracę.",
        "title": "Szkolenie oraz testy"
      },
      {
        "text": "Biuro pracuje w systemie, hodowcy dostają dostęp do panelu i płatności online.",
        "when": "cel: 1 stycznia 2027",
        "title": "Uruchomienie systemu"
      },
      {
        "text": "90 dni pomocy i poprawek w zakresie wdrożenia. Pakiet Free pozostaje bezpłatny bez limitu czasu, dopóki wystarczają jego zasoby.",
        "title": "Opieka wdrożeniowa"
      }
    ],
    "actions": [],
    "feature": null,
    "roadmap": [],
    "version": 1,
    "currency": "PLN",
    "customer": {
      "name": "",
      "audience": "Zarząd",
      "greeting": "Szanowni Państwo,",
      "shortName": ""
    },
    "packages": [
      {
        "key": "wdrozenie",
        "name": "Kompleksowe wdrożenie",
        "benefits": [
          {
            "text": "Logo i barwy, ustawienia biura, role i uprawnienia administracji. Każda zmiana zapisuje się w historii.",
            "title": "Dedykowana konfiguracja związku",
            "status": "implementation"
          },
          {
            "text": "Hodowcy, członkowie, hodowle, zwierzęta, mioty i składki w jednym rejestrze.",
            "title": "Cyfrowa baza hodowców i zwierząt",
            "status": "existing"
          },
          {
            "text": "Przenosimy uzgodnione dotychczasowe rejestry (np. arkusze hodowców i zwierząt). Zakres zapisujemy w umowie.",
            "title": "Migracja danych",
            "status": "implementation"
          },
          {
            "text": "Uzgodnione wzory dokumentów, rodowody i karty rejestracyjne w układzie Związku, tworzone z danych w rejestrze.",
            "title": "Dokumentacja związku",
            "status": "implementation"
          },
          {
            "text": "Wnioski hodowców z akceptacją biura, numeracja dokumentów, status opłat aktualizowany automatycznie po wpłacie online.",
            "title": "Automatyzacja obsługi administracyjnej",
            "status": "existing"
          },
          {
            "text": "Hodowca loguje się przez przeglądarkę, widzi swoje zwierzęta, dokumenty i opłaty, składa wnioski.",
            "title": "Panel hodowcy",
            "status": "existing"
          },
          {
            "text": "Konfiguracja KsięgaI Pay i podłączenie konta płatności Związku. BLIK i karta, wpłata od razu oznacza należność jako opłaconą.",
            "title": "Płatności online",
            "status": "existing"
          },
          {
            "text": "Szkolenie online dla biura i zarządu oraz pomoc w pierwszych tygodniach pracy.",
            "title": "Szkolenie administracji",
            "status": "implementation"
          },
          {
            "text": "Przejście na nowy system razem z Państwem, na prawdziwych danych.",
            "title": "Uruchomienie produkcyjne",
            "status": "implementation"
          },
          {
            "text": "Pytania i poprawki w uzgodnionym zakresie wdrożenia przez 90 dni od uruchomienia.",
            "title": "90 dni opieki wdrożeniowej",
            "status": "implementation"
          },
          {
            "text": "Po wdrożeniu można pracować na prawdziwych danych bez abonamentu, tak długo jak wystarczają limity Free. Opłaty za transakcje online pozostają osobne.",
            "title": "Bezpłatny pakiet produkcyjny Free",
            "status": "implementation"
          }
        ],
        "headline": "Uruchamiamy system za Państwa: konfiguracja, dane, dokumenty, płatności, szkolenie i 90 dni opieki.",
        "priceMinor": 700000,
        "recommended": true
      }
    ],
    "payments": {
      "lead": "Hodowcy opłacają dokumenty, rodowody, składki i inne należności bezpośrednio w systemie związku. Dzięki KsięgaI Pay wpłata jest od razu przypisana do właściwej należności, bez ręcznego sprawdzania przelewów.",
      "notes": [
        "Pakiet Free nie obejmuje opłat za płatności online: opłaty te naliczane są od każdej transakcji zgodnie z cennikiem.",
        "Opłaty za płatności są niezależne od ceny wdrożenia i abonamentu."
      ],
      "title": "Płatności, które rozliczają się automatycznie.",
      "kicker": "Płatności online",
      "actions": [
        {
          "key": "pay_product",
          "url": "https://www.ksiegai.pl/platnosci-online/",
          "note": "Strona produktu",
          "label": "KsięgaI Pay"
        }
      ],
      "parties": [
        {
          "name": "Związek",
          "role": "Odbiorca płatności hodowców. Środki należą do Związku i są wypłacane na jego rachunek."
        },
        {
          "name": "Stripe",
          "role": "Licencjonowany operator płatności. Przetwarza transakcje i prowadzi konto płatności Związku."
        },
        {
          "name": "KsięgaI Pay",
          "role": "Infrastruktura płatności i rozliczeń: linki, potwierdzenia, przypisanie wpłat do należności."
        },
        {
          "name": "Tovernet sp. z o.o.",
          "role": "Dostawca technologii i partner integracji. Nie przechowuje środków Związku i nie jest instytucją płatniczą."
        }
      ],
      "benefits": [
        {
          "text": "Najpopularniejsze metody płatności w Polsce.",
          "title": "BLIK i karta",
          "status": "existing"
        },
        {
          "text": "Biuro wysyła hodowcy link do konkretnej należności.",
          "title": "Indywidualne linki do płatności",
          "status": "existing"
        },
        {
          "text": "Po wpłacie należność zmienia status na „opłacone”, bez działania biura.",
          "title": "Automatyczne potwierdzenie",
          "status": "existing"
        },
        {
          "text": "Wpłata trafia do konkretnej opłaty hodowcy (np. rejestracja, składka).",
          "title": "Przypisanie do należności",
          "status": "existing"
        },
        {
          "text": "Każda płatność, zwrot i opłata widoczne w panelu konta płatności Związku.",
          "title": "Historia transakcji",
          "status": "existing"
        },
        {
          "text": "Środki trafiają na konto płatności Związku i są wypłacane na jego rachunek bankowy.",
          "title": "Wypłaty na rachunek Związku",
          "status": "existing"
        },
        {
          "text": "Podłączenie konta płatności i cennika opłat Związku robimy razem z Państwem.",
          "title": "Konfiguracja w cenie wdrożenia",
          "status": "implementation"
        }
      ],
      "feeSource": "Opłaty Stripe według cennika stripe.com/pl/pricing (stan na 21.11.2026). Stripe pobiera je bezpośrednio z płatności, na swoich warunkach.",
      "otherFees": [
        "Zwrot płatności: opłata KsięgaI Pay wraca proporcjonalnie do zwróconej kwoty. Opłata operatora za pierwotną transakcję nie jest zwracana.",
        "Spór (chargeback) zgłoszony przez bank płacącego: opłata Stripe według jego cennika.",
        "Płatności w obcej walucie i karty spoza EOG: według cennika Stripe.",
        "Wypłaty na polski rachunek w PLN: bez dodatkowej opłaty KsięgaI Pay."
      ],
      "accounting": {
        "text": "Opłata KsięgaI Pay jest pobierana automatycznie przy każdej płatności, więc nie wystawiamy za nią drugiego rachunku do zapłaty. Abonament i wdrożenie Tovernet fakturuje w Polsce, w złotych.",
        "title": "Przejrzyste koszty, bez podwójnych opłat.",
        "points": [
          "Opłata operatora płatności jest pobierana przez Stripe bezpośrednio od płatności, zgodnie z jego cennikiem.",
          "Opłata KsięgaI Pay jest potrącana automatycznie i widoczna przy każdej transakcji. Tovernet sp. z o.o. dokumentuje pobrane opłaty fakturą za miesiąc, bez dodatkowej płatności.",
          "Faktury Tovernet za wdrożenie i abonament: polska faktura, bez VAT (zwolnienie podmiotowe)."
        ]
      },
      "settlement": {
        "text": "Dane do rozliczenia są dostępne od pierwszego dnia: raport opłat w systemie Związku oraz transakcje, zwroty, opłaty i wypłaty netto w panelu konta płatności.",
        "items": [
          "Liczba zrealizowanych transakcji",
          "Suma wpłat",
          "Zwroty i korekty",
          "Opłaty operatora płatności",
          "Opłaty KsięgaI Pay",
          "Środki wypłacone netto"
        ],
        "title": "Rozliczenie miesięczne",
        "status": "existing"
      },
      "platformFee": {
        "bps": 80,
        "key": "ksiegai",
        "label": "Opłata KsięgaI Pay",
        "maxMinor": 800,
        "minMinor": 100,
        "fixedMinor": 0,
        "freeBelowMinor": 2000
      },
      "processorFees": [
        {
          "bps": 160,
          "key": "blik",
          "label": "BLIK",
          "fixedMinor": 100
        },
        {
          "bps": 150,
          "key": "card",
          "label": "Karta (standardowa z EOG)",
          "fixedMinor": 100
        },
        {
          "bps": 190,
          "key": "card_premium",
          "label": "Karta premium z EOG",
          "fixedMinor": 100
        }
      ]
    },
    "services": [
      {
        "key": "szablon",
        "name": "Dodatkowy wzór dokumentu",
        "status": "implementation",
        "unitMinor": 20000,
        "description": "Kolejny dokument w układzie Związku, ponad wzory uzgodnione we wdrożeniu.",
        "maxQuantity": 10
      },
      {
        "key": "szkolenie",
        "name": "Dodatkowe szkolenie online",
        "status": "implementation",
        "unitMinor": null,
        "description": "Na przykład dla nowej osoby w biurze albo dla hodowców.",
        "maxQuantity": 1
      },
      {
        "key": "rozwoj",
        "name": "Nowa funkcja na zamówienie",
        "status": "roadmap",
        "unitMinor": null,
        "description": "Rozwój poza uzgodnionym zakresem wdrożenia. Wyceniamy po ustaleniu wymagań, osobnym aneksem.",
        "maxQuantity": 1
      }
    ],
    "timeline": {
      "note": "Termin uruchomienia 1 stycznia 2027 jest celem: zależy od podpisania umowy, dostępności danych i gotowości do startu. Harmonogram przesuwa się razem z faktyczną datą uruchomienia. Harmonogram jest przykładem dla wybranego pakietu przy niezmienionym wykorzystaniu zasobów. Przejście z Free na płatny pakiet nie następuje automatycznie po upływie czasu.",
      "signMonth": "2026-12",
      "costMonths": 12,
      "activationDate": "2027-01-01"
    },
    "priceNote": "Ceny końcowe, bez VAT (zwolnienie podmiotowe).",
    "validUntil": "",
    "demoAccount": null,
    "arrangements": [
      {
        "key": "jednorazowo",
        "name": "Jednorazowo",
        "tagline": "Całość przy podpisaniu umowy.",
        "upfront": {
          "percent": 100
        },
        "instalments": 0,
        "upfrontWhen": "przy podpisaniu umowy"
      },
      {
        "key": "etapowo",
        "name": "Etapowo",
        "tagline": "Wpłata na start i 5 rat miesięcznych.",
        "upfront": {
          "minor": 200000
        },
        "instalments": 5,
        "upfrontWhen": "przy podpisaniu umowy"
      },
      {
        "key": "elastycznie",
        "name": "Elastycznie",
        "tagline": "Najniższa wpłata na start i 8 rat miesięcznych.",
        "upfront": {
          "minor": 140000
        },
        "instalments": 8,
        "upfrontWhen": "przy podpisaniu umowy"
      }
    ],
    "subscription": {
      "plans": [
        {
          "key": "free",
          "name": "Free",
          "limits": {
            "animals": 1000,
            "breeders": 75,
            "storageGb": 0.5
          },
          "points": [
            "Rzeczywista praca związku, nie wersja testowa",
            "Bez opłaty abonamentowej i bez limitu czasu w ramach pojemności",
            "100 dokumentów miesięcznie, 2 konta biura i 4 wzory dokumentów",
            "Płatności online rozliczane osobno"
          ],
          "recommended": true,
          "monthlyMinor": 0
        },
        {
          "key": "start",
          "name": "Start",
          "limits": {
            "animals": 10000,
            "breeders": 100,
            "storageGb": 5
          },
          "points": [
            "Pełna funkcjonalność systemu",
            "Hosting w UE, kopie zapasowe, bezpieczeństwo",
            "Standardowe aktualizacje"
          ],
          "recommended": false,
          "monthlyMinor": 9900
        },
        {
          "key": "standard",
          "name": "Standard",
          "limits": {
            "animals": 50000,
            "breeders": 500,
            "storageGb": 15
          },
          "points": [
            "Pełna funkcjonalność systemu",
            "Hosting w UE, kopie zapasowe, bezpieczeństwo",
            "Standardowe aktualizacje"
          ],
          "recommended": false,
          "monthlyMinor": 19900
        },
        {
          "key": "plus",
          "name": "Plus",
          "limits": {
            "animals": 250000,
            "breeders": 2500,
            "storageGb": 50
          },
          "points": [
            "Pełna funkcjonalność systemu",
            "Hosting w UE, kopie zapasowe, bezpieczeństwo",
            "Standardowe aktualizacje"
          ],
          "recommended": false,
          "monthlyMinor": 34900
        },
        {
          "key": "pro",
          "name": "Pro",
          "limits": {
            "animals": 1000000,
            "breeders": 10000,
            "storageGb": 100
          },
          "points": [
            "Pełna funkcjonalność systemu",
            "Hosting w UE, kopie zapasowe, bezpieczeństwo",
            "Standardowe aktualizacje"
          ],
          "recommended": false,
          "monthlyMinor": 59900
        },
        {
          "key": "enterprise",
          "from": true,
          "name": "Enterprise",
          "limits": {
            "animals": null,
            "breeders": null,
            "storageGb": null
          },
          "points": [
            "Pełna funkcjonalność systemu",
            "Hosting w UE, kopie zapasowe, bezpieczeństwo",
            "Standardowe aktualizacje",
            "Limity i warunki uzgadniane indywidualnie"
          ],
          "selectable": false,
          "recommended": false,
          "monthlyMinor": 99900
        }
      ],
      "included": [
        "Pakiet Free umożliwia pracę produkcyjną po wdrożeniu, bez opłaty abonamentowej i bez limitu czasu, dopóki wystarczają jego zasoby.",
        "Każdy pakiet obejmuje rejestr, panel hodowcy, dokumenty, hosting, kopie zapasowe, bezpieczeństwo i standardowe aktualizacje.",
        "Free: 100 dokumentów miesięcznie, 2 konta biura, 4 wzory dokumentów. Start i Standard: 600 dokumentów, 3 konta, 10 wzorów; Plus: 2 000, 10, 25; Pro: 6 000, 25, 60.",
        "Wykorzystanie zasobów można śledzić w ustawieniach. Zmiana pakietu następuje po uzgodnieniu, bez niespodziewanego automatycznego obciążenia."
      ],
      "separate": [
        "Opłaty transakcyjne za płatności online (także w Free) — patrz sekcja „Płatności”.",
        "Dodatkowe zasoby i rozwój poza uzgodnionym zakresem są rozliczane według odrębnie uzgodnionych warunków."
      ],
      "startsAt": "production_activation",
      "freeMonths": 0
    },
    "recommendedArrangement": "etapowo"
  },
  "required": [
    "validUntil",
    "customer.name",
    "customer.shortName"
  ]
};
