# Pulpit MC

Narzędzie do przygotowania i prowadzenia spotkań młodzieżówek Beloved, Source Youth i zjazdów SUM.

- `index.html` – aplikacja: planowanie, archiwum, scena. Logowanie kontem Google, dane w Firebase (Firestore).
- `scena/stage.js` – widok sceniczny (`mountStage` i jego CSS). Jeden plik dla aplikacji, strony `scena/` i pobranego pliku HTML. Zmiany sceny robi się tylko tutaj.
- `scena/index.html` – scena bez logowania. Plan przychodzi w linku (`#p=...`), strona nie wysyła go na żaden serwer.
- `config.js` – konfiguracja projektu Firebase (wartości publiczne).
- `firestore.rules` – reguły dostępu do bazy. Po każdej zmianie wklej je w konsoli Firebase.
- `lib/firebase-12.19.0.js` – biblioteka Firebase (app, auth, firestore) spakowana do jednego pliku, bez CDN.
- `artefakt/` – źródło poprzedniej wersji (artefakt na claude.ai).

Dostęp:
- administrator: dokument `admins/<gmail>` dodany ręcznie w konsoli Firebase;
- osoby z dostępem: `allow/<gmail>`, dodaje je administrator w aplikacji (⋯ → Profil → Osoby z dostępem);
- spotkania i zjazdy widzi administrator i osoby z pola `members` (przycisk „Kto widzi”).

W repozytorium nie ma żadnych danych spotkań ani danych osobowych, tylko kod.
Do testów bez bazy na localhost: `index.html?lokalnie` (zapis tylko w przeglądarce).

## Jak czytać `index.html`

Plik ma trzy części, w tej kolejności:
1. `<style>`: zmienne kolorów (jasny i ciemny tryb), potem style podstawowe, na końcu wygląd „liquid glass” (pasek u góry, dok, menu ⋯, karty).
2. Ikony SVG (`<symbol id="i-…">`), używane w kodzie przez `I('nazwa')`.
3. Skrypt aplikacji, podzielony nagłówkami `/* ---------- … ---------- */`: tekstowy widok planu, zapis, widoki (lista, zjazd, spotkanie, menu), piaskownica, baza gier, logowanie, akcje (`data-act` → `case` w obsłudze kliknięć), przeciąganie, start.

Stan trzyma obiekt `S`, a `render()` rysuje cały ekran od nowa. Kliknięcia obsługuje jeden nasłuch na `data-act`.

Dane: pola `minutes`, `start` i `actual` zostają w bazie dla zgodności, ale interfejs ich nie pokazuje. Kolejność sesji SUM to pole `pos`.
