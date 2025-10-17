# Redmine Image Accordion - Wtyczka Chrome

Wtyczka do przeglądarki Chrome, która automatycznie zamienia obrazy w dziennikach (journal) Redmine na accordion, pozwalając użytkownikowi na pokazywanie/ukrywanie obrazów.

## Funkcje

- 🖼️ Automatyczne wykrywanie obrazów w divach z klasą `journal`
- 🎨 Zamiana obrazów na elegancki accordion
- 👆 Kliknij nagłówek aby pokazać/ukryć obraz
- 🔄 Automatyczne wykrywanie dynamicznie dodawanych treści
- ✨ Płynne animacje i przyjazny interfejs

## Instalacja

### Metoda 1: Tryb deweloperski (zalecane dla testowania)

1. Otwórz Chrome i przejdź do `chrome://extensions/`
2. Włącz "Tryb dewelopera" (przełącznik w prawym górnym rogu)
3. Kliknij "Załaduj rozpakowane rozszerzenie"
4. Wybierz folder z wtyczką (`/Users/szobi/code/redmine-img`)
5. Wtyczka zostanie zainstalowana i będzie działać na wszystkich stronach Redmine

### Metoda 2: Pakowanie do pliku .crx

1. W `chrome://extensions/` kliknij "Spakuj rozszerzenie"
2. Wybierz katalog z wtyczką
3. Chrome utworzy plik .crx, który możesz zainstalować

## Użycie

Po zainstalowaniu wtyczka działa automatycznie:

1. Otwórz dowolną stronę Redmine z dziennikami (journal)
2. Wszystkie obrazy w dziennikach zostaną automatycznie zamienione na accordion
3. Kliknij nagłówek accordiona aby pokazać/ukryć obraz
4. Ikona ▶ zmienia się na ▼ gdy accordion jest otwarty

## Struktura plików

```
redmine-img/
├── manifest.json       # Konfiguracja wtyczki Chrome
├── content.js         # Główna logika wtyczki
├── styles.css         # Stylowanie accordiona
├── README.md          # Ten plik
└── icon*.png          # Ikony (opcjonalne, można dodać później)
```

## Dostosowanie

### Zmiana stylu accordiona

Edytuj plik `styles.css` aby zmienić wygląd:

- Kolory tła
- Obramowanie
- Animacje
- Rozmiar czcionki

### Zmiana zachowania

Edytuj plik `content.js` aby zmienić:

- Domyślny stan accordiona (otwarty/zamknięty)
- Tekst w nagłówku
- Wykrywanie obrazów
- Animacje

## Rozwiązywanie problemów

### Wtyczka nie działa

- Sprawdź czy strona to rzeczywiście Redmine
- Upewnij się że divy mają klasę `journal`
- Sprawdź konsolę przeglądarki (F12) czy są błędy

### Obrazy nie są wykrywane

- Sprawdź czy obrazy znajdują się wewnątrz `div.journal`
- Możliwe że strona używa innych klas - dostosuj selektory w `content.js`

## Licencja

Wolne oprogramowanie - możesz modyfikować i dystrybuować według potrzeb.
