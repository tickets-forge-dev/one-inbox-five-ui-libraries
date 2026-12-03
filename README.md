# One inbox, five UI libraries

Nora bought two movie tickets and got one barcode. Here’s the same box office inbox with five different sets of controls. Look at **Assign to Maya** next to **Resolve ticket**: which action would you notice first?

![The same ticket status and agent actions rendered by coss UI, AlignUI, daisyUI, HeroUI and Ant Design](screenshots/comparison.png)

## Choose by the control, not the whole screenshot

| Library | What to look at in this example | Full screenshot |
| --- | --- | --- |
| [coss UI](https://coss.com/ui) | A charcoal Resolve button leaves color to the Open and Urgent badges. A useful starting point if status should carry the color. | [View inbox](screenshots/coss.png) |
| [AlignUI](https://www.alignui.com/) | The status pills have leading dots. The blue primary action stands out next to the thin outline on Assign. | [View inbox](screenshots/align.png) |
| [daisyUI](https://daisyui.com/) | Compare the dark outline on Assign with the violet Resolve button. Try this one if you want to style ordinary HTML buttons with classes instead of a React component API. | [View inbox](screenshots/daisy.png) |
| [HeroUI](https://www.heroui.com/) | Both actions are pill-shaped. The filled versus outlined treatment distinguishes their roles without changing their silhouette. | [View inbox](screenshots/hero.png) |
| [Ant Design](https://ant.design/) | The rectangular status tags and compact buttons fit this queue without drawing much attention away from the message. | [View inbox](screenshots/ant.png) |

The layout, copy, illustration and four fictional bookings are shared. Each kit supplies the actual buttons and badges (chips or tags), using the variants in [`src/kits`](src/kits). The header selector reloads the page so only one kit’s styles apply at a time. These are five implementations of **one** screen, not five independent AI generations or a ranking of the entire libraries.

## Run it on your computer

With Node.js 22.12+ and npm:

```sh
npm ci
npm run dev
```

Open the local address printed by Vite. Use **UI library** to switch kits. Filter to urgent tickets, open one, assign it to Maya, then resolve or reopen it. Switching kits or reloading resets the mock data. There’s no backend, account, model call or API key.

## Reproduce the article images

With Google Chrome installed:

```sh
npm run build
npm run capture
```

The capture script serves the build on loopback, opens the same ticket at 1120 × 760 CSS pixels (2× resolution), and writes the five PNGs plus the comparison sheet to [`screenshots/`](screenshots/). It checks the controls and mobile overflow for every kit. The comparison sheet uses crops from the rendered controls, not hand-drawn imitations.

**Sources:** Brendan Jowett’s [video](https://www.youtube.com/watch?v=K8Fwli2qd9A) supplied the shortlist, not these screenshots. coss UI [registry components](https://github.com/cosscom/ui/tree/106c20b698cad8f7a3f549fd55747a641c8cfd40/apps/ui/registry/default/ui) and [light theme tokens](https://coss.com/ui/r/style.json), and AlignUI’s [official starter](https://github.com/alignui/alignui-nextjs-typescript-starter/tree/f37bd913a058ceca39d5bfc2369ec420018e5716) are included with their [coss](vendor/coss/LICENSE) and [AlignUI](vendor/align/LICENSE) license notices. The AlignUI variant helper is simplified because this demo passes no custom utility overrides. The other kits are version-locked npm dependencies.
