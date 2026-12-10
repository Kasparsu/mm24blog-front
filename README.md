# Nuxt Minimal Starter

Look at the [Nuxt documentation](https://nuxt.com/docs/getting-started/introduction) to learn more.

## Setup

Make sure to install dependencies:

```bash
# npm
npm install

# pnpm
pnpm install

# yarn
yarn install

# bun
bun install
```

## Development Server

Start the development server on `http://localhost:3000`:

```bash
# npm
npm run dev

# pnpm
pnpm dev

# yarn
yarn dev

# bun
bun run dev
```

## Production

Build the application for production:

```bash
# npm
npm run build

# pnpm
pnpm build

# yarn
yarn build

# bun
bun run build
```

Locally preview production build:

```bash
# npm
npm run preview

# pnpm
pnpm preview

# yarn
yarn preview

# bun
bun run preview
```

Check out the [deployment documentation](https://nuxt.com/docs/getting-started/deployment) for more information.


# Komponendiraamistike praktiline võrdlus

Iga raamistik on katsetamiseks eraldi harus. Kõik kolm haru lähtuvad algsest `main` harust.

## Harud

- `nuxtui_test` – Nuxt UI 4.13. Kasutab olemasolevat Nuxt UI moodulit ja `UNavigationMenu` komponenti. Paigaldus oli kõige lihtsam, sest raamistik oli algses projektis juba seadistatud. Blogi jaoks sobib hästi, sest komponendid on Nuxtiga tihedalt integreeritud ja navigeerimise loomine on lihtne.
- `primevue_test` – PrimeVue koos Nuxt mooduliga. Menüü on tehtud `Menubar` komponendiga. Seadistamisel tuleb lisada moodul ja PrimeVue sõltuvused; see sobib blogile, sest pakub palju valmis kasutajaliidese komponente.
- `elementplus_test` – Element Plus koos Nuxt mooduliga. Menüü kasutab `el-menu` ja `el-menu-item` komponente. Seadistamine on üsna sirgjooneline, kuid stiili ja komponentide kohandamine võib nõuda lisatööd; see sobib blogile, kui soovitakse klassikalist ja selget admin-/veebiliidest.

## Käivitamine

Igas harus:
```bash
bun install
bun run dev
```

Kõigis menüüdes on lingid avalehele, Cats, Kittens, Nuustik ja Murka. Lehe sisu kuvatakse menüü all `<NuxtPage />` abil.

## Märkus
PrimeVue ja Element Plus harudes tuleb pärast sõltuvuste muutmist käivitada `bun install`, et Bun uuendaks lock-faili. Projekti käivitamist tuleb kontrollida kohalikus keskkonnas.
