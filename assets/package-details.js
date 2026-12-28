// OpenFA 0.4.6 (919b606), with Colony Automation captured in 0.5.0 (380706ad).
// Editorial content keyed by Store package ID. Paths are relative to assets/images/.
const packageDetails = new Map([
  ['openfa.accountants', {
    image: 'store/accountants.png',
    pl: {
      caption: 'Nadia Sato uzupełniła budżet pojazdów o 3 000 kredytów',
      description: 'Gdy zabraknie pieniędzy na budowę, księgowy może przelać brakującą kwotę z innego budżetu. Ty wybierasz źródła pieniędzy, kolejność ich użycia i limity przelewów. Zatrudnionych księgowych znajdziesz na liście personelu.'
    },
    en: {
      caption: 'Nadia Sato transferred 3,000 credits to the vehicle budget',
      description: 'If a construction project runs short of credits, an accountant can transfer the balance from another budget. Choose which accounts to draw from, set their priority and cap the transfers. Hired accountants appear on the personnel roster.'
    }
  }],
  ['openfa.advanced-munitions', {
    image: 'store/decoy.png',
    pl: {
      caption: 'Produkcja wabików Decoy Missile w kolonii Meridian',
      description: 'Wyślij Decoy Missile przed właściwą salwą. W połowie drogi pocisk rozdzieli się na cztery niegroźne cele. Każdy z nich może zająć obronę przeciwrakietową, zanim nadlecą głowice bojowe.'
    },
    en: {
      caption: 'Decoy Missiles in production at Meridian',
      description: 'Launch a Decoy Missile ahead of your warheads. Halfway to its destination it splits into four harmless targets. Each one can draw fire from the defending colony before the real salvo arrives.'
    }
  }],
  ['openfa.asteroid-fast-call', {
    image: 'store/fast-call.png',
    pl: {
      caption: 'Alt i cyfra przypisują numer asteroidzie. Ctrl+Alt+N pokazuje lub ukrywa numery',
      description: 'Wybierz asteroidę na mapie albo otwórz jej powierzchnię. Domyślnie Alt i cyfra przypisują skrót, a sama cyfra przenosi Cię do kolonii. Ctrl+Alt+N pokazuje lub ukrywa numery na mapie i powierzchni.'
    },
    en: {
      caption: 'Shortcuts for assigning asteroids to number keys and toggling the numbers',
      description: 'Select an asteroid on the map or open its surface. By default, Alt plus a digit assigns a shortcut and the digit alone takes you back. Ctrl+Alt+N toggles the numbers on the map and surface.'
    }
  }],
  ['openfa.automation-showcase', {
    image: 'store/automation.png',
    pl: {
      caption: 'Kopalnia zostawia w rezerwie cztery jednostki selenu i wysyła nadwyżkę do kolonii ze stocznią.',
      description: 'W wydaniu 0.5.0 znajdziesz ten pokaz wśród prezentacji demo pod nazwą „Szlak zaopatrzenia”. Zobacz, jak księgowa finansuje budowę dwóch myśliwców, a stocznia wysyła je na patrol. Po walce kamera śledzi uszkodzony statek aż do hangaru i z powrotem na orbitę.'
    },
    en: {
      caption: 'The mine keeps four units of selenium in reserve and ships the surplus to the colony with the shipyard.',
      description: 'Included in 0.5.0 as The Supply Line under Demo showcases. Watch an accountant fund two fighters and the shipyard send them on patrol. After combat, the camera follows a damaged fighter into the hangar for repairs and back into orbit.'
    }
  }],
  ['openfa.colony-reclamation', {
    image: 'store/reclamation.png',
    pl: {
      caption: 'Naprawa porzuconej fabryki broni kosztuje 688 kredytów, a budowa nowej 4 400',
      description: 'Po ponownym zasiedleniu asteroidy uruchom CPU. Żółte oznaczenia wskażą budynki, które możesz przejąć. Odzyskany generator zacznie działać od razu, a czynny zakład naprawczy pozwoli za kredyty uzupełnić uszkodzony pancerz.'
    },
    en: {
      caption: 'An abandoned Weapons Factory costs 688 credits to repair or 4,400 to rebuild',
      description: 'When you recolonise an asteroid, bring its CPU online. Yellow markers identify structures you can reclaim. A recovered generator starts working immediately. A working Repair Facility can then restore damaged armour for a fee.'
    }
  }],
  ['openfa.covert-operations', {
    image: 'store/covert.png',
    pl: {
      caption: 'Matt Shmaydinsky i jego siedem misji, w tym salwa rakietowa pod fałszywą flagą',
      description: 'Matt Shmaydinsky może odpalić rakiety z cudzej kolonii. Ty wybierasz cel, a atak zostanie przypisany frakcji, do której należą wyrzutnie. Pozostali agenci mogą przejąć transportowiec z rudą lub rakietami i dostarczyć go do wskazanej kolonii.'
    },
    en: {
      caption: 'Matt Shmaydinsky and his seven missions, including a false-flag missile salvo',
      description: 'Matt Shmaydinsky can launch missiles from another faction’s colony. You choose the target, and the attack appears to come from the faction that owns the launchers. The other agents can hijack an ore or missile transporter and deliver it to a colony of your choice.'
    }
  }],
  ['openfa.extended-ship-production', {
    image: 'store/shipyard.png',
    pl: {
      caption: 'Stocznia w Foundry buduje myśliwiec Assault Fighter i ma już zlecenie na następny',
      description: 'Zleć produkcję seryjną w stoczni lub doku orbitalnym. Gdy jeden statek będzie gotowy, rozpocznie się budowa kolejnego. W drugim polu możesz zmienić projekt serii albo ją zakończyć. Statek w pierwszym polu pozostanie w budowie.'
    },
    en: {
      caption: 'Foundry is building an Assault Fighter with a recurring order for the next one',
      description: 'Set a repeating design in a Ship Yard or Space Dock. As soon as one ship is finished, construction starts on the next. Change or cancel the series in the second slot while the current build continues in the first.'
    }
  }],
  ['openfa.interceptor-missle', {
    image: 'store/interceptor.png',
    pl: {
      caption: 'Koszt, czas budowy i zastosowanie pocisku Interceptor',
      description: 'Interceptor może samodzielnie przechwycić nadlatujący pocisk. W silosie wybierz tryb obronny, jeśli chcesz zachować rakiety na wypadek ataku. Możesz też przeznaczyć je do ostrzału innej asteroidy.'
    },
    en: {
      caption: 'Interceptor Missile cost, construction time and defensive role',
      description: 'An Interceptor can engage an incoming missile on its own. Set the silo to defence if you want to reserve missiles for the next attack. You can also use them to strike another asteroid.'
    }
  }],
  ['openfa.language.pl', {
    image: 'store/polish.png',
    pl: {
      caption: 'Katalog budowy z polskimi nazwami i opisem kwater mieszkalnych',
      description: 'Po wybraniu języka polskiego w ustawieniach gry zobaczysz przetłumaczone menu, nazwy budynków, opisy i komunikaty. Na zrzucie widać koszt budowy kwater oraz liczbę pracowników, których mogą pomieścić.'
    },
    en: {
      caption: 'Construction menu with Polish building names and a description of the living quarters',
      description: 'Select Polish in the game settings to switch menus, building names, descriptions and messages to Polish. The screenshot shows the construction cost and capacity of the living quarters.'
    }
  }],
  ['openfa.missile-tutorials', {
    image: 'store/tutorials.png',
    pl: {
      caption: 'Samouczek wyjaśnia, kiedy dwa wabiki rozdzielą się na osiem celów',
      description: 'Trzy scenariusze pokazują, jak obrona reaguje na własne pociski, kiedy wystrzelić Interceptor i jak osłonić salwę wabikami. Na minimapie możesz śledzić lot rakiet, pozostając w widoku kolonii.'
    },
    en: {
      caption: 'The tutorial explains when two decoys will split into eight targets',
      description: 'Three guided scenarios show how defences treat friendly missiles, when to launch an Interceptor and how to cover a salvo with decoys. The minimap lets you follow the missiles without leaving the colony.'
    }
  }],
  ['openfa.rare-asteroids', {
    image: 'store/asteroids.png',
    pl: {
      caption: 'Bogaty rdzeń asteroidy AST:QBV-741 zawiera 50 jednostek Traxium i 60 Nexosu',
      description: 'W nowej rozgrywce wśród niezasiedlonych asteroid możesz trafić na bogaty, radioaktywny rdzeń albo małą powierzchnię z cennymi złożami. Inne asteroidy szybko dryfują lub utrudniają produkcję wody. Kolonie startowe zachowują zwykłe warunki.'
    },
    en: {
      caption: 'The rich core of AST:QBV-741 contains 50 units of Traxium and 60 of Nexos',
      description: 'In a new game, unoccupied asteroids can have rich radioactive cores or valuable deposits on cramped surfaces. Others drift quickly or produce less water. Starting colonies retain their usual conditions.'
    }
  }],
  ['openfa.smuggler', {
    image: 'store/smuggler.png',
    pl: {
      caption: 'Dzięki rabatowi Liftera każda z pięciu dawek wirusa Phantom kosztuje 32 000 zamiast 64 000 kredytów',
      description: 'Lifter odwiedza kolonię jako handlarz. Z czasem możesz go zatrudnić jako nadzorcę kolonii i kupować wybrane towary taniej. Włącz dodatek przed rozpoczęciem nowej kampanii jednoosobowej w Classic lub OpenFA3D.'
    },
    en: {
      caption: 'With Lifter’s discount, each of the five doses of Phantom (APV) costs 32,000 credits instead of 64,000',
      description: 'Lifter visits your colony as a trader. You can later hire him as a supervisor and get discounts on selected goods. Enable the package before starting a new single-player campaign in Classic or OpenFA3D.'
    }
  }],
  ['openfa.openfa3d', {
    image: 'store/openfa3d.png',
    pl: {
      caption: 'Kolonia Foundry w OpenFA3D. Pośrodku widać dwa panele słoneczne, a po prawej kopułę CPU.',
      description: 'Obróć kamerę nad kolonią i przybliż zabudowania, żeby obejrzeć je z różnych stron. OpenFA3D działa bez plików graficznych z Fragile Allegiance. Na komputerze pakiet jest już częścią gry. W menu „Różne” ustaw „Grafika” na OpenFA3D i uruchom grę ponownie.'
    },
    en: {
      caption: 'Foundry in OpenFA3D, with two solar panels in the centre and the CPU dome on the right.',
      description: 'Rotate the camera over your colony and zoom in to see buildings from different angles. OpenFA3D works without the original Fragile Allegiance graphics. The desktop game includes the package. Under Misc, set Graphics assets to OpenFA3D and restart the game.'
    }
  }],
  ['openfa.standard', {
    image: 'store/standard.png',
    pl: {
      caption: 'Kolonia Erebus z podstawowego pakietu gry',
      description: 'To podstawowy pakiet OpenFA. Zawiera zasady rozgrywki, menu i angielskie teksty, z których korzystają również inne rozszerzenia. Plik standard.ofapkg jest częścią gry. Aktualizuj go razem z grą.'
    },
    en: {
      caption: 'Erebus colony running the base game package',
      description: 'This is the base package for OpenFA. It provides the game rules, menus and English text that other packages also use. The game includes standard.ofapkg. Update it along with the game.'
    }
  }],
  ['openfa.status-overlays', {
    image: 'store/status.png',
    pl: {
      caption: 'Paski pokazują postęp budowy i stan pancerza uszkodzonych obiektów',
      description: 'Paski przy budynkach pokazują uszkodzenia i postęp budowy. Stan statków sprawdzisz bezpośrednio w inwentarzu. Możesz włączać poszczególne warstwy niezależnie od siebie.'
    },
    en: {
      caption: 'Progress bars on construction sites and armour levels on damaged buildings',
      description: 'Bars on buildings show damage and construction progress. You can also check ship condition directly in the inventory. Turn individual layers on or off to suit the situation.'
    }
  }],
  ['openfa.strategic-planning-ui', {
    image: 'store/planning.png',
    pl: {
      caption: 'Bilans energii, powietrza, żywności i wody w kolonii Atlas',
      description: 'Porównuj zapasy, produkcję i ostrzeżenia w koloniach bez otwierania każdej asteroidy z osobna. Prognoza ruchu na mapie pokazuje położenie za 30, 60 lub 120 dni i ostrzega przed kolizją.'
    },
    en: {
      caption: 'Power, air, food and water balances for Atlas in the colony dashboard',
      description: 'Compare supplies, production and warnings across colonies without opening each asteroid. The motion forecast projects positions 30, 60 or 120 days ahead and warns of possible collisions.'
    }
  }],
  ['openfa.surface-planning-overlays', {
    image: 'store/coverage.png',
    pl: {
      caption: 'Błękitna siatka pokazuje zasięg ekranu ochronnego',
      description: 'Sprawdź, które pola są w zasięgu generatora osłony i gdzie zmieści się kolejny budynek. Przy wyborze miejsca zobaczysz, co blokuje budowę, na przykład brak środków lub wymaganej technologii.'
    },
    en: {
      caption: 'The blue grid marks the tiles protected by the Screen Generator',
      description: 'Check which tiles a Screen Generator protects and where a new building will fit. When you select a site, the overlay explains what prevents construction, such as a funding shortfall or missing research.'
    }
  }],
  ['openfa.surface-visual-enhancements', {
    image: 'store/effects.png',
    pl: {
      caption: 'Rusztowania na placach budowy i dym nad uszkodzonymi budynkami',
      description: 'Na placu budowy pojawiają się kolejno fundamenty, szkielet i fragmenty poszycia. Nad uszkodzonymi obiektami widać dym. Zmiany dotyczą wyglądu kolonii i nie wpływają na czas budowy.'
    },
    en: {
      caption: 'Scaffolding on construction sites and smoke rising from damaged buildings',
      description: 'Construction sites progress through foundations, a frame and a partly finished shell. Smoke rises from damaged structures. The effects change the look of your colony without affecting construction time.'
    }
  }],
  ['openfa.trader-navigation-reports', {
    image: 'store/traders.png',
    pl: {
      caption: 'Handlarz oferuje dane o zaznaczonym obszarze 4×4 za 16 000 kredytów',
      description: 'Wybierz raport obejmujący od 3×3 do 5×5 pól. Za dopłatą poznasz właścicieli asteroid. Kupione dane zobaczysz na mapie i minimapie, a kolejne pola znikną z nakładki, gdy sprawdzą je Twoje sensory.'
    },
    en: {
      caption: 'A trader offers a navigation report on the highlighted 4×4 area for 16,000 credits',
      description: 'Choose a report covering 3×3 to 5×5 cells. For an extra fee, it includes asteroid ownership. Purchased data appears on the map and minimap. Each cell leaves the overlay once your own sensors verify it.'
    }
  }]
]);
