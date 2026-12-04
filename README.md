# Two tickets, one seat left: five UI libraries at the box office

Nora wants to move two tickets to Saturday’s 21:30 screening of *Lunar Run*. There’s one seat left. Below is the same failed change in five libraries: one selected seat, three unavailable seats, and an explanation of what to do next. The images are browser captures, not AI-generated designs.

![Five implementations of the same failed booking change: date and screening controls, seat checkboxes and validation message](screenshots/booking/comparison.png)

## Try it locally

With Node.js 22.12+ and npm:

```sh
npm ci
npm run dev
```

Open the local address printed by Vite. There’s no account, API key, backend or paid service. Reloading or changing libraries resets the fictional bookings.

1. Find **Nora Ellis**, booking **#142**. Select **F08** and choose **Review change**. Saturday at 21:30 can’t accommodate two tickets.
2. Change **Screening** to **19:00**, select **F08** and **F09**, then review again. Press **Escape**: focus returns to **Review change** and the original booking stays put.
3. Review again and choose **Confirm move**. Look for the new screening, seats and **Moved** status in the register. Filter by **Moved** to find it again.
4. Switch libraries to repeat the task, or choose **Try Matinee green** to change a single brand setting.

## What actually came from each kit?

The register and editor use the same rules, copy and data. Each kit renders its **own controls**, not a shared set of controls with five color schemes. Names in the table refer to what this version of the demo uses, not everything a library offers.

| Widget | [coss UI](https://coss.com/ui) | [AlignUI](https://www.alignui.com/) | [daisyUI](https://daisyui.com/) | [HeroUI](https://www.heroui.com/) | [Ant Design](https://ant.design/) |
| --- | --- | --- | --- | --- | --- |
| Search, status filter, screening selector | Input, Base UI Select | Input, Radix Select | `input` and `select` classes on HTML controls | Input, Select + ListBox | Input, Select |
| Booking register | Table primitives | Table primitives | `table` on HTML table | Table with keyboard grid selection | Table with columns and data source |
| Page navigation | Pagination with previous/next triggers | Pagination items and navigation buttons | `join` + buttons | Pagination links and triggers | Pagination component |
| Detail panel | Card | Shared panel, not an AlignUI card | `card` | Card | Card |
| Date selection | Calendar (`@daypicker/react`) + Popover | Native date input inside AlignUI Input¹ | Native date input with `input` class | Calendar + Popover, `@internationalized/date` | DatePicker with Day.js |
| Seats | Base UI Checkbox | Radix Checkbox | `checkbox` on HTML inputs | Checkbox | Checkbox |
| Status / primary action | Badge / Button | Badge / Button | `badge` / `btn` | Chip / Button | Tag / Button |
| Inline validation / success receipt | Alert variants | Alert variants | `alert` classes | Alert variants | Alert variants |
| Confirm / Escape | Dialog (Base UI) | Modal (Radix) | Native `<dialog>` styled with `modal` | Modal | Modal |

¹ The [pinned AlignUI starter](https://github.com/alignui/alignui-nextjs-typescript-starter/tree/f37bd913a058ceca39d5bfc2369ec420018e5716) does include a calendar. Its `react-day-picker@8.10.1` declares a React peer range ending at 18; this app uses React 19. We chose a native date input instead of ignoring the incompatibility. That’s an integration choice, not a missing feature of AlignUI.

**Shared application code:** experiment navigation, two-column layout, film header, search/sort/filter/page state, seat inventory rules, empty-state copy and save handling. Selection and focus behavior can depend on wiring as well as the library: for example, AlignUI’s controlled modal explicitly restores focus to the review button. The success message is a persistent inline notice, not a toast. Nothing is written to a real booking system.

## What happens if you change just the primary color?

We tested the **Review change** button with keyboard focus, the selected booking row, and the button’s visible focus ring. One setting changed to `#00765f`; nothing else was retuned. Results are from the light-theme variants used here.

| Kit | One setting | Primary button | Selected row background | Focus ring |
| --- | --- | --- | --- | --- |
| coss UI | primary color in the local registry theme | Green | Stayed neutral | Stayed neutral; the button’s drop shadow changed |
| AlignUI | `--primary-base` | Green | No change | Stayed blue |
| daisyUI | `--color-primary` | Green | No change | Green |
| HeroUI | `--accent` | Green | No change | Green |
| Ant Design | `ConfigProvider` → `colorPrimary` | Green | Changed to a green tint | Changed to a green tint |

[Raw before/after computed styles](screenshots/booking/brand-test.json). This is a test of a single setting in this app, not a limit on how far any library can be customized.

## Full-size screenshots

| Library | Failed change | Open calendar | Confirmation |
| --- | --- | --- | --- |
| coss UI | [Booking](screenshots/booking/coss-unavailable.png) | [Calendar](screenshots/booking/coss-calendar.png) | [Dialog](screenshots/booking/coss-confirm.png) |
| AlignUI | [Booking](screenshots/booking/align-unavailable.png) | Browser-native picker | [Dialog](screenshots/booking/align-confirm.png) |
| daisyUI | [Booking](screenshots/booking/daisy-unavailable.png) | Browser-native picker | [Dialog](screenshots/booking/daisy-confirm.png) |
| HeroUI | [Booking](screenshots/booking/hero-unavailable.png) | [Calendar](screenshots/booking/hero-calendar.png) | [Dialog](screenshots/booking/hero-confirm.png) |
| Ant Design | [Booking](screenshots/booking/ant-unavailable.png) | [Calendar](screenshots/booking/ant-calendar.png) | [Dialog](screenshots/booking/ant-confirm.png) |

The form captures use the same 1240 × 760 CSS-pixel viewport at 2× resolution. The comparison figure uses actual crops from those forms. Browser-native date popups aren’t part of the page screenshot; we haven’t substituted imitations.

## Reproduce the evidence

With Google Chrome installed:

```sh
npm run build
npm run capture
```

These commands run both experiments. The booking capture exercises search and empty results, status filtering, sort, pagination, date and screening changes, unavailable seats, recovery, confirmation, Escape/focus return, the saved row and mobile overflow. Screenshots are generated from the local build with external HTTP requests blocked. See [`src/workflow/kits/`](src/workflow/kits/) for the five implementations and [`workflow-capture.mjs`](workflow-capture.mjs) for the checks.

The original [button-and-badge comparison](screenshots/comparison.png) is still available through **Inbox** (`?view=inbox&kit=coss`).

**Sources:** [Brendan Jowett’s video](https://www.youtube.com/watch?v=K8Fwli2qd9A) supplied the shortlist. coss UI’s [registry components](https://github.com/cosscom/ui/tree/106c20b698cad8f7a3f549fd55747a641c8cfd40/apps/ui/registry/default/ui) and AlignUI’s [starter](https://github.com/alignui/alignui-nextjs-typescript-starter/tree/f37bd913a058ceca39d5bfc2369ec420018e5716) are included under their respective [coss](vendor/coss/LICENSE) and [AlignUI](vendor/align/LICENSE) license notices. The local coss theme uses light [registry tokens](https://coss.com/ui/r/style.json); AlignUI’s class helpers are adapted for this app. npm packages are version-locked.
