# Sri Vinayaka Travels — Complete Website Project

This is the updated React + TypeScript + Vite website package built around the supplied Sri Vinayaka Travels homepage reference.

## 1. Open the project

1. Extract this ZIP into a folder, for example `C:\Projects\Sri_Vinayaka_Travels`.
2. Open that folder in Visual Studio Code.
3. Open **Terminal → New Terminal**.

## 2. Install and run

Run these commands in the VS Code terminal:

```cmd
npm.cmd install
npm.cmd run dev
```

Open the local address printed by Vite (normally `http://localhost:5173`).

## 3. Production build

Run:

```cmd
npm.cmd run build
```

The production website is written to the `dist` folder.

## 4. Business details and WhatsApp setup

Edit `src/config/business.ts` to change contact details.

The phone link is already set to `tel:+919703230850`.

WhatsApp is enabled for the business number confirmed by the owner: `+91 9703230850`.

The configuration stores the international number as digits only:

```ts
whatsappNumber: "919703230850",
```

Each vehicle button opens WhatsApp with that vehicle's enquiry message pre-filled. The customer must press Send; the website never sends a message automatically. The URL message is encoded with `encodeURIComponent`.

## 5. Editable vehicle and page data

- `src/data/vehicles.ts` — vehicle names, seating, kilometre tariffs, minimum kilometres and image paths.
- `src/data/services.ts` — service-card labels and descriptions.
- `src/data/destinations.ts` — popular route cards and 30 gallery destinations.
- `src/config/business.ts` — name, proprietor, phone and WhatsApp configuration.

The published rates are labelled as **outstation tariff information**. No calculated daily minimum fare is displayed. Confirm tariff applicability and final pricing with the business before launch.

## 6. Images and reference fidelity

The supplied reference was a flattened homepage screenshot, not the original separate photography files. The package contains local crops from that screenshot for the hero scene, fleet, route, gallery and about images. These images have been gently upscaled and sharpened for clearer display on high-density screens. Enhancement cannot recreate fine detail that was not present in the source crops. They are reference-derived crops, not original high-resolution source photographs or a claim of third-party image licensing. Replace them with the business's approved original high-resolution photographs before production if available.

The business logo supplied by the owner is included at `public/images/sri-vinayaka-travels-logo.webp`; the compact Ganesha emblem crop is used in the header and footer, and `public/favicon.png` uses the same mark.

All images used by the website are local files under `public/images/`; no runtime image API or remote stock-photo URL is used.

## 7. Version 1 booking behaviour

- The old pickup/drop booking form is not displayed.
- Customers can call the business using the phone links.
- WhatsApp enquiry buttons open a pre-filled chat to the confirmed business number `+91 9703230850`; the customer sends the message manually.
- No customer login, database, Supabase, payment or fare calculator is included.
- Vehicle availability and final fare require direct confirmation by Sri Vinayaka Travels.

## 8. Preserve your previous project

Keep your backed-up project unchanged. Test this extracted folder separately first. When you are satisfied, you can move the completed source files into your working project.

## 9. Build verification note

The source files and stylesheet passed static syntax checks in the preparation environment, including verification that the referenced local image files exist. A complete `npm.cmd run build` could not be executed here because the environment could not resolve `registry.npmjs.org` while trying to install dependencies. Run the two npm commands above on your Windows development machine to install the dependencies and perform the full production build.
