# railway-icons-site

Statyczna strona (Astro) hostująca ikony SVG usług Railway na GitLab Pages.
Strona główna pokazuje wszystkie ikony z `public/icons/` (podgląd na jasnym
i ciemnym tle) i pozwala skopiować publiczny URL pliku do wklejenia w panelu
Railway (ustawienia serwisu → ikona).

## Lokalnie

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # wynik w dist/
```

## Wdrożenie na GitLab Pages

1. Utwórz projekt w GitLabie i wypchnij to repozytorium na branch domyślny
   (`main`).
2. Pipeline `pages` z `.gitlab-ci.yml` zbuduje stronę i opublikuje ją pod
   adresem widocznym w **Deploy → Pages** (zwykle
   `https://<namespace>.gitlab.io/<projekt>`).
3. Adres bazowy (`base`) ustawia się automatycznie ze zmiennej `CI_PAGES_URL`
   — nie trzeba nic wpisywać w konfiguracji.

## Dodanie nowej ikony

1. Wrzuć plik `.svg` do `public/icons/` (jasne warianty do
   `public/icons/light/`).
2. Commit + push — lista na stronie generuje się automatycznie z katalogu
   przy buildzie.

Ikony pochodzą z [Lucide](https://lucide.dev) (ISC) i
[Simple Icons](https://simpleicons.org) (CC0) oraz oficjalnego logo
[Echo](https://echo.labstack.com).
