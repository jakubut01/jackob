# OBSCURUM

React, TypeScript i Vite. Użyj Node.js 24 i npm.

## Praca lokalna

Po sklonowaniu wykonaj `npm ci`, potem `npm run dev`.
`npm run build` sprawdza typy i tworzy katalog dist.
`npm run check:worker` wykonuje próbę Wranglera bez publikacji.

## Produkcja

GitHub Actions sprawdza main po każdym pushu. Aby uruchomić wdrożenia,
w Settings → Secrets and variables → Actions dodaj dwa Repository secrets.

- CLOUDFLARE_ACCOUNT_ID — identyfikator konta z istniejącym Workerem.
- CLOUDFLARE_API_TOKEN — token Cloudflare z uprawnieniem Workers Scripts Edit ograniczony do tego konta.

Po zapisaniu sekretów wybierz Actions → OBSCURUM → Run workflow → main.
Bez sekretów uruchamia się tylko weryfikacja. Wdrożenie wymaga istniejącej
wersji blue-sun-8dd3 i publikuje wyłącznie wersję oznaczoną tagiem danego uruchomienia.
Domeny obscurum.pl i www.obscurum.pl pozostają zarządzane w panelu Cloudflare.
Nie synchronizujemy tras, wyzwalaczy ani rekordów DNS. Nie używaj zwykłego
wrangler deploy do inicjalizacji projektu.

## Materiały

Pliki w public są publicznie dostępne. Edytuj treści i dobór ujęć w src/config.ts.
Nie umieszczaj w public żadnych danych prywatnych. Tokenów nie zapisuj w kodzie
ani w zmiennych VITE_, ponieważ trafiają do przeglądarki.
