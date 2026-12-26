# Changelog

## 2026-12-26 - version 9.5.21

- Stop, Reset, Deny and leaving the page now end the agent demo's stream. They only changed the state, so the mock script's timers kept firing into a buffer nobody read, and a run denied or stopped at the approval pause waited forever. The run's `AbortController` cancels the reader when it aborts now. Nothing changes on screen.
- The ai-agent-patterns write-up has a dated update on it.

## 2026-12-26 - version 9.5.20

- Keyboard users can create an event from the calendar's month view. Each day cell had an Enter and Space handler but couldn't take focus, and an eslint-disable hid the warning. The day number is now a button named like "Create event on Friday, July 10", with a focus ring, and clicking anywhere in the cell still works.
- The calendar write-up has a dated update on it.

## 2026-12-26 - version 9.5.19

- The gallery wall's print estimate adds up. The tax line and the total were rounded separately, so $1.50 in Ontario showed $0.20 of tax and a $1.69 total. The total is now the subtotal plus the tax line, both rounded with `toCents`. Across subtotals from $0.01 to $2,000 at every province rate, 5,240 had been a cent off. Totals that already added up don't change.

## 2026-12-26 - version 9.5.18

- Plumbing, no visible change: seven components each had their own "has the page hydrated yet?" check, under four names, and one of them returned the opposite boolean. They all use one `useHydrated` hook now.

## 2026-12-26 - version 9.5.17

- A store's Tax tab groups sales into months that start at midnight in your time zone, and says so under Remittance history. It cut the UTC timestamp, so a 9pm June 30 sale in Toronto counted in July. Sales are still stored in UTC. The store page's Sales, Alerts and Promotions tabs still use the store's zone.
- The operator write-up has a dated update on it, and its overview names the Tax tab as the one that follows the viewer.

## 2026-12-26 - version 9.5.16

- The budget starts its billing cycle and its week, month and year history at midnight in your own time zone, and says which. They were cut at midnight UTC while expenses are entered on the local clock, so in Toronto anything after 7pm (8pm in summer) on the last day of a month counted in the next one, and the same went for the evening before the cycle start day and Sunday evenings in the weekly view. Expenses are still stored in UTC. The "This cycle" card reads "since 9/1/2026, midnight Toronto time", and the history ends with a line naming the zone.
- The budget write-up has a dated update on it, since it said the cycle was computed in UTC on purpose.

## 2026-12-26 - version 9.5.15

- `toCents` rounds half cents away from zero. `toCents(1.005)` gave 1.00 because `1.005 * 100` is 100.49999999999999, so Alberta GST on $161.70 came out at $8.08 instead of $8.09, and `toCents(-0.125)` gave -0.12 while 0.125 gave 0.13, so a refund didn't mirror its charge. Everything else rounds as before.
- portfolio_api 6.6.2 makes the same change to `roundCents`, and both parity tests pin the case, so ship the two together.

## 2026-12-26 - version 9.5.14

- The agent demo on /learn/ai-agent-patterns follows new content down its timeline while you're within 100px of the bottom, and stays put once you scroll up. Nothing scrolled it before, so streamed text, tool cards and the approval gate landed below the fold, and the Scroll to bottom button never appeared because content growing fires no scroll event.
- The ai-agent-patterns write-up has a dated update on it, since its auto-scroll section described behaviour the demo didn't have.

## 2026-12-26 - version 9.5.13

- The "Searching cards…" spinner in the event modal's card search shows while a search is out. The query had `placeholderData: []`, which makes TanStack Query report success for the whole fetch, so `isLoading` never turned true and a search with no results looked the same as one still running. A term that's already cached doesn't flash the spinner.

## 2026-12-26 - version 9.5.12

- The calendar keeps the events it has on screen while a new date window loads. Scrolling on to the next period or changing view swapped them for the server-rendered month, or for nothing, until the fetch landed, and with nothing the scroll area dimmed and stopped taking the pointer mid-scroll. A static `placeholderData` is reused for every new query key, so it's a function of the last window's data now.
- Switching calendars shows the loading state rather than the last calendar's events, and the server seed is narrowed to the chosen calendar instead of showing every calendar's events under it.
- The calendar write-up has a dated update on it.

## 2026-12-26 - version 9.5.11

- An unacknowledged critical alert stays in the field ops queue when newer alerts pile up. The queue keeps 20 alerts and trimmed them newest first, so 20 newer info alerts pushed a critical one out, which broke what 9.5.0 promised. It now trims in the order the console shows them (unacknowledged first, then severity, then newest), so the least pressing alerts go first and an acknowledged one is the first to go.
- The field ops write-up has a dated update on it.

## 2026-12-26 - version 9.5.10

- Overlapping events in the calendar's day and week views no longer draw on top of each other. Each event's width came from only the events it directly overlapped, so two overlapping events could split the column by different counts, one at 33–67% and the other at 50–75%. Events chained together by overlaps now share one column count, and a separate stretch of the day keeps its own. A throwaway fuzz run over 3,000 random days went from 756 collisions to none.
- The calendar write-up has a dated update on it.

## 2026-12-26 - version 9.5.9

- Ripping a Card Lab pack during an ESPN outage says the slate couldn't be rebuilt (503) for every slate kind, instead of "No cards to rip from this slate". The nightly, NFL week and NFL season loaders report an outage with an error flag rather than throwing, and only the NBA season branch looked at it. A slate that was read and really has no cards still gets the 409.

## 2026-12-26 - version 9.5.8

- Changing a flag when the session is still there but Auth0 can't hand over a token answers `401 Sign in to change this flag` instead of a bare 500. That happens with an expired refresh token or an Auth0 error. It's the same status the other signed-in routes give when the token lookup fails, and it's logged as a warning. The flag console doesn't ask them to sign in yet; that's issue #800.

## 2026-12-26 - version 9.5.7

- The vitals alert no longer closes its GitHub issue on a run that couldn't read by-page or by-version. A failed read became an empty list, which looks the same as a clean one, so an issue opened for a single Poor page was closed as "All vitals are back within thresholds" whenever that section was down, with the page possibly still Poor. A run like that can still open or update the issue from what it did read, but it answers `{ dispatched: false, incomplete: true }` and leaves closing to a run that reads everything.
- The vitals write-up has a dated update on it.

## 2026-12-26 - version 9.5.6

- A real store's Promotions panel and restock history say they couldn't load when portfolio_api is down, instead of showing an empty list. Both fell back to the seed, which only knows the stores it made up, so a real store got `[]` and read as having no promotions. They go through `seedForStore` like the other per-store reads now: a seeded store still gets its seed data, and a real one gets a 503 that both panels already show.
- The operator write-up has a dated update on it, and its overview no longer says every read falls back to the seed.

## 2026-12-26 - version 9.5.5

- Five operator GET routes (a store, its promotions, its restock sessions, one restock session and a promotion's performance) answer a bad id with `400 Invalid identifier` instead of a bare 500 with an empty body. They were the last ones not wrapped in `withOperatorErrors`, so the other operator errors get their usual status and message on them too.

## 2026-12-26 - version 9.5.4

- A signed-out visit to a protected page keeps its query string through the login. The proxy set `returnTo` to the path alone, so a check-in display link, `/check-in/display?site=abc`, came back from Auth0 as `/check-in/display` with no site to show, and the Google Calendar callback on `/settings` lost its code when the session had lapsed. `returnTo` is still a same-origin relative path, and the SDK still refuses anything else.
- The login-redirect write-up has a section on this, the fourth bug at the same choke point.

## 2026-12-26 - version 9.5.3

- Removing an ESPN league from a ZeroProof league no longer reports success when the backend refused it. The league route answered 204 whatever came back, so a 403 for someone who isn't the commissioner, a 404 or a 500 all looked like it worked, and the league just stayed in the list. It now passes the backend's status through with "Failed to remove ESPN league", the same as the admin route, and the league page shows the error.

## 2026-11-26 - version 9.5.2

- The field ops console fits the window on wide screens. Each new alert used to make the page taller, so after a few minutes the newest ones were below the fold and reading them scrolled the map out of view. The alert queue now scrolls in its own column, can be focused to scroll from the keyboard, and keeps its heading pinned. The map stretches to fill the height that's left, and the camera tile drops from a full 16:9 frame to 224px. With 30 alerts sent in, a 900px window went from a 2761px page to 900px. A Playwright test fakes the socket and fails if the page is taller than the window, since jsdom can't measure layout. Below 1024px wide it stays one scrolling column, with the queue capped at 384px.
- The field ops write-up has a dated update on it, including the first fix that still left the page 162px too tall.

## 2026-11-25 - version 9.5.1

- The field ops console gets its feed over a WebSocket from portfolio_api 6.6.0 instead of server-sent events. It reconnects after a drop with a growing delay (1s up to 10s) and asks for everything since the last sequence it saw, and the server replays the missed seconds, at most 60. SSE reconnected on its own but could not say what it missed, so alerts raised during a drop were lost.
- A Next route can't upgrade a connection, so the browser connects straight to the API and the CSP allows the ws form of the API origin. The `/api/field-ops/stream` proxy is deleted.

## 2026-11-25 - version 9.5.0

- A simulated field console at /lab/field-ops: six fake tracks on a 3D map, a camera tile for the selected one, and an alert queue where a critical alert stays on top until someone acknowledges it. It's built for a screen where a missed update costs something. A track that stops reporting is marked STALE in words and keeps its last position, the status line says how old the picture is when the link drops, and a low bandwidth switch slows updates to every 5s and pauses video. The track list carries everything the map does, so it works from the keyboard.
- The data comes from real endpoints in portfolio_api 6.5.0 (`GET /api/field-ops/snapshot` and an SSE `GET /api/field-ops/stream`), which this app proxies same-origin. Deploy portfolio_api first.

## 2026-11-24 - version 9.4.1

- The agent-run demo on /learn/ai-agent-patterns now runs on an XState machine instead of a hand-written reducer. The old reducer opened nearly every case by checking the status and returning early, which is a transition table written as code. In the machine each state lists the events it accepts and drops the rest. `useAgentRun` keeps the same return value and the page is untouched. The 35 reducer cases run against the machine, and the identity checks became equality checks because a machine returns a new snapshot. Adds `xstate` and `@xstate/react`. The ai-agent-patterns write-up has a dated update on it.

## 2026-11-23 - version 9.4.0

- A new home page, v7, built from my November mockup. A split hero puts the headline beside the same facts written as a TypeScript object in an editor panel. Under it a marquee lists the stack as package@version, with versions read from package.json. Four apps sit on an offset grid, their screenshots in grayscale until you point at one. A sticky about panel runs beside a timeline taken from my résumé, three figures are imported rather than typed, and the page closes on contact. v6 moves to the /discover archive.
- The rest of the site picks up the same language through the shared pieces instead of page by page. PageHeader sits full width at the top and lifts into a centered floating pill once the page scrolls. It stays inside the same 56px box, so sub-bars pinned under it don't move. A breadcrumb that starts at `/` now shows the paul—explore wordmark as its home link, and the crumbs are set in mono. The backdrop behind every PageShell page is now a drifting line grid that fades out toward the edges. The old aurora blobs are gone and a faint, still tint keeps each feature's accent. h2 and h3 move onto the display face, and PageIntro's eyebrow becomes a mono label in the accent colour.
- The mockup's second accent was cyan. The palette sweep keeps stock Tailwind ramps out of live code, and the design system's cyan is stock cyan, so the cool accent is a deeper verdigris step instead.
- The grid only drifts, the marquee only slides and the proof headline only cycles its last word when the OS allows motion. A guard test checks the grid's drift is gated.
- The hero editor's work.ts tab is real now. It's a keyboard-operable tab that lists six projects the grid doesn't show, each one a link with a comment saying what it is, and the window eases to the new file's height instead of jumping. Long lines soft-wrap with a hanging indent instead of scrolling the panel sideways.
- The work grid's stagger comes from the screenshots' own heights instead of a fixed 72px offset, which had the Operator tile running into the caption above it at every width. Both columns now get the same gutter, and the tile arrows are gone.
- The homepage type and spacing are pulled in. Every section heading is one size, so the contact line no longer outsizes the hero. The timeline years and figures shrink to match, the rules between sections are gone, sections sit about half as far apart, and the footer drops its link to past editions.
- The header's Work, About and Contact links glide to their section on the homepage when motion is allowed, and jump straight there when it isn't. The timeline shows every résumé point, not just the first, and the Refmint role says what the job was: the wallet interface for a web3 user-acquisition and analytics tool.
- On small windows the floating header keeps a gap at the edges instead of running full width between 640px and 768px, and the menu button is rounded so it sits inside the pill instead of clipping its curve. The pill also floats 8px below the top of the window. Its margin had been collapsing through the header, which left it flush with the edge, so it drops with a relative offset now and the header box stays 56px tall.
- The old backdrop covered the whole page with a gradient, and axe can't measure contrast through a gradient, so it marked most text below the fold "incomplete" and the a11y scan passed without checking it. The new grid is fixed to the viewport, the scan can see that text again, and it found real failures. The fixes: deprecated thought cards no longer fade to 70% (the label still says deprecated), a disabled flag dims its slider rather than its "% on" readout, and the /learn numbers use the muted token instead of half-opacity text. On the glass cards the operator freshness labels, the store cards' alert count and the tickets "Shipped in" link take one step darker in light mode, the loss report's unit note drops its 80% opacity, and the homepage's tile chips use a darker ink.

## 2026-11-22 - version 9.3.5

- The codebase-audit write-up has a dated update on the third stack: the shared bracket that called itself private during an outage, the two lower PRs a full test run caught me breaking after I'd only run each PR's own folders, the four write-up timelines that stopped partway down, why the hub's updates card stays typed by hand, and the audit items I left alone because they were wrong. It also says where I fell short: I meant to give every PR a full test run before writing its body, and three of them still went up with folder runs. The risk route's separate five-second timeout is written up as a decision rather than a fix; the route still calls `fetch` directly, and only the constant got a name. Its what's-next list drops the ZeroProof body item, which shipped, and the risk timeout, which stays as it is on purpose, and names the calendar GET question instead.

## 2026-11-22 - version 9.3.4

- A saved theme that isn't light, dark or system now falls back to system. The provider cast whatever was in localStorage to a theme, and the pre-paint script wrote it straight onto `data-theme`, so a stray value left the page in no theme at all. The storage key and the pre-paint script both live in one module now, and a test runs that script against a saved "blue" to check it lands on light or dark.
- The memoization and hash-map demos flash with `useTransientValue` instead of a bare `setTimeout`. Clicking twice inside the flash used to let the first click's timer end the second flash early, and leaving the page left the timer running. The hook gains a `clear` for the demos' reset buttons. The 3D world's "token found" toast moves onto it too.
- A `?w=` link on /world is checked against the weather dressing table instead of a list of six conditions typed out beside it.
- Card Lab's nightly cards work again. ESPN started answering every scoreboard date range with `400 Failed to get events endpoint.`, so the scan back through twelve-day windows read nothing and the NBA view quietly fell back to season cards. It now reads a calendar month at a time, which ESPN still serves, with `limit=1000` because a month of NBA games runs past the default cap of 100.
- When ESPN can't be reached, Card Lab says so instead of "No games with box scores on this slate yet". The NFL week reader and the nightly reader both treated an outage as a quiet night. The NBA landing view still falls back to season cards during an outage, since those come from the league read and usually still load; a night or the Nightly tab asked for by name shows the error.
- Server plumbing, no visible change: the NFL and nightly readers share one ESPN JSON fetch, and the weekly NFL URL is built by the same helper as the league URL.

## 2026-11-22 - version 9.3.3

- The Updates card on the hub showed three entries from version 5, so it advertised a site two majors old. It now shows the three newest public updates. The list is still typed out by hand, because reading the changelog file from a client module would ship all 75 KB of it with the hub, so a test fails when a new entry lands and the card falls behind.
- Four write-ups had a timeline at the top that missed updates further down: TCG listed one of its four, vitals three of six, the work portfolio two of four, deployment two of three. They list them all now, newest first, and a test checks every page with a timeline in both directions.
- The budget card picks up its colour token like the other hub cards. The token was defined in tokens.css but nothing mapped the card to it; a test now checks every feature with a token is mapped, and every mapping points at a token that exists.

## 2026-11-22 - version 9.3.2

- A shared bracket link no longer says "This bracket isn't publicly available yet" when the backend is down. The public picks route treated any failure as a missing bracket, so an outage looked like a private one; now only a 404 means missing, anything else answers 502 with "Couldn't load these picks right now", and the view shows that instead. A 404 also isn't retried any more, so a private bracket says so straight away instead of after about seven seconds of retries that could never succeed. An outage still gets its three.
- The admin ESPN leagues list shows the server's reason when loading fails, the same way the add and remove buttons already did.
- Server plumbing, no visible change: the "token if signed in" lookup that three public routes, the vitals proxy and the vitals page each copied now lives once in `getOptionalToken`, the operator client reads the API URL from `apiUrl` instead of a module that pulls in auth0, the risk demo's 5 second timeout has a name, and the ZeroProof track route loses a catch that `fetchUpstream` made unreachable.

## 2026-11-22 - version 9.3.1

- Five ZeroProof writes (placing a bet, opening a wallet, creating, joining, and adding an ESPN league to a league) now check their request body before it leaves the site. They used to forward whatever JSON arrived, or `{}` when it wasn't JSON, so a malformed slip cost a round trip to the API and a stray field went along for the ride. Each now parses against a copy of the backend's own schema and answers 400 straight away; the rules that need several fields at once, like a target above the starting bankroll, still come from the backend with its message intact. A refused body says which field was wrong in words, like "Max members must be a number", rather than "Invalid request body", since the forms put that sentence on screen. The forms also stop the two that were easy to send: Max members is required and at least 2, and a stake that rounds to nothing, like $0.001, says "Enter at least $0.01" beside it instead of going to the server.

## 2026-11-22 - version 9.3.0

- The About band gets an experience card: a Work and Education switch over a dated timeline, after the reference site's tabbed card. Every entry is lifted from the résumé in public/resume, so the landing can't claim more than the PDF does. It uses the design system's Timeline, an ordered list with a `<time>` per entry, with the date moved above the role so it reads like a résumé. With the photo stack and the typed heading, this finishes the About band, so the version moves to 9.3.0 and the public updates feed gets an entry for it.

## 2026-11-22 - version 9.2.54

- The About band's heading types itself out the first time it scrolls into view, with an accent bar under it that grows as it goes. Only the visible layer types; screen readers get the whole sentence from the first render, an invisible copy holds the line's space so nothing below it jumps, and anyone who prefers reduced motion sees it whole. The page arrives with the whole sentence showing, so it's there without JavaScript and on a jump to `/#about`; it only clears and starts typing once the browser reports where the heading sits. The heading drops the accent full stop it used to end on; the growing bar underneath takes its place.

## 2026-11-22 - version 9.2.53

- The landing has an About band after the projects. It says who builds this and what I care about, with a photo stack beside it: three of the site's own screens (the operator dashboard, the design system and the 3D world), tilted on top of each other. They fan out on hover or when a card takes focus, and each one opens its app. The fan is a transition, so it's off for anyone who prefers reduced motion. The sections after it renumber to 04 and 05.
- The v5 redesign write-up has a dated update on the band: why the photos are screens, the front card that was painted behind the others, the fan that pushed past a phone screen, and the CSS parts no test covers yet.

## 2026-11-22 - version 9.2.52

- The site describes itself the way the landing does. The web app manifest, the root layout's fallback description and the share image still led with NBA stats and a Pokémon TCG browser, long after the landing became about lead front-end work. They now all read one `SITE_DESCRIPTION`, the same line the home page uses, and a test fails if any of them goes back to its own copy.

## 2026-11-22 - version 9.2.51

- The landing names what the site is built on. Under the figures in "Under the surface" there's now a phone-framed rail of the runtime and testing tools behind it, from Next.js and TanStack Query through Vitest, Playwright and Stryker. It looks like a ticker but only moves when the visitor scrolls, swipes or presses its buttons, because a strip that moves on its own needs a pause control and the design system's ticker only stops on hover. The vitals link above it also gets its dark-mode colour back; the package was colouring the inner link itself, which axe had been unable to see until the rail moved the layout. Every label is backed by a test that the package it names is actually installed, so the list can't outlive a dependency.

## 2026-11-22 - version 9.2.50

- Research source settings and reviewed interview topics now follow you across open tabs. Turning a journal off in one tab used to leave every other tab searching it until a reload, and research settings didn't notice cleared site data either, because they were read once and cached for the life of the page. Both hooks now sit on one small localStorage store that re-reads when the stored value changes and listens for other tabs writing it.
- With storage blocked (third-party cookie blocking, a sandboxed iframe), the browser throws on any touch of `localStorage`. The old research hook read it inside a try and fell back to the defaults, and the first cut of the shared store dropped that guard, so /research would have crashed instead. The store reads through one guarded helper now, and a write still applies for the rest of the visit.

## 2026-11-22 - version 9.2.49

- The landing page's test figure counts again. It's regenerated by a script that was wired up as a `prebuild` hook, and pnpm doesn't run those, so every deploy shipped the last number someone committed: 3,499, against more than 6,400 tests in the repo. The count now runs as the first step of `build`, and a test fails if it ever moves back into a hook.
- The codebase-audit write-up has a dated update on the second redesign stack: the test count that was meant to be impossible to go stale, the thirty error boundaries I fixed and then deleted twenty-eight of, operator writes that timed out being replayed against the seed, the NBA pages guessing the response shape, the proxy's seven hand-set security headers, and two tests that passed whatever the code did.

## 2026-11-22 - version 9.2.48

- The projects on the landing page are big showcase rows now, instead of a sideways strip of cards that hijacked the scroll wheel. The page scrolls normally, every project gets a large screenshot, and each row has its own "Open" and "Write-up" links rather than one whole-card link. The rows cycle through left, right and full-width layouts so the page doesn't read as the same split over and over, and the full-width rows load a screenshot big enough for their width rather than stretching the side-by-side size. On browsers that support scroll-driven animation the rows rise in as they enter, unless reduced motion is on.

## 2026-11-22 - version 9.2.47

- The Volunteer Check-in card on the hub, and its llms.txt line, open the public /check-in page. They linked to the organizer's site list, which needs a login, so a guest who clicked was sent straight to sign-in for a page they never asked to use. A test now checks that every hub card opens somewhere a guest can see, with the calendar as the one gated on purpose.
- The check-in write-up sits under Features on /thoughts instead of the More catch-all. A test now fails when any write-up lands in More.

## 2026-11-22 - version 9.2.46

- Court Vision and Player Stats load teams and rosters through one `useNbaRoster` module instead of two hand-copied queries. Both read the body with `json.data?.data ?? json.data ?? []` because portfolio_api wraps the two lists differently, and that guess also turned any other body into an empty team picker with no error. The module parses each route's real shape and fails loudly when it doesn't match, with a test for each list that fails if the old guess comes back.
- On Player Stats, a failed teams or roster load shows the route's own reason rather than a fixed "Failed to load teams". Court Vision still shows its fixed "Failed to load teams" and "Failed to load players".

## 2026-11-22 - version 9.2.45

- A failed operator write says why it failed, once. Dismiss, restock, reorder and re-sync threw a fixed string, so the server's reason never reached the screen, including the new "the change may have been saved, so reload" sentence on a timeout. They throw the route's own message now. The tabs also showed a second, local toast next to the app-wide one, which is gone.
- Restock All, Acknowledge All and a single dismissal no longer leave a failed write's promise rejected with nobody listening, which surfaced as an unhandled rejection on top of the toast. They never announced a success that didn't happen; the unhandled rejection was the bug. Callers that have nothing to add pass `failureAlreadyToasted`, which says out loud that the app-wide handler already covered it.
- Acknowledge All reports a failure once. It runs one dismissal per alert, so a hung API raised the same app-wide toast once per alert. Its dismissals skip the app-wide toast now, and it shows the first failure itself.
- A restock refreshes the activity feed it just wrote to, and finishing a restock session refreshes restock history. Both had stayed stale until something else refetched them.

## 2026-11-22 - version 9.2.44

- Operator writes and flag writes give up after eight seconds. They had no deadline, so a hung portfolio_api held the route open until the platform killed it. The flags audit read had none either.
- A write that runs out of time answers 504, "the change may have been saved, so reload before trying again", and is never replayed against the demo seed. Both write paths fall back to the seed when the API never answered, and an abort would have looked exactly like that: a write that might have landed upstream would have reported a seed success. The timeout is its own error now, the same way an unreadable answer already was.
- Only a connection that was never made falls back to the seed. Node rejects with the same `TypeError: fetch failed` for a refused connection and for a server that read the whole write and then hung up, so the cause decides now: a refusal or a failed lookup (`ECONNREFUSED`, `ENOTFOUND`, `EAI_AGAIN`) still answers from the seed, and anything else gets the same 504 as a timeout.
- The 504 sentence reaches the screen. Toggling a flag, scheduling or ending a promotion and saving a restock slot all threw a fixed string, so the route's reason was dropped on the way. They show it now. A promotion that timed out closes its form and reloads the list instead of leaving the button there to press again, since creating one isn't idempotent and a second press could make two. A restock slot that didn't save says so on the slot list too; that message only ever showed on the review screen.
- One `UPSTREAM_TIMEOUT_MS` in `upstream.ts` replaces the literal eight seconds the flags read had copied from it. Operator reads keep their own five seconds, which sits on a page's render path.

## 2026-11-22 - version 9.2.43

- A copy button says when the copy didn't happen. The review-progress Copy on /interviewee showed "Copied to clipboard." before the write settled, even when the browser refused it, and the bracket's Share and Copy Link buttons dropped a refused write without saying anything. They all go through `copyText()` now, which reports whether the text actually reached the clipboard. On failure they say "Copy failed", or ask for a manual copy. The bracket's buttons also read the result out through a polite status region, since a button's label changing isn't announced, and a refused copy puts the link in a read-only field next to the button so it can be copied by hand.
- "Copied!", the event-delegation demo's row flashes and the calendar's removal warning share one `useTransientValue` hook. Each had started its own timer and never cleared it, so a second click inside the window got cut short by the first click's timer, and closing the view left the timer running.

## 2026-11-22 - version 9.2.42

- A command palette entry is a link or an action, never both and never neither. The command type allowed `href`, `actionId` and `external` together, and any combination of them could be missing too. A command with no `href` and an unrecognised action did nothing when chosen, without any error. The type is a union now, so that command can't be written, and the select handler has a branch for each kind instead of falling through. Inside the action branch it switches on the action itself, so a second action added without its own case fails the type check instead of toggling the theme.

## 2026-11-22 - version 9.2.41

- Reduced motion is read from one hook, `usePrefersReducedMotion`. 25 components still used framer-motion's `useReducedMotion`, which checks the preference on the first client render while the server can't see it. Anything those components rendered differently for reduced motion could disagree with the server HTML while hydrating, on the archived landings, the command palette, the slot machine, World and the pack opener. The app-root context was a second copy of the same store, and it made 33 files import the app shell to get one boolean. It's gone. A guard test fails if either one comes back. On the v2 landing a reduced-motion visitor still gets no hero bounce and no entrance motion: that hero mounts fresh on the client, so the hook already sees the real preference on its first render.

## 2026-11-22 - version 9.2.40

- A baseball or hockey league on the ZeroProof board is labelled "Fantasy Baseball" or "Fantasy Hockey". The board kept its own two-sport name list, so anything past football and basketball showed as plain "Fantasy" even though both add forms offered all four sports.
- The ESPN sports live in one list, and the admin page and the league page share one add-league form. The two forms were line-for-line copies apart from the endpoint. The ZeroProof control styles, pasted into four files, are one module too.

## 2026-11-22 - version 9.2.39

- The NFL matchups and trade pages default to the season ESPN is actually running. They used the calendar year, but ESPN names a football season by the year it kicks off, so from New Year's (mid fantasy playoffs) until September they asked for a season with no games in it. `currentNflSeason()` rolls over on September 1, next to the NBA one that already rolls over in October. Both pages have a test that sets the clock to January and checks the season they ask for, so going back to the calendar year fails.

## 2026-11-22 - version 9.2.38

- The codebase-audit write-up has a dated update on the first redesign stack: why failures now carry the server's reason, why the rate-limit tests were checking a function the proxy never called, why "Try again" didn't, and how two copies of one proxy had drifted apart before either broke: the test that failed first shows a 204 that would have come back as a 502.

## 2026-11-22 - version 9.2.37

- The budget and practice proxies share one forwarder now. They were hand copies, and the practice one had drifted: it dropped the query string, and it had no 204 branch (a Response can't carry a body at that status, so building one throws). Neither had bitten yet, since the practice API always answers with JSON and the page never sends a query, but the first 204 would have come back as a 502.
- Neither proxy capped the body it forwarded. Both refuse an oversized body with a 413 now, checked from the declared length before reading and from the real length after. Budget uses the 64 KB limit the other write routes use. Practice takes up to 100 KB, matching the backend, because importing every problem reviewed in both modes is about 69 KB and a 64 KB cap would have blocked the heaviest users on every load.

## 2026-11-22 - version 9.2.36

- "Try again" on a failed page fetches the page again. The 30 route error boundaries handed the shared error screen Next's `reset`, which clears the error and re-renders the same payload, so a page that failed because an API was down stayed failed until a full reload. They pass `retry` now, stable since Next 16.3, which refreshes the route first. A test checks every `error.tsx` for it.
- A failure on a page outside the feature routes, such as a write-up, `/` or `/settings`, showed the framework's bare error screen, because there was no root `error.tsx`. There is now, plus a `global-error.tsx` for a failure in the root layout itself. That last one renders in the light theme, since the theme script lives in the layout it replaces.

## 2026-11-22 - version 9.2.35

- Every per-IP rate limit is enforced by the proxy from the one rule table. The proxy ran its own copy of the matching loop, so the rule tests checked `matchRateLimit`, a function the proxy never called, and the one-minute window lived in proxy.ts apart from the rules. It calls `matchRateLimit` now, and a new test floods the proxy itself. `/api/research/ask` keeps its own limit of 10 a minute on purpose, because it counts per signed-in account rather than per address.
- ZeroProof telemetry had a second limiter inside its route, which ran after the proxy had already counted the batch against the general API cap. Its 60-a-minute cap is a rule in the table now, so a flood is refused before the body is read and the 429 carries the same `Retry-After` header as the rest.

## 2026-11-22 - version 9.2.34

- robots.txt reads its login-gated paths from the list the proxy enforces. The hand-kept copy named `/settings` and `/calendar` and missed the five added since, `/to-do`, `/interviewee`, `/zeroproof/admin`, `/check-in/sites` and `/check-in/display`, so crawlers spent their budget on login redirects. `/check-in` itself stays crawlable, since a volunteer arriving from a poster should find it.

## 2026-11-22 - version 9.2.33

- A failed request in the browser now shows the reason the server gave, through one helper, `responseError`, instead of twelve copies of `res.json().catch(() => null) as { error?: string }`. The calendar helpers used to throw a fixed "Failed to create event" even when the server said why, such as "You can only view this calendar", and they pass that sentence on now. The caller's own wording still shows when the body has no reason, or isn't JSON at all.
- The shared route helpers answer with labels meant for the logs, like "Upstream timed out", "Invalid request body" and "Not authenticated". Passing every `{ error }` through would have put those on screen at all nineteen calendar call sites, so `responseError` treats them as no reason and shows the caller's wording. The test builds those responses from the real helpers, so renaming a label fails it.
- Budget and practice had their own copies of the same request function. They use `requestJson` now, which sends JSON and throws the server's reason. Gallery walls keeps its `unwrap`, since it also sends uploads as form data, but reads a failure through `responseError`.
- The two league-removal checks read `!res.ok && res.status !== 204`, and the second half could never be false when the first was true. They're plain `!res.ok` now.
- A test scans the browser code for a hand-rolled `.json().catch(`, so the next fetch goes through the helper too. Check-in keeps its own parsing because its backend answers with `message`, not `error`.

## 2026-11-22 - version 9.2.32

- These two entries were numbered 9.3.7 and 9.3.6 when they merged, which started a 9.3 line with no 9.3.0 release and no announcement behind it. Both are patch fixes and nothing past 9.2.28 has been released, so they're 9.2.31 and 9.2.32, in order. The PR screenshot folders keep the old numbers, since their links are pinned to the commits that hold them.
- The prediction panel's Start / Sit table had every game a day late, so a Monday-to-Sunday week read Tuesday to Monday. The schedule route took each game's date from ESPN's UTC timestamp, and an evening tip-off in the US is already past midnight UTC. It now dates each game by the day it was asked for, which is the US day ESPN files it under.

## 2026-11-22 - version 9.2.31

- The matchup prediction panel's weekly NBA schedule loads again. ESPN started answering every scoreboard date range with `400 Failed to get events endpoint.`, and the schedule route asked for the whole Monday-to-Sunday week as one range. It now asks for each day of the week and merges them in day order. A day that fails still fails the week, since a week missing a day would undercount games.
- The schedule route turns away a span that isn't a real week: an end before the start, more than seven days, or a day that doesn't exist like February 30. Each day is its own ESPN request now, so without the cap a hand-written URL could fan out into hundreds of them.

## 2026-11-21 - version 9.2.30

- The twenty bugs the test audit held as expected failures are fixed, and each test is an ordinary passing test again. A malformed id on the operator and NBA routes answers 400 instead of a 404, 503 or unhandled 500, a budget delete the backend answers with 204 gets through, a mid-hour alert is counted in its own hour, a blank planner param falls back to the default, and the events date filters read the day in the viewer's zone instead of UTC.
- `useCalendarEvents` keeps the seeded events when a write lands before the first fetch, `useCountUp` shows the target when the duration is zero, and `useStreamingText` closes the stream it replaces and the one it is unmounted with. The SSE parser carries an unfinished line and its event across chunks, which also fixes multi-line data split over two chunks.
- The login return path can no longer start with `//`, pull request links refuse a `.` or `..` repo, a type named like an object method gets the default colour, and the ZeroProof tracker sends a full batch that piled up behind the one in flight as soon as it lands.
- The card collection page says it could not load your collection when the request fails, rather than asking a signed-in user to sign in.
- The shared test helpers are repeatable: the operator factories and the test clock are pinned in setup, the mock handlers wait a constant tick instead of a random 100 to 300ms, `resetOperatorWriteState` restores dismissed alerts, restocked items and rearranged planograms, and the mock `/api/me` returns `isFlagAdmin`. The production demo seed still uses the real dice and clock.
- The `UpdatesContent` tests failed once under shuffle seed 1234 on a loaded machine. That was a 5 second timeout on a list that renders every update, reproduced with heavy CPU load, and the file now has a timeout that survives it.
- The test run printed 94 `act()` warnings, 25 unmatched mock requests and 120 blocks of error and warning output, which the changelog had called clean. All three are fixed at the source and the run prints none. The shared `axe` helper runs inside `act()`, fake-timer jumps go through `advanceTimersWithinAct`, `IS_REACT_ACT_ENVIRONMENT` is set once in setup, the tests get the same placeholder Auth0 config the CI build uses, and the default test timeout is 15 seconds so a page-sized render survives a loaded machine.
- The setup now records every `console.error` and `console.warn` and fails the test that caused it, as it does for an unmatched request. A test that logs on purpose asserts the exact line, so a missing log fails too. The operator fallback tests allow only the "fell back to seed data" line.
- The shared charts test helper gives Recharts a real size, so the operator charts are drawn in the tests and the accessibility scans look at them.
- The two background blobs on a fantasy card can land on the same shape number, about one card in six. They shared a React key and a gradient id, so React warned and the second colour never showed. The key is the position now and the gradient id is unique per card.
- Tests that passed for the wrong reason now check what they say: the leagues route test reused one response body for two requests, four card-pack tests ran the empty-pool path by accident, two inventory tests answered the store request with a payload that fails the schema, one card-lab fixture gave every card the same id, and a loss-report test reused an existing store id.
- The per-push smoke and accessibility job runs on two workers instead of one. Playwright's slow-file warning had named `a11y-routes.spec.ts` at 9.0 minutes of a 10.2 minute run. The same 141 tests now take 6.2 minutes, with no retries. The flag is on that one CI command, so the authenticated and operator write specs keep their single worker.
- Dated updates on the `/thoughts/tests-that-cant-fail` write-up covering the three fixes that were not what the note said, the helper and timeout work that was first left alone, and the console noise.

## 2026-11-21 - version 9.2.29

- A test that asserts nothing, a skipped or `.only` test, an expected failure that doesn't say which bug it waits on, and a BFF route no test imports now all fail the build. Vitest runs tests in a random order on CI and prints the seed, so a red run replays with `VITEST_SEED=<n>`. Lint fails on any warning.
- Every test file was run alone with its tests shuffled, and every test was judged on whether it would fail if the code broke. About one in seven was weak, tautological, leaky, misnamed or redundant and was strengthened or replaced. The suite went from 4,561 tests to more than 7,400, including tests for the BFF routes and logic files nothing had touched.
- Three files only passed in the order they were written and no longer depend on it: `ResearchContent` leaked a module-level cache between tests, `MindReaderContent` never cleared its mocks, and `DesignSystemShowcaseContent` carried a filter in the page URL from one test to the next.
- Twenty bugs the audit found are held as expected failures with a note on each, not fixed here. The accessibility scan's route list moved to a helper with a guard against the real public routes, and `/toolkit` and the interview-prep plan page are now scanned.
- The e2e log names every test with its time, each Playwright step keeps its own HTML report, and the empty quarantine step no longer ends in a red "No tests found". The six lint warnings in production code are cleared.
- The interview-prep toolkit page's code blocks and check lists can be scrolled from the keyboard. The first run of the wider accessibility scan found it: they were scroll boxes nobody could focus. The checks are now one scroll box with one tab stop.
- New write-up at `/thoughts/tests-that-cant-fail`, and a dated update on the Green Checks write-up linking to it.

## 2026-11-20 - version 9.2.28

- The codebase-audit write-up has a dated update on the API half: calendar sync that had been off since July, database tests CI never ran, a bet check that two requests could both pass, a Google connect anyone could finish for someone else, a cast that hid a missing field, and the card update that knex refused to bind.

## 2026-11-20 - version 9.2.27

- Adding a check-in site says when it failed. The add never looked at the response, so a refused or failed request cleared the name and showed no new site, and a dropped connection only reached the console. Now the name stays in the field and a line under it says what went wrong.

## 2026-11-20 - version 9.2.26

- Creating or editing a calendar no longer says it failed after it worked. The API answers a create or update with the row it just wrote, which has no role (only the list query joins one in), and the web app's response check required one, so it threw after the write had committed: the modal said "Couldn't save", a toast dumped the validation error, and a retry made a duplicate. Only the owner can make either call, so a missing role now means the caller owns it. Companion to portfolio_api#288, which makes the API send it. Either can deploy first.
- A person is never shown a developer's error. The global failed-write toast, `queryErrorMessage` and the dozen places that rendered `error.message` themselves now go through one function, `userFacingErrorMessage`. A message somebody wrote still shows as written. A schema failure or a parse error is logged to the console with the original and replaced by the screen's own fallback, and a rejected fetch reads "Couldn't reach the server. Check your connection and try again."
- New write-up, `/thoughts/error-messages` ("Errors people can read"), and a dated update on the error toasts write-up pointing to it.
## 2026-11-19 - version 9.2.25

- The tab icon, Apple touch icon and Open Graph image render on the Node runtime instead of the deprecated edge one. They take no input, so Next now builds each once instead of rendering it per request, and the two edge-runtime warnings are gone from every server start.

## 2026-11-19 - version 9.2.24

- BFF routes stop logging a signed-out visitor as an error. A missing session is how a guest reaches ZeroProof and Card Lab, and each visit wrote three `AccessTokenError` stack traces to the server log. Token failures for someone who is signed in still log.

## 2026-11-19 - version 9.2.23

- ZeroProof's leagues section says when a list failed to load. A failed "your leagues" request used to read "You're not in a league yet", and a failed public list read "No public leagues open right now", so an outage looked like an empty account.
- A failed calendar delete now says so and keeps the modal open. The catch had a comment saying the mutation surfaced its own error, but nothing read that error, so the confirm button just stopped spinning.

## 2026-11-19 - version 9.2.22

- `Textarea` passes `hideLabel` and `required` straight through to the package. It drew its own hidden label pointing at an id the textarea didn't have, and added a second asterisk to required fields. No caller used either prop yet, so nothing visible changes.
- The codebase-audit write-up has a dated update on the second pass over the fixes, which found the same bug shapes one level up and fixed them in 9.2.17 to 9.2.22.

## 2026-11-19 - version 9.2.21

- Shared links to pages without their own Open Graph block stopped previewing as the homepage. The root layout still set `openGraph.url` to the site root, and metadata merges shallowly, so every such page inherited it. Same trap as the canonical fix in 9.2.2.
- Count-ups take new numbers. `useCountUp` returned early forever after its first animation, so a refetched or re-filtered figure never reached the screen. It counts on from the current value now.
- Reduced-motion visitors stop getting hydration mismatches from count-ups. `useCountUp` read the preference at module load and started on the target while the server had rendered 0, and the landing's Vitals and NBA stats swapped to a different element. The hook reads the preference the hydration-safe way, and the landing keeps one element and jumps the spring instead of animating it.

## 2026-11-19 - version 9.2.20

- One rule for which NBA season it is. ESPN and the playoffs API name a season by the year it ends, and the playoffs routes knew that, but the fantasy matchups and league-history pages used the calendar year, so from October to December they opened on last season. All of them read `currentNbaSeason()` now, and the free-agents route stopped defaulting to a hardcoded 2026. The Card Lab default stays pinned to 2025 on purpose, with a comment saying why.

## 2026-11-19 - version 9.2.19

- One hook, `useMe`, asks who's signed in. Eleven components each had their own query on the shared `me` key, with different fetchers and different shapes, and the hubs seeded that key with a server-read name and email but no `sub`. Anything gated that opened from `/discover` then read the cache as signed out until it went stale. The hubs keep their server value locally now, and a failed session check throws instead of being cached as signed out.
- Budget says it couldn't check the session when `/api/me` fails, instead of pitching sign-in to someone who may already be signed in.
- Signed-out visits stop asking for things that can only come back 401. The walls panel on `/gallery-wall` offers sign-in instead of showing "Not authenticated" as an error, the ZeroProof leagues tab says to sign in instead of claiming I'm not in a league, and the playoffs page skips loading picks.

## 2026-11-19 - version 9.2.18

- A tcgdex outage no longer tells everyone a real Pokémon set doesn't exist. The set page caught every SDK error and called `notFound()`, and with a day's revalidate that 404 could stick until the next rebuild. The SDK already resolves `null` for an unknown id and only throws when tcgdex fails, so the catch is gone and an outage reaches the error page.
- The calendar says when something failed to load instead of looking empty. A failed calendars request showed no calendars, a failed member list showed nobody, and a failed cards request on an event page hid the cards. Each now says it couldn't load. Disconnecting Google and removing a member also say when they fail, where both used to swallow the error.
- Check-in no longer tells a volunteer their code is wrong when the server failed. A 5xx without a message of its own now says to try again.

## 2026-11-19 - version 9.2.17

- Resuming a restock no longer forgets a session because the API had a bad moment. Reading a session fell back to the seed on any failure, and a real session isn't in the seed, so a 500 or a timeout came back as "not found" and the resume hook cleared the saved session the way it should for a genuine 404. Now only the API saying 404 means gone; any other failure is reported as one, and the seed only answers for sessions it actually holds. Promotion performance reads follow the same rule.
- The flags console says when it's showing the built-in demo flags. The BFF falls back to the seed whenever the flags API doesn't answer, which is right for the server-side pocket gate that reads through it, but the routes threw away the `source` field, so the console presented demo configs as the live ones. Both routes return `source` now, the console shows a status line on seed data, and the BFF logs why it fell back so a rejected read isn't mistaken for an outage. The info strip under it no longer says "Backed by a live API" on seed data either; it shows a "Demo data" badge instead.

## 2026-11-19 - version 9.2.16

- Connecting Google Calendar now finishes on `/settings` as the signed-in user. The API used to store the tokens in its OAuth callback, under whichever account had started the flow, so a connect link someone else opened would hand their Google calendar to the account that made the link. With portfolio_api 6.3.0 the callback sends the one-time code back to `/settings?gcal=confirm`, and the page hands it to the new `POST /api/google/auth/confirm`, which the API only honours for the account the flow was started from. The code comes straight out of the address bar, is only sent once (StrictMode runs the effect twice), and a code started from another account gets its own explanation instead of the generic error. This has to ship before portfolio_api 6.3.0.

## 2026-11-18 - version 9.2.15

- New write-up at `/thoughts/codebase-audit` on the audit behind 9.2.2 to 9.2.14: how I ran an audit that wasn't allowed to fix anything, why nearly every bug it found was a failure reported as a plausible result, and the five that cut across the whole site (canonical URLs, `encodeURIComponent` path ids, dropped Button props, drifted feature colours, the reduced-motion remount). The feature-specific fixes are dated updates on the write-ups they belong to: operator (write fallback and restock resume), calendar (card saves, the e2e calendar, the Google status check), playoffs (failed saves), ZeroProof (signed-out bets) and Fantasy TCG (the rip pool). The operator timeline test only knew July and August, so it now knows every month.

## 2026-11-18 - version 9.2.14

- The calendar used to treat any failure from the Google status check as "not connected". So a 500 told people who had already connected their account to go and connect it. Now only a 401 means not connected. Any other failure says the check couldn't be done, and the two-way option explains that instead of pointing at Settings.

## 2026-11-18 - version 9.2.13

- **Signed-out visitors to ZeroProof no longer request bets they can't have.** Five components on the page each declared the same bets query, under one cache key, and only some of them waited for a session. The board's copy didn't, so every signed-out visit fired `GET /api/zeroproof/bets` and got a 401, even though a comment said it returned nothing when signed out. All five now use one `useMyBets` hook that only fetches once the profile says there's a session, with the bet history keeping its 30-second poll.

## 2026-11-18 - version 9.2.12

- **Card Lab packs come from the slate on screen.** Ripping a pack rebuilds the pool on the server so the client can't pick its own cards, but it rebuilt the wrong one. The page honours `?season=` while the rip always used 2025, and the NBA season view is built from the fantasy league's season totals while the rip built a nightly slate for it, so a pack in either case came from a pool you weren't looking at. The rip now gets the season from the page, and the NBA season pool and the default season live in one module (`card-lab-pool.ts`) that both the page and the rip use.

## 2026-11-18 - version 9.2.11

- **Pages no longer mount twice for visitors who prefer reduced motion.** The route template wrapped each page in a fading `m.div`, or in a bare fragment when reduced motion was on. The server can't see that preference, so the flag only turns on after hydration, and swapping the element above the page at that moment made React throw the page away and mount it again: every effect ran twice and every client fetch on first load fired twice for those visitors. The wrapper now stays in place and reduced motion just skips the fade.

## 2026-11-18 - version 9.2.10

- **The calendar e2e test stays out of real calendars, and the event modal's calendar picker has a label.** The authenticated calendar test meant to put its event in a throwaway test calendar by clicking `button[data-calendar-id]`, but nothing renders that, and an `isVisible()` guard skipped the click without failing, so every run wrote to the account's real default calendar. Its header also promised an `afterEach` cleanup that didn't exist, so a failure partway through left the event behind. The test now picks the test calendar from the modal's picker, checks the created event landed there, and records every event it creates so `afterEach` deletes anything left over. The picker it uses had no label, just a `<p>` above an unlabelled `<select>`, so screen readers announced a bare combobox; it's a real `<label>` now.

## 2026-11-18 - version 9.2.9

- **The playoff bracket says when a save or a submit fails.** With auto-save on, a pick set the indicator to "Saving…", and only a successful response ever changed it, so a 500 left it pulsing "Saving…" forever and a network error quietly cleared it. A failed Submit just put the button back to "Submit Bracket" as if it had never been clicked. Both now have a failed state, read out as an alert: "Couldn't save. Your picks are still here." for auto-save, and "Couldn't submit. Try again." next to a button that stays enabled.

## 2026-11-18 - version 9.2.8

- **Cards attached to a calendar event are saved, or the modal says they weren't.** Every card add, update and remove in the event modal ended in `.catch(() => null)`, and the modal closed as if everything had saved. It was worse for a new event: the modal wrote cards to a random id it made up, while the page threw that id away and let the server assign the real one, so every card on a new event failed and the failure was hidden. Now `onSave` creates when there's no id and updates when there is, and returns the saved event. Cards go to that event's id. If any card change fails, the modal stays open, says how many didn't save, keeps only the failed changes for the retry, and the retry updates the same event instead of creating a second one. Saving also stopped PUTting every attached card; only cards whose quantity or notes changed are sent.

## 2026-11-18 - version 9.2.7

- **Feature colours agree with their tokens again.** Each feature has a theme-aware token pair in `tokens.css` and one hex in the feature data for places that can't switch on theme, like reel dots and graph nodes. The hex is meant to be derived from the pair, but when the palette was swapped four of them kept their old hue: Vitals was green in the data and purple in its token, and Learn, NBA and Calendar were off by 50 to 120 degrees. The hub card painted its dot from the data and its tint from the token, so those cards showed two colours. The four are re-derived from their tokens, Zeroproof and Mind Reader are lightened to clear 3:1 on the dark surface (they were at 2.89 and 2.95), and the card dot now reads the token. A test checks every feature's hue against its token and its contrast against both themes.

## 2026-11-18 - version 9.2.6

- **Button, Chip and Input stop dropping the props they're given.** Button with an `href` only forwarded its variant, size and class, so an `aria-label`, `target` or `onClick` on a link button type-checked and then disappeared. It now passes everything through to the design-system Button, which already renders both shapes, and its props are typed as a button or a link depending on `href`. The link form of Chip accepted `onClick`, `onRemove`, `color` and `fullWidth` and ignored them; it now refuses them at compile time, since a handler or a remove button inside a link would be a control inside a control. Input with `hideLabel` rendered a hidden `<label htmlFor>` pointing at an id the input never got, so the input now gets that id.

## 2026-11-18 - version 9.2.5

- **Resuming a restock keeps the session and the slots already counted.** Resume cleared the stored session id on any failure, so a dropped connection or a 502 told the restocker the restock was "no longer open" and the next tap opened a new, empty one. The counts were still on the server, just unreachable from the phone. Now only a 404 or a completed session drops the id; anything else shows an error and leaves the Resume button there to try again. Resume also ignored the lines the server sent back, so every slot looked uncounted after a reload even though it had been saved. Those lines now seed the drafts, so saved slots show as done and are part of the review.

## 2026-11-18 - version 9.2.4

- **Operator writes only fall back to the demo data when portfolio_api never answered.** Every write (restock, dismiss, planogram, restock sessions, promotions) used to fall back to the in-memory seed on any error except 401 and 403. That covered real answers from the API too: a 409 or a 500 was replayed against the seed and reported as a success nothing persisted, and a 2xx whose body didn't parse could apply the write twice, once upstream and once in the seed. Now a 404 comes back as not found, any other status from the API reaches the browser (4xx as is, 5xx as a 502), and an unreadable 2xx is a 502 that says the change may have been saved. Only a request that never got an answer uses the seed, which is what the fallback is for. The eight copies of the write try/catch are now one `writeWithFallback`, and those fallbacks are logged like the read ones.

## 2026-11-18 - version 9.2.3

- **Nine API routes no longer let an id walk the backend path.** The walls, zeroproof leagues, ESPN league, check-in site and calendar member routes put the id from the URL into the portfolio_api URL with `encodeURIComponent`. Next decodes `%2e%2e` to `..` before the handler runs, `encodeURIComponent("..")` is still `..`, and `fetch` resolves it, so `/api/zeroproof/leagues/%2e%2e/join` went out as `/api/zeroproof/join` with the caller's token attached. They now use `safeSegment` like every other route, and a bad id gets a 400 without reaching the backend. A test fails if any route puts an id into a path with `encodeURIComponent` again.

## 2026-11-18 - version 9.2.2

- **Every page now declares its own canonical URL instead of the homepage's.** The root layout set `alternates: { canonical: "/" }`, and since Next merges metadata shallowly, every page that didn't set `alternates` itself inherited it. That was every write-up, so each one told search engines it was a duplicate of `/`. The root canonical is gone, `buildArticleMetadata` now emits the page's own path, and the homepage sets `/` itself. Pages with hand-written metadata now have no canonical rather than a wrong one, which search engines read as self-canonical.

## 2026-11-17 - version 9.2.1

- **`/resume` serves the new résumé.** The PDF and the Word export are replaced with the current version, which is retitled Full-stack Software Engineer and has a reworked summary and skills section. The plain-text copy is rewritten from the Word file to match, so the three formats agree: the Open Source section is gone and helika-web-sdk is listed under Projects. The filenames are unchanged, so the page and its download links needed no edit.

## 2026-11-11 - version 9.2.0

- **New page, `/mind-reader`: a two-player party game, and the first Svelte on the site.** Player A is dealt a secret role toward Player B ("I am your bodyguard", "I am a spy trying to steal your wallet"), chats normally while dropping hints, and B has five minutes to work out what it is. The deck is 240 roles in six categories (protector, threat, secret, history, fantasy, everyday) in `src/app/mind-reader/_game/roles.data.ts`, and a role doesn't repeat until the deck or the chosen category is spent.
- **The rules are plain TypeScript, the screen is Svelte 5.** `_game/game.ts` is a pure reducer (`setup`, `secret`, `playing`, `reveal`) with the dice and the clock passed in. `MindReader.svelte` uses runes and snippets. The clock is `role="timer"` with `aria-live="off"`, and a separate status region only announces one minute and ten seconds left. Focus moves to the new heading on each screen change, but not on first load.
- **`.svelte` files go through `scripts/svelte-loader.js`.** It calls `svelte/compiler` and returns the client JavaScript, registered as a `turbopack.rules` entry in `next.config.ts` and as a webpack rule so `pnpm analyze` still works. The React page `MindReaderContent.tsx` imports Svelte inside an effect, so the runtime stays out of every other route. It's `.js` rather than `.cjs` because the lint config applies the a11y rules to every file and only registers the plugin for some extensions.
- **A fourth Vitest project, `svelte`,** runs `*.svelte.test.ts` with `@sveltejs/vite-plugin-svelte` and the `browser` resolve condition, and `pnpm test` now runs it with `unit`. The React tests are untouched.
- **Online rooms, so the two players don't have to share a phone.** Player A taps Start a room and gets a five-character code and a `/mind-reader?room=CODE` link for Player B. Player A's device is the only one that runs the rules: it deals the role locally and sends the room a `publicView` (phase, round, score, time left, paused) after every change, and the role is only added once the round reaches the reveal. Player B's screen is a new `PlayerB.svelte` child component, and its Guessed, Pause, Resume and Give up buttons send asks that Player A's device applies. Time goes over the wire as ms left, not a deadline, so the two devices' clocks don't have to agree.
- **Rooms run on Ably, through a token scoped to one room.** `POST /api/mind-reader/token` checks the code against the room-code pattern and mints a token for `mind-reader:<CODE>` only, so world presence's `/api/ably/token` never widens. With no `ABLY_KEY` it returns 503, and the page falls back to a `BroadcastChannel` and says the room only works between tabs in that browser. Every message is checked against a zod schema in `_room/protocol.ts`, and Player B can only ask for those four moves.
- Button styles and the screen-reader clock announcement moved into `buttonStyles.ts` and `clockAnnouncement` so both screens share them. They carry `ts-prune-ignore-next` comments because `pnpm deadcheck` can't see imports from `.svelte` files.
- Hub wiring: a `FEATURES` entry with `--color-feature-mind-reader` in both themes, a `FEATURE_TOKEN` mapping, an `llms.txt` line, `PUBLIC_ROUTES`, and an opt-out in the world exhibits test (a two-person game has nothing to do for a lone visitor). The write-up is `/thoughts/mind-reader`.
- Checked in a browser by CI's Playwright run against a production build: a full round on one device, axe on `/mind-reader`, and a round played as a room between two pages.
## 2026-11-11 - version 9.1.1

- **`/design-system` no longer fails the accessibility scan on the day its component of the day carries a landmark.** The spotlight and the gallery both render the pick, and `AgentDecisionCard` is a labelled `role="region"`, so on 2026-11-11 UTC the page had two identical regions and axe's `landmark-unique` failed in both themes. The spotlight preview is now `inert`, since it's a copy of the gallery card and has its own jump link. A unit test pins it on a day that picks that card, running `landmark-unique` by name because it's a best-practice rule the WCAG-scoped helper skips.

## 2026-11-04 - version 9.1.0

- **`/learn/interview-prep`, a LeetCode pattern playbook in TypeScript.** 23 patterns in four phases, from hash maps to bit manipulation, each at `/learn/interview-prep/<pattern>`: the question to ask, the wording that gives it away (strong signals flagged), when it's probably not this pattern, the complexity, a template hidden behind "Show the template" so it gets written from memory first, variants with checked examples, traps, JS and TS notes, and a ladder of LeetCode problems from easy to hard, each with its tell behind a disclosure. The data is in `src/lib/leetcode/patterns/`, one file per pattern.
- **Every ladder problem has a TypeScript solution, revealed in three levels.** Each row has Hide, Basic logic and Full solution: it starts hidden, Basic logic shows the approach as numbered steps with its time and space, and Full solution adds the code and the calls it's checked against. All 223 live in `src/lib/leetcode/solutions/`, one file per pattern, and the snippet test runs every one against its cases and type-checks it in strict mode. They're kept out of `PATTERNS` so the hub and the drill don't download them; the pattern page's server component passes just that pattern's share to the client (`solutionsForPattern`).
- The hub has a signal finder that ranks likely patterns for a pasted problem statement and highlights the phrases that matched (`rankPatternsForText`, `findSignalSpans`), a complexity budget that turns the largest input size into the slowest complexity that fits, what's due today, and the roadmap with how many problems I've solved on each ladder.
- `/learn/interview-prep/drill` is a recognition drill: read a statement, pick the pattern from four, see the tell. It runs interleaved across every pattern or on one, on its own review schedule. `/plan` has the routine for every problem, the research behind spacing and interleaving, an eight-week schedule covering all 23 patterns and what to say in the room; `/toolkit` has the JS pieces LeetCode assumes: `ListNode` and `TreeNode` with its level-order format, a heap with a comparator, a queue that doesn't use `shift()`, counting with `Map` and `Set`, sorting and number traps, and memoised recursion.
- Rating a problem or a drill card schedules the next attempt on a 1, 3, 7, 14, 30, 60 day ladder (`scheduleReview`). Signed out, progress stays in localStorage. Signed in, it lives on the account through the new `/api/practice` proxy to portfolio_api, and the first sign-in merges anything a browser kept into the account and clears the local copy. The rating buttons stay disabled until the session is known, so a rating never lands in the wrong store, and a failed read or save shows "Couldn't load your progress" or "Couldn't save your progress" instead of an empty or stale schedule.
- **Eight problems show a second way under the first,** at the same level of detail, where the second one teaches something the first doesn't: Quickselect for Kth Largest, a hash map with a doubly linked list for LRU Cache, a size-k min-heap for Top K Frequent, merging in pairs for Merge k Sorted Lists, the O(n²) DP for Longest Increasing Subsequence, iterative BFS for Number of Islands (the recursive version overflows Node's stack on a 300 by 300 grid of land, and its case proves the BFS doesn't), three-colour DFS for Course Schedule, and binary search on the value for Find the Duplicate Number. `Solution` takes an optional `alternative` with its own steps, complexity, code and cases, and the snippet test runs those too.
- **The drill deals new cards round-robin across patterns** (`drillDeck`), so a first session is actually mixed rather than every Arrays and Hashing card before the first Two Pointers one, and each pattern starts at the bottom of its ladder.
- **The finder's phrases were checked against LeetCode's own problem statements,** not just the prompts I wrote. Phrases that fired mostly on other patterns are gone ("pair", "reverse", "duplicate", "frequency", "replace", "buy", "negative", "root", "maximum number of", "order of"), and "permutation" became "a permutation of" so Permutations stops ranking as sliding window. On the real statements the right pattern comes first for 166 of 223 problems and is in the top three for 195.
- **A pattern page no longer ships the whole catalogue to the browser.** The server resolves the pattern, its neighbours and its prerequisites (`patternPageProps`) and passes just those, which takes the page's first-load JS from 300.0 KB to 242.7 KB gzipped. A missing pattern, prerequisite or solution now throws at build time instead of rendering a gap.
- If the sign-in check itself fails, the page says "Couldn't check whether you're signed in" and keeps the rating buttons disabled, rather than treating the failure as signed out and saving into the browser.
- A nightly Playwright check (`e2e/public/leetcode-links.spec.ts`) asks LeetCode's GraphQL endpoint about every ladder slug and fails if one is gone, renamed, re-graded or moved behind Premium.
- `/learn` links to the playbook above the topic list. The pattern pages are in the sitemap, and the hub, the drill and a pattern page are in the a11y scan.

## 2026-10-25 - version 9.0.0

- **EVAR Sizing moved to its own project, evar-study, at medical.paulsumido.com.** paul-explore no longer has any of it: the pages under `/evar`, the `/api/evar/*` proxy routes, `src/lib/evar`, the MSW handlers and factories, the recording and scan-prep scripts (`evar-video.mjs`, `record-evar-intro.mjs`, `record-evar-how-to.mjs`, `prepare-evar-scan.mjs`, `encode-frames.swift`), and the 16 MB in `public/evar`. The entries below stay as the record of how it was built.
- **Every old link lands on the same page there.** `src/lib/evarRedirects.ts`, applied in `next.config.ts` `redirects()`, sends `/evar` to `/practice`, `/evar/welcome` to `/`, and every other `/evar/*` path to the same path on the new domain, all 308. They run before the proxy, so nothing renders here.
- **Major because device history doesn't follow.** Personal bests, the results history and the welcome flag are in localStorage on paulsumido.com, and the new origin starts empty. Study attempts are on portfolio_api, which the new site calls unchanged, so participants keep theirs.
- The hub card links to https://medical.paulsumido.com, the way Ketsup's links to its domain, and it's left out of `llms.txt` for the same reason. `/thoughts/evar-sizing` stays, with an October 25 update on the move.
- Removed EVAR's threads through shared code: its `PUBLIC_ROUTES` and the `/evar/admin` gate, `queryKeys.evar`, the command palette hiding its pill on `/evar`, the CSP `scansUrl` option and `NEXT_PUBLIC_EVAR_SCANS_URL`, `--color-feature-evar` in both themes, and the EVAR pages in the a11y scan.

## 2026-10-24 - version 8.4.0

- A first visit to `/evar` goes to `/evar/welcome` instead of opening the study popup, and `StudyWelcome` is gone. `EvarEntry` puts `WELCOME_GATE_SCRIPT` ahead of the page, which reads `evar-welcomed` (or the old `evar-study-asked`) before paint and replaces the URL, and `WelcomeGate` makes the same check for client-side navigation with `useSyncExternalStore`. Both fail open when storage can't be read. `WelcomeSeen` sets the flag on the welcome page, and the tour opens on the first practice visit after it. It's localStorage rather than a cookie, since cookies the site doesn't strictly need wait on consent.
- `/evar/guide` goes through the measurements in order with a picture of each: the top of the neck, its diameter outer wall to outer wall across the short axis, its length to where the aorta first widens by more than 10%, the widest slice of the sac, both common iliacs, the long straight neck sized on the Endurant sheet, and the tolerances from `LEVELS`. Then common mistakes, what real planning adds (a centreline, neck angles, neck shape, calcium and thrombus, the bifurcation and access arteries, the branches) from the ESVS 2024 guidelines and the Endurant IFU, and the sources. It's public, in the sitemap and in the a11y scan.
- The welcome page has a second video, 54 seconds on what to look for and where the calipers go, with its transcript from `HOW_TO_SCENES` and a link to the guide. The results popup links each measurement that didn't count to its step, and the How to measure panel, the empty results history and the plan link to the guide too.
- `scripts/record-evar-how-to.mjs` records that video and saves the guide's seven WebP pictures in the same run, with labels drawn on the scan from the phantom's geometry: H.264, 1280x720, 30 fps, 723 kbps, 4.9 MB, a 121 KB poster and 158 KB of pictures. The browser, captions, cursor and calipers moved into `scripts/evar-video.mjs`. The intro is re-recorded from the welcome page, since its recorder waited on the popup (659 kbps, 3.9 MB, a 95 KB poster), and both videos measure the neck two slices under the lowest renal, clear of the artery's partial volume.
- The floating command palette pill is hidden on `/evar`, where it sat on top of Start over at the end of the dock. ⌘K still opens it. The results' Off by column shows 0.0 for any difference that rounds to nothing, where a caliper a hair short read -0.0.
- Visible "centerline" is spelled "centreline".

## 2026-10-24 - version 8.3.0

- `/evar/plan` puts a resident's time behind a switch, off by default: "Count a resident's time to set each scan's answers". `ResidentTimeProvider` holds it around the cost sections. Off, the calculator drops the rate and minutes sliders and the resident's line, and `RangeTable` and `LibraryTable`, moved out of `PlanContent`, show running costs only. `estimate` takes `{ countResident }`.
- Two fees of mine join every total: a $500 base fee charged once (`BASE_FEE_CAD`), and a 10% upkeep fee (`FEE_SHARE`) on running the site, never on the resident's time or the base fee. "What my fees cover" lists upkeep, moving each new scan into storage and onto the list, adding residents' emails to the admin list so they can set answers, and small fixes. The middle case over a year is $608.83, or $1,858.83 with a resident's time.
- "Who owns what": the code is mine, and the study data belongs to the research team.
- The domain section and the breakdown's domain line say the cost depends on the name chosen: the totals use a regular .com at cost, and another ending, a premium name or a renewal increase changes it.

## 2026-10-24 - version 8.2.0

- `/evar/welcome`, the homepage for when EVAR Sizing moves to its own domain: a headline with Start practising, a 47-second intro video of a case with no sound, the study question, and what the project is for, linking to `/evar/plan`. The video has a poster and controls, plays only when asked, and its captions are written out beside it from `INTRO_SCENES`, the same list the recorder puts in the frames.
- The study question's state lives in `useStudyStatus` (signed in, joined, and the answer in `evar-study-asked`), which `/evar` and the new `StudyInvite` share, so answering on the welcome page means `/evar` doesn't ask again. `StudyInvite` signs in back to `/evar/welcome`, takes consent on the page, and says so when someone has joined or the study can't be reached.
- `scripts/record-evar-intro.mjs` records the video from the practice itself: headless Chromium, a screenshot per step, calipers on the phantom's outer wall from its own geometry, and Endurant picks from `gradeDevices` and `gradeLengths`, so all five measurements score within tolerance and every length lands. `scripts/encode-frames.swift` encodes the frames with AVFoundation, since there's no ffmpeg here: H.264, 1280x720, 30 fps, 651 kbps, 3.8 MB, with a 74 KB poster.

## 2026-10-24 - version 8.1.0

- `/evar/plan` says what EVAR Sizing is for, then what running it on its own domain would cost, in Canadian dollars at the Bank of Canada's October 23 rate (US$1 = C$1.3993). Six sliders (scans in the library, people a day, scans each a day, how long, a resident's rate, minutes a scan) drive a total in an `<output>` and a line-by-line breakdown. Without touching anything there's the range at 3, 6, 12 and 24 months, a library table at 10 to 1,000 scans, a usage grid at 10 to 100 people a day by 10 to 100 scans each, the services, the domain, everything else, the assumptions and every source.
- `src/lib/evar/costs.ts` keeps every list price beside its source and works a scenario out bill by bill: the resident's answers, Railway's US$5 minimum and the disk the study's records grow into, CloudFront past its free terabyte or on the flat US$15 plan once that's cheaper, S3 storage in Canada, and the domain a year at a time. Mutation score 100% (159 killed, 1 timeout).
- The range runs from $160.65 (10 scans, 10 people a day doing 10 each, for 3 months) to $13,210.52 (1,000 scans, 100 people doing 100, for 2 years). Almost all of it is the resident's time, $12.50 a scan at $50 an hour and 15 minutes; servers, storage and the domain are about $99 to $353 a year.

## 2026-10-23 - version 8.0.0

- **A major release, alongside portfolio_api 6.0.0.** It ships 7.25.0 through 7.32.0, the EVAR sizing rebuild, to production, with nothing new beyond them. The major number marks what doesn't carry over from 7.24.
- **The EVAR study starts again.** portfolio_api 6.0.0's migration `051` deletes every recorded attempt and hand-set reference, because 7.26.0 changed every phantom's anatomy under the same case ids. Participants stay joined and don't consent again.
- **Earlier results don't compare.** The same case ids now draw tapered, angled, calcified or thrombus-lined necks (7.26.0), lengths are graded along a centerline (7.27.0), and the results and bests a device kept before 7.26.0 went with v1 storage.
- **The wheel steps slices** (7.32.0). Over the scan it moves through the stack the way a PACS does, and Ctrl or ⌘ with the wheel, or a pinch, zooms.

## 2026-10-23 - version 7.32.0

A full review of `/evar`, with hundreds of real scans in mind.

- Performance: the renal arteries worked out the aorta's centre once per pixel (145,933 `centreAt` calls per slice) and the iliacs allocated per pixel; both are per slice now, taking a phantom slice from 40.8 to 20.7 ms, and the last 24 slices are cached. The viewer had been redrawing its slice on every page render on the false assumption that the React Compiler kept `sliceAt` stable; it isn't enabled. Hard's 250 ms clock moved into `Countdown`, so the page no longer re-renders four times a second.
- Real scans come from `manifest.json` beside their files, validated by `parseManifest` with each dataset's citation and licence attached, and served from `NEXT_PUBLIC_EVAR_SCANS_URL` (this site's `/evar/scans` when unset), whose origin joins the CSP `connect-src`. `scripts/prepare-evar-scan.mjs` adds or replaces its manifest entry with `--id --dataset --case --title`, checks the id and dataset first, and keeps a scan's own words on a re-run; rebuilding R6 reproduces the committed file byte for byte.
- A loaded scan stays one byte a voxel and decodes a slice at a time through a lookup table, cached per slice; downloads take the query's abort signal, are released 30 s after you leave, and a failed load shows an error with Try again instead of loading forever.
- Medium offers every scan in the manifest through a select beside the phantom pills, and the page opens on its first real scan, read on the server by `loadInitialScans` so it doesn't swap in after load. `caseCatalogue` names cases the same way everywhere, so a real scan no longer shows as `avt-r6` in your results or the study panel.
- The admin references page lists every case as a row that builds its form only when opened, with a search and an "only cases that need answers" filter. Allowlisted admins get an Admin link in the EVAR header, from the `isFlagAdmin` `/api/me` already returns.
- The wheel steps through slices, adding up small trackpad scrolls, and Ctrl or Command with it zooms; only button and keyboard zoom steps are announced to screen readers.
- On desktop the stage is exactly one screen: the measurement panel scrolls with its tabs pinned, and the scan sizes to its real height through a container query instead of a guessed offset that left it behind the dock.
- History and best-score stores tidy old keys once per page load instead of on every snapshot read. `mainBodyDiameterFor` and `limbDiameterFor` are gone (grading uses each sheet's lookups), and internal-only exports are no longer exported. Copy no longer says the scans aren't patient images, names R6 in code, or gives Medium a case count.

## 2026-10-23 - version 7.31.0

- `/evar` asks about the research study before anything else. A first-time visitor who hasn't joined gets `StudyWelcome`: the consent form when signed in, or "Sign in to join" and "Practise without joining" when not. The answer is remembered in `evar-study-asked`, and the guided tour waits for it through a new `autoOpen` option on `useGuidedTour` and `FeatureTour`. The study panel at the bottom stays for the record and withdrawal.
- The task panel is two tabs, Measure (counting `n of 5`) and Size the graft, so the device column is gone and the scan takes the width. The page is two columns on desktop instead of three, and the skeleton matches.
- Diameters and neck length stay open. The graft-length landmarks, "How to measure", the viewer controls, the sizing tables' source and disclaimer, and the real scan's full citation fold behind a shared `Disclosure`. The scan's one-line credit and licence stay visible. The tour opens each tab as it reaches it.
- `JoinForm` uses generated ids, since it can now be on the page twice; the hard-coded ones pointed the dialog's labels at the panel's fields.
- Best moves from its own header column to beside the Tour button, so the header stays on one row with five cases.
- Decoding a real scan goes through a 256-entry lookup table instead of a callback and `Math.round` per voxel: 383 ms down to 39 ms for the 8.3 million voxels of R6. The slow version blocked the main thread when the scan opened, and on CI it ran past the page tests' one-second wait, which is what failed this PR's checks.

## 2026-10-23 - version 7.30.0

- `/evar` has a guided tour, on the same shared `FeatureTour` and `useGuidedTour` as ZeroProof's. It opens once for a first-time visitor (`evar-tour-seen` in localStorage), asks before spotlighting anything, and walks eight steps: what the page is for, levels, cases, the scan and its zoom, measurements, devices, and checking answers. A "Tour" button under the page title reopens it; the shorter label keeps the title block narrow enough that Best doesn't wrap.
- The anchors are ids on the parts they describe (`evar-intro`, `evar-levels`, `evar-cases`, `evar-scan`, `evar-measurements`, `evar-devices`, `evar-dock`); `PillGroup` takes an optional `id`. `EvarTour.test.tsx` mirrors ZeroProof's tour tests, and the other page tests mark the tour seen so they don't run under it.

## 2026-10-23 - version 7.29.0

- EVAR practice has its first real CTA case: AVT case R6, the one infrarenal aneurysm in the Aortic Vessel Tree collection (CC BY 4.0, figshare doi:10.6084/m9.figshare.14806362, building on TCIA's RIDER collection, doi:10.7937/K9/TCIA.2015.U1X8A5NR). It's the last case on Medium.
- `scripts/prepare-evar-scan.mjs` turns the 296 MB source into `public/evar/scans/avt-r6.u8.gz` (7.05 MB): cropped to 256 px round the aorta and iliacs at 0.7246 mm, averaged into 2 mm slices, the +1024 offset removed, and stored one byte a voxel over -160 to 452 HU, finer than either window's grey steps. `public/evar/scans/ATTRIBUTION.md` cites the sources and lists the changes.
- `src/lib/evar/scans.ts` adds `ScanCase`, `decodeScan`, `scanSlice` and `loadScan`, which fetches when the case is opened and gunzips with `DecompressionStream`. `SliceViewer` now takes `size` and `sliceAt`, so phantoms and scans share it, and shows "Loading the scan" until the volume arrives.
- A scan is scored only against an admin's hand-set answers (`referenceForCase`). Until then the page says it isn't scored, the end shows your numbers in `UnscoredDialog`, and nothing goes to the study, history or bests. Lengths on a scan run straight down the slices. The admin references page lists the scan with blank answers and "Clear the answers" in place of a phantom reset, and admin results know its title.

## 2026-10-23 - version 7.28.0

- EVAR device selection offers three sizing sheets: Medtronic Endurant II/IIs, Gore Excluder Conformable (from the FDA-hosted IFU for P200030/S014, Tables 29 to 31) and Cook Zenith Alpha (from Cook's IFU T_ZALPHA_REV5, Tables 9.5.1 and 9.5.2, section 10.1.6). The picker gains a manufacturer choice that clears the picks, and its groups, empty choices and disclaimer come from the sheet.
- `src/lib/evar/devices.ts` holds the `Sheet` type and band lookup; `src/lib/evar/sheets.ts` holds the registry and grading moved out of `endurant.ts`, which now exports the `ENDURANT` sheet. Gore reaches 5.5 cm of trunk (6.5 on 32/36) plus the leg's label with a fixed 3 cm overlap and needs 10 mm of seal; Cook adds a leg's label plus 28 mm to the main body's limb with 16 to 32 mm of overlap, needs a separate leg on both sides, and has no standard leg over 20 mm.
- Gore's half-millimetre iliac bands share their edges, so `expected` and `fromYours` are lists and the results read "14.5 or 16 mm". `toAttemptPayload` sends the first allowed size and leaves `sheet` out, since the API's device schema is strict and the codes name the manufacturer.
- The phantom stack is 120 slices and each internal iliac comes off about 60 mm down its common iliac. At 100 slices there was room for about 40 mm, and Gore's shortest contralateral stack (150 mm) couldn't land on several cases. A test now checks every case has a landing stack on both sides with every sheet.
- Endurant and Excluder trunk codes are real part numbers. Gore leg and all Cook codes are built from the table's sizes, and the picker says so.

## 2026-10-23 - version 7.27.0

- EVAR lengths are measured along a centerline. `centerlineMm` in `src/lib/evar/phantom.ts` adds up the 3D steps between slices, through an angled neck and on down one iliac, and `anatomyFor` gives renal to bifurcation and renal to each internal iliac, from the case's landmarks or from marked slices. Neck length now runs along the vessel for the reference and for your marks: the hostile neck is 10 mm on the slices and 16 along the vessel. The giant sac's neck is shortened to stay about 16 mm, and the hostile and short-wide debriefs say what the centerline changed.
- Each common iliac gives off an internal iliac, back and out toward the pelvis, from `internalIliacSlice`. Where the lumens meet, lumen wins over wall.
- Three new slices to mark on the page, the aortic bifurcation and each internal iliac origin, show renal-to-landmark lengths. They aren't scored tasks, so the API and admin references don't change.
- Endurant length grading from the US sizing sheet's covered-length footnotes and the FDA-hosted IFU: `reachFor` gives the contralateral reach (limb + 30 to 50 mm, 10 less on the 124 mm body), the ipsilateral reach (the body, or body + extension at 30 to 50 mm overlap, or limb + 50 to 70 on an IIs) and where the gate ends (80 mm, 70 on the 124). `gradeLengths` passes the gate above the bifurcation and each side that can end 15 mm into its common iliac and short of the internal iliac. The results add a Lengths table, length checks count as device points, and Easy hints point at the new landmarks. Every case has stacks that land.
- The study payload keeps its three diameter grades; length verdicts can be recomputed from the device codes it already records.

## 2026-10-23 - version 7.26.0

- Every EVAR phantom neck now has at least one thing a real neck has. `CaseParams` gains `neckTaperMm` (a conical or flaring neck), `neckAngle` (the neck leans away from the sac's axis, so its axial cut is an oval `1/cos θ` long along the tilt with the true diameter across it), `neckThrombus` (a crescent that moves the lumen off-centre and leaves the outer wall alone) and `calcium` (arcs of plaque in the wall that bulge a millimetre in). The drawing and `referenceFor` read the same numbers, so the answers still match the image.
- The nine cases are reworked, not added to. Only `ectatic-left`'s neck length moved (22 to 8 mm, because its neck flares past 110% early); every other reference is unchanged, and each debrief now says what its neck does and what measuring the long axis of an oval would cost. The measuring note says to take the short axis.
- Device history and personal bests move to v2 localStorage keys and the v1 keys are removed on read, so nothing from the old anatomy is left to compare against.

## 2026-10-23 - version 7.25.0

- The EVAR slice viewer zooms from 1× to 8× and pans. Scroll or pinch zooms at the pointer, a drag pans, and corner buttons step the zoom with the level in a live region. From the keyboard, + and − zoom around the crosshair, 0 resets, and the view follows the crosshair when it walks off screen. At full size a 2 mm tolerance was about two pixels, which on a phone was mostly luck.
- Caliper points stay in image pixels, so measurements, scoring and the readout don't change with zoom. The view maths is pure, in `src/lib/evar/zoom.ts`. A click now places its point when the press ends, and only if it moved less than 4 px; anything further is a pan. Zoom carries across slices and resets on a new case. The canvas draws at twice the slice size so caliper lines stay sharp, and the wheel listener is attached by hand because React's is passive and can't stop the page scrolling.

## 2026-10-23 - version 7.24.1

- The EVAR Sizing write-up opens with an update timeline, the same jump list the operator dashboard and the other long write-ups use. It had ten dated updates and nothing at the top to find them by. A test checks the timeline links every update section on the page, newest first, so the next update can't be added without its entry.

## 2026-10-23 - version 7.24.0

- New admin-only `/evar/admin/results` page, behind the same allowlist gate as `/evar/admin`: everyone's recorded study attempts, filtered by level, case, training level, timed out and an inclusive UTC date range, with a count of attempts and participants, how often each measurement landed within tolerance out of how often it was measured, and a table of the attempts. "Download these as CSV" writes just the filtered rows in the full export's columns. The admin page links to it.
- Filtering runs in the browser on the export the admin page already fetches (`src/lib/evar/studyFilters.ts`), now shared through one `useStudyExport` query, so there's no new endpoint. Unmeasured answers count as not measured rather than missed, so a timeout doesn't drag a measurement's rate down. The filters live in component state, so a filtered view can't be linked to yet.

## 2026-10-23 - version 7.23.0

- New `/evar/results` page: every EVAR case finished on this device, with a card per level (attempts, average measurements within tolerance, best points), a chart of measurements within tolerance attempt by attempt, and a table of every attempt, newest first. The chart is hidden from screen readers because the table carries the same numbers. The results popup links to it.
- The history lives in localStorage (`src/lib/evar/history.ts`) next to the personal bests, because practice is anonymous outside the study. Each attempt is kept once under its attempt id, the newest 500 are kept, and storage is checked against a schema so anything malformed reads as an empty history.
- The chart loads after the rest of the page. With recharts in the first load, `/evar/results` came to 418KB gzipped against the 360KB ceiling for routes without a named budget; split out, it's 307KB.

## 2026-10-23 - version 7.22.0

- `/evar` has six more phantom cases, two per level, so Easy plays three cases and Medium and Hard four each. Easy adds a small sac under a narrow neck and a big sac under a generous one, both inside the sizing sheet. Medium adds narrow 9 and 10 mm iliacs, and the wide iliac on the left for once. Hard adds a 28 mm neck that's 14 mm long, a millimetre under the usual landing length, and an 8 cm sac with both iliacs on the 28 mm limb. Existing cases keep their ids and their order, so personal bests and study rows still line up. Case titles dropped their numbers, which stopped making sense once a level could play cases 1, 4 and 5.
- The phantom draws the abdomen around the aorta: the IVC on the patient's right (pushed over by a big sac), liver and spleen on the upper slices, arterial-phase kidneys with cortex, medulla and a fat sinus, psoas growing toward the pelvis, a vertebra with laminae, a spinous process and the erector muscles behind it, a skin, fat and muscle body wall, bowel loops with gas over a fluid level, and the scanner table. The aorta, iliacs and every reference answer are unchanged.
- Slices get a light [1, 2, 1] blur for partial volume and grainy noise interpolated from a coarse grid, instead of independent per-pixel speckle. Drawing a slice went from 11.5 to about 21 ms, after taking ellipse allocation and `Math.hypot` out of the pixel loop.
- Real deidentified scans are still a follow-up. I couldn't fetch an open aortic CTA set from where I built this, most of them are normal aortas, and each case would need its answers measured by hand.

## 2026-10-23 - version 7.21.1

- `/evar` follows the site theme again. The 7.21.0 stage forced `data-theme="dark"` on its wrapper, so light mode was a light header over a near-black page. Only the scan stays black, as it should.
- The floating dock is a near-opaque surface instead of glass. It slides over the panels while scrolling, and at glass opacity the task rows and viewer help read straight through the slider and buttons.

## 2026-10-23 - version 7.21.0

- `/evar` is now a full-height dark stage instead of a page of stacked sections. A floating top bar holds the level, case, clock and personal best. The measurements and the device picker float either side of a viewer sized to the screen, and the window, slice, caliper and Check answers controls sit in a dock that stays on screen while scrolling. Below `lg` it all stacks. The intro and the research panel moved under the stage.
- Finishing a case, by Check answers or the Hard clock running out, opens a results popup with stars, points and the same results and device tables as before. From there, Next case moves on, Try again restarts the case, and Review the scan closes the popup so the answers can be checked against the images, with Show results to bring it back.
- Points live in `src/lib/evar/game.ts`. Each measurement within tolerance scores 50 to 100 depending on how close it landed, each device size that matches the table scores 50, and Hard adds up to 100 for time left; the level then multiplies the total by 1, 1.5 or 2. Stars count measurements alone (five within tolerance is three stars), since that's the skill being practised.
- Personal bests are kept per level and case in localStorage (`src/lib/evar/personalBest.ts`), because practice is anonymous and there's no account to hang them on. The popup compares against the best from before the attempt, so equalling it isn't called a new one.

## 2026-10-23 - version 7.20.1

- `/tcg/pocket` no longer hangs when portfolio_api stalls. Both of its server-side reads went to the API with no timeout: the feature-flag fleet behind the Pocket gate, then the catalog. During the 5.28.0 outage the page never finished loading, and the public a11y e2e timed out on PRs that had nothing to do with it.
- `fetchCatalog` now goes through `fetchUpstream` with its 8s deadline and returns `null` on a timeout, so `/tcg/pocket` and `/tcg/pokemon/sets` render their unavailable state. `fetchFlagsFromApi` gets the same 8s deadline and throws, so `loadFleet` falls back to the seed flags.

## 2026-10-22 - version 7.20.0

- `/evar/admin` has a study data card above the reference forms. It says how many attempts and participants are recorded, and downloads the study as a CSV (one line per attempt, with the participant's training level, year, specialty and consent version alongside, and each measurement's yours/reference/verdict and each device's code/picked/expected/verdict as columns) or as the raw JSON. Not measured and not picked are blank cells, so a spreadsheet reads them as missing.
- The CSV goes through the shared `toCsv`, so free text like specialty is quoted and a cell starting with `=` is defused. `downloadCsv` now delegates to a general `downloadText`, which the JSON download uses too.
- New admin-only `GET /api/evar/admin/export` proxy behind `withAdminBackend`, uncached, forwarding the API's pseudonymous export. The page is retitled EVAR admin.

## 2026-10-22 - version 7.19.0

- EVAR Sizing reference answers can be corrected by hand. `/evar/admin` shows one form per case with its five scored values (neck diameter and length, max sac, both common iliacs) and a note, prefilled with the hand-set row or the phantom's own numbers. Save overrides the case for everyone on their next load; Reset to phantom deletes the row.
- `/evar` fetches the overrides from the new public `/api/evar/references` proxy and scores, grades devices and records attempts against them, with a line in the results when a case's answers were set by hand. If the request fails, it scores against the phantom as before. Hints and the sac-start slice still come from the geometry.
- The admin page is gated the same way as `/to-do`: `/evar/admin` is session-protected, the page is force-dynamic and 404s anyone off the admin allowlist, and the `PUT`/`DELETE` proxy at `/api/evar/admin/references/[caseId]` sits behind `withAdminBackend` with the case id run through `safeSegment`.

## 2026-10-22 - version 7.18.0

- EVAR Sizing has an opt-in research study under the practice. Signed out, it explains the study and links to sign in. Signed in, it shows a draft consent text, asks for training level (plus optional year and specialty), and only enables Join once both are given. Practice works the same whether or not anyone joins.
- Once joined, every checked attempt is posted to `/api/evar/attempts` with its raw measurements, scores, device picks and grades, start and finish times, the level's time limit, whether time ran out, and the app version. The page makes a `clientAttemptId` when an attempt starts and a new one on Start over, and the API ignores a repeat of it, so a second Check answers or a retry never becomes a second data point.
- Participants see their recorded attempts in a table, and can withdraw. Withdraw asks first, moves focus to Keep my data, then deletes the participant and every attempt.
- New BFF proxies at `/api/evar/participant` (GET, PUT, DELETE) and `/api/evar/attempts` (GET, POST) forward to portfolio_api with the user's token. The consent version is `2026-10-draft` because the study has no ethics approval yet, and nothing recorded can be published until it does.

## 2026-10-22 - version 7.17.0

- EVAR Sizing now asks which stent graft you'd pick. Choose which iliac the main body goes up, then an Endurant II/IIs main body (ETBF or ESBF), a contralateral limb (ETLW) and an optional ipsilateral limb or iliac extension (ETEW), with every option showing its diameters, length and sheath size.
- The sizing comes from Medtronic's public Endurant II/IIs sheet, transcribed into `src/lib/evar/endurant.ts`: the neck-to-main-body and iliac-to-limb tables, and the catalogue of codes that exist. Measurements round to the whole millimetre before lookup, and anything off the table is "no standard device". I left out the one limb length the sheet marks as not available everywhere.
- Results gain a Devices table. Each sealing diameter (main body proximal, contralateral limb, ipsilateral seal) is graded against the table for the real anatomy, with a second column for what the table gives for your own measurements, so a wrong pick can be traced back to a wrong number. Lengths are listed but not graded, because the axial phantoms have no centerline.
- The picker carries a disclaimer: practice only, not affiliated with Medtronic, not for clinical use.

## 2026-10-22 - version 7.16.0

- EVAR Sizing has Easy, Medium and Hard levels. Each one changes something real: Easy plays the long-neck case with slice-range hints for the lowest renal, the aneurysm start, the widest sac and a clean stretch of iliac, and passes diameters within 3 mm and lengths within 8. Medium is the old page, two cases and standard tolerances. Hard plays the short neck and a new hostile neck with no hints and a five-minute clock that hands the answers in at 0:00.
- Added a third phantom case, the hostile neck: 30 mm wide and 10 mm long before the sac starts, a 70 mm sac, and a 24 mm right common iliac. The 10 mm comes from the scoring's own definition (first slice more than 10% wider than the neck), not the slice the flare begins at, and the test pins that.
- The hint ranges sit off-centre so their midpoint isn't the answer. The countdown is a `role="timer"` that stays quiet, with a polite live region that only speaks at one minute, thirty seconds and time's up.
- `score()` takes the level's tolerances, defaulting to the standard ones, and the results open with how many measurements landed and how long it took.

## 2026-10-22 - version 7.15.0

- Added EVAR Sizing at `/evar`, a practice page for the measurements that decide an endovascular aneurysm repair: proximal neck diameter, neck length, maximum sac diameter, and both common iliac diameters. Scroll the axial slices, place a two-point caliper, record each measurement, then check them against the case's reference with a per-task verdict and a debrief on what the anatomy means.
- The scans are synthetic CT phantoms, not patient images. Each case is a dozen numbers, and `sliceHU(case, z)` draws any slice from them in Hounsfield units on demand (body, vertebra, kidneys, renals, a sac with eccentric lumen and posterior thrombus, the iliacs), with seeded noise so a slice looks the same every visit. Every reference comes from the same numbers, so they're exact. Two cases: a long straight neck, and a short neck with a wide right iliac.
- Tolerances are written down: ±2 mm on diameters and ±5 mm on lengths. The neck ends at the first slice more than 10% wider than it. Diameters go outer wall to outer wall, and there's an angio and a soft-tissue window so the wall is findable.
- The caliper works without a mouse: focus the image, steer with the arrows, Enter at each end. The length goes to a live region. Real deidentified CTA is the next step and plugs in through the same per-slice function.
- Write-up at `/thoughts/evar-sizing`.

## 2026-10-03 - version 7.14.2

- Fixed the flaky `/fantasy/nba/playoffs` (dark) accessibility scan, which failed every bracket label on contrast and then passed on CI's retry. The bracket loads after the page does: a pulsing skeleton gives way to columns that fade in from opacity 0, and in the frame between the two nothing is animating. The scan's last wait only asked whether anything was animating, so on a slow, cold first hit it measured the bracket while it was still transparent. It now needs 250ms in a row with no running animations, and it still stops waiting at five seconds for pages that animate forever.
- The scan's waits moved into `e2e/helpers/settle.ts`. A new spec serves a fixture bracket a second late and scans it in both themes; it failed 6 of 6 before the change.

## 2026-10-03 - version 7.14.1

- Added mutation testing with Stryker (`pnpm test:mutation`) on the NFL live-projection math: the game-clock share, the scoreboard parser and the win-probability model. The first run scored 79.06% with 28 surviving mutants.
  - Killing them found an overtime branch the clamp already covered (deleted), a stat lookup nothing proved ignores ESPN's season-total line, a "not a league" test whose payload the schema accepts, and a `describe`-level fixture that crashed the suite at collection time, which Stryker counted as a surviving mutant.
  - Now 100% (177 killed); the break threshold is 90. A CI workflow runs Stryker when that code changes and uploads the HTML report.
- The accessibility scan covers every public feature page: 58 routes in both themes, up from 19, including ZeroProof, the hubs, the operator subpages, the learn demos and the write-ups. The first run failed 17 scans. Fixes:
  - `/budget` had no `<main>` landmark.
  - The AI agent patterns intro (its h1 and description) was `display: none` for everyone: a framer-motion variants object spread onto the section turned the `hidden` variant into the HTML `hidden` attribute.
  - The event-delegation demos claimed `role="listbox"` with no options, and Enter did nothing. They're now lists of real buttons with one delegated handler, so the keyboard reaches them.
  - Card titles are h2s, and rarity labels sit on a dark chip so white text holds 4.5:1 on the pale tiers.
  - The Pokemon hub's "Open" link carries its accent on the underline instead of the text, and the preview chips are darker.
  - The operator finance, loss and products figures hold AA in light mode.
  - Code in write-ups wraps instead of scrolling sideways where a keyboard can't reach it.
- The design-system page's remaining contrast failures (the `muted-foreground` token and StatCard's positive delta) are fixed upstream in paul-design-system#107 and released in paul-design-system#108. `@paul-portfolio/tokens` moves to ^0.4.2 and `@paul-portfolio/css` to ^0.13.12. Against the published packages, `/design-system` passes in both themes.

## 2026-10-03 - version 7.14.0

- The NFL trade analyzer reads the league's format from ESPN (team count, superflex, PPR, TE premium, passing TD points) and shows it. Its numbers at those settings don't change: ESPN's projections are already league-scored.
- What-if scoring: PPR (full, half or none), TE premium (+0, +0.5 or +1 per catch) and superflex on or off. They're exact rather than multipliers. Each projection's per-stat line (stat 53 for receptions) re-scores against the league's settings to ESPN's own number, so a what-if adds the per-reception difference, and superflex opens or closes the OP slot. A note marks the result as hypothetical, since rosters and the waiver wire stay as they are, and a reset button goes back to league scoring.
- Roster spots: a trade that overfills a full roster drops the player whose loss costs the lineup least (never one ESPN marks undroppable). One that opens a spot picks up the best healthy free agent, within position limits, at a position the side traded away. Only spots the trade itself causes count, and IR slots don't. My first version credited the best upgrade anywhere on the wire, which on a real trade was a kicker the team could already have added.
- A value-over-waiver row for positional scarcity: each side's rest-of-season points above the best free agent at each position, week by week, net of what it gives up. There are no borrowed superflex or TE multipliers; in a 6-team league a 247-point QB sits on waivers.
- "Even" now means within half a point per week of the horizon, not a flat half point.
- Warnings, rather than blocks, for trade-locked players, position limits, and a forced drop with nobody droppable.
- The trade route also fetches the 100 most-owned free agents and waiver players, plus `mRoster` for IR slots. If the free-agent call fails, the page still works, just without pickups or a replacement baseline.

## 2026-10-02 - version 7.13.0

- ZeroProof's biggest-underdog and closest-game cards show their kickoff date and time, and each has a Go to date button. They pick from every fixture loaded while the date sections only show the next few days, so the longest shot was often a game you couldn't find on the board. Go to date widens the horizon in the usual 3-day steps just far enough to reach the fixture, resets the filters only if they'd hide it, then scrolls to its card and moves focus onto it.
- The board stops a month out. Load-more and auto-load end at 30 days, a line says to come back later for more, and the events request passes `aheadDays=30` (portfolio_api#261) so the backend stops sending fixtures past that. The board also caps what it receives, so it holds the line against a backend that doesn't know the parameter yet. A fixture you bet on more than a month out no longer stays pinned to the board; it's still in Your record.
- Each fixture card's Moneyline, Spread and Total blocks are named groups instead of landmark regions. A full board had dozens of identically named regions (axe `landmark-unique`), which a scan of the loaded board caught; `/zeroproof` isn't in the route scan list, and the unit test renders one fixture.
- Develop picks up main's 7.12.0 release merge on the way, including the ZeroProof mobile-scrolling changelog line.

## 2026-10-02 - version 7.12.0

- Fixed projected finals on `/fantasy/nfl/matchups` reading high. A side's remaining projection was each starter's `projected - actual` whether or not their game was over, so every finished under-performer kept "owing" points: week 3 showed a projected 164.5-179.8 for a matchup that ended 123.9-135.6. A past week now projects nothing, and a live week scales each starter's projection by the share of their NFL game left (all of it before kickoff, the clock's share while live, none when final or on a bye), read from a new `/api/nfl/games` route over ESPN's public scoreboard. ESPN's own weekly projections checked out; the second week-4 line some players carry is Thursday's actual, not a duplicate projection.
- The scoring-plays ticker collapses and expands, filters by position, score type, matchup, NFL team and fantasy team, and a click on a play rings the starters it mentions in the matchup cards (with a star badge and screen-reader text, not color alone) and scrolls to the first one.
- Matchup cards are one per row, and every player, team and owner name carries its full text on hover. Superflex starters read `OP` instead of falling back to their position.
- Added `/fantasy/nfl/trade`, a trade analyzer: pick two teams (or search any rostered player to start), choose who moves, and see each side's change for this week, next week and the rest of the season, with a winner and margin for each. It scores each team's best possible lineup week by week, byes included, so a 2-for-1 isn't judged on raw totals. Future weeks spread ESPN's rest-of-season projection over each player's remaining games, so expected missed games are already priced in. Strength of schedule is ESPN's points-allowed rank by position for each remaining opponent, per player and per side. Data comes from a new `/api/nfl/trade/[season]` route that parses ESPN's ~1.2MB player payload down to ~30KB.
- Fixed light-mode contrast on the ticker's fantasy-team pills, which a scan that waits for the plays to load caught; the route's existing axe scan finishes before they arrive.
- ZeroProof scrolls sideways on narrow phones instead of breaking its layout: the lobby's tab list and the compare and league-detail tables sit in horizontal scroll containers with safe minimum widths.

## 2026-09-30 - version 7.11.4

- `/work-portfolio` now always mounts the micro-frontend remote (gpbsumido/work-portfolio-mfe), after `work-portfolio-remote` ran at 100% in production. The in-repo copy is deleted: the shell, all demos, the catalog, their tests and thumbnails. The page is a static shell again (`revalidate`, not force-dynamic), since no per-visitor flag is read any more.
- `WORK_PORTFOLIO_REMOTE_URL` defaults to the remote's production manifest, so local dev and CI mount the real remote; set it to point at another build, such as a local remote on `:3100`. `WORK_PORTFOLIO_REMOTE_OVERRIDE`, the fail-closed gate and the seeded flag are gone.
- `/thoughts/work-portfolio` reads its project and feature counts from the remote's `catalog.json` (revalidated daily), and reads without numbers if that fetch fails.
- Removed the wallet stack (`wagmi`, `viem`, `@rainbow-me/rainbowkit`, the `qr` patch) and `@dnd-kit/core`, which only the in-repo demos used. The CSP keeps the WalletConnect origins, because the remote's NFT demo runs inside this page. `/work-portfolio` first-load JS drops from 273.1KB to 258.7KB gzipped.

## 2026-09-30 - version 7.11.3

- Fixed a hydration mismatch that every page with a guided tour threw for first-time visitors (`/vitals`, `/tcg/pokemon`, `/work-portfolio`, `/zeroproof`, `/design-system`, `/operator`, `/fantasy/nba` and the ZeroProof write-up). `useGuidedTour` decided whether to auto-open in its initial state with `typeof window !== "undefined" && !seen`, so the server rendered the tour closed and a new visitor's first client render rendered it open. It now waits for hydration (a `useSyncExternalStore` whose server snapshot is `false`) before auto-opening, and a visitor's own start or close always wins.

## 2026-09-29 - version 7.11.2

- Fixed a hydration mismatch on every route for visitors who prefer reduced motion. The server can't see the preference, but framer-motion's `useReducedMotion` read `matchMedia` on the client's first render, so the app-wide reduced-motion flag disagreed between the server HTML and hydration, and `template.tsx` (which drops its fade wrapper under reduced motion) rendered a different tree. The provider now reads the preference through `useSyncExternalStore` with a server snapshot of `false`, so hydration matches and the real preference applies on the next render.

## 2026-09-29 - version 7.11.1

- Added `/thoughts/micro-frontends`, the write-up on moving the work portfolio into its own repo and mounting it at runtime: the contract package, Next's canary React and the spike that checked it, the host owning the URL and the data, the Tailwind class collision only a real mount found, the a11y test that had never scanned a demo, and the fail-closed strangler flag.
- Added a dated update to the work-portfolio write-up about the move, and what the per-file demo registry made easy.

## 2026-09-29 - version 7.11.0

- Added the host side of the work portfolio's move to a micro-frontend. The portfolio now lives in its own repo (`gpbsumido/work-portfolio-mfe`), and `/work-portfolio` can mount it at runtime over Module Federation 2.0 with `@module-federation/runtime`, no bundler plugin (Turbopack has none for the App Router). The host lends its React as a singleton, owns `?feature=`, and lends the remote the referral client as a service, so the remote never learns the API URL.
- `RemoteMount` keeps a remote's failures on its side of the page: a load error, an 8s timeout or a contract major it doesn't know all end in a fallback card with Retry. A header chip names the mounted remote release.
- Strangler cutover: a `work-portfolio-remote` flag, seeded at 0% in production, that fails closed (unlike `pocket-tcg`), plus `WORK_PORTFOLIO_REMOTE_URL` and a `WORK_PORTFOLIO_REMOTE_OVERRIDE` kill switch. With nothing configured this release changes nothing for visitors. `/work-portfolio` is force-dynamic while the flag decides.
- The CSP allows the remote's origin in `script-src`, `style-src`, `img-src` and `connect-src`, and nowhere else.

## 2026-09-29 - version 7.10.0

- Added an anonymous, consent-gated telemetry layer for the ZeroProof lobby — the delivery layer my RSI interview prep admitted the real SDK lacked, built here for real. A tracker in `src/lib/zeroproof/tracker.ts` queues events (each stamped with a client UUID and a per-session sequence) and flushes on whichever comes first: ~20 events, ~5s, or the byte size nearing the ~64KB cap. Delivery is at-least-once — events leave only after a 2xx, network/5xx/429 retry with exponential backoff plus jitter, a 4xx is dropped rather than retried as a poison pill — and a `visibilitychange → hidden` flush goes out via `sendBeacon` as a plain string (not an application/json Blob, which would force a CORS preflight), keeping the persisted copy so it resends next load. The queue persists to localStorage keyed per tab (`trackerStore.ts`), with an in-memory fallback. Identity is a hashed, non-reversible `anon_id` (sha256 of a random UUID) plus a per-tab `session_id`, gated on the site's existing cookie consent — no consent, no id, no tracking. A new public BFF `POST /api/zeroproof/track` (IP rate-limited) validates and forwards batches to portfolio_api. Mounted on the `/zeroproof` segment layout to record a page view and the leaderboard-board toggle. The core is fully unit-tested (batch triggers, backoff, retryable-status classification, beacon payload, dedupe seam) since all IO sits behind injected ports.

## 2026-09-29 - version 7.9.3

- Added a Rush Street Interactive hiring-manager interview to my interviewee prep deck at `/interviewee`. Seven topics — the fit map, the event SDK, designing an event taxonomy, React + Angular and micro-frontends, performance and mobile, motivations, and my questions — each transformed from my prep notes into the same question/points/details shape the Sardine deck already uses. Admin-gated and noindex, like the rest of the deck.
- Fixed a WCAG AA contrast failure on the Fantasy NFL matchups starter rows: the projected-points text dropped to `text-muted/60` once a game had scores, which fell below the minimum contrast ratio. It now stays `text-muted` in both states — still visibly secondary next to the bold actual score, but legible.

## 2026-09-23 - version 7.9.2

- Fixed web-vitals field data reading LCP and FCP as high as 30s+ on `/design-system` and `/thoughts` when real loads were fast: a page opened in a background tab and only brought forward later was reported as a foreground load, because the visibility check ran at hydration instead of at navigation start. The anti-FOUC head script now records visibility before any React runs, and `WebVitalsReporter` reads that instead.
- Deferred the design-system gallery's ~35 interactive component demos behind an intersection observer, so visiting the page no longer pulls every demo's JS into the initial bundle. Each demo loads once its card nears the viewport, with a placeholder holding its layout height until then.

## 2026-09-22 - version 7.9.1

- Updating spacing/styling for landing page work section

## 2026-09-22 - version 7.9.0

- Released the Fantasy NFL matchups page with weekly head-to-head scores, starter breakdowns, projected totals, win probability, and a live scoring-plays ticker pinned to the viewport.
- Released the ZeroProof board updates: a multi-bet slip, sticky day headers, clearer matchup labels, and betting controls that close once a fixture starts.
- Corrected the design-system catalog to show 18 components already used across the site.

## 2026-09-22 - version 7.8.0

- Added a live scoring-plays ticker to the NFL fantasy matchups page. Real ESPN play text ("Dyami Brown 9 Yd pass from Trevor Lawrence") tagged with whichever fantasy team rosters the player it mentions — no computed fantasy-point delta, since that would mean reimplementing my league's scoring rules as a second source of truth that could drift from ESPN's own numbers. Pinned to the bottom of the viewport so it stays visible while browsing the matchups.

## 2026-09-22 - version 7.7.0

- Added Fantasy NFL: head-to-head weekly matchups for my ESPN fantasy football league, at `/fantasy/nfl/matchups`. Team scores, every starter's actual and projected fantasy points, and a win probability I derived myself, since ESPN's API has no fantasy win-prob field. It reads the current scoring period straight from the payload rather than guessing the week from the calendar date, which also sidesteps a set-state-in-effect lint failure. The plays ticker was deferred to the 7.8.0 follow-up.

## 2026-09-22 - version 7.6.0

- Reworked the ZeroProof bet slip to hold multiple bets at once. Picking an outcome adds a leg (tap again, or the leg's ✕, to remove it) instead of replacing the slip; each leg takes its own stake and they're placed together, dropping off as they land. A failed leg toasts through the app-wide handler and leaves the rest to retry.
- Docked the slip to the bottom of the viewport (sticky) so it stays visible while scrolling the board.
- Made the board's day-section headers sticky, offset just under the sticky filter bar — the bar's height is measured into a CSS var so the two stack cleanly rather than collide.
- Moved a fixture's team-colour accent from a left bar to a thick bottom border.

## 2026-09-22 - version 7.5.18

- Added a "Take the tour" walkthrough to Work Portfolio's intro state, matching the guided-tour pattern already on the design system, fantasy hub, TCG browse, and vitals pages: consent, the hero heading, the projects ticker, then the features ticker.
- Moved the ZeroProof board's "Load earlier fixtures" button to the top of the list. Now that past fixtures sort oldest-first, the control that widens the list backwards belongs above the earliest game, not pinned to the bottom — "Load more games" still sits at the bottom for the forward direction.

## 2026-09-22 - version 7.5.17

- Restored padding on every modal in the app. The design system moved `Modal`'s padding onto `Modal.Header`/`Modal.Body`/`Modal.Footer`, but the app's `Modal` wrapper never re-exposed those, and every call site rendered raw children — so every modal had gone edge-to-edge. Wrapped content at all 17 call sites in `Modal.Body` and bumped `@paul-portfolio/react` to 0.12.10, which now pads plain children by default so a future call site can't reintroduce this by omission.
- Fixed five things on the ZeroProof board I hit while testing it. Betting now closes the moment a matchup starts — a fantasy matchup keeps a synthetic commence time ~48h out, so the kickoff check never closed it, and a matchup I'd already bet on stayed on the board (it's always shown once I have a bet on it) with live outcome buttons after it had started. The board now mirrors the backend's bettable rule and renders anything that isn't upcoming-and-ahead read-only, badged "Live" or "Final".
- Bets now name both teams. A pick read as "Over Total" with no way to tell who was playing; my record and the admin god's view now show the matchup ("Away @ Home") next to the selection, the market and the stake. Reads the home/away/sport the backend joins onto each bet, and falls back to the old display until that ships.
- Can't compare against myself in the Compare tab any more — the picker listed every leaderboard row including me. `/me` returns my subject now, so I'm dropped from the field (and counted once in the ROI rank).
- "Show past fixtures" works properly: the events route was dropping the `pastDays` window so "load earlier" never widened the query, and past fixtures now sort in chronologically instead of piling up at the bottom in reverse.
- The two board toggles are the design system's bouncy SquishSwitch now, not bare checkboxes.

## 2026-09-20 - version 7.5.16

- Logged the site-wide design pass in the public Updates feed — the first curated entry since the 7.5.0 landing rebuild, covering the cleaner cards, editorial headings, squircle corners, and irregular bento grids.

## 2026-09-20 - version 7.5.15

- Deprecated seven dev-thoughts write-ups whose features are superseded — Route Restructure, Risk-scoring API, the v2/v3/v4/v5 redesign notes, and the Landing Page preview. They move into the Deprecated group on the thoughts index and keep their history, rather than sitting in the active categories.

## 2026-09-20 - version 7.5.14

- Fixed the landing contact section: its drifting-blob background was boxed inside the max-width shell, leaving black bars down the sides. The background now bleeds to the full section width while the copy stays in the shell frame, and the heading now reads "If you are hiring a frontend dev".

## 2026-09-20 - version 7.5.13

- Broke the signed-in feature-hub grid into the same irregular bento (a repeating wide tile, dense-packed) via an optional className on the feature card, so the main hub stops reading as an even three-up too.

## 2026-09-20 - version 7.5.12

- Added a `/thoughts/design-detox` write-up documenting the design pass: dropping the colored-stripe tell, the shared page intro, Apple squircle corners, the inline-arrow fix whose first attempt missed the real cause, the film grain that did not help, and breaking the too-even grid into a bento. The wrong turns are kept in on purpose.

## 2026-09-20 - version 7.5.11

- Broke the fantasy hub grid into the same irregular bento as the thoughts index — a larger featured card plus a repeating wide tile, dense-packed — so it stops reading as an even three-up.

## 2026-09-20 - version 7.5.10

- The "This site" work-portfolio demo now shows theme-matched screenshots. It only had dark-mode thumbnails, so a light-theme visitor saw dark screengrabs of pages that were actually light. Added a light capture for each of the nine linked pages and refreshed the dark ones to the current design, and the demo now swaps light/dark per theme (only the active one loads).

## 2026-09-20 - version 7.5.9

- An editorial pass to make the site read less like an even, generated template and more like it was laid out by hand.
  - **Broke the uniform grid.** The thoughts index is now an irregular bento — a repeating wide tile plus dense packing — instead of a perfectly even three-up. The whole point: it should not look like every card was stamped from the same cell.
  - **Bolder display titles.** The shared `PageIntro` heading moved to a `clamp(2.6rem … 4.25rem)` bold, tight-tracked display size.
  - **Signature link underline.** Wherever a link underlines it now draws as a chunky, offset accent rule that fills in on hover, not the thin browser default.
  - **Numbered sections.** The thoughts categories read `01 / …`, `02 / …` in the accent.
  - **Killed a stray purple.** The signed-in hub header had a faint violet wash (`rgba(139,92,246,…)`), the classic vibecode gradient — now verdigris.

## 2026-09-20 - version 7.5.8

- Gave the rounded corners the Apple squircle shape. The new CSS `corner-shape: squircle` draws a superellipse instead of a plain circular arc, which reads as crafted rather than the default-`border-radius` look every scaffold ships. It's progressive enhancement — Chromium draws the squircle, other browsers keep the normal rounded corner — and it's scoped to finite-radius surfaces, so circles, pills, dots and avatars (`rounded-full`) stay perfectly round.

## 2026-09-20 - version 7.5.7

- Kept the icon arrows on the text line. The design-system reset renders a bare `svg` as `display:block`, which dropped a trailing arrow (↗) onto its own line in the header nav, the hero meta and the footer — buttons were fine because they use flex. The shared arrow component now sets `display:inline-block`, so every arrow across the landing sits inline again.
- Finished the `PageIntro` rollout onto the ticket board and gallery wall, so those two pages now carry the same editorial heading as the rest of the site.

## 2026-09-20 - version 7.5.6

- Retired the colored left-border stripe on cards, the single most-cited "AI-generated" design tell. The category colour now sits in a small dot beside the title on the thoughts index, fantasy hub and countdown cards, and the redundant stripe is gone from the write-up, craft and updates cards. Left rails that actually mean something stay put: calendar event chips, the operator state rails, team-colour pick cards, and the neutral rails in `/learn`. First step of a wider design detox.
- Gave interior pages the landing's editorial heading. A shared `PageIntro` (eyebrow, confident display title, lede) replaces the timid `text-3xl` header that was hand-rolled on each page, so the whole site reads in one type language instead of a stack of separately styled screens. Adopted on the thoughts index, updates, craft and interviewee pages, and on every write-up through `ThoughtLayout`.

## 2026-09-20 - version 7.5.5

- Gitignored `.agents/` and `.codex/`, the skill and hook dumps other coding-agent tools leave in the repo root.

## 2026-09-20 - version 7.5.4

- Moved the design-system dependency off the vendored preview archives and onto the published `@paul-portfolio/react` 0.12.9 and `css` 0.13.11, now that 0.9.14 is released to npm, and removed `vendor/`.

## 2026-09-20 - version 7.5.3

- Updated the mobile hero preview packages with SVG controls. Verified Reel, Orbit and Lens at phone widths, including real pointer drags, theme changes, and the 700px transition back to the desktop heroes.
- Documented Reel, Orbit and Lens in the `/design-system` gallery next to the desktop heroes, and moved the preview archives to plain release versions of `@paul-portfolio/react` (0.12.9) and `css` (0.13.11) so a frozen install resolves them.

## 2026-09-20 - version 7.5.2

- Added three mobile hero scenes from the design system: a scrubbed Reel, a rotary Orbit, and a draggable Lens. The switcher sits above the mobile introduction; desktop keeps Spiral, Perspective and Corridor. The viewport subscription also handles coarse-pointer phones in landscape without changing the static page cache.
- Included portable design-system preview archives until the matching registry release is available.

## 2026-09-20 - version 7.5.1

- **Tidied up the arrows.** Every Unicode arrow on the landing and the surprise page (`↗ ↘ ↑ → ↻`), which rendered thin and uneven especially small on mobile, is now a crisp shared SVG icon that inherits its colour. The work-portfolio prev/next arrows also overlay the demo on a narrow screen instead of flanking and squeezing it, so the demo gets the full width.

## 2026-09-19 - version 7.5.0

- **Rebuilt the home page as a portfolio playground.** The landing at `/` is a new v6 design: a scene-switching portrait hero, a horizontally scroll-jacked project shelf where scrolling down travels the work sideways (with a rubber-band category filter), a "Serious about the \_\_\_" heading that loops through details, tests, accessibility and performance, a live LinkPreview on the Core Web Vitals line, and a Field Notes stage where "docs and thoughts" blooms in flowers over a drifting wall of app tiles that name themselves on hover. The hero and the wall swap their light and dark captures with the theme, and every earlier edition still lives behind `/discover?version=`.
- **Made the scroll shelf sturdier.** The work section has a fixed height so switching the category filter no longer jumps the page, the shortlist footer sits above its own divider instead of overlapping the next section, and the section titles share one side inset so 01/02/03/04 line up. The field-notes bloom scales to the stage width so the whole phrase stays centred on resize, and it darkens in light mode to read against the pale stage.
- **Linked the design system page out to npm and GitHub.** `/design-system` now carries "View on npm" and "Source on GitHub" next to the write-up link.
- **Fixed the heatmap demo's duplicate React key.** Its columns were labelled `M T W T F`, so the two `T`s collided on the key `col-T`; they are now `Mo Tu We Th Fr`.
- **Added a surprise page.** The "Surprise me" button opens `/surprise`, which toggles between spinning to a random feature and a creative, interactive list of every feature on the site, including the ones the discover reel leaves out.
- **Filled out the project shelf.** Section 2 now travels past fourteen works with captured light and dark previews, and on small screens it side-scrolls as a swipeable row instead of stacking into a column.
- **Light mode reaches the demos.** The particle lab and every work-portfolio demo (bar the retro-arcade game, which stays dark on purpose) now follow the theme through a shared `--wp-surface` and foreground-tinted overlays, instead of staying dark on a light page. The closing section swaps its cursor spotlight for a drifting blob background and gains a Calendly booking link.

## 2026-09-19 - version 7.4.2

- Enlarged the BotanicalText gallery demo so its lettering is legible, and gave the TiltCard demo a matching corner radius.
- Bumped the design system to `react@0.12.6` / `css@0.13.8`, which keeps the PathGallery images on the drawn path at any width and clips the TiltCard glare to the card's rounded corners.

## 2026-09-18 - version 7.4.1

- **Gallery polish from testing the effects on develop.** The big compositions — the three portrait heroes and the botanical canvas text — each get their own full-width row instead of a cramped grid cell. Every effect preview is now clipped to its card, so the galleries, sliders and 3D wall stay inside their frame rather than spilling across the grid.
- **Friendlier effect demos.** BlurReveal has a replay button and RefineFrame a loading/done toggle; the lattice loader shows its done and failed states next to working; the circular gallery's cards sit closer together; and the hover-image-reveal menu is a shorter list.
- **Fixed two demos that used their component wrong.** The star border now carries its own rounding so the animated edge follows the corner, and the tilt card's frame sits on a child so the whole card tilts rather than just the text.
- The drifting 3D wall gets a definite-height wrapper so it actually renders — it's `height: 100%` and a `min-height`-only parent collapsed it to nothing.
- Dropped the source-library names from the gallery card provenance note.
- Bumped the design system to `react@0.12.5` / `css@0.13.7`, which brings the dark-mode fixes for the rubber-band segmented control and the liquid-carve button.

## 2026-09-18 - version 7.4.0

- **The design-system gallery now covers the full effect set.** Bumped `@paul-portfolio/react` to 0.12.4 (and `css`/`tokens` alongside) and documented the two dozen new motion and effect components in the live gallery at `/design-system` — sparks, blur reveals, star borders, liquid glass, a rubber-band segmented control, a lattice loader, a drifting 3D wall, spinning and path galleries, a momentum slider, hover/link image reveals, portrait heroes, light bloom, particle and botanical canvas text, a refine frame, and a floating folder. Each gets a catalog entry (the gallery's integrity test requires documenting every export the package ships) and a live, prop-real preview. The animated previews only mount once their card scrolls on screen, so opening the gallery doesn't kick off two dozen animation loops at once.
- **Three portrait heroes, properly named.** With the design system's 0.12 release the heroes ship under real names, so the gallery documents them directly: a **spiral** (portraits orbiting the copy like planets), a **perspective corridor** (portraits as posters on the walls of a one-point-perspective tunnel), and a **corridor fan** (imagery spreading to both sides).
- **Tooltips land where they should.** 0.12.4 portals the InfoTip/Tooltip bubble to the document body, fixing the every-card hint in the gallery: `backdrop-filter` on the `.glass-card` was establishing a containing block that offset the fixed-position bubble, so hints were showing up away from the ⓘ they belong to.

## 2026-09-18 - version 7.3.1

- Append a September 18 update to the Motion Components write-up covering the components-only squircle gap, the SVG liquid carve button, and the portrait hero sections in paul-design-system PR 91. The original ReactBits/OriginKit note stays put; What's next gains the review/release status and the deferred effects.

## 2026-09-18 - version 7.3.0

- **Gave the ZeroProof board some life.** A pass over the board's look and feel. Above the fixtures, two highlight cards call out the games worth a glance — today's **biggest underdog** (the longest shot, with the payout multiple if it lands, and a "Bet this" button that loads it into the slip) and the **closest game** (the matchup nearest a coin flip). Both are pure, unit-tested selectors (`src/lib/zeroproof/boardHighlights.ts`: `biggestUnderdog`, `closestGame`, `impliedProbability`) that read the events already on screen, so they follow the board's own filters. Every fixture now carries a team-tinted accent bar — the **real brand colour** for NBA/NFL/MLB teams (`teamColors.ts`, league-scoped so the NFL's and MLB's Cardinals and Giants don't collide, matched by the tail of the vendor's full name), falling back to a deterministic name→`hsl()` hash (`teamAccent.ts`) for fantasy and unknown teams. Placing a bet is **optimistic** — it lands on its fixture the instant I hit place, rolling back if the server rejects it, rather than waiting on the round-trip.
- **Added a set of motion primitives to the design system** (`src/components/motion/`), reimplemented on the design tokens rather than pulled from a library: ReactBits-style `ClickSpark` (a burst on selecting a bet) and `BlurReveal`; OriginKit-style `StarBorder` (a conic gradient that sweeps the border) and `ShineSweep` (a specular sweep); and an iOS **Liquid Glass** surface (frosted, with a drifting highlight) on the bet slip and the closest-game card. (The existing `SpotlightCard` already covers a cursor-follow glow, so it isn't reimplemented here.) Every animation is disabled under `prefers-reduced-motion`, and the keyframes live in `globals.css`. Covered by component tests for each primitive plus a board integration test for the optimistic placement, with the existing ZeroProof content + axe suites still green.

## 2026-09-18 - version 7.2.0

- **Show past fixtures on the ZeroProof board.** A "Show past fixtures" checkbox on the board reveals recently-finished games alongside the upcoming ones — read-only, badged **Final**, with the closing lines shown as text rather than as bet buttons (you can't bet a game that's happened). It reveals a couple of weeks at a time, and a "Load earlier fixtures" button walks back up to 3 months; the date-range filter reaches back over the same window. The board filter gained a symmetric `daysBack` lower bound (mirroring the future horizon), a pure `isPastFixture` helper, and the events query and BFF route pass `?include=past&pastDays=N` through to the backend — fetching just the window on screen and widening it as you scroll (with `keepPreviousData` so the board doesn't blank), rather than pulling 3 months at once (companion change in portfolio_api). Off by default, so the normal board is unchanged. Covered by `isPastFixture`/past-horizon unit tests and a board integration test (checkbox reveals a Final, read-only fixture; the upcoming board doesn't), with the existing ZeroProof content + axe suites still green.

## 2026-09-18 - version 7.1.0

- **Realigned the develop line onto production's 7.x.** Production shipped 7.0.0 (ZeroProof live end to end) while develop kept building on a parallel 6.19–6.21 line — so develop was numbered _below_ production despite carrying more. This merges `main` back into develop and sets the line to 7.1.0. The 6.19–6.21 sections below are that develop-line history and all ship to production in 7.1.0: the public ZeroProof win-celebration and compare tool, and the admin-only interviewee deck. The 7.0.0 section further down is the production milestone they build on. The public updates feed attributes the ZeroProof features to 7.1.0, the release that actually delivers them.

## 2026-09-18 - version 6.21.0

- **A Compare tab on ZeroProof — how I stack up against the field.** A new lobby tab where I pick a player from the leaderboard and see my record next to theirs: win rate, ROI, sharp score, record, and volume, with each comparable measure flagging who leads and a "you lead N of M" summary, plus where I'd rank on the board by ROI. My own open bets list alongside. The comparison maths is a pure, unit-tested module (`src/lib/zeroproof/compare.ts`: `compareStats`, `leadSummary`, `rankByMetric`), and the presentational `ComparePanel` is tested on its own; it reads the leaderboard and profile the lobby already fetches, so nothing new is requested. Signed-in only — a signed-out visitor gets a sign-in prompt. Scoped to records on purpose: the leaderboard is anonymised and individual picks are private, so which bets two players agreed or disagreed on (and another player's upcoming bets) would need a new, consented backend surface — a deliberate follow-up. Covered by compare unit tests, a `ComparePanel` component test (rank, metrics, player switch, upcoming bets, axe), and two lobby integration tests (signed-out prompt, signed-in comparison), with the existing ZeroProof content + tour + axe suites still green.
- **Pulled the admin-only Interviewee deck out of the public updates feed.** It's a private, sign-in-gated tool, so it has no business in the visitor-facing changelog — removed its `UPDATE_ENTRIES` entry. The feature and its dev-notes write-up stay; only the public feed listing is gone.

## 2026-09-18 - version 6.20.0

- **ZeroProof celebrates my wins, and the record shows more.** The first time I open "Your record" after bets settle in my favour, a celebration card counts up the new winnings (whole-dollar pop, `useCountUp`) over a success glow and a scatter of sparkles, announces politely, and a "Nice!" tap marks those wins seen so they don't celebrate twice — reduced motion drops the sparkles and jumps the number to the total, and the seen set is per-device. The record grew two stats — **Win rate** (wins over graded bets) and **Net profit** (signed total across settled bets) — and a **Recent form** row of the last eight settled bets as W/L/P/V chips. The maths is a pure, unit-tested module (`src/lib/zeroproof/analytics.ts`: `netProfitTotalCents`, `winRatePct`, `recentForm`, `unseenWins`) plus a `formatNetCents` helper; the bets are read through the same query the bankroll chart already uses (no extra request), and reuse the existing `useCountUp`/`usePrefersReducedMotion`/`usePersistentState` hooks. Covered by analytics unit tests, a `WinCelebration` component test (count, total, dismiss-marks-seen, reduced-motion, axe), and the existing ZeroProof content/axe suite.

## 2026-09-18 - version 6.19.2

- **Grounded the Interviewee prep answers in concrete examples, and gave the procedural ones real steps.** Swept both interviews for answers that stated a principle without an instance and gave each a specific example — some real (the BFF token code I read by hand, the cancel-during-hydration transition test, Helika AI's 25-agent credit split), some illustrative "here's how it'd apply" (semver deprecation aliases, add-a-`status_v2`-field API evolution, out-of-band fraud scoring on a queue, a colour-blind-safe risk score), including the general-practice interview where the examples are invented-but-plausible engineering that maps to a fraud/risk domain. Filled in the previously-thin "who have you made better" answer with a concrete mentoring trajectory. Restructured the walk-me-through questions — "a bug ships to prod," "the dashboard is slow, Go," and the first-90-days plan — into explicit numbered steps, since those expect a procedure, not a sentence. Added a thorough expandable "Show detail" section to four big-list answers that warrant depth — the React fundamentals rundown, the bug-to-prod steps (how I pick which layer should have caught it), the slow-dashboard triage (a tool per split), and the questions-for-the-hiring-manager (what each one is really probing). Content-only change to the admin-only deck — no behaviour change; `interviews.data.test.ts` still validates every entry.

## 2026-09-17 - version 6.19.1

- **Search, ranking, a revisit nudge, and device sync on the Interviewee deck.**
  - **Search combobox.** Typing on `/interviewee` filters across every interview and topic — matched against titles, summaries, and all the text inside (each question, bullet point, and the expandable detail), so searching "performance" surfaces every topic that mentions it wherever the word appears. Matches drop into a dropdown listing topics **by title**, each labelled with its interview; arrow keys move the active option, Enter opens it, Escape closes. Backed by a pure, unit-tested `searchInterviewTopics` (whitespace-split terms, AND-matched, case-insensitive) in `src/lib/interviewee/search.ts`.
  - **Relevance ranking.** A title match now ranks above one that only lives in a bullet point — hits are scored by how shallow the match is (title, then summary, then question, then point/detail) and sorted, so the obvious result is first.
  - **Spaced-repetition nudge.** Reviewed topics now carry a timestamp; on an interview page, ones reviewed more than three days ago are flagged "Due to revisit" and sorted to the top of the Reviewed list, with a count in the heading.
  - **Move progress between devices.** Reviewed state is still device-local, but a panel on the deck exports it to a portable string and imports one back (merging, never wiping) — a serverless way to carry progress to another machine. Pure `serializeReviewState`/`parseReviewState` in `src/lib/interviewee/reviewState.ts`.
  - Admin-only like the rest of the feature. A dated update is on the `/thoughts/interviewee` write-up.

## 2026-09-17 - version 6.19.0

- **Added Interviewee, an admin-only interview-prep deck at `/interviewee`, organised by job interview.** The deck lists job interviews; open one for its topics, open a topic for the headline bullet-point answers with the deeper detail tucked behind a native `<details>` disclosure, plus related-topic cards that hop to a sibling topic within the same interview and back routes at each level. It's driven by one data shape (`Interview` owning `IntervieweeTopic`s, Zod schemas in `src/lib/interviewee/types.ts`), so a markdown file of prep notes transforms straight into `interviews.data.ts` — `TOPICS_TEMPLATE.md` documents the format, and related ids resolve within an interview. Keyboard-first at every level: number keys `1–9` jump to the Nth card, arrow keys rove focus (roving tabindex, one tab stop), Enter opens the focused card, and `Esc`/`Backspace` returns from a topic to its interview; all ignored while typing, every card carries an `aria-keyshortcuts`. Marking a topic reviewed demotes it to a separate "Reviewed" list but keeps it openable and reversible, persisted per device in `localStorage` (keyed by interview + topic) via the `useSyncExternalStore` pattern. Admin-only: the route is session-protected and each page re-checks the admin allowlist and `notFound()`s anyone else (`force-dynamic`, dropped from the public route list), like `/to-do`. Ships with the Sardine hiring-manager round and a general-practice interview. Covered by data-shape, admin-gate, reprioritisation, keyboard-nav, disclosure, related-card, and axe tests; a dev-notes write-up is at `/thoughts/interviewee`.

## 2026-09-15 - version 7.0.0

- **ZeroProof is fully functional in production — the milestone this major version marks.** The no-loss sportsbook is complete end to end: lock a deposit into a Season or Challenge wallet, bet real lines with the odds frozen at placement against a real double-entry ledger, and get the deposit back at term end while keeping the record — win-loss, ROI, CLV, streaks, a leaderboard, and accolades. Real cross-account leagues and sharing work, ESPN fantasy matchup betting is live and correctly gated (only real, drafted, in-window seasons, with invalid pre-season bets voided and refunded), the settler grades and pays on a cron, and the admin god's view attaches an identity to every bet. The simulated-dollar loop it was built around is done and running for real users.
- This release also carries the recent polish detailed below: the board's date-range calendar filter, the FCP bundle trim, the one-shot session-timeout toast, and the design-system mobile overlay fixes.

## 2026-09-15 - version 6.18.0

- **The ZeroProof board date filter is a calendar range now.** The single-day dropdown became a From/To pair of native `<input type="date">` calendar pickers, so you can filter the board to a date range instead of one day. `BoardFilters.day` became inclusive `from`/`to` local-day bounds (either open-ended; an inverted range is normalized so the two dates work in any order), the range overrides the rolling horizon as before, and the status line echoes the chosen range. Dropped the now-unused `availableDays`; covered by `boardFilters.test.ts` (`dateRangeActive`/`inDateRange` bounds, inclusivity, normalization) and board integration tests that drive the date inputs.

## 2026-09-15 - version 6.17.3

- **Picked up the design-system overlay fixes for mobile.** Bumped `@paul-portfolio/react` to 0.10.4 and `@paul-portfolio/css` to 0.12.4, which fit the `GuidedTour` card and the `Tooltip` bubble to the viewport on a narrow screen instead of spilling past an edge and forcing a page scrollbar. The app renders both through the design system (the feature tours and every tooltip), so this reaches them everywhere. No app code changed — dependency + lockfile bump; the full build and the tour/showcase tests are green on the new versions.

## 2026-09-15 - version 6.17.2

- **Trimmed the client bundle to improve First Contentful Paint.** Heavy, below-the-fold JavaScript is now code-split out of the initial bundle on the pages that carried the most of it, via `next/dynamic`:
  - **`/design-system`**: the whole chart family (`BarChart`, `DonutChart`, `RadarChart`, `HeatmapChart`, and the rest — all backed by one heavy geometry core) is previewed below the fold, so each loads lazily instead of shipping in the page's initial bundle. Biggest single win on that page.
  - **ZeroProof lobby**: the bankroll-trend chart (`StackedLineChart`) only appears on the "Your record" tab, so it's deferred with a skeleton.
  - **NBA stats**: the player-compare panel (recharts, behind a toggle) now mounts only when opened, so recharts never loads for someone who never compares.
    Only genuinely heavy, non-first-paint code was split — the Three.js world/particles canvases were already lazy and were left as-is, and the vitals chart (a server component) was deliberately not forced into an `ssr: false` split. Covered by the existing gallery/board tests (they assert headings and cards, which still render synchronously). A dated write-up is on the vitals thoughts page.

## 2026-09-15 - version 6.17.1

- **The session-timeout toast clears after the first time.** It was a pure function of the `?authError` in the URL, which nothing ever removed — so after it showed once, navigating away and back (or the back button) re-raised it every time, because dismissing was only local state. It now captures the message into state on mount and strips `authError` from the URL with `router.replace` (no new history entry, other params kept), so it shows exactly once per timeout and returning to the page is silent.

## 2026-09-15 - version 6.17.0

- **The budget now requires signing in.** A budget lives on your account, so `/budget` is gated: a signed-in visitor gets the server-backed tracker as before, and a signed-out one gets a new `BudgetSignedOut` explainer — what the tracker does (fast add, share and split, the analytics) and a Sign in button back to it — with no data and no controls. `BudgetView` picks between the two on `/api/me`; the localStorage-only tracker (`BudgetContent` and its `useBudget` hook) is retired, since a browser-only budget can't be the shared, synced thing it's meant to be. The shared building blocks and `budgetStore` helpers stay (the server path uses them). Note: a visitor who had a browser-only budget won't see it here anymore — the account budget is separate. Covered by `BudgetView.test.tsx` (gate shown signed-out with a returnTo sign-in link and none of the budget controls, server tracker shown signed-in, axe clean).

## 2026-09-15 - version 6.16.0

- **Filters on the ZeroProof board.** The board (`Slate`) can now filter ESPN fantasy in or out, narrow to a single sport, jump to one day, or keep only big favorites (≤ −200), longshots (≥ +200), or even matchups (all prices within ±200). The logic is a pure, fully-unit-tested module (`src/lib/zeroproof/boardFilters.ts`) — `matchesFacets`, `matchesOdds`, `filterBoardEvents`, `availableSports`/`availableDays`, and a NaN-guarded `localDayKey` — and the board wires native `<select>` controls into the existing sticky bar with a Clear button and a "no games match" empty state. Facets apply to every event; the day-horizon and its "always show what you've bet on" bypass apply only in all-dates mode; a specific date overrides the horizon; `hasMore` recomputes over the filtered set. The sport picker is scoped by the type filter so the two can't contradict. All client-side over the already-served board (no request, nothing to authorize). The local `fantasyLabel`/`dayLabel` helpers moved into the shared module. Covered by 24 unit tests and 8 board integration tests (each filter, the empty state and Clear, and an axe scan).

## 2026-09-15 - version 6.15.5

- **Wrote up the ZeroProof pre-season fantasy fix.** A dated update on the ZeroProof thoughts page tells the story of the fantasy board taking bets on games that hadn't been drafted yet: why ESPN's pre-season schedule fooled the "earliest undecided week" logic, gating a league on its draft and real season start, pricing matchups off ESPN's win probability instead of a flat pick'em, voiding and refunding the invalid pre-season bets, and finally capturing every bettor's email into the god's view. Updated "What's next" — projection-based odds moved from upcoming to shipped, and the new gating, refunds and email capture are listed.

## 2026-09-15 - version 6.15.4

- **Chip, Tooltip, and InfoTip now delegate to the design system.** These were the last local UI components that had a genuine reason to be local — each has been upstreamed to `@paul-portfolio/react` (0.10.2) and adopted here, so nothing is lost: the Chip's contrast-aware label colour (readable on any accent, not just white) now lives in the DS Chip; the Tooltip's full-size anchor (so it doesn't collapse a calendar cell) is the DS Tooltip's new `fill`; and the InfoTip keeps its "More information" accessible name and fixed-position, never-clipped popover. The one `href` use — a chip that links to a PR — renders as a DS-styled `.chip` anchor. With this, the local `useHoverPopover` hook is gone (the DS components carry their own hover/focus handling), and the app's UI primitives all sit on the shared design system. Bumps `@paul-portfolio/react` to 0.10.2. The full 3240-test suite stays green; the Tooltip/InfoTip axe scans and keyboard/Escape behaviour are preserved.

## 2026-09-15 - version 6.15.3

- **The Modal now delegates to the design-system Modal.** The local Modal (a framer-motion panel with a hand-rolled focus trap) had the same public API as the DS one — `open`/`onClose`, the `aria-*` trio, `className` passthrough, and children rendered directly — so it now delegates, and all ~20 call sites (calendar, operator, research, the work-portfolio demos, the design-system showcase) keep working unchanged. Nothing was lost in the move: the Modal test suite that pins focus-to-first, focus-trap-on-Tab, Escape-to-close, inert background, and an axe scan all pass against the DS Modal, which additionally preserves a pre-existing `aria-hidden` on background nodes and carries the `dvh` mobile-fit and focus-retention fixes. The full 3240-test suite stays green.

## 2026-09-15 - version 6.15.2

- **Consolidated redundant local UI components onto the design system.** `Textarea` and the flags `Switch` were local reimplementations of components the shared `@paul-portfolio/react` already ships with full parity, so they now delegate to the design-system versions (same public API, so no call site changed). Also bumped `@paul-portfolio/css` to 0.12.2, which brings the `dvh` mobile-fit fix to the design-system component surfaces. The other local components (`Chip`, `Tooltip`, `InfoTip`, `Modal`, `Sheet`) are deliberately kept local for now because each adds behaviour the DS version lacks (contrast-aware chip text, full-size tooltip anchors, a flexible modal content shell, a bottom sheet with no DS equivalent) — those are being upstreamed to the design system first, then adopted.

## 2026-09-15 - version 6.15.1

- **Typing in a sheet no longer closes the mobile keyboard.** The shared bottom `Sheet` listed `onClose` in its focus effect's dependencies, and callers pass a fresh `onClose` every render — so every keystroke re-ran the effect and re-focused the panel, blurring the field. On a phone that dismissed the keyboard on the first character (reported on the budget add flow's note/vendor fields). The effect now depends only on `open` and reads the latest `onClose` through a ref. A test re-renders an open sheet with a new `onClose` and asserts a focused child input keeps focus.
- **Overlays fit the phone instead of spilling into scrollbars.** The `Sheet`, the shared `Modal`, and the command palette had no height cap, so a tall one (worse with the keyboard up) overflowed the screen. Each is now capped in `dvh` units (which shrink when the keyboard is open) and scrolls its own content: the sheet at `90dvh` with `touch-action: pan-y`, the modal at `100dvh − 2rem`, and the command palette as a flex column at `85dvh` with the results list taking the remaining space. The palette also drops its top offset on small screens.

- **The budget goes to the backend when you're signed in.** The tracker shipped browser-only behind a storage seam; that seam now has a server behind it. A signed-in visitor's budget lives in Postgres (via the new `portfolio_api` budgets domain) and syncs across devices; a signed-out visitor keeps the localStorage budget, which needs no account. The page picks the source from `/api/me`, and a single `/api/budget/[[...path]]` BFF proxies every call to the backend with the caller's own token. This makes sharing real: making a budget public and approving a join request by email now actually pulls another account onto the same budget, rather than being a local stand-in.
- **An optional note and vendor on every expense.** The add flow and the edit sheet each gained two optional fields — a note (the name/reason for the spend) and a vendor (where it went) — shown on the item in the cycle list.
- **An iPhone-app feel, since that's where it's used.** The page got a mobile-app pass: a large title, an iOS-style segmented control for the week/month/year history, a full-width primary action, press-down feedback on taps, and safe-area padding so nothing sits under the home indicator.

- **Edit a budget item after you log it.** Any logged expense can now be opened and changed — its category, amount, date and time, and tags — from an edit sheet reached off the cycle list, or deleted outright. This closes the first of the three things the budget feature marked "later".
- **Split an expense across people.** Instead of attributing a whole expense to one person, an item can be divided among several, with a one-tap even split (leftover cents handed to the earliest people so it always sums). The by-person breakdown counts each split. An expense carries an optional `splits` list; without it the whole amount belongs to its one owner, exactly as before, so nothing already logged has to change.

## 2026-09-14 - version 6.13.0

- **A fast-add budget tracker at `/budget`.** The whole feature is built around how little it takes to log a spend: open, tap Add, and a bottom sheet springs up asking three things in order — category, amount, then an optional date/time and tags. Date and time default to now, so the common path is a category tap, a number, and done.
- **Shared budgets with people and splits.** A budget is shared by several people with an active-person selector; each expense is attributed to whoever is active. Analytics show the last-30-day total, the current billing cycle as a list, and where the money went by category and by person.
- **Invite links that carry the budget.** Since it is browser-only for now, "invite someone to share" means a link that encodes the budget itself — opening it loads that budget and adds you as a person. It is a point-in-time share, said out loud on the page, not live sync.
- **Public budgets and ask-to-join.** A budget can be made public, which records the account email others use to ask to join it; the owner sees pending requests and approves or denies each. Cross-account delivery still needs the backend — the page says so — but the model, the request flow, and the owner's approvals view all ship behind the same storage seam.
- **Historical analytics and period comparison.** Alongside the 30-day and current-cycle views, spending now rolls up by week, month, and year as a small bar history, with the current period compared to the one before it (this month vs last, and the same for weeks and years). Money is kept in integer cents (the `1.005 * 100` rounding trap is pinned by a test), and every analytic takes the clock as an argument so it is testable. Persistence sits behind pure reducers that take their storage as an argument, so a real backend drops in without a UI rewrite. Editing an item, splitting one expense across people, and re-tagging after the fact are deferred follow-ups.

## 2026-09-14 - version 6.12.3

- **The ZeroProof admin panels have a way out.** The god's view, ESPN-leagues, and ingest-health pages rendered bare with no header — once you were in, there was no link back. Each now shows a breadcrumb (← ZeroProof / <panel>) that returns to the lobby. It lives inside the admin-only content, so it never renders around the 404 a non-admin is shown.
- **The wallet copy no longer describes a deposit we don't take.** The Season explainer said "a deposit you choose ($20 minimum)", but a Season wallet currently opens with a hardcoded, simulated $500 and no deposit step. It now says what actually happens — a simulated $500, no deposit needed — and notes that choosing your own amount is still to come.

## 2026-09-14 - version 6.12.2

- **The ZeroProof leaderboard no longer opens empty.** It defaulted to the Sharp board, which withholds anyone below a minimum graded-bet volume — so with a handful of bets each, every player was withheld and the board read "No ranked players yet" even though settled bets existed for several users. It now opens on the **ROI board** (which ranks everyone with a graded bet), and the Sharp empty state explains the volume floor and points to ROI.
- **Season vs Challenge is explained where you open a wallet.** The record page now spells out, for each mode, what you can do, what you get, and the limits — deposit-sized Season bankrolls that refund at term end vs. the fixed-$100 Challenge sprint with milestone badges that can bust to zero — so nobody opens one blind.
- **The "Open a Challenge wallet" button disables when a challenge wallet is already active**, matching the existing Season guard (one active wallet per mode). `OpenWalletActions` was extracted to its own file for isolated tests.

## 2026-09-14 - version 6.12.1

- **Admin-only shortcuts in the UI.** When I'm signed in as an admin, the ZeroProof header now shows a "God's view" link straight to the admin bets page (`/zeroproof/admin/bets`) — previously that route was reachable by typing the URL only — and Settings gains an "About" section showing the running app version. Both render nothing for everyone else. They share a `useIsFlagAdmin()` hook that reads `/api/me`'s `isFlagAdmin` (the same client-side hint the flags console uses), so the static ZeroProof and Settings pages stay static instead of being deopted to read the session server-side. The version is threaded from the server page so `package.json` never ships to the client.

## 2026-09-14 - version 6.12.0

- **An admin god's view of every ZeroProof bet.** New `/zeroproof/admin/bets` — signed in as the owner, I can see and search everyone's bets (live and resolved) and each player's record, instead of only my own history. The public leaderboard stays anonymous; this is the one page that names names, and it 404s anyone off the admin allowlist (same `auth0.getSession()` + `isAllowedEmail` + `notFound()` gate the ESPN-leagues admin page uses, already covered by the `/zeroproof/admin` prefix in `protectedPaths`). It shows a per-player records table (W-L-P, total bets, live count) over the whole book, plus a searchable all-bets table with an All / Live / Resolved filter; live/resolved is a client-side toggle, search is server-side. Records are derived on the frontend by grouping the bets, so there's no second endpoint. The BFF `GET /api/zeroproof/admin/bets` proxies through `withAdminBackend` (404s a non-admin at the edge) to the new upstream endpoint (portfolio_api#242), forwarding `?q=`. Test-first: the page/BFF 404 a non-admin, the table lists bets with who placed them, the records summary computes W-L-P and live counts, the live filter hides resolved bets, and search forwards `?q=` upstream. Backend merges first; until it deploys the BFF returns 502.

## 2026-09-12 - version 6.11.0

- **The design-system gallery is navigable.** Every catalog entry now carries one of six categories (AI & chat, Charts & data, Forms & inputs, Overlays & feedback, Content & identity, Motion & effects); the gallery grew a `ComponentExplorer` client island with live search, category chips, and four sort orders (curated/name/category/adoption) over the server-rendered cards, so `catalog.ts` stays out of the client bundle. The active view lands in the URL (`?q=&category=&sort=`) and every card is an anchor (`#gauge-chart`). A deterministic component-of-the-day (UTC-date-seeded `spotlightFor`, rotated by the page's existing daily revalidate) is featured under the hero. Skeleton, tour copy, and the showcase thoughts page's dated update included. Test-first throughout.

## 2026-09-12 - version 6.10.12

- **The risk-scoring-API write-up now renders the components instead of only naming them.** The dated update showed a code snippet and a sentence; it now renders a scored transaction through a live `RiskScore` and `AgentDecisionCard`, so the score and the rules that fired appear in the real components on the page.
- **The gallery's RiskScore preview no longer reads as a contradiction.** It showed an `87` (detailed) beside a `23` (compact) on one line, which looked like one score claiming Critical and Low at once. It now shows a single score — `72` — in both shapes, stacked, so the two rows are plainly the same number.
- **Bumped `@paul-portfolio/css` to `^0.12.1`**, which styles the AgentDecisionCard decision spine and makes the detailed RiskScore track fill its width — so the gallery and the risk-scoring page render both fixes instead of the un-banded, collapsed-track versions from 0.12.0.

## 2026-09-12 - version 6.10.11

- **The four fraud-ops components from design system 0.10.0 are in the gallery.** Bumped `@paul-portfolio/react` to `^0.10.0` and `@paul-portfolio/css` to `^0.12.0`, which shipped RiskScore, AgentDecisionCard, Timeline, and StatCard — the risk/decision/audit vocabulary for a fraud case-review dashboard. The `/design-system` showcase now catalogs and previews all four live; the catalog integrity test forced it, since bumping the dependency reds it until the new exports are documented. Dated updates on the design-system-showcase and risk-scoring-API write-ups tie them in — the latter noting the Go service's score and reasons now have a `RiskScore` meter and an `AgentDecisionCard` to render them.

## 2026-09-12 - version 6.10.10

- **`RISK_API_URL` is documented in `.env.example`** now that the demo scores against a real deployment.
- **A zero-hit score no longer crashes the live risk demo.** The first all-clear transaction through the deployed Go service returned `"hits": null` (Go marshals a nil slice as `null`, not `[]`) and the demo threw on `hits.length`. The demo now normalizes `hits ?? []` where the response enters the page, the Go service fixes the contract at the source (risk-assesment 0.1.1 serializes `hits` as `[]`), and the write-up carries a dated update telling the story — the nil-slice lesson included.

## 2026-09-11 - version 6.10.9

- **The Toaster console error on every page load is gone.** Hydration logged React's "getServerSnapshot should be cached" warning because `@paul-portfolio/react` 0.9.0's Toaster returned a fresh array from its server snapshot. Fixed upstream in the design system (react 0.9.1); bumped to `^0.9.1` here.
- **The risk-scoring write-up now reads as the Go beginner I am, and it scores live.** The page was written in the voice of someone who'd been shipping Go for years; it's recast as learner's notes — the language (structural interfaces, goroutines, mutexes, channels, `nil` as an Option) and the risk semantics (rules as codified suspicion, weights, bands as risk appetite, velocity, false positives) taught side by side, in the order the project taught them. A live demo on the page posts a transaction through a new `/api/risk/transactions` proxy to the Go service (`RISK_API_URL`, 503 with a plain message when unset) and renders the score, band, and every rule that fired. A dated update on the page documents the reframe, the demo, and the Railway deploy story.

## 2026-09-11 - version 6.10.8

- **The calendar "+N more" line no longer gets clipped out of a packed day.** The month-view day cell is a fixed height with `overflow-hidden`, and the "+N more" line was an extra row on top of three full event chips — so it overflowed the cell by a few pixels and was clipped past the bottom edge, invisible. It now takes a chip slot instead of adding a row: an overflowing day shows one fewer chip so the line always fits inside the cell. Covered by a test that an overflowing day reserves that row.

## 2026-09-11 - version 6.10.7

- **A dev-notes write-up for the risk-scoring API I built.** Documents the separate Go project: a `net/http` service that scores payment transactions in milliseconds through a rules engine behind one `Rule` interface (amount, new-device, geo-mismatch, and a mutex-guarded velocity window), sums the weights into a green/amber/red band, and streams flagged transactions over server-sent events. Filed under Architecture & Backend, with the in-memory `Store` called out as the seam a Postgres store drops in behind.

## 2026-09-11 - version 6.10.6

- **Fixed the calendar "+N more" disappearing.** The 6.10.3 change made it a taller button (`text-[11px]`, vertical padding, a rounded hover background), and with three event chips already in the fixed-height day cell (`overflow-hidden`), that extra height pushed the "+N more" past the cell's bottom edge, so it was clipped out of sight entirely. It's back to the compact footprint of the old line — `text-[10px]`, no vertical padding — so it fits, while staying a bold, primary-coloured, keyboard-accessible button that opens the day (not the create modal).

## 2026-09-11 - version 6.10.5

- **The "Trend across versions" sparklines have a readable x-axis.** Each little per-metric card forced every version label to render (`interval={0}`), so a dozen versions crammed into a narrow card overlapped into an unreadable smear. It now shows the first and last version plus whatever intermediate labels actually fit (`interval="preserveStartEnd"` with a min gap), so the axis stays legible at any width while the line still plots every point.

## 2026-09-11 - version 6.10.4

- **Pick up the ChatMessage dark-mode contrast fix.** Bumped `@paul-portfolio/css` to `^0.11.1`, which fixes the design-system ChatMessage assistant bubble: it used a fixed light background with themed (near-white in dark) text, so the bubble was unreadable in dark mode. It now uses the theme-aware surface token. This is the consume side of paul-design-system's 0.6.1 release; no app code changed, just the dependency.

## 2026-09-11 - version 6.10.3

- **"+N more" on a packed calendar day now shows the events instead of a barely-visible line that made a new one.** In the month view, a day with more events than fit showed a faint "+N more" that wasn't a real control — clicking it fell through to the cell and opened the create-event modal, so you could never actually see the hidden events. It's now a proper button (readable, keyboard-accessible, and it stops the create click) that opens that day in the day view, where every event is listed. Covered by a test that clicking the overflow opens the day rather than the create modal.

## 2026-09-11 - version 6.10.2

- **The header greets you when you're signed in.** The menu button in the header showed the same theme icon whether or not you were logged in, so there was no at-a-glance sign you had a session. When signed in it now reads "Hi, &lt;first name&gt;" next to the icon (pulled from the name already returned by `/api/me`, hidden on the narrowest screens to keep the bar tidy). Covered by a test that the greeting shows for a signed-in user and stays absent when signed out.

## 2026-09-11 - version 6.10.1

- **Replay the StreamingText demo.** In the design-system gallery, StreamingText streams once on mount and finishes fast — scroll down late and you'd miss it and just see static text. It now has a Replay button that re-runs the stream. (The charts and token meter render statically, and the typing dots / ticker / spinner loop, so this is the only demo that could be missed.)

## 2026-09-10 - version 6.10.0

- **An Apple-design pass across the whole app.** I audited the app against Apple's fluid-interface principles (WWDC design talks, translated to the web) and fixed the gaps.
  - **Accessibility the glass was ignoring.** The app is built on translucent surfaces but honoured none of the OS transparency/contrast preferences. `prefers-reduced-transparency: reduce` now frosts every glass/modal surface to solid (opaque tokens + the blur stripped, even off the inline-styled chrome). `prefers-contrast: more` strengthens the low-alpha borders and muted text. And switching theme now eases the viewport's brightness instead of snapping it in one frame — gated on `prefers-reduced-motion: no-preference`, since a brightness cross-fade is still motion. The two CSS loops that had slipped through without a reduced-motion guard (`hotspot-pulse`, the scroll-hint bob) now carry it like every other. A guard test pins all three media queries so a new surface can't quietly drop them.
  - **Response on press, not release.** Every design-system button gave feedback only on hover and click; they now scale on pointer-down (dropped under reduced motion), and the operator segmented control does too. The shared Modal enters critically damped instead of bouncing — Apple reserves overshoot for a flick or a throw, not a dialog that just faded in — and its exit mirrors its entrance. The header menu now springs out of its trigger's corner instead of appearing instantly, so the link between button and panel is obvious. The card-pack tear reads release velocity, so a quick flick opens it even if it didn't travel far.
  - **Typography.** Display headings get tighter tracking as they grow (a 72px hero and a 30px section header no longer share one value), optical sizing is enabled on the variable display face (the `opsz` axis is now requested), and px font-size literals became rem so they honour the user's text-size setting. The page header grew a `min-h` so large text can't clip against a fixed bar.
  - **Consistency.** Six opaque `bg-background/95` navs migrated to the `/80` glass standard the shared header already uses, and the root destination is labelled "Dashboard" everywhere instead of drifting between "Hub", "Home", and "Dashboard".
  - **The bigger swings, too.** Client-side navigations now cross-fade (opacity only, so it can't break the sticky headers; the first paint of a session skips it so the landing's LCP is untouched, and reduced-motion skips it entirely). A new `Sheet` primitive slides up from the bottom and can be flicked away — the dismiss uses Apple's momentum-projection model (where the flick would come to rest), so a fast flick closes it even if it barely moved, and a small tug springs back; there's a live demo in the motion lab. The blur and shadow values became a real scale (`--blur-chip/bar/panel/modal`, `--elevation-modal`) adopted by the card, header, palette, and modal, so "bigger surface = thicker material" is a token rather than an eyeball. And the landing hero carries the display face's heaviest weight for more presence.

## 2026-09-10 - version 6.9.1

- **The ZeroProof lobby can recover from a failed load.** The board, leaderboard and profile each poll a backend that can blip, and a bare "unavailable" line stranded the reader — the only move was a full reload. Each failed load now uses a shared `QueryError`: it says what failed (announced as an `alert`) and offers a **Try again** button that refetches in place. This is the load-failure side, which the global error toast (6.9.0) deliberately doesn't touch. Covered by a component test and a board recovery test (fail → retry → the error clears once it answers).
- **Friendlier messages when a wallet or bet action fails.** Opening a season or challenge wallet, or placing a bet, now throws a plain-language fallback ("Couldn't open the wallet — please try again.") when the server gives no reason, and the backend's own message ("You already have an active season wallet") where it does. Those messages surface through the app-wide error toast added in 6.9.0 — the lobby no longer wires its own toast provider, so there's one toast path, not two.

## 2026-09-10 - version 6.9.0

- **Every failed API write now raises an error toast.** A write that fails used to be silent unless the one screen that made it happened to catch and render the error itself — most didn't. The app QueryClient now carries a `MutationCache` whose `onError` surfaces every mutation failure as a toast, app-wide, so no write can fail unseen. The toast shows the backend's own message where there is one (so "You already have an active season wallet" reaches you verbatim) and a plain "Something went wrong. Please try again." where there isn't. A screen that shows its own inline error opts out with `meta: { silent: true }` on the mutation, so nothing is double-reported.
- **The toast surface is a design-system component.** I built it in `@paul-portfolio/react` first (bumped to `^0.9.0`): `Toaster`, one app-wide portal region, driven by an imperative `toast.error/success/warning/info` you can call from anywhere — including a query-client handler that runs outside React. `<Toaster />` mounts once at the app root in `providers.tsx`. The design-system gallery documents it with a live preview. Covered by a behavior test on `notifyMutationError` (surfaces the message, honours the silent opt-out, falls back for a non-Error).

## 2026-09-10 - version 6.8.2

- **Disable "Open a Season wallet" once you already have an active one.** You can only hold one active season wallet, so a second request just 409s (`You already have an active season wallet`). The record tab now disables the button when an active season wallet is present — with a title and a short "You already have an active season wallet" note — instead of letting the click fail. The Challenge button is unaffected. Covered by a test on the record tab.

## 2026-09-10 - version 6.8.1

- **Every feature tour now runs on the published design-system `GuidedTour`.** The tour engine I built here became a `@paul-portfolio/react` primitive; this consumes it back and deletes the local copy. `FeatureTour` renders `GuidedTour` from the package (react `^0.8.0`, css `^0.10.0`, whose `guided-tour.css` rides in through the `components.css` already imported in `globals.css`) for all of them — Fantasy, Pokémon TCG, operator, vitals, design-system, and ZeroProof. ZeroProof switches tabs as the tour walks them, which needed the per-step `onEnter` hook I added to the primitive in `@paul-portfolio/react@0.8.0`; the app just maps its steps across. The app's own `src/components/GuidedTour/GuidedTour.tsx` overlay is gone — one tour engine now, the design system's. The consent step uses the primitive's Skip / Next controls. Covered by the per-tour tests, updated for the primitive's controls; the `useGuidedTour` hook (auto-open on first visit) stays. The design-system showcase also gains a `GuidedTour` card, since its catalog integrity check requires every package export to be documented and previewed.

## 2026-09-09 - version 6.8.0

- **Guided tours across the main features.** The ZeroProof tour turned out to be worth having everywhere, so I pulled it into a reusable engine and rolled it out. A first visit to Fantasy, the Pokémon TCG browser, the operator dashboard, the vitals dashboard, or the design-system gallery now opens with the same consent step — take a quick tour, yes or no — then walks the page a coach-mark at a time, spotlighting each real element (and switching tabs where a page has them). Each asks before it starts, never nags twice (a per-feature `<feature>-tour-seen` flag), and every page carries a "Take the tour" button to reopen it.
- **A shared `GuidedTour` engine.** New `src/components/GuidedTour/`: the coach-mark overlay (`GuidedTour`), a `useGuidedTour` hook that owns auto-open-once-per-visitor and the manual trigger, and a `FeatureTour` drop-in (button + overlay) that a page wires up with a label, a storage key, and its own steps. ZeroProof's bespoke tour is refactored onto it, so there's one implementation. The overlay is axe-clean (own a11y test), and each feature's wiring is covered by a test that opens the tour and checks its anchors exist.
- **First-run tours stay out of the way of E2E.** A shared `disableTours` Playwright helper marks every tour seen before the page scripts run, so an auto-opening coach-mark can't cover a page an axe scan measures or a flow drives — the same way the theme is pinned. Wired into the public/authenticated a11y scans and the TCG and operator flows.
- **Deferred: the 3D world.** Its HUD anchors are partly desktop-only and its canvas component can't render in jsdom, so a coach-mark tour there wants more than this pass — the engine makes it a cheap follow-up when its HUD is ready for it.

## 2026-09-09 - version 6.7.0

- **A guided tour of the ZeroProof lobby.** The lobby packs a lot into a few tabs and gave a newcomer nothing to grab onto, so it now walks you through itself. A first visit opens with a consent step — take a quick tour, yes or no — and only "Show me around" starts it; "No thanks" closes it for good. From there it's a coach-mark at a time: what ZeroProof is, then the board, leagues, leaderboard and your record, spotlighting each real element and switching to its tab as it goes, with Back/Next/Skip and keyboard nav. It auto-opens once on a first visit and never nags again (a `zeroproof-tour-seen` flag), and a "Take the tour" button in the header reopens it any time. The spotlight measures each anchor in a `requestAnimationFrame` (so it's positioned after the tab switch re-renders, and dodges the `react-hooks/set-state-in-effect` rule), and the overlay renders only while running so it always starts fresh at the consent step. Covered by a four-case behavior test (auto-open + consent, no-auto-open-once-seen + button reopen, the full walk-through with tab switching, and decline-closes).
- **Fixed the ZeroProof header dropdown painting behind the board.** The theme menu opened behind the board's sticky "Auto-load as I scroll" bar — both sat at `z-20` and the board bar came later in the DOM, so the menu's own `z-50` was capped inside the header's stacking context. Lifted just the ZeroProof page header to `z-30` so the dropdown sits on top.

## 2026-09-09 - version 6.6.1

- **Faster first render on the homepage.** I chased "FCP is bad" on the landing page and measured it properly: throttled lab FCP is already ~1.2s (green), and the real slow metric is LCP at ~4.3s. The cause was font contention on the critical path — the body face (Geist) was preloaded alongside the display face (Bricolage) that IS the LCP heading, so two high-priority font requests competed for a throttled connection. Above the fold Geist only sets the role line and tagline, which paint immediately in the system fallback under `display: swap`, so preloading it bought no earlier paint. Dropping its preload (the mono face was already `preload: false` for the same reason) pulls throttled LCP down to ~3.4s with FCP holding green. The ~2.1s field FCP figure is real-visitor network/device p75, not a code defect on this build.

## 2026-09-09 - version 6.6.0

- **Work-portfolio polish pass.** Reviewed every demo as a visitor would and tightened the rough edges so each reads like the real product it came from.
  - **A distinct design language per project.** Every demo now wears its project's own look, and the projects share nothing with each other: Content Engine is a neon poster, the Conference Game Demo a retro-arcade CRT, the Web3 Gamer Hub a holographic vault, UA & Referrals a warm growth engine, Platform Console a control-room console, Public Dashboards an embeddable broadcast frame, Driver Onboarding a fresh boarding-pass, and the analytics family (Suite / Portal v1 / Portal v2) a blueprint data-workspace. All palette-safe (hsl, no off-band hex) and on the site's own fonts — no web fonts added.
  - **Campaign Manager, rebuilt as a Season Board.** The content-engine campaign demo now reads the year two ways off the same data — a radial dial where rings push outward as campaigns overlap, or a run-of-show gantt you can drag to move or resize. Selecting anywhere (a dial arc, a gantt bar, a list row) drives one inspector; edits there redraw both views live, and goal chips filter the board. A poster look built from the site's own display face and an hsl goal palette, so no new fonts and nothing off-palette.
  - **A "This Site" stop.** A new final entry in the portfolio, distinct from every reconstruction: a directory of the real features of this site — operator dashboard, the 3D world, dev thoughts, Pokémon TCG, fantasy, ZeroProof, vitals, updates, design system — each a **real screengrab** linking to its actual (public, verified-live) page.
  - **Each project looks like itself now.** The demo stage takes on the project's own accent as a corner glow plus a per-family texture (graph-paper grid for the mono/data projects, a dot field for the sans ones), so switching projects visibly re-skins the surface instead of the same near-black with a faint tint.
  - **Shared:** fixed the slug-dashboards chart, which spilled out of its card at small window sizes and then came up empty once the root grew — it now has a fixed height so recharts always measures a real box; a design-system chart tooltip (`_shared/ChartTooltip`) replaces the raw recharts default across every chart demo; a reduced-motion-safe glow on the "about this" info icons; deterministic generative-art NFT thumbnails (`_shared/NftArt`) instead of flat colour blocks.
  - **Per-demo:** Wallet Lookup opens on a sample wallet already resolved (net worth, 24h balance sparkline, token-holdings bars) instead of one input on an empty stage; Referral Links show the created link on the current origin (a develop link opens develop, not prod) and fall back to a local preview link when the API is unreachable instead of a red network error, with the form centered as a focused card; Driver Signup is a focused centered card instead of a full-width sprawl; Auth Flows and Admin Suite disable their action until input is valid; the Admin configs render as styled JSON; Campaign Builder's every field drives the preview (budget gauge + channel-modeled reach/installs/CPI) with a Launch confirm modal; Dashboard Designer widgets drag from anywhere on the card; the AI content module opens on real output; the not-found "Go back" falls back to the hub in a fresh tab.
  - **A second, deeper review pass** turned several demos from restyles into purpose-built interactions: Campaign Manager's Season Board (above); the NFT transfer now confirms, simulates an on-chain wait, and shows a completion modal before it reflects on the inventory; the Workflow Editor node opens an action menu and a config modal; the AI content module surfaces platform, personality, and hashtag settings inline (and posts to the chosen one); Email Studio grew a bigger preview with a subject/accent/device config bar and a compact campaign list; the Admin Suite shows a config JSON per org; Community Mode became a centered, avatar'd, twitter-style feed; Character Sheets gained RPG portraits and per-stat weapon icons; and Realtime Metrics got Live/Pause and a ⚡ Spike control. The referral demo's `/r/<slug>` links now land on a friendly interactive welcome page instead of a 404. The shared Modal got a sleeker treatment (blur, spring, an iridescent hairline) that lifts every demo's dialogs, and the "AI-looking" left-bar accents are gone. Every analytics demo carries its own hue so none of them match.
  - Covered by the work-portfolio suite, updated for the new validation, env-aware links, enriched wallet overview, the This Site directory, the transfer flow, and the inline AI settings; the whole unit suite (3000+ tests) stays green.

## 2026-09-09 - version 6.5.1

- **An admin page for ingestion health.** `/zeroproof/admin/ingest-health` shows what the sync and settle crons last managed to resolve — real sports per stage (odds vs results) and ESPN leagues — with a red reason and timestamps on anything that failed, green OK on the rest. It's the operator-side counterpart to the per-league ESPN health a commissioner sees, for the real-sports keys the operator configures. Admin-only like the ESPN registry page (session-protected, 404s off the allowlist); reads the new `GET /api/zeroproof/ingest-health` backend endpoint. A patch — no change to the public product. Covered by a route test (admin gate) and a component test (failing vs healthy rows, axe clean).

## 2026-09-09 - version 6.5.0

- **A league page now shows when one of its ESPN leagues can't be reached.** After the ingestion resilience fix, a commissioner's misconfigured ESPN league just silently never appeared. The league detail now carries each added ESPN league's resolution health (`lastCheckedAt` / `lastOkAt` / `lastError`), and the ESPN leagues section shows a warning on any that failed — the reason and when it last worked — with a subtle "Not synced yet" for one that hasn't been checked. A healthy league shows nothing. Covered by a test (warning shown on a 401, absent when healthy). Pairs with the backend that records the health (portfolio_api#232).

## 2026-09-09 - version 6.4.1

- **Fixed the slug-dashboards demo chart bleeding out of its card.** In the work-portfolio "Slug-driven Dashboards" exhibit, recharts' `ResponsiveContainer` was overshooting its box before layout settled, so the line spilled down across the card and over the config JSON below it. The chart wrapper now has a concrete min-height (so it measures a real size on mount) and clips overflow — the same fix already documented in the chart-library demo. Guarded by a test.

## 2026-09-08 - version 6.4.0

- **A league commissioner manages ESPN leagues on the league page — additive, not restrictive.** The old create form let you "bind" a league to one ESPN league so members could _only_ bet its matchups; that fieldset and its copy are gone. Instead the league page has an ESPN leagues section: everyone sees the added leagues, and the commissioner gets an add form (sport, id, season, optional label) and a remove button per league, gated on `detail.isCommissioner`. Added leagues' matchups show on the board to bet, and the league stays free to bet everything else. New BFF routes `POST/DELETE /api/zeroproof/leagues/:id/espn-leagues[/:espnId]` proxy the commissioner endpoints; the detail schema carries `espnLeagues`. Covered by tests: the list renders, the commissioner's add form posts, and a non-commissioner sees neither add nor remove.

## 2026-09-08 - version 6.3.0

- **The board shows my bets on a fixture, not just a badge.** A card I've bet on now lists each bet — selection, market, stake, odds, and a coloured status once it grades — instead of only flagging that I'm in. It threads the bets the board already fetches into `EventCard` (no extra request) and reuses `BetHistory`'s formatting, so the figures match Your record. Moved `BET_STATUS_STYLE` above `EventCard` so both share it. Covered by a board test asserting the selection and stake render in a per-card "Your bets on this matchup" list; two existing tests that assumed a status label was unique now scope to their panel.

## 2026-09-08 - version 6.2.1

- **An admin page to manage which ESPN leagues get ingested.** `/zeroproof/admin/espn-leagues` lists the registered ESPN fantasy leagues, adds one (sport, id, season, optional label), and removes one — so a league is added in-app rather than by editing `ESPN_FANTASY_LEAGUES` and redeploying. It's admin-only: the route is session-protected and the page 404s anyone off the allowlist, like `/to-do`, and the BFF routes go through `withAdminBackend`. A patch, not a minor, because there's no change to the public product — this surface only exists for me. Covered by route tests (admin gate, add/validation/remove) and a component test with an axe check.

## 2026-09-08 - version 6.2.0

- **ESPN fantasy matchups on the board, and leagues you can bind to one.** The create-league form grows an optional "Bind to an ESPN league" section — sport, ESPN league id, season — so a commissioner can tie a league to one ESPN fantasy league; its members then only bet that league's weekly matchups (enforced on the API side). The bound league's detail page spells the binding out ("Bets only ESPN football league 836777691 (2026)"). And any fantasy matchup ingested onto the board — team A vs team B, a `fantasy_ffl`/`fantasy_fba` event — now carries a "Fantasy Football" / "Fantasy Basketball" badge so it reads apart from the real-sports lines. The league schema takes the ESPN fields nullish so older payloads still parse; new component tests cover the badge, the create-form binding being sent, and the detail page showing it.

## 2026-09-08 - version 6.1.0

- **Leagues: run your own ZeroProof contest.** A new Leagues tab in the lobby lets a commissioner create a league and set the rules — starting bankroll, size cap, and how it's won (first to a target, or highest balance by a date). Public leagues are searchable and join with a tap; invite-only ones take a short code. Each league gets its own page at `/zeroproof/leagues/[id]` with the rules, a board ranked by bankroll (ROI breaking ties), and the winner once it settles. You bet from a league-scoped wallet — it shows up in the bet slip's wallet picker — so league play stays out of the global sharp record. Built against the leagues backend that shipped on the API side; the frontend is BFF proxy routes (`/api/zeroproof/leagues*`), a `LeaguesPanel`, and the detail route, all covered by route + component tests with axe checks.

## 2026-09-04 - version 6.0.0

- **ZeroProof is live — a milestone major, not a breaking one.** This is the version where ZeroProof stops being a read-only preview and becomes the whole loop: real football lines feed the board on a schedule, you open a Season or Challenge wallet, pick an outcome to fill a bet slip, and place a stake the settler grades — with the result and closing-line value landing back on your record without a reload. Nothing in the public API broke; I'm calling it 6.0 because the product genuinely went live, and the dollars staying simulated is the only thing between here and real money (a licensing question, not a code one).
- **What this release bundles since 5.22.7:** the wallet-open fix (a BFF that dropped its JSON content-type), the board's three-day horizon with load-more and an auto-load-on-scroll toggle, and the lobby split into Board / Leaderboard / Your record tabs. Cut through `ps/release/6.0.0` with `main` merged in first so its release-only history survives.

## 2026-09-04 - version 5.25.0

- **Your record grows a bankroll trend.** The Your record tab now charts cumulative profit and loss over your settled bets — two overlaid lines, one for everything ("Overall") and one for just your Season wallets — so you can see how a season is going against your record as a whole. It's a `StackedLineChart` from the design system (shared y-domain, so the two lines are actually comparable), computed client-side from the bets you already load, and it prints the numbers in text under the chart so the trend isn't shape-and-colour only.

## 2026-09-04 - version 5.24.0

- **The ZeroProof board groups fixtures by day.** Instead of one flat list, games sit under a heading for each day (e.g. "Sunday, Sep 7"), so a weekend slate reads as days rather than a wall — the events are already sorted by kickoff, so it's just a grouping over the same list.
- **A fixture you've already bet on is always flagged, and always shown.** Each card the caller has a bet on gets a "Your bet" badge, and a fixture with a bet on it stays on the board even when it's past the current day-horizon — so you never lose track of a game you're in. The board reuses the profile's bets query (and shows nothing extra when signed out).

## 2026-09-04 - version 5.23.2

- **The ZeroProof board's sticky controls actually stay visible now.** The board's "showing games in the next N days / load more / auto-load" control bar was `sticky top-0`, but so is the site's `PageHeader` (a `top-0 h-14` bar) — so the controls pinned behind the header and scrolled out of sight. They stick at `top-14` now, just below the header, the same offset the other in-page sticky bars use.

## 2026-09-03 - version 5.23.1

- **The ZeroProof lobby splits into tabs: Board, Leaderboard, Your record.** It had grown three jobs on one long scroll — the board you bet from, the leaderboard you compare on, and your own record — so they're separate tabs now, and it's easier to see what you're doing. It's a proper ARIA tablist: arrow keys move between tabs, only the selected tab is in the tab order, and all three panels stay mounted so their data preloads and a switch is instant while the inactive ones drop out of the accessibility tree. Board is the default; the bet slip lives with it. Patch release, so it stays out of the curated `/updates` feed.

## 2026-09-03 - version 5.23.0

- **The ZeroProof board opens on the next three days, and grows from there.** MLB is a daily slate but NFL is weekly, so pointing the odds cron at football turned the board into a wall of games a week out. It now defaults to a three-day horizon: a "load more" that adds three days, a toggle to auto-load as you scroll instead, and a "show only next 3 days" collapse. The control bar is sticky so it stays reachable while you scroll. It's a client-side filter over the same served-from-DB slate — the endpoint already returns every upcoming game in kickoff order, so widening the window costs no fetch and no vendor credit.
- **Documented, in the write-up and the public feed.** The `/thoughts/zeroproof` page gets a dated update covering going live on real odds, the wallet content-type bug that only a live product surfaced, and the horizon control; the `/updates` feed gets a curated entry for the release. Minor bump — the major milestone version is reserved for the release cut.

## 2026-09-03 - version 5.22.8

- **Opening a ZeroProof wallet (and placing a bet) actually works now.** Both POST BFF routes forwarded the body to the backend without a `Content-Type: application/json` header, so Express's `express.json()` never parsed it and every field read as missing — the "mode is required" that surfaced in the UI as "Validation failed". The header is set now on both `/api/zeroproof/wallets` and `/api/zeroproof/bets`.
- **The Season button sends a deposit.** A Season wallet needs a deposit amount ($20 minimum on the backend), but the button posted a bare `{ mode }`, which would fail even once the body parsed. It now defaults to $500 to match the lobby wireframe; a proper deposit-amount input is the follow-up. Challenge is unchanged — it's a fixed $100 and sends no amount.

## 2026-09-03 - version 5.22.7

- **Settlement lands on the ZeroProof lobby without a reload.** The profile and bet-history now poll every 30 seconds while you're signed in, so a bet the settler grades in the background shows its result and closing-line value, and your balance and stats update, on the open page — no refresh. The poll stops itself once the page knows there's no session, so a signed-out visitor isn't re-asking every 30 seconds. A fake-timer test pins it: an open bet becomes a graded win after the interval, with no user action.

## 2026-09-03 - version 5.22.6

- **The ZeroProof leaderboard toggles between Sharp and ROI.** A segmented control on the board flips the ranking: Sharp (closing-line value rolled up with return and volume) or ROI (return on stake, where high variance can top a board a sharp score wouldn't). The API already served both — `?board=roi` — so this forwards the choice through the proxy and keys the query by board so each is cached on its own. A test flips to ROI and asserts the board re-ranks.

## 2026-09-03 - version 5.22.5

- **The ZeroProof profile shows your bet history.** A "Recent bets" list under the wallets: each bet's selection and market, the stake, the odds locked at placement, its result (won/lost/push/void, colour-coded), and the closing-line value the settler stamped once it graded. It reads the new authed `GET /api/zeroproof/bets` (Zod-validated, 401 without a session), so every decision sits next to how the market moved on it — the record a no-loss book is actually about. Tested against a mocked history: a graded win renders with its result and `CLV +7.9%`.

## 2026-09-03 - version 5.22.4

- **ZeroProof goes interactive: open a wallet and place a bet.** The lobby's board outcomes are buttons now — pick one and it fills a bet slip. Signed-in players choose a wallet, enter a stake, and place: the frontend posts `{ walletId, eventId, market, selection, stakeCents }` to a new authed `/api/zeroproof/bets` proxy, and the backend freezes the line and checks the balance server-side. Opening a Season or Challenge wallet is a button in the profile (new authed `POST /api/zeroproof/wallets`), and both refresh the profile on success. Signed-out visitors get a sign-in prompt in the slip instead. Tested against mocked endpoints: picking an outcome fills the slip, opening a wallet posts the mode, and placing a bet posts the picked outcome with the stake in cents.

## 2026-09-03 - version 5.22.3

- **The ZeroProof lobby gets a personal profile.** A signed-in section above the board: your record, ROI, sharp score, average closing-line value, current and best streak, biggest hit, and any wallets you hold (balance against locked principal), plus the accolade badges you've earned. Signed-out visitors see a sign-in prompt instead. It reads a new authed `/api/zeroproof/me` proxy — Zod-validated, 401 when there's no session — and the money is formatted from integer cents. Opening a wallet and placing bets is still the next slice; this shows the record the bet slip will build. Tested against a mocked profile in all three states (signed out, signed in with a wallet, signed in with none).

## 2026-09-03 - version 5.22.2

- **The hero entrance stopped juddering.** The `.rise-in` slide fires while the page is hydrating and the 3D hero's chunk is parsing, and without its own compositor layer a `transform` animation runs on the main thread and drops frames under that load — a visibly choppy entrance. Added `will-change: transform` so the slide runs on the compositor thread and stays smooth regardless of what the main thread is doing.
- **The ZeroProof hub card looks like the others now.** It was rendering an empty preview slot and borrowing the NBA accent colour, because `zeroproof` had no entry in the preview map or the feature-token map. Gave it a small odds-board preview (a couple of matchups with lines) and its own purple accent token in both themes.

## 2026-09-03 - version 5.22.1

- **The ZeroProof lobby gains the sharp leaderboard.** Under the events board, a ranked table of players by their sharp score — closing-line value rolled up with return and volume, so it rewards beating the market rather than variance. Records read as win-loss-push, ROI is signed, and an unranked player (below the graded-bet threshold) shows a dash. Players appear by a stable opaque handle derived from their account id; the raw Auth0 sub never reaches the DOM, and a test pins that. Semantic `<table>` markup, accessible name, no axe violations.

## 2026-09-03 - version 5.22.0

- **ZeroProof gets a front end: a read-only lobby at `/zeroproof`.** The no-loss sportsbook API landed across eight backend PRs; this is the first slice of the UI over it. The lobby renders the public events board — upcoming games with their latest moneyline, spread and total lines, served from the database only (no vendor call rides on user traffic). Odds read the way a book writes them (`+122`, `-3.5`). It's a new hub feature with its own page, error boundary, loading skeleton, and dev-notes link; the bet slip, profile and leaderboards build on the same slate next. Data layer is Zod-validated at the trust boundary, the leaderboard's raw Auth0 subs are never exposed (a stable opaque handle stands in), and the slate + odds formatting are tested against a mocked API.

## 2026-09-03 - version 5.21.4

- **The landing is a server tree with client islands now, not one big client component.** `LandingContentV5` was a `"use client"` wrapper that did nothing but forward props, and under it seven sections — none of which use a single state hook — hydrated in full and dragged ~843 lines of static content data (`featureData.data`, `craft`) across the wire for markup that never changes. `V5Content` and all seven sections are server components again; the genuinely-interactive parts stay client islands (`LandingActions`, `ScrollProgress`, `HeroScene`, the motion leaves, and a new `RevealOnScroll`). Verified the section data (e.g. the craft principles) is now in the server HTML only, never in a client chunk; First Load JS for `/` fell ~22 KiB. This does **not** move LCP — I confirmed by measurement that the client bundle was never the LCP bottleneck (the R3F chunk loads after LCP; blocking it leaves LCP unchanged). It ships because the correct boundary is better engineering and the data belongs on the server, not because it chases a number.
- **`RevealOnScroll` replaces a copy-pasted `m.div whileInView`.** `CraftSpine` and `FeaturedWork` each hand-rolled the same reduced-motion-gated scroll reveal inline, which is the only thing that forced them client. One reusable island (`as`/`y`/`amount`/`duration`/`delay` knobs) both de-duplicates the gesture and lets those two sections go server.
- **`AnimatedNumber`'s `format` is a serializable descriptor (`"plain" | "comma"`) rather than a function.** A format function is a client-only prop, so it forced every caller across the client boundary — the opposite of a component whose whole point is that a server component can render the final value. The closed set covers every real caller (`Proof`, the design-system demo); custom callers extend the union.

## 2026-09-03 - version 5.21.3

- **The homepage stopped hiding its own headline from the LCP clock.** The hero `h1` is the page's largest contentful element, and it shipped with `.reveal-up`, whose keyframe fades opacity from 0. Chrome doesn't count an element as painted until it's visible, so on a mid-tier phone under a busy main thread the largest text landed seconds after first paint — Lighthouse (mobile, throttled) measured the home LCP at ~6.3s against an FCP of ~1.1s, the whole gap being the heading waiting to fade in. I added `.rise-in`, the same 20px slide on `transform` alone with opacity held at 1, and used it for the above-the-fold hero text; `.reveal-up` still drives everything below the fold, where a fade costs nothing. Home LCP dropped to ~3.2s median over six throttled runs. The remaining time is client-JS bootup, not the entrance, and is a separate job. Tests pin that the heading uses `.rise-in` and that `.rise-in` never animates opacity.

## 2026-09-03 - version 5.21.2

- **New write-up: building a no-loss sportsbook, ledger first.** A dev-thoughts page on the ZeroProof API I built behind this site — a betting product where the record is real and the dollars are simulated. It walks the decisions that were expensive to reverse: a double-entry ledger with derived balances so the fake-money MVP can become real money without a rewrite, closing-line value captured on every bet from the first row because it's unrecoverable later, and a seven-PR stack where each slice deploys on its own. Filed under Architecture & Backend; a patch release, so it stays out of the curated `/updates` feed by design.

## 2026-09-02 - version 5.21.1

- **Draft Lab write-up gains two owner-only Elite updates.** The first covers the keeper finder — keeping is a value-minus-round-cost decision, not "keep my two best", so it enumerates every candidate pair, simulates the whole draft for each (kept players and their rounds burned, opponents on their tendencies, my picks from the recommender), and ranks by the starting lineup I end up with. Candidates and costs load from last year's ESPN draft and final rosters; the note keeps the wrong turn in — matching my team across seasons by name silently found nothing once I'd renamed it, so it now picks the team from a dropdown. The second covers depth-chart status from firstdown.studio: the slot (WR1/RB2/TE1) is rebuilt by grouping each team by ADP because the source doesn't carry it, the data is prised out of a Next.js payload that has no API, and the CORS block that forced the fetch through the background script.

## 2026-09-02 - version 5.21.0

- **The `/design-system` showcase gains the 10 AI-app primitives from `@paul-portfolio/react` 0.6.0.** ChatComposer, ChatMessage, CodeBlock, Combobox, CommandPalette, RichTextEditor, StreamingText, Toast, TokenUsageMeter, and TypingDots — each catalogued with a usage note and its accessibility guarantees, and rendered live from the real published package rather than a mockup. Bumped `@paul-portfolio/css` to 0.9.0 too, so the new component styles arrive through the existing `components.css` import.
- **The catalog is what forced the coverage.** The integrity test pins the documented set to the package's exact runtime exports, so bumping the dependency turned the gallery red until all 10 were documented and previewed. Toast ships as a `ToastProvider` plus a `useToast` hook; the hook joins the non-component list and the card documents the provider.
- **Portal primitives stay closed.** CommandPalette and Toast render behind a trigger button so nothing overlays the page and the per-primitive axe test stays clean. The hook-free primitives render inline in the server shell; the stateful ones hydrate as small client islands.
- **Announced it on the public `/updates` feed, and added a guard so I can't forget next time.** This release has a curated entry in the Updates feature, and a new test fails the build if a minor or major version (an `X.Y.0` bump) ever lands without one. Patch releases stay out of the curated feed on purpose.

## 2026-09-02 - version 5.20.0

- **A public Updates section: a changelog people would actually read, plus a ticket board.** New at `/updates` — a curated, plain-language feed of what shipped and why, searchable, filterable by category and tag, sortable newest/oldest, with expand-in-place cards. It is a separate curated data file rather than a parse of this `CHANGELOG.md`, which is dense and written for me; the two never have to agree on tone because they are not the same document. The search/sort/filter logic is pure (`src/lib/updates/query.ts`) so the feed's behaviour is tested without a browser.
- **A ticket board at `/updates/tickets` that is honest about having no server.** Status columns (Open / Planned / In progress / Shipped), upvoting, and a suggestion form. A visitor's own submissions and votes live in their own browser, layered on top of the seed tickets by `src/lib/updates/ticketStore.ts` and wired to React through `useSyncExternalStore` rather than a setState-in-effect. The page says this in as many words rather than implying a shared board that does not exist; the store takes its `Storage` as an argument, so swapping in a real API later is a one-file change.
- **The two halves link, and a test keeps them in sync.** A shipped ticket names the update that closed it and that update lists the ticket back; a data test walks every cross-link in both directions and fails the build if a shipped ticket points at an entry that does not list it, or at no entry at all.
- **Wired in everywhere a new feature has to be:** a hub feature card with its own accent token, a `/thoughts/updates` write-up, the sitemap, and the `llms.txt` crawler file. The world exhibit is deliberately skipped — a changelog is a meta-page about the site's own changes, not a place in the city.

## 2026-08-31 - version 5.19.10

- **Draft Lab write-up gains an owner-only MockoSheet note.** Elite: adopting the community sheet as an optional ADP override + VAL recommendation overlay (not a points source), the block-grid parsing, and an honest benchmark — +138 on our yardstick / -52 on theirs across 400 sims, i.e. each yardstick flatters its own source, so a preseason "it is better" is not provable; it ships as a credible second opinion (Spearman 0.85 to our order) rather than a silent replacement.

## 2026-08-31 - version 5.19.9

- **The README documents volunteer check-in, as two flows rather than a feature blurb.** An organizer walkthrough (create a site, put its display at the entrance, copy the link for the poster, read today's arrivals) and a volunteer one (open the posted link, sign in, type the six digits), plus what a check-in actually proves — that someone with that volunteer's login had that site's code within two minutes, which is right for honest attendance and the wrong tool for catching a determined cheat.
- **Next steps state plainly that tap-to-check-in needs native apps on both platforms.** Web NFC ships in Chrome on Android and Safari on iOS does not support it, so a web tap would work for some volunteers and silently fail for every iPhone — and those people would look exactly like the ones who did not turn up. iOS exposes NFC to native apps only, through Core NFC, so covering everyone means an iOS app and an Android app against this same API. GPS is on the list too, as something deliberately not being done.

## 2026-08-31 - version 5.19.8

- **Draft Lab write-up gains a Setting-it-up section.** Public: how a friend installs the Firefox add-on (Load Temporary Add-on from about:debugging), points it at their ESPN league so team names load, and the unsigned-add-on caveat plus the Developer-Edition path for a permanent install.

## 2026-08-31 - version 5.19.7

- **Draft Lab write-up gains the pick-review feature (all tiers).** Every finished draft grades each of your picks by how much it improved your startable lineup versus what was still on the board at that moment, and names the best alternative you passed. The note covers the load-bearing bug — the alternatives hover first reused the board's current-pool popup, so a first-round pick suggested leftover quarterbacks instead of the ones actually available then — and the pick-by-pick reconstruction (excluding keepers, which were never draftable) that fixed it.

## 2026-08-31 - version 5.19.6

- **Draft Lab write-up gains a portability update.** Public: two file round-trips that keep the browser-only storage from being a trap — a settings CSV (team names, keepers, tendencies, caps) for every tier, and result files (a finished draft as JSON, each pick tagged yours-or-simulated) for the free and pro tiers. Written after learning the hard way that a reload wipes an unbacked-up league setup.

## 2026-08-31 - version 5.19.5

- **The page every failed route renders had three accessibility violations of its own.** Found by the pre-release axe scan on a card detail page while TCGdex was unreachable: no document title (serious), no main landmark, and every word on the page sitting outside any region. `RouteError` is now a `<main>` rather than a `<div>`, which settles the last two, and it fills in a document title when the failed page never produced one — only when it is genuinely empty, so a title that rendered higher up is left alone. This is what someone sees at the moment they are least able to guess where they are, and it was the least accessible page in the app.

## 2026-08-31 - version 5.19.4

- **Two more dated updates on the Draft Lab write-up.** The first covers finer tiers — the old rule cut a new tier wherever the projected-points drop between adjacent players crossed a threshold, which left some positions in one enormous tier, so a per-position size cap now sits on top of the cliff logic — plus flagging the players who slid past their ADP, and a cleanup pass that changes nothing you can see today while removing a bug that was waiting to happen.
- **The second is a negative result, kept as one.** An attempt to auto-learn each drafter's tendencies from the live room, measured against the thing it would actually change: the survival probabilities behind "72% he's still here next turn". It could not beat ADP and roster need, which already explain most of who survives, so it did not ship. A feature that failed its own test is worth more written down than quietly deleted.
- **A third, owner-only update covers the manual projection adjustment.** The Tiers tab now takes a flat per-player point tweak that feeds tiers and recommendations while leaving the base projection visible — the cell reads `337 → 342`, never a silent overwrite.

## 2026-08-31 - version 5.19.3

- **Draft Lab write-up gains draft-night hardening and a playbook reconciliation.** Public update: the companion now backfills every pick from ESPN's league API (the virtualized Board tab only kept on-screen rounds in the DOM, so late picks were missed), matching by name harvested off the rosters so it works for any pool; and pre-configured keepers now only count when ESPN confirms the league actually set them. Owner-only update: the Strategy playbook's generic 1-QB rules ("QBs are a trap", "must draft 2 WR by round 6") were contradicting the superflex value model in Sleeper dual-board mode, so the QB advice is now superflex-aware and the positional-need lines defer to the recommendations instead of overriding them.

## 2026-08-31 - version 5.19.2

- **Two write-up updates rebuilt in the operator format.** The CI E2E and deployment notes had their August 30 updates written as a flat run of paragraphs, which reads as summary rather than as what happened. They now follow the shape the operator-dashboard notes use — named `h3` beats whose headings make a claim, with the real artifact pasted in: the export error and the three 60-second build attempts that turned out to be the actual cause, and knex's "the migration directory is corrupt" alongside the `UPDATE knex_migrations` that recovered it. A described error is a claim; a pasted one is evidence, and it is what makes the page findable by whoever hits the same thing.

## 2026-08-31 - version 5.19.1

- **The TCG e2e specs stopped depending on TCGdex being reachable.** The pre-release suite failed on `/tcg/pokemon`, waiting fifteen seconds for card tiles that never arrived — TCGdex points North America at a dead node and the CI runners are in North America. The file already mocked the cards API for its search test "so this test doesn't depend on TCGdex being reachable in CI"; the `beforeEach` did not, so every test in it still waited on real tiles. The unfiltered first page is now served from a fixture, and the search test's own handler falls back to that fixture instead of continuing to the network.
- **The card detail check says it did not run, rather than passing or failing wrongly.** That page renders server-side straight from TCGdex, so it cannot be stubbed from the browser. With the API down it answers 200 and falls through to its error boundary — so neither the status code nor the presence of an `h1` distinguishes it, since the error page has an `h1` of its own. The test now detects the error boundary and skips. Auditing a page that failed to load its subject is a green tick for nothing.
- **Found while doing it: the route error boundary has three axe violations** — no document title, no main landmark, and content outside any landmark. Not fixed here, since it is a different page from the one this file audits, but it is real and it is what every failed route renders.

## 2026-08-31 - version 5.19.0

- **The TCG lists read from our own catalog now, not from TCGdex live.** `/tcg/pokemon/sets` and `/tcg/pocket` render from portfolio_api's mirrored series/sets catalog (portfolio_api#190). Both pages previously fetched TCGdex at render time — the sets page listing every series and then fetching each one — which timed out `next build` and, at request time, produced an empty list that ISR cached for a day. That is what made the lists look like nobody had updated them: not stale data, a degraded render that got cached. Pocket was worse, showing "Pocket sets are unavailable right now" live in production, because `force-dynamic` meant it hit that API on literally every request.
- **An empty list and a failed read no longer look identical.** The sets page says "couldn't load the set list" when the read fails and "the catalog hasn't been built yet" when there is genuinely nothing stored, because conflating those is precisely how an outage spent a day passing for stale data. A set whose card count upstream has not published yet renders as a dash rather than a zero — an unknown count and a set with no cards are different facts.
- **The Pokémon TCG write-up records the whole thing**, in the operator-dashboard update format: named beats with the actual log lines pasted in — the export error, the 60-second build timeout that turned out to be the real cause, and the `dig`/`curl` pair showing TCGdex's own DNS pointing at a host that refuses connections while their status page reads green. The wrong diagnoses stay in, because two of them were real defects that were nonetheless beside the point.
- **The write-up carries the resolution too.** A second dated update covers what happened after the diagnosis: the upstream report that already existed and the maintainer's "we cant just drop a node like that", the fallback built on `node:https` with a fixed `lookup`, the `Invalid IP address: undefined` bug I shipped in it — in the one piece of novel code I had explicitly declined to test — and the three existing tests that had been green only because that bug made them fail instantly instead of reaching the network.
- **Nothing in `next build` calls a third party for these pages any more.** The catalog read is `no-store`, which takes both routes out of static generation entirely; freshness is handled upstream by the endpoint's own hour of s-maxage. One build-time third-party call remains, on `/tcg/pokemon`: a single paginated card request that already degrades to a client-side fetch, with no fan-out behind it.

## 2026-08-30 - version 5.18.0

- **Volunteer arrival check-in.** New feature answering a real ask: confirm someone actually turned up, without hardware. A display at the entrance (`/check-in/display`) shows a six-digit code that rotates every two minutes; the volunteer opens `/check-in?site=<id>` on their phone, types it, and the arrival is recorded against their Auth0 account rather than a name they typed. Organizers get `/check-in/sites` — create a site, open its display, copy the link for the poster, and see who has arrived today. The code is derived from an HMAC over the site salt and the time window rather than stored (portfolio_api#186), so nothing on this side ever holds a working code.
- The NFC half of the original idea is not here on purpose: Web NFC ships in Chrome on Android and is unsupported by Safari on iOS, so a tap would have worked for some volunteers and silently failed for every iPhone. Typed codes work identically on both.
- The display refetches exactly when its code expires, from the `secondsRemaining` the server reports, and hides the digits with an explanation if a refresh fails — a dead code left on screen makes volunteers blame themselves. That branch has a test.
- New write-up at `/thoughts/volunteer-check-in` covering the derivation, the four cheats that are handled, and the relay hole that stays open.

## 2026-08-30 - version 5.17.0

- **My Topics learns MeSH.** The add-topic form gains a Phrase / MeSH toggle, so a custom topic can use NLM's controlled vocabulary instead of free-word matching — and every card on the Discovered tab gets a one-click Save to My Topics, which is the path for anyone who doesn't know MeSH names, since Discovered already surfaces real descriptors from recent literature. Nearly all pipe reuse: publications and demographics already spoke `?mesh=`; the topics route learned to score a single descriptor the same way it scores a phrase, behind the same descriptor-shape validation that keeps raw syntax out of PubMed.

## 2026-08-30 - version 5.16.0

- **The research explorer takes your own topics.** A My Topics section on the topics tab: type a plain-language phrase ("mesenteric ischemia thrombolysis") and it gets everything the curated topics get — a live PubMed evidence badge, recent papers from both databases, and the demographic-gap filters — saved in localStorage beside the custom journals. The phrase never reaches PubMed as raw syntax: each word is shape-checked and compiled to title/abstract clauses server-side, the same reject-don't-escape treatment MeSH terms and journal abbreviations already get, and every custom search stays scoped to vascular surgery. A MeSH-picked variant is next.

## 2026-08-30 - version 5.15.0

- **Draft Lab write-up splits public vs owner-only, securely.** The public page now covers just the free/pro tiers (the extension, live companion, scraping saga, tiers, keeper handling, survival-odds recommendations, the stack and tests). Everything Elite — the marginal-value recommendation engine and its simulation-tuned weight, keeper optimization, the sourced-injury adjustment layer, strength of schedule, the season/playoff model, multi-sport, and the Sleeper dual-board ADP-arbitrage edge — lives in an owner-gated section rendered server-side ONLY when the session email is the owner's, so it never ships to anyone else's payload. A client toggle lets the owner switch between the public and full views. The page reads the session, so it's now force-dynamic; the metadata convention accepts that as the valid alternative to a revalidate window (mirroring the dynamicRendering guard).

## 2026-08-30 - version 5.14.3

- **The TCG sets page was timing out the build, not crashing it.** `/tcg/pokemon/sets` lists every series and then fetches each one, so its build cost is a multiple of however slow TCGdex is that minute. Next allows a page 60 seconds to render during `next build` and fails the export after three attempts, which is what had been killing the nightly and PR CI — `Export encountered an error`, then `webServer was not able to start`, with the job dead before a spec ran. The fan-out now has a twenty-second budget; past that the page renders empty and ISR fills it in later, since from the build's point of view "unreachable" and "too slow" are the same thing and the page only handled the first.
- **Two earlier diagnoses, kept because they were still worth fixing.** 5.14.1 guarded the nested fields a half-published set arrives without, and this release stops `generateStaticParams` pre-rendering ten sets and guards the same fields on the list page. Both are real defects with tests that fail without them — a request rendering an incomplete set genuinely crashed — but neither was what CI was hitting. The line that settled it was in Vercel's build log rather than GitHub's, which is the part worth remembering.
- **The CI E2E write-up records all three passes**, including which log said what and why an intermittent failure that a re-run clears is the most expensive kind. The deployment write-up gains the migration-rename incident: renaming was checked against production, where it had never run, and broke staging, where it had.

## 2026-08-30 - version 5.14.2

- **Strength of schedule joins the write-up.** Third dated update: v2.10.0 adds sortable SOS and Playoff SOS columns to the draft board, matchup-scaled weekly projections in the Season tab, and playoff-slate flags on recommendations. The update records the data hunt — weekly pro opponents are public, but the positional ratings behind ESPN's Opp Rank are auth-gated and had to be fetched through the league like the draft sync — and the deliberate humility of the math: last season's finals as the pre-season basis, factors clamped to ±15%/±20%, missing data degrading to a dash instead of a throw.
- **And keeps going after the draft: the season chapter.** Second dated update the same day: the Season tab plays the drafted roster through ESPN's real schedule — weekly lineups with byes and streamed waiver pickups, probabilistic matchup odds (the deterministic version projected the user undefeated, now pinned by a test that forbids it), a record decomposition into schedule strength vs bye timing, saved draft snapshots, and an 800-run Monte Carlo through the league's actual playoff bracket. Extended the same day with three roster sources (board draft / current ESPN / last-season retrospective), a Model Check that grades the projections against last season's real outcomes, and strict-ADP autopick for absent managers.
- **The Draft Lab write-up records going multi-sport.** New dated update: v2.0.0 turned every football constant into a sport-profile lookup, so the same marginal-lineup engine now drafts NBA and WNBA (FLEX/OP generalized into G/F/UTIL eligibility with no new engine code). Includes the feed hunt (WNBA hides behind a different league-defaults id) and the verification catch — a guessed final-period id that flagged all 290 NBA players as season-ending injuries before the period was derived from the data itself.

## 2026-08-30 - version 5.14.1

- **A half-published TCG set stopped failing the nightly build.** `/tcg/pokemon/sets/[setId]` guarded a missing set with `notFound()` and then read `set.serie.name`, `set.cardCount.official` and `set.legal.*` without guards. A newly announced set arrives in the list before all of that is filled in, so once it entered the ten most recent (which is what gets pre-rendered) the export threw, `next build` exited 1, Playwright's webServer never came up, and the whole nightly E2E job failed with it — green on the 28th, red on the 29th and 30th, on `me02`. Every nested read is optional now: the series and card count are omitted when absent rather than printed broken, and legality renders as not-legal until upstream decides. Six tests render the page against each incomplete shape, including a set carrying nothing but an id and a name.

## 2026-08-28 - version 5.14.0

- **The research explorer learns trauma.** Eighth topic category, Vascular trauma, with six curated topics: REBOA for noncompressible hemorrhage, TEVAR timing in blunt thoracic aortic injury, popliteal artery injury in knee dislocation, temporary intravascular shunts, blunt cerebrovascular injury screening, and pediatric vascular trauma. Pure data addition — each topic carries its own auditable PubMed query, so evidence scoring, recent papers, and the demographic-gap filters all work on trauma out of the box. A test now pins the category and insists every one of its queries actually measures trauma literature rather than the elective cousin of the same operation.

## 2026-08-26 - version 5.13.2

- **The Draft Lab write-up learns keeper optimization and states its blind spot.** Added to the update: the keeper-pair sweep (55 combinations from real league history, simulated against opponents keeping their own best values), the stale-projection trap it exposed — a confident "swap your keeper" verdict built on a WR21 season still priced as top-2 — and the standing limitation that injuries, camp news, and role changes don't exist in the model's world unless the projections carry them.

## 2026-08-26 - version 5.13.1

- **The Draft Lab write-up gets its first dated update.** A day of live-fire practice drafts added tiers (auto plus persistent per-player overrides), My-Rankings blending, a tier-supply grid, and an auto-keeper LM mode — and surfaced two id-shaped bugs worth recording: ESPN's Players rows masquerading as pick history (QUEUE ingested as a team name), and keeper assignments breaking across projection-source switches because every source uses a different player-id scheme. Plus the honest limit: an extension cannot stop ESPN's autopick from sniping a keeper; only the native Keepers tab locks players. Later the same day: the grades feature exposed the AI drafting bench depth over starters, so the whole engine moved to marginal-lineup scoring, with personal position caps and tier-cliff urgency feeding recommendations. The write-up now carries six real screenshots, a senior-level architecture walkthrough (pure engine, storage as message bus, thin render surfaces, the scoring pipeline and survival math), and a proper pitch for why you'd want it on draft night.

## 2026-08-26 - version 5.13.0

- **A write-up for Draft Lab, the ESPN draft-room extension.** New thoughts page covering how it's built (vanilla ES modules, MV3, a shadow-DOM overlay, a pure tested draft engine), the bugs the full-draft simulation caught (keepers draftable by other teams, AI rosters finishing without a kicker), and the scraping lessons — innerText vs textContent on ESPN's whitespace-free markup, virtualized lists, and making every failure self-diagnosing in the overlay. The project lives in its own repo; this is the story.

## 2026-08-25 - version 5.12.2

- **Cards in a row are the same height again — for real this time.** The living-cards `SpotlightCard` shell wrapped each card in an internal `spotlight__content` div with no height, which broke the `h-full` chain: a card with fewer chips came out shorter than its neighbours. An earlier CSS patch fixed it in dev but silently failed in the production build. The reliable fix is to stop nesting inside that wrapper — the card's `<article>` is now the grid cell's filler directly and carries the frosted-glass surface itself (tinted toward the rarity via `--glass-accent`), so a row's cards always match. Verified on a production build: every card in a mixed-rarity row measures identically. The trade is the cursor-following glow, which came from that wrapper and is gone; the mesh/blob backdrops, 3D tilt, animated points, rarity border and glow all stay.

## 2026-08-24 - version 5.12.1

- **Nightly slates stay scarce.** A whole roster winning a playoff game was minting a wall of SIRs — the boosts stacked every top-ish line into gold. Now a nightly slate caps SIR at 2 (usually one, sometimes none) and holds rares to a slice of the slate, and a boost can lift a card up to rare but no further: SIR is reserved for a genuine top-of-the-night line, not something boosts hand out. The banding is unchanged everywhere else (season, packs); the caps and the boost ceiling are opt-in and only the nightly path passes them.
- **Nightly cards show the night they were played, not the UTC day after.** A game that tipped in the evening reads as the next day in UTC, so an Aug 24 slate was labelled Aug 25. ESPN gives no venue timezone, but every US game's local calendar day equals its US/Pacific day, so the slate now groups and dates by Pacific — the westmost US zone — and a game in any US timezone lands on the right day.
- **Cards in a row match height.** The new `Spotlight` shell wrapped the card in a div with no height of its own, so a card with fewer chips came out shorter than its neighbours; it fills its grid cell now, and the footer takes up the slack.

## 2026-08-24 - version 5.12.0

- **The fantasy cards come alive.** Every card now carries its own living backdrop instead of a flat surface: a rarity-tinted glass with a cursor-following glow (`SpotlightCard`), and a per-card layer of drifting `GradientMesh` and/or seeded `BlobBackground` — the treatment and its palette are picked from a hash of the card, so each looks distinct but a given card looks the same every render. The points count up as a big jersey-style overlay (`AnimatedNumber`), the boosts render as `Chip`s and the owned-count as a `Badge`, and on hover the card tilts in 3D to face the pointer (a new `TiltCard`, the rotating cousin of `MagneticButton`). Every effect is decorative and reduced-motion aware — the tilt, glow, mesh drift and count-up all stop under `prefers-reduced-motion` — and the text sits above a scrim so it keeps its contrast. One shared `FantasyCard`, so the Card Lab, the collection, and the pack reveal all get it at once.

## 2026-08-24 - version 5.11.2

- **Operator reads no longer hang on a slow backend.** The operator dashboard reads through a cross-service fetch that had no timeout, so a hung or unreachable upstream stalled the request for as long as it took to fail — one likely cause of a nine-second store-detail load. Reads now carry a 5s abort deadline; on timeout the fetch throws, which the BFF already treats as "service down" and answers from the in-memory seed, so the page degrades to seed data instead of hanging. Writes keep no timeout on purpose: a write that timed out might have applied upstream, and falling back would make it look like it worked while persisting nothing.

## 2026-08-24 - version 5.11.1

- **The Pokémon Pocket page degrades gracefully when its card database is down.** The page reads its sets live from tcgdex, and the SDK throws (rather than returning null) when that upstream is unreachable — so a null-check sailed past it and the whole page rendered nothing, no `main` landmark. It catches now and shows a readable, accessible "unavailable" state with the real page shell, so a third-party outage costs the page its data, not its structure.
- **The Web Vitals dashboard was crying wolf, so I fixed the measurement and the few pages that were actually slow.** Most of the Poor-band alert was noise — nine of the flagged rows were static pages whose LCP element is server-rendered text, which can't take ten-plus seconds for a real visitor. The `WebVitalsReporter` now drops LCP/FCP/TTFB from pages that loaded hidden (a background tab renders whenever the browser gets to it, reporting load timings nobody waited through — the source of the inflated numbers); CLS and INP still send. On the genuinely-guilty pages: the GraphQL Pokédex Suspense skeleton now reserves the type-filter row it was missing, so the grid no longer jumps when content streams in; the Pocket loading cards match the real card heights; and the operator store detail is seeded from the store the page already loaded on the server, so its header paints on first render instead of after a client round-trip. (The all-time, unbounded aggregation that let old garbage sit in the percentile forever is fixed on the API side.)

## 2026-08-24 - version 5.11.0

- **Cards rostered by a fantasy playoff team pull rarer.** A basketball card now gets a one-tier bump, badged "Fantasy Playoffs", when the fantasy team that rosters the player made this season's playoffs — read from the league's final seeding, derived from the roster fetch I already make, and flowing into both the Card Lab and server-drawn rips. Season-level rather than per-week: this league's data doesn't map matchup periods to game dates or populate a champion, so I keyed off the one reliable signal (playoff seed vs the league's playoff-team count) and kept the boost modest so it doesn't over-inflate the pool.

## 2026-08-24 - version 5.10.0

- **Cards read at a glance, and every card page filters and sorts.** Rarity used to be a small pill — now each card wears a bold colour-coded band with the tier spelled out (so it never rests on colour alone), with a border and glow that scale up for the rare pulls, and the points sit up front. One shared `FantasyCard` renders the Card Lab grid, the collection, and the pack reveal identically. The collection now shows each card's points too, and both the Card Lab and the collection get the same controls: rarity filter chips plus a Points / Rarity / Name sort.

## 2026-08-24 - version 5.9.0

- **Ripping a pack is a moment now, Pokémon-Pocket style.** Instead of a small inline list, a rip fills the screen: a darkened overlay where you spin a wheel of packs, pick one, drag the tab down to tear it open, and the cards flip out one by one with their art and rarity frames. It's a real modal dialog (labelled, Escape to close, focus moved in), every step has a click/keyboard path so the drag isn't the only way through, and reduced-motion skips straight to the reveal — the cards are already yours regardless of the theatre. Pack art uses the in-band accent palette, so no stock colours slipped in.

## 2026-08-23 - version 5.8.1

- **The Card Lab rip now says why it failed instead of a blanket "couldn't open a pack."** The pack-open route was collapsing every non-payment failure into one message, which hid whether the pool was empty, the slate couldn't be rebuilt, or the card API was down. It now surfaces the real cause with its status (e.g. "No cards to rip from this slate", "Couldn't rebuild this slate", or the API's own error + code), and logs each failure server-side. Slate regeneration is wrapped so an upstream hiccup returns a clear 503 rather than a generic 502.

## 2026-08-22 - version 5.8.0

- **The Card Lab economy front end.** A pack bar on the Card Lab shows my coin balance, a daily-claim button, and a "Rip a pack" button that draws five rarity-weighted cards from whatever slate I'm looking at and reveals them. A new `/fantasy/nba/cards/collection` page shows everything I've pulled, duplicates grouped with a count. Signed-out visitors get a "sign in to collect" prompt instead.
- **The rip is drawn server-side.** The BFF (`/api/card-lab/*`) regenerates the slate and runs the weighted draw itself, then hands the drawn cards to the API to debit and record — the client only names the view it's looking at, so it can't hand-pick its own pulls. A short wallet (402 from the backend) surfaces as a friendly "claim your daily first".
- Depends on the card-economy API (portfolio_api#173) being deployed; until then the pack bar shows the signed-in/empty states. The weighted odds live in the card engine (`drawPack` + `RARITY_META.pullWeight`).

## 2026-08-22 - version 5.7.0

- **Card Lab cards are nightly now, not season totals.** Season totals were the wrong unit — a card should be a single night. The Card Lab defaults to a slate: the most recent night rostered players actually played, pulled from ESPN's public scoreboard and box-score endpoints, so each card shows real per-game points with the date and opponent ("Jalen Green · 36 PTS · Apr 17 vs GS"). Rarity is judged against that night's slate, which is what makes a big night on a quiet evening feel rare. Season totals stay available as a secondary NBA view.
- **Nightly reaches back through previous seasons.** Discovery scans date-range windows back from today, so out of season it lands on the last completed slate of the prior season (in August, NBA shows June's Finals) rather than an empty page. Any night is reachable with `?date=`.
- **NFL weekly cards, every week.** The NFL fantasy league (`ffl`) is read per scoring period, so each card is a player's real weekly fantasy points ("Amon-Ra St. Brown · 25 PTS · Week 5, 2025"). A week picker reaches all 18 weeks; with no week it lands on the latest played one.
- **The weighted pull is defined and tested.** `drawPack` draws a pack of distinct cards from a slate, weighted by rarity so rares come up less often (the odds live in `RARITY_META.pullWeight`), with an injectable random source so it's deterministic in tests. The backend that persists what's pulled ships separately (portfolio_api#173); the rip UI is the remaining piece.
- **A season view that spans every week.** NFL gets a "Season" toggle that aggregates all weeks' cards, sorted rarest first, so the rarity filter can pull (say) every SIR of the whole season at once — not just one week's. Rarity is still judged per week, so a card is an SIR because it topped that week.
- **Rarity boosts for the moments that mattered.** A card is bumped up a tier (or more) when the real team won the game, when it was a playoff game, and — hardest — for a fantasy playoff/finals run; each shows as a badge, along with the fantasy team that rosters the player. So a quiet Finals night that ended in a win can still mint an SIR. Boosts never lift a zero or negative outing, and stack up to SIR. (The fantasy win/playoff/finals _signal_ is wired through the engine; sourcing it from the league's matchup view is the next step.)
- **WNBA cards.** ESPN does run women's fantasy basketball (game code `wfba`), so WNBA is wired to a real league (886603882). When that league is readable — public, or with ESPN auth cookies in `ESPN_S2`/`ESPN_SWID` — WNBA cards are scoped to my roster like NBA; when it isn't, they fall back to the whole night's public box scores, so the view always works. NBA keeps its (public) fantasy-roster filter; fantasy player ids are just ESPN athlete ids. One sport toggle switches between them; the engine and page are shared. NBA's off-season quietly falls back to season cards between June and October rather than showing a bare empty page.
- **Under the hood:** the card engine gained per-game context (opponent, home/away, a `prettyGameDate` label) but its relative-rarity logic is unchanged. Two new Zod-validated parsers (`espn-boxscore.ts`) turn scoreboards and box scores into performances — points are resolved by column name, since NBA and WNBA order their stats differently — and `espn-nightly.ts` orchestrates the slate. All the parsing and engine logic is unit-tested against fixtures; verified live against both sports' real box scores.

## 2026-08-22 - version 5.6.0

- **Fantasy TCG: a Card Lab that mints trading cards from real ESPN fantasy performances.** New page at `/fantasy/nba/cards` (linked from the Fantasy NBA hub and tab bar) that takes every rostered player's season and turns it into a rarity-tiered card. Rarity is relative, not an absolute points cutoff: the engine scores each player by percentile within the week's pool, so top of the pack earns an SIR, the next slice a rare, the middle an uncommon, and the rest a common. A zero or negative outing can never beat common, and a shallow pool caps at rare so a two-player week can't mint an SIR.
- **The generator is a pure, sport-pluggable engine.** `generateCards` knows nothing about ESPN — it takes performances and returns cards, so it's fully unit-tested against synthetic pools rather than a live league, and WNBA/NFL can slot in behind the same engine later. A separate Zod-validated adapter flattens the ESPN league payload into performances and drops malformed roster entries instead of throwing, so an unauthorized or half-empty response degrades to fewer cards or an empty state rather than a broken page.
- **Card art uses ESPN headshots for now** (already allowlisted in the CSP), with the performance and period as the card's metadata; game-specific photos are a later piece. The page has proper empty, error, and loading states, and a rarity filter.
- **What's deferred, on purpose:** the economy (currency from an opponent's points, buying packs, weighted ripping, owned-card inventory) needs per-user persistence that lives in the API service, so it's its own follow-up. The pull-weighting contract is defined and tested now (`RARITY_META.pullWeight` strictly decreases as cards get rarer) so the rip has stable odds to build on. Wrote it up in `/thoughts/fantasy-tcg`.

## 2026-08-20 - version 5.5.6

- **The design-system showcase stopped shipping its catalog to the browser.** The whole page was one 1034-line client component, so the static shell, the token tables, and the 27KB component catalog all rode the hydration bundle. The shell is a server component now; only the genuinely stateful demos hydrate, as colocated client islands (the button playground; the modal/switch/chip demos; the motion-primitive demos; and three package components -- Spotlight, TiltCard, Ticker -- that use hooks internally, since `@paul-portfolio/react` ships no `"use client"` banners of its own).
- **`catalog.ts` is server-only now.** The playground's few constants and `buildButtonSnippet` moved to a small leaf module the island imports; the catalog re-exports them so its public surface (and its integrity test) is unchanged. Distinctive catalog prose appears in zero client chunks after the split (one before), and the route's script payload drops 66 KB (-7.5%).
- One disclosed trade: the prerendered HTML grows (the RSC payload now carries the server-rendered gallery instead of a client-module reference) -- inert markup that gzips well, in exchange for less parsed, executed, and hydrated JS. Rendered sections, order, and demos are unchanged; the full suite and the page's own tests pass unmodified.

## 2026-08-20 - version 5.5.5

- **The prose write-ups stopped hydrating.** `ThoughtLayout` was a client component for one `useState` — the summary/chat toggle — which dragged all ~80 pure-prose `/thoughts` pages into the client bundle whether or not they had a chat. It's a server component now; the toggle lives in a small `ThoughtChatShell` client island that only the chat-carrying pages mount, receiving both views pre-rendered as nodes.
- **61 write-up files dropped a gratuitous `"use client"`.** Classified with the TypeScript AST rather than grep, because these pages quote hooks and `window` in code-sample strings that a textual match would have flagged; the three files with real hooks (`Paywall`, `SearchDemo`, `StylingContent`) keep their directive untouched.
- The rendered DOM is byte-identical across all 62 thoughts routes (verified by a normalized prerender diff against a baseline build). Route-specific content JS on prose pages goes to zero — most now converge exactly on the shared app baseline. Honest caveat: that shared baseline (~232 KB gz) dominates First Load JS, so per-route totals only drop ~2-7% (the operator write-up, the biggest, drops 295 to 237 KB); shrinking the shared baseline is its own future piece of work.

## 2026-08-20 - version 5.5.4

- **The landing is a static page now, for everyone.** `/` sat at LCP 3.1s / FCP 2.8s in the field, and the floor under both was TTFB: the page was `force-dynamic` (the Messenger-bug fix), so every visit paid a serverless render. Going back in to fix that surfaced how little of the page ever depended on the session — in v5 the "hub" and the landing are the same `V5Content`, and `me` only flipped the header's log in/log out button and a Settings row in the menu.
- **So the session read is gone from `/` entirely.** The page is static with hourly ISR, and the one auth-dependent control (`LandingActions`) resolves its own state client-side from `/api/me` — the same query key the header menu already uses everywhere, so the two share one request and one cache entry. A signed-in visitor sees the guest CTA for one round trip before it flips; it only ever shows less than the truth, never more.
- **This supersedes the Messenger-bug fix with a stronger one.** `force-dynamic` prevented the edge cache from serving a signed-in hub to guests by never caching; now there is no session-derived markup in the HTML for a cache to leak at all. A test pins `/` to no session read and no static opt-out, and the existing guard keeps enforcing `force-dynamic` on every page that still reads a session. `FeatureHubV5` is deleted — the sole thing it did was pass `me` through.
- Verified on the built artifact: the route table shows `/` as static with 1h revalidate, `x-nextjs-cache: HIT` with `s-maxage=3600`, the served HTML carries "Log in" and no session markup, and the public e2e (landing smoke, landmarks, a11y routes) passes against the production server. The tagline and writing shortlist now rotate hourly instead of per visit — the price of being a document.
- Updated `/thoughts/messenger-auth` with the superseding fix.

## 2026-08-20 - version 5.5.3

- **Core Web Vitals fixes from the /vitals field data, aimed at universal gains rather than one page.** The dashboard showed a few pages in yellow/red; diagnosing them (four parallel audits) found the causes were mostly shared chrome, so the fixes help every page that renders it.
- **`AmbientBackground` drifts on the compositor now, not the main thread.** Its two aurora blobs were animated with framer-motion's JS `animate` (`repeat: Infinity`), which sampled every frame on the main thread and showed up as interaction latency (INP) on every page it backs — it was the named culprit behind `/operator/finance` (446ms) and `/thoughts/design-system-showcase` (1.2s). It's a CSS transform keyframe animation now (GPU compositor, zero main-thread cost, disabled under reduced-motion), which also let it become a plain server component with no client JS and removed a late-framer-load dependency that could gate LCP.
- **Stopped preloading the code font.** `Geist_Mono` never appears above the fold on any route, but next/font preloaded its `<link>` on every page, competing with the LCP font for the connection. `preload: false` (loads on demand where code renders); `display: "swap"` made explicit on all three faces.
- **React Query devtools can't reach the production bundle.** It was a static import behind a dev-only render; it's a dev-gated dynamic import now, so it's a literal `null` component in prod.
- **`/design-system` is fully static.** It was ISR, so on a low-traffic page an eviction made the next visitor pay a cold regeneration of the whole tree in TTFB (which lands inside FCP — the field FCP was 8.2s against a 0.6s LCP). `force-static` bakes it at build and serves a pure CDN document.

## 2026-08-20 - version 5.5.2

- **Stopped the Playwright browser install from hanging a CI job.** `playwright install chromium --with-deps` shells out to apt for the browser's OS libraries, which occasionally stalls on a slow runner mirror — it once sat there for 22 minutes with nothing bounding it. Each of the three jobs that runs it now caps the step at `timeout-minutes: 10`, so a stalled fetch fails fast and retries instead of hanging the whole job.
- **Cache the browsers too.** An `actions/cache` step keyed on the lockfile hash restores `~/.cache/ms-playwright`, so a cache hit skips the browser download entirely — faster runs and less exposure to the CDN path that stalled.

## 2026-08-20 - version 5.5.1

- **Right-sized the public operator demo, after reading the backend to confirm what it is.** The security audit flagged that operator writes take no per-user auth. Reading `portfolio_api` settled it: the operator tables are synthetic, no-PII demo data, wiped and reseeded daily by a cron, and writes are guarded by a constant-time service-token check. So it genuinely holds no real data, and locking it behind a login would be the wrong trade — it would break a public demo to protect data that isn't there.
- **The proportionate control for a public _write_ surface is a rate limit, not auth.** Operator writes only fell under the generic 300/min `/api/` backstop; they get a dedicated 40/min per-IP bucket now, tight enough that the shared demo can't be spam-mutated but generous for a human clicking through the dashboard. Reads stay on the backstop.
- **The rate-limit rule table moved to its own module (`src/lib/rateLimitRules.ts`).** The proxy test used to re-declare a copy of the rules, which could drift from the real ones without failing; it imports and exercises the actual table now.
- Also confirmed while in the backend: calendar/event/countdown/member ownership is enforced there with per-resource `user_sub` predicates (no IDOR), and the to-do list is admin-gated by a verified-email allowlist — so the BFF's assumptions hold and the 5.4.3 `withAdminBackend` gate is genuine defense in depth.

## 2026-08-19 - version 5.5.0

- **Cookie consent for the one non-essential cookie, plus a privacy notice.** A cookie audit found the site is almost entirely clean already: the auth/session cookies are strictly necessary, Vercel Speed Insights and the web-vitals beacon are cookieless and carry no identifier, and everything in localStorage is functional. The only thing that needs consent under ePrivacy is `visitor_id`, the persistent key used for feature-flag bucketing.
- **`visitor_id` is now gated on consent.** `src/proxy.ts` only mints it once the visitor accepts, recorded in a strictly-necessary `cookie_consent` cookie. Decline or ignore the banner and the site runs fine without it: flag rollouts fall back to a keyless default bucket (the gate already handles an empty key) and the backend rate-limits on IP (`readVisitorId()` already returns null). The gate decision is a pure `hasAcceptedConsent` in `src/lib/consent.ts`, tested there rather than through the middleware glue.
- **The banner (`src/components/CookieConsent.tsx`)** reads the stored choice through `useSyncExternalStore`, so a visitor who already chose never sees a flash of it and there is no hydration mismatch. Accept writes the cookie and refreshes so the middleware mints `visitor_id`; decline just records the choice. It sets nothing before a choice is made.
- **New `/privacy` page** disclosing the cookies, the cookieless analytics, and the functional localStorage keys — transparency (GDPR Arts. 13–14) applies even where consent does not, and the site had no such page.

## 2026-08-19 - version 5.4.3

- **A full security audit, and the fixes it turned up.** Fanned four read-only audits across the attack surfaces (authz/IDOR, injection/SSRF, XSS/CSP, secrets/leaks/cookies) plus a dependency scan. The posture came back strong — secrets are all server-only, open-redirect is closed, GraphQL is allowlisted, CSRF is covered, no XSS — so this is a short list of real fixes, not a rewrite.
- **Path-segment injection, closed in two client layers.** `operator-client.ts` and `flags-client.ts` interpolated route ids (`storeId`/`sessionId`/`itemId`/`alertId`/`promotionId`, and `flagKey`) straight into the upstream URL path. Because Next decodes a dynamic segment before the handler sees it, a value like `..%2f..%2fx` became `../../x` and could move a credential-bearing request to a different backend path. Every such id is wrapped in `safeSegment` now (the guard the calendar/nba routes already use), and a malformed id is a 400 rather than a redirected request.
- **The admin to-do API is gated at the edge.** The `/to-do` page checked the admin allowlist but the `/api/todos/**` routes only required any valid session, leaning entirely on the backend to re-check ownership. A new `withAdminBackend` wrapper re-checks the allowlist on every todos route and 404s a non-admin before any upstream call, while still forwarding the caller's own token. Defense in depth for the one admin surface.
- **Smaller hardening:** the CSP header is no longer dropped on the Auth0-middleware-failure fallthrough; the Auth0 callback returns a generic error instead of the SDK's message; research external links carry `rel="noopener noreferrer"`; and a `pnpm` override clears the four moderate `uuid` advisories in the wallet-demo dependency tree.
- **Flagged, not silently changed** (in the PR): the operator dashboard writes have no per-user authorization — fine for a public demo over seed data, but it would be critical if that ever held real data. Calendar/event ownership is enforced by the backend (the BFF keeps the path honest via `safeSegment` but makes no ownership decision) — worth a backend-side confirmation. Two `@metamask/sdk` advisories remain in the wallet tree and need a rainbowkit/wagmi upgrade.

## 2026-08-19 - version 5.4.2

- **The defects the simplification scan turned up, fixed with tests.** These are behaviour changes rather than dedup, so they were kept out of the behaviour-preserving 5.4.1 sweep and land here instead.
- **`GET /api/vitals` had no timeout.** It fetched summary and by-page with a bare `fetch()`, so a slow backend hung the route for as long as the API took to fail — the exact 71s stall `fetchUpstream`'s deadline exists to prevent. Both calls carry the 8s timeout now, so a timeout is a fast 502 rather than a hang. Adds the route's first test.
- **`useAutoScroll` re-attached its scroll listener on every render.** The effect had no dependency array. `containerRef` is a callback ref now that stores the element in state, so the effect depends on the element and threshold and runs once when the container mounts. A test pins the attach-once behaviour.
- **`useShortcutKey` resolves through `useSyncExternalStore`** instead of a state-in-effect (with its eslint suppression), matching the three sibling hooks that already do. `getServerSnapshot` returns null so the first paint still matches the server.
- **Ten calendar/nba routes adopt `withBackend`.** Each hand-rolled the auth-to-401 plus try/catch-to-502 wrapper it already owns. The one behaviour change is the improvement `withBackend` was built for: a malformed path segment returns 400 "Invalid identifier" instead of a 502 that would page on someone else's bad request. Adds 400-path tests for two routes that had none.

## 2026-08-19 - version 5.4.1

- **A scanner-driven simplification pass, behaviour-preserving throughout.** Fanned four read-only audits across `lib`, `api`, `hooks` and `components`; the repo's own `deadcode`/`deadexports` gates were already green, so every change is duplication or complexity removed from live code, not dead code. Each cluster landed as its own commit with the suite staying green (the a11y suites included, which is the proof the rendered markup and ARIA did not move).
- **lib** — eight identical `toCents` definitions, a `clampPercent` in three places, a fill-ratio ternary in five, an average-percent rounding in five, a seeded-hash loop, a shelf-chunk loop and two copies of the weekday array collapse to single shared helpers; the ten uniform operator-BFF read fallbacks collapse to one `readWithFallback`; `salesByPeriod`/`alertsByDay` reuse the existing `bucketOf`; and one unreachable `=== undefined` branch the types already rule out is gone.
- **api** — three `google/auth` routes adopt the existing `withBackend` and two NBA routes adopt `proxyUpstream` (only a rare malformed-body 502 message changes); the twin `vitals/versions` and `vitals/by-version` routes collapse to one `proxyPublicList`.
- **hooks** — `useOperatorAlerts` joins its five siblings behind `useOperatorResource`; an `isError`-to-message block copied across six hooks becomes one `queryErrorMessage`; a query key recomputed ten times in `useCalendarEvents` is hoisted.
- **components** — a Recharts tooltip style shared across three charts; a `ColorSwatchPicker` behind three calendar modals; a `SegmentedControl` behind two operator toggles; a `useHoverPopover` behind both `Tooltip` and `InfoTip`; and an `InfoTip` style ternary collapsed.
- **Left alone on purpose** — `discountedPrice` (a deliberate cross-repo parity mirror with a guard test, not accidental duplication), a fifteen-route "forward JSON or labelled error" helper (a few of those routes forward the upstream body, so one helper would have changed their responses), and a wrapper a test imports directly. The write-up is at `/thoughts/refactor-pass`.

## 2026-08-18 - version 5.4.0

- **The vitals alert now watches two things the site-wide average hides.** 5.3.0 alerted when a site-wide P75 crossed into the Poor band; that misses a single slow page the average smooths over, and a release that made a metric worse without pushing it all the way to Poor. Same daily cron, same `vitals-alert` issue, two more lenses.
- **Per-page Poor breaches.** `/projects` can be at LCP 4.3s while the site-wide LCP reads a healthy 2.1s. The alert runs the same Poor-threshold check per page over the `by-page` aggregates now, so a page that only some visitors feel still surfaces.
- **Release regressions, by rating band.** Using the `by-version` data (oldest to newest, so current is the last entry and previous the one before), a metric that dropped a band across the last release is flagged, e.g. INP going Good to Needs-improvement between 5.3.0 and 5.4.0 even though it is nowhere near Poor. Band-crossing rather than a percentage on purpose: a big swing inside one band is noise, a band drop is a real change in what visitors experience. A 30-sample floor on the current version keeps a just-shipped release with a handful of data points from firing on a fluke P75.
- **All three ride one issue.** `evaluateBreaches`, `evaluatePageBreaches` and `evaluateRegressions` in `src/lib/vitalsAlert.ts` are pure and tested with no network; `alertIssueBody` renders an `AlertReport` as up-to-three sections, omitting any that is empty. The route fetches summary, by-page and by-version in parallel. Summary failing is still a 502 (it is the core signal); a by-page or by-version failure just leaves that section empty and logs, so the alert never goes dark over a secondary endpoint.
- Updated the `/thoughts/vitals` write-up and the architecture map to say what the alert now covers.

## 2026-08-17 - version 5.3.0

- **We measured Web Vitals and then did nothing with the number.** Five vitals get collected, beaconed, stored as P75 aggregates, and drawn on `/vitals`, but a Poor LCP only ever surfaced if I happened to open the dashboard. This adds the watcher that was missing: a daily Vercel Cron hits a new `GET /api/vitals/alert`, reads the same site-wide summary the dashboard reads, and files a GitHub issue when a metric crosses Google's Poor threshold.
- **One issue, kept in sync with reality.** First breach opens an issue labelled `vitals-alert`; while it stays bad the same issue is updated rather than duplicated; when every metric recovers the issue is closed with a comment. So an open `vitals-alert` issue always means "a vital is currently bad", not "was bad once in April".
- **The judgement is a pure function.** `evaluateBreaches` in `src/lib/vitalsAlert.ts` flags a metric only when its P75 is strictly above the Poor threshold already in `METRIC_CONFIGS`, skips a metric with no samples rather than reading it as zero, and returns them in dashboard order. It has no network in it, so the whole decision is tested without touching a backend or GitHub. The route and `src/lib/githubIssues.ts` are the thin I/O around it.
- **It fails quiet, on purpose.** A missing `VITALS_ALERT_GITHUB_TOKEN`, or a GitHub call that throws, returns `dispatched:false` rather than 500-ing the cron every day at noon. A failed summary fetch returns 502 and dispatches nothing, so a flaky backend can never open a phantom alert. The route is guarded by `CRON_SECRET`, so anything without the bearer is a 401 that touches neither the backend nor GitHub.
- Absolute Poor-band breaches on the site-wide summary only for this cut. Version-regression alerting (a P75 worse than the last release) and per-page breaches are their own follow-up, since both need a second data source and a "how much worse counts" call I did not want to guess at here.
- Updated the `/thoughts/vitals` write-up: a dated "It alerts now" section, and the "what could improve" list loses the line about this reporting but not alerting, because that is the exact thing this closes.

## 2026-08-16 - version 5.2.1

- **The leaderboard row for the bracket being viewed had its name under AA, and had since before the palette work.** `text-primary-600` on a `bg-primary-500/8` row measures 4.19:1 once the tint is composited over the card the table sits on, and 4.03:1 on hover. Check the label against the bare card and it passes at 4.55:1, which is exactly why it lasted — the pairing clears AA right up until the tint that makes the row mean something is composited in, and then it does not. The number that matters is the one the browser paints, not the one the palette documents. The label goes to `primary-700` — same hue, one step down, 5.86:1 and 5.64:1.
- Worth recording that this is not a regression. I assumed the palette migration broke it, because that commit is where `text-primary-600` appears; measuring the colour it replaced put stock `blue-600` on `blue-500/8` at 4.239:1, which fails too and by very nearly the same margin. The migration inherited the failure rather than causing it, and it fixed the sibling on the way past — the current-user row went from `orange-700` at 4.21:1 to `secondary-700` at 4.94:1, from failing to passing, with nobody aware either way. Checked the neighbour precisely because a fix that leaves the row next to it at 4.51:1 is not a fix. Dark passes throughout at 5.73:1 or better and does not move.
- **The check that catches this now runs on pull requests.** The axe scans are the only thing here that measures composited contrast, and they were gated to nightly and release PRs — so the one check capable of seeing this failure only ever looked at code that had already merged, against main, while develop read green carrying it. They ride the smoke job now, which already does a production build for the bundle budget, so tagging the suite and widening one grep adds about a minute of test time and no second build.
- Added an arithmetic guard beside the component as well, because the e2e scan only covers pairs that appear on a route it happens to visit. It reads the row's actual class strings and composites the tint itself, so changing the classes re-measures whatever they now say instead of whatever they said the day it was written. That one runs in milliseconds in the unit tier.
- Left one thing alone deliberately. With no `?view=` parameter the viewed-user check is `entry.username === viewSub` with both sides `null`, so every anonymous entry renders as the row being viewed — which is why an axe scan of the bare route found this at all. That is a real bug and a behaviour change to fix, so it wants its own diff rather than riding along inside a contrast fix.

## 2026-08-16 - version 5.2.0

- **New write-up at `/thoughts/green-checks`**, covering a week in the design system repo that produced four green checks, none of which was measuring what it claimed. A suite of 864 tests across four workspaces that no CI workflow ran while the repo published to npm off `main`; a Chromatic gate reporting pass on an exhausted snapshot quota; a contrast figure recorded at 3.45:1 that was really 1.69:1 once the gloss on top of the gradient was composited in; and a tokens package whose test count went from 42 to 84 depending on whether a build had happened, because `tsc` compiled its tests into a directory the runner did not exclude and the package then published that directory.
- The four are one finding four times, which is why they are one page rather than four. In each case a real signal and a cheaper adjacent one were both available, the adjacent one is what got wired up, and once it is green the two are indistinguishable. Worth recording that none of them was caught by a test failing — every one turned up while opening a file for an unrelated reason.
- **Three existing write-ups corrected rather than appended to.** The accessibility page had the gel button on the books as a deferred 3.45:1 failure, which understated it by more than half and is most of why it stayed deferred; it now carries the real number and the reason darkening the ramp could never have fixed it alone. The design system page claimed the visual regression gap was closed by Chromatic — it was not, the gate had been comparing nothing for about a month, and with `autoAcceptChanges` pointed at the release branch it was positioned to adopt any drift as the baseline rather than merely miss it. The testing page ends on the line that tests only matter if they run automatically, so the suite nothing ran belongs there.
- Left Chromatic on its current Node deliberately. Moving a visual gate while it has no way to show what changed is the wrong trade, so the upgrade waits for quota rather than riding along unverified inside a CI-configuration change.

## 2026-08-16 - version 5.1.9

- **Takes @paul-portfolio/tokens 0.4.0 and css 0.8.0**, the release that adds the `--paul-color-on-*` label tokens. Worth noting why a redeploy would not have done it: below 1.0 npm reads the caret as minor-locked, so `^0.3.0` resolves `>=0.3.0 <0.4.0` and could never have picked the new versions up, lockfile or not.
- Nothing here moves. The label tokens default to exactly what was hardcoded before — `on-primary` resolves to `#fff` and the shared button still renders white on verdigris — so this is the app staying current with the packages it documents rather than a visual change. The badge contrast fix from the same release does land, and this app is the gallery for these packages, so shipping the version it demonstrates matters more here than elsewhere.
- Checked what a version bump can break quietly: every `--paul-*` name the app's token seam reads still exists in 0.4.0. A dropped name does not error in CSS, it resolves to nothing and inherits, which is how a stylesheet loses a colour without anyone noticing.

## 2026-08-16 - version 5.1.8

- **The motion primitives on /design-system were showing their finished state, not their motion.** TextReveal, TextScramble and AnimatedNumber all animate once when they scroll into view, which is right on a real page and useless in a gallery: by the time you reach the card the animation has run, so what you see is a settled result and no evidence of what the component does. They replay on a loop now, and every one has a Replay button so the demo is available on demand rather than only on a timer.
- The looping is a concern of the gallery, not of the primitives — it works by remounting the child, so the components stay exactly as production uses them, which is the version worth documenting. It only ticks while a card is on screen, and it does not loop at all under reduced motion: that setting is a request for less movement and a wall of looping demos is where it would be worst. The button is there either way.
- **ScrollProgress could not demonstrate itself at all**, because the thing it responds to was off-screen: the page's own instance is pinned to the top of the window, so the card could only describe it. It takes an optional container now, so a scrollable panel can show its own progress, and the card is a small scrollable box with the real component tracking it. The box is a named region with a tab stop, because a scrollable area that only responds to a dragged scrollbar is not reachable by keyboard.
- **A chip cannot hardcode its label colour.** The "used on" chips put white on the design system's own accent at 4.16:1, under AA — and the tone band that governs the accents says nothing about text sitting on them. Worse, that accent is mid-tone enough that neither white nor ink clears the floor, so choosing a better label could not fix it. The chip now measures: it keeps a caller's colour where a readable label exists, and where none does it darkens the fill, hue intact, only as far as it takes for white to clear. Every feature accent in the palette is asserted against that.

## 2026-08-16 - version 5.1.7

- **Fourteen of the thirty-three components on /design-system rendered nothing.** The gallery looks up `PREVIEWS[component.id]`, and a missing key is not an error — it is `undefined`, so the card laid out perfectly with an empty frame where the component should have been. The eleven charts plus TiltCard, Spotlight and GradientBackground sit first in the catalog, so the page opened on a column of blank boxes and only looked alive once you scrolled past them into the primitives. Every one of them now renders with small hand-written sample data.
- **The existing test could not have caught it, which is the part worth keeping.** `catalog.test.ts` checks that every documented `importName` is a real export of the package, and that was true the entire time: the components existed, the page simply never rendered them. The new check reads the preview map the page actually uses and fails when a catalogued component has no entry, or when an entry outlives the component it documented.
- Swept the other public routes for the same shape of bug — a framed box with nothing in it. The remaining matches are all deliberate: the spotlight glow layer, the gradient mesh, the radius and shadow swatches on this same page, and the stylised card gradients on the Pokémon hub. Only the design system was actually missing content.

## 2026-08-16 - version 5.1.6

- **Two follow-ups worth writing down, both of which corrected something I believed.** `/thoughts/deployment` closes the loop on the cold-start number: the API's production install came down 61.5 percent, from 443MB to 170.5MB, by installing one platform's ffprobe instead of six. The swap uncovered that pnpm 10 had silently blocked the postinstall that downloads ffmpeg, so every video upload had been failing at the thumbnail step in production, unnoticed because no test had ever executed either binary. I went looking for bytes and found a broken feature.
- `/thoughts/accessibility` records the opposite kind of result. A consumer reported the shared secondary button failing contrast at 3.2:1; measuring first showed that button does not use the ember ramp at all, passes at 6.66:1, and passed in the old palette too. Retoning the brand to fix it would have changed every consuming app to repair something that was never broken. The measuring did find a real breach one component over, and the reason it had shipped green is the part worth keeping: the package's contrast helper had only ever been pointed at the chart palette, so no component pair had ever been checked.
- Both entries keep the thread the earlier notes started: a check is worth what it is aimed at, and a number is worth what it made you go and look at.

## 2026-08-15 - version 5.1.5

- **The week's work is written down, including the parts that happened in other repos.** Four dev notes pick up dated entries: `/thoughts/vitals` on the dashboard that rendered an outage as "No data yet" and the version casts in the API that were 500ing it, `/thoughts/accessibility` on the bracket contrast failure that turned out to be a dev-server race with one real opacity bug hiding inside it, `/thoughts/deployment` on the favicon every deployed tab had been wearing and the cold-start weight gate that replaced a bundle budget where a bundle budget means nothing, and `/thoughts/design-system` on what happened when three consumers upgraded to the published palette.
- The cross-repo entries live here because the interesting part is the judgement rather than the diff: choosing to measure a null result in the Angular app instead of asserting it, rejecting a boot-time gate on its own measured variance, and declining to copy a frontend budget into a service where it could go red without anything being wrong.
- `/thoughts/bundle` also records the sibling app's budget catching sixty kilobytes of essay prose in the eager chunk, imported by three services that only ever read its titles. The limit stayed where it was, which is the whole point of having one.

## 2026-08-15 - version 5.1.4

- **I have a dashboard showing what real users download and nothing stopping that number from growing.** Two write-ups on tree-shaking, three design-system packages coming in from npm, a Web Vitals page fed by actual traffic — and no guard anywhere that fails when the bundle gets heavier. The sibling Angular app has had an initial-bundle budget for a while and it just caught a regression, which is the only reason I went looking for the equivalent here and found nothing. `pnpm size` is that guard: gzipped first-load JS per route, measured against budgets that are written down.
- **Finding the number was most of the work, because Turbopack moved it.** There is no `.next/app-build-manifest.json` in a Next 16.3 build, and `next build` no longer prints a First Load JS column — it prints revalidate and expire instead. The shared baseline comes out of `build-manifest.json` (`rootMainFiles` plus `polyfillFiles`, seven chunks every route pays for), and each route's own chunks come from the `__RSC_MANIFEST` its `page_client-reference-manifest.js` assigns. That is a derivation, so I checked it against something that cannot lie: for a statically prerendered route the built HTML lists the script tags a browser really fetches. For `/design-system` the two agree on all 18 files with nothing on either side only. `/` is force-dynamic and has no HTML to check against, which is exactly why the check on a route that does have one mattered.
- **Every budget is a measurement plus about 7%, and none of them is aspirational.** 166.2KB shared, 255.3KB for the landing, 306.8KB for `/world`, 333.3KB for `/lab/particles`, 345.2KB for `/vitals`, 429.6KB for the heaviest operator route. The two 3D pages are budgeted generously rather than excluded, because excluding a route means it can regress without limit and `/world` doubling is precisely the thing worth catching. Anything unnamed answers to a 360KB ceiling, so a new route cannot land unbudgeted. A budget that is red the day it ships teaches everyone to skip the check, and then it is worse than nothing because it looks like cover.
- **It rides a build that already happens.** The `quality` job doesn't build on purpose and I'm not making it, so the check runs in `e2e-smoke`, which already does `pnpm build && pnpm start` through Playwright's webServer. The cost is seconds instead of minutes. What that buys is one real limitation worth saying out loud rather than discovering later: if the smoke specs go red the size step never runs, so that push gets no report.
- The parsing, comparison and formatting are pure functions with the size lookup injected, tested against fixture manifests in `scripts/check-bundle-size.test.ts`. No test shells out to a build — a test that takes minutes stops being run, which is the same failure this whole thing exists to prevent. `vitest.config.ts` learned to look in `scripts/` too, since a test file there was silently never picked up.

- **The size step now runs whether the browser tests passed or not.** Putting it in the smoke job is what keeps it free, since that job already builds, but leaving it as an ordinary step after the assertions coupled two unrelated facts: a bundle regression and a failing test. This suite has gone red before because a third-party API stopped answering, and under that arrangement an outage would have hidden a real regression. It runs on `always()` now, the same condition the report upload already used. That opens one case worth handling honestly rather than papering over: when the build itself failed there is nothing to measure, so the check takes a flag in CI and stands down with a plain message instead of blaming the bundle, while still failing loudly if I run it locally without building.
- `/thoughts/bundle` picks up the reasoning: where the numbers came from, why they are measured rather than aspirational, and why the placement of a check turned out to be the harder half of adding one.

## 2026-08-15 - version 5.1.3

- **A disabled bracket card dimmed its own text out of legibility.** A playoff matchup with no teams yet was rendered at forty percent opacity, which is a fine way to say "not yet" about a border and a terrible one to say it about the seeds and the score select inside. Measured on the page, twenty-one elements sat at an effective opacity of 0.4, well under AA. The card keeps full opacity now and recedes with a lighter surface instead; the buttons and the select were already `disabled`, which is what actually communicates the state to a screen reader and what exempts them from the contrast rule in the first place.
- **The local accessibility sweep was racing the stylesheet, not finding a colour bug.** `/fantasy/nba/playoffs` failed the contrast rule on `text-muted` headings that measure 7.0:1 against the surface they sit on. Running axe by hand against the same page, with the same waits, produced no violations at all -- and the failure only appeared under the full thirty-test parallel run against `next dev`. The scan now waits for background and muted to resolve alongside foreground, and for the main landmark to be painted in a real colour rather than the browser default, because the tokens are aliases of the shared package and an alias whose stylesheet has not arrived yet resolves to nothing rather than to an error. Three consecutive isolated runs of that route go green where they were red.
- Worth writing down that the palette was never the problem here: `muted` measures 5.02 to 7.00 against every surface in both themes, and CI has been green throughout, because CI scans a production build rather than a dev server compiling routes on demand.

## 2026-08-15 - version 5.1.2

- **Every deployed tab has been showing Vercel's logo, not mine.** `icon.tsx` renders the "P" and Next links it, so local tabs looked right and I never questioned it. Browsers request `/favicon.ico` on their own regardless, and that route is served by `src/app/favicon.ico` — still create-next-app's black triangle, committed at initialization and never opened since. The generated icon sat unused beside it on every deploy.
- The file now carries the same mark at 16 and 32, built from what `/icon` actually renders rather than drawn a second time, so the two cannot disagree. It also drops from 25KB to about 1KB, which is the part that gets requested on every cold visit.
- A test hashes the framework's default and fails if it ever comes back, and checks the container is a real ICO with both sizes in it. Size alone would not have caught this: the wrong icon can be any size, and the whole failure was that nobody thought to open the file.

## 2026-08-15 - version 5.1.1

- **/vitals stops reporting an outage as good news.** The versions call swallowed every failure and returned an empty list, which resolved the default scope to version "0" — one that has never existed — and sent the summary, by-page and by-version calls after it with `?v=0&mode=major`. Nothing answered those either, so the page rendered "No data yet". I lost an afternoon to it locally, looking for a data bug in an API that was simply down.
- That call is now the health probe, since it already ran first and alone. A transport failure or a 5xx says so on the page and skips the other three requests entirely, so there is no invented scope left to leak. Everything the backend actually said is unchanged: a 404 still means the endpoint isn't deployed on that environment and the selector just hides, and a genuinely empty dataset still gets "No data yet", because that one is true.
- It goes through `fetchUpstream` now, which also hands these calls the 8s deadline they never had — a hanging API was the other half of this, and the page would have waited for it and then drawn the same empty dashboard. `upstream.ts` was written for this failure and says so in its own notes; /vitals was the page that never got the fix.
- **A healthy backend with an empty history gets no version filter at all.** The outage fix left one last place the phantom major could appear: a fresh database legitimately answers with zero versions, and the default scope still resolved to "0". The dev logs read like an error while every response was a correct 200. An empty history now means all-time queries with no `v` at all, and the version selector, which already renders nothing without versions, stays out of the way.

## 2026-08-15 - version 5.1.0

- **The palette stopped at the chrome, and one line gave it away.** 4.7.0 retuned the shared chrome and said so; 5.0.0 pulled the sixty write-up accents into a tone band. What neither touched was the page-level accent, and `ThoughtLayout` set the ambient wash for all sixty-plus dev-notes to `#818cf8` and `#38bdf8`, stock indigo and stock sky. Every write-up on the site was a cold blue haze on warm paper. Twenty-one more pages carried their own stock pair, six operator routes sharing the identical violet-and-sky.
- **A CSS variable is a legal prop, which is the whole fix.** Those colours land inside a `color-mix()`, so a page can pass `var(--color-feature-operator)` instead of a hex and get the dense value on paper and the pastel on ink with no component change. That is exactly the split 4.7.0 built the theme-aware accents for and nothing was using at page level, which is why light mode kept washing out. Each page now points at the feature token it belongs to, paired with the opposite house colour so it still ties back to verdigris and ember. The write-ups take the defaults, because the house pair is the point of a dev note.
- **Three dev notes caught up with the work, as dated updates rather than rewrites.** The accessibility write-up records the recolour's three contrast bugs and which layer caught each one — Chromatic flagged the design-system Textarea count that the warm neutrals nudged under AA, the both-theme Playwright sweep caught band accents used as dark-theme text, and the spotlight-under-copy bug that no gate can see got fixed in the primitive instead. The design-system note records the palette moving upstream and the deuteranopia gate forcing an actual redesign of the chart set. The v5 note records the sweep itself, and that the local overrides that bootstrapped the palette are now living on borrowed time.
- **Six arrays each invented their own rainbow.** The win confetti, the chart series, the 404 variants, the craft accents, the motion tiles and the particle palettes were six unrelated sets of stock pastels. They draw from one band now, lifted from the registry set that was already retuned, so the reels, the charts and the 404 finally look like the same app. Hue stays free, because hue is the identity of the thing being coloured. Tone does not.
- **The app had semantic ramps and coloured its states with stock emerald anyway.** Verdict chips, injury severities, risk levels, score bands and calendar day states all moved onto success, warning and error. Where collapsing onto one ramp would have made two states render identically they are pulled back apart: the four injury severities, the FG% tiers, the two leaderboard row highlights. A guardrail is a warning and a gain is not a pro.
- **My first guard was the wrong shape twice, and both corrections are the useful part.** The stock-utility regex listed the cool families plus amber and rose and missed red, green, yellow and orange, so it went green while blocks sat half-converted, a token success bar beside a stock red one. The hex guard then failed the sixty registry accents that were already correct, because I had written it against a list of fifteen names rather than against the band. Hue is free; the band is the contract. Both checks read the real source, and the allowed hexes are parsed out of `tokens.css` rather than copied, so adding a token never means editing a test.
- **The calendar picker was checked before it was touched.** Retuning a lookup table would have rewritten saved data. It is not one: the modals put the chosen hex straight onto the event, the schema is a plain string, and every render site reads that stored value back. So the eight options move and every event already saved keeps its own colour and renders exactly as before. No migration, no data touched.
- Deliberately left alone, and worth naming so the next pass does not undo them: the v1 to v3 landing generations, which are history exhibits behind the archive banner and whose stock look is the exhibit; NBA team colours, Pokémon and TCG type colours, and the Web Vitals good/needs-improvement/poor convention, all of which encode identity rather than language; the Google brand mark; and the 3D city's building materials and foliage, which are art direction and their own change.

- **The sweep guard's allowlist followed the palette upstream.** It read every legal hex out of `src/styles/tokens.css`, which was true right up until the identity ramps became aliases of `@paul-portfolio/tokens` again. Then the allowlist quietly emptied and the check started flagging the warm neutrals that came from the palette itself. It now reads both the app's stylesheet, which still owns the feature accents and the glass tints, and the package's, which owns the ramps.

## 2026-08-14 - version 5.0.0

- **The first thing a hiring manager saw was a slot machine.** v4 was fun to build and it answered a question nobody visiting had asked. `/` now renders a page with one job: the role said out loud on the page and not just in the metadata, the whole ten-trait craft matrix with every evidence link intact, six featured apps ordered by what each one proves, a five-strong shortlist of write-ups, and a way to get in touch. The slot machine is one click away at `/discover` and still runs exactly as it did.
- **The page reads a little different on every visit.** The hero tagline is drawn from a handful of lines that sound like me rather than a positioning statement, and the write-up shortlist is a shuffle over a pool where every entry is a strong one, so randomized never means weaker. Both draws happen on the server once per request, which the page gets for free from being force-dynamic, and both are pure functions with the randomness injected so the tests hold them still.
- **Nothing above the fold ships as `opacity: 0`.** The hero is four `.reveal-up` elements with an inline `animation-delay` each and no framer-motion at all, because an `initial` on the largest text on the page puts it in the server HTML invisible and makes LCP wait for hydration. The server HTML carries the real test count too, since `AnimatedNumber` renders its final value on the server and only hands over to the count-up after mount.
- **Two anti-slop rules are a test, not a good intention.** `copyDiscipline.test.ts` reads every source the landing renders from and fails on any em-dash, and holds uppercase micro-labels to one per three sections. The page ships zero of them. The rule I _did_ leave to my own eye is the one that slipped: the featured grid came out with a middle row of three equal cells and was only caught by screenshotting the running page. The rows are four and two, then three and three, then two and four.
- **The craft section is a ledger now, and hover never touches the text.** The first cut was ten glass cards with a cursor glow, and the glow washed the copy out at exactly the moment someone leaned in to read it. Each trait is now a numbered row where the accent only reaches the index numeral, a rule that slides in on the left, and a seven percent wash on its own layer under the copy. The trait count in the rail is derived from the array, not typed. The spotlight glass moved to the contact card, where there is no paragraph to fight.
- **The 3D object is sand now.** Fifteen hundred particles sampled along each shape's wireframe edges, and every seven seconds they swarm into the next stand-in for the work here: the knot for the codebase, a low-poly globe for `/world`, a ball for the NBA console, a card for the TCG browser, an octahedron for the v3 graph, a reel for the slot machine. Each particle leaves on its own stagger and flies a bowed path, so a change reads as sand rearranging rather than a crossfade. The pointer is a magnet over iron filings: particles near it push away and spring back, and that is the only thing hover does, since a cursor pass triggering a shape change made the object feel jumpy instead of alive. The clock lives in `useFrame` so the cycle pauses offscreen, phones run the real thing, and only reduced motion or a missing WebGL context gets the seeded SVG. When nothing is morphing and no filings are displaced, the per-frame particle pass skips entirely, which is what took the header menu's click from 240ms to 72ms.
- **The header is pinned and the second bar is gone.** Theme, settings and the auth call to action stay reachable at any scroll depth on a bar with its own backdrop, and the signed-in account strip that used to sit under the hero is deleted because the header menu already carried those routes. Settings itself now rides the session: a guest's menu no longer offers a link that would only bounce them to login. `AnimatedNumber` also rounds before it formats, since a count-up interpolates through floats and `toLocaleString` was sprinkling decimals across the proof strip mid-count.
- **The featured cards show the work on hover.** Each of the six carries a real screenshot of its page, one per theme, fading up in the bottom-right corner behind the copy: the chart-library demo for the work portfolio, the component gallery for the design system, the night city for Toronto. Background images on theme-hidden layers, so a visitor only ever downloads their theme's set, and a guard test pins every file's existence and size.
- **The spotlight glow can no longer bury copy, by construction.** The design system's glow gradient expects a low-alpha colour and `SpotlightCard` was handing it raw tokens, which painted a full-strength ember wash under the contact card's muted text at the exact moment of hover. No axe pass can catch that class of bug: jsdom computes no contrast at all, and the e2e sweep scans the resting state where the glow is transparent. The cap now lives inside the wrapper, so no caller can hand the glow more alpha than the copy survives.
- **The ambient haze actually moves.** The hero's blob layers wander on their own clocks via a CSS keyframe on each path's own transform, out of phase so they breathe instead of pulsing, on top of the scroll parallax framer already drives, and pinned still under reduced motion. Light mode picks deeper hues at more presence through `light-dark()`, because the pale pair that glows on near-black reads as a stain on paper.
- **A grid with no base column class does not wrap text.** The design-system catalog was unreadable on a phone because `grid` with only `md:grid-cols-*` leaves the mobile track at max-content, and max-content lays every paragraph on one line. Every responsive grid on the showcase and the landing now declares `grid-cols-1`, and the blob and mesh previews got the `w-full` a flex item with only absolute children needs to exist at all.
- **The five vitals were measured, not assumed.** Production build, both viewports: TTFB 16-24ms, FCP ~100ms, LCP 612-756ms with the tagline paragraph as the LCP element and the canvas never on that path, CLS a flat zero, and the worst real interaction 72ms after the idle-skip fix. Local numbers flatter, but the shape is right: text is the LCP, nothing shifts, and the field truth lands on `/vitals` once deployed.
- **All eight motion primitives render in production now.** They shipped in 4.7.0 documented on `/design-system` with nothing using them; the showcase says which page they ship on rather than which page they are planned for.
- `/discover` holds four generations and none of them is current, so the retired-version banner is a caption on all four rather than a warning on three. v4 moves behind `next/dynamic` with the rest, and the decision lives in a small pure module because the page itself is an async server component behind a session lookup.
- `/` joins the both-theme axe sweep. It was covered only by the smoke scan, in whichever theme happened to be default, and it is now the page carrying the most new colour on the site.
- **The sixty write-up accents joined the palette.** The 4.7.0 swap retuned the feature colours and left the THOUGHTS hexes on stock Tailwind pastels, visible on the `/discover` reels and the v3 graph. Every one now keeps its hue and takes the same muted tone as the features, and a test pins every registry colour into that tone band so a stock pastel cannot land again.
- **Mobile got the first-class pass, not the leftover one.** The hero's fallback blob no longer swallows a phone viewport, the blob wash lost the hard left edge that showed as a seam at narrow widths, and the craft evidence chips grew to a thumb-sized target on touch layouts while staying dense from `sm` up. Verified at 390px: sticky header holds at depth, no horizontal overflow, and the shape cycle runs on phones too, since wireframes at a capped DPR mounted after first paint are a budget a phone GPU shrugs at. Only reduced motion and a missing WebGL context get the static SVG now.

## 2026-08-14 - version 4.7.0

- **The site was wearing the palette every generated app wears.** Tailwind's stock blue for primary, violet for secondary, cold gray neutrals, one typeface doing every job. It is replaced by Verdigris & Ember — a teal-green primary against an apricot secondary on warm ink-and-paper neutrals, with zero stock hexes left in the identity ramps. Every value was run through WCAG relative luminance before it was written down rather than after: `secondary-600` moved from the obvious `#bd6314` to `#b25c12` because the first gave 4.06:1 on paper and 4.24:1 for white-on-fill, and both are under AA.
- **The eighteen feature accents only existed for dark mode.** They were pastels tuned to sit on black, so in light mode every one of them landed on near-white and disappeared. They are theme-aware pairs now under the same token names — the pastels keep the dark half, and each gets a light value that clears AA against both the page background and a raised card. Six of them (nba, particles, motion, learn, flags, world) are a shade darker than the obvious pick, because they passed on the page and failed on a card. Every `color-mix()` consumer follows without a component change.
- **The palette is written down twice, so a test now checks the two copies agree.** `tokens.css` feeds CSS Modules and `globals.css` feeds Tailwind utilities, and `@theme` cannot reference a variable it defines itself. When the two drift nothing errors and nothing logs — one page just quietly renders the old blue. The parity check reads both files and fails on the difference.
- **Bricolage Grotesque for page titles.** Geist is a good interface font and an anonymous headline one, which is a fair part of why every page read as generated. Variable, so the whole range costs one file, and it touches h1 and the showcase headings only. Not the serif that suggests itself for an editorial direction: the two obvious display serifs are the ones every model reaches for, which is the tell this release exists to remove.
- **Eight motion primitives, built here rather than pulled in.** TextReveal, TextScramble, ScrollProgress, MagneticButton, AnimatedNumber, BlobBackground, SpotlightCard and GradientMesh, with no new runtime dependency. The rule shaping most of them is that nothing ships above-the-fold content as `opacity: 0` in the server HTML — the trap `.reveal-up` already exists to avoid, worth about four seconds of LCP on throttled mobile. `SpotlightCard` finally renders `Spotlight`, which has shipped in the shared package for a while with no page using it.
- They are documented on `/design-system` in their own section rather than the component catalog. `catalog.test.ts` asserts exact set equality between every documented import name and the exports of `@paul-portfolio/react`, so an app-local component fails it in both directions — loosening that check to fit eight app components would have cost more than it bought.
- Manual retune stayed bounded to shared chrome: the retired-version banner, the deprecated write-up notice, and the ambient aurora's defaults. The focus rings were already `outline-primary-500` and rode the ramp swap for free. About fifty files of feature-internal colour — calendar, flags, operator, TCG, NBA, chart series — are deliberately untouched, along with the sixty `THOUGHTS` colours, which are their own decision.

- **The palette moved out of this app and into the package, so the local copy is gone.** 4.7.0 shipped Verdigris & Ember as literal ramps here, plus a block feeding those values back into `--paul-color-*` because the shared CSS styled `.btn` and friends from the package variables directly. `@paul-portfolio/tokens` 0.3.0 now ships the same values, so both halves were redundant and the identity ramps, the semantic surfaces and `warning-700` are aliases again. The feedback block had to go with them: reading `--color-background` from `--paul-color-background` while writing `--paul-color-background` from `--color-background` is a circular reference, and CSS resolves that to nothing rather than to an error. One theme flip on the running page showed a transparent body and empty computed values; the served stylesheet named the culprit. `surface-raised` stays local, since the package ships no equivalent.

## 2026-08-14 - version 4.6.0

- **The landing page museum moved to /discover.** `/` was doing two jobs: the page a first-time visitor lands on, and a registry of every landing page I have shipped, switched by a `?version=` param most of them will never type. The registry, the retired-version banner and the param reader all move one URL over, and `/` renders v4 and nothing else. Nothing about how v1 through v4 draw themselves changed, which is the point: the next redesign can swap the landing without touching the history.
- **An old `/?version=v2` link still opens v2.** The proxy 308s it to `/discover` with the param intact, before it does any session work, so a bookmark resolves the same whether or not I am signed in. The rule is unit-tested and the wiring is smoke-tested, because a redirect that is only proven as a rule is a redirect nobody has watched work.
- Discover is a feature now, so it picked up the whole apron: a hub card, a palette command, a sitemap entry, an `llms.txt` line, and a named exclusion in the world exhibits guard. It also leaves itself out of the slot machine's own reels, since landing on it mid-spin offers to open the page you are already looking at.

## 2026-08-15 - version 4.5.11

- **The palette now arrives from the package.** `@paul-portfolio/tokens` moves to 0.3.0 and `@paul-portfolio/css` to 0.7.0, which is where Verdigris & Ember lives at source. This app never carried the palette as its own values on this branch, so the whole change is the pin: `src/styles/tokens.css` was already a pure alias layer, and bumping what it aliases repaints the app. `--color-primary-500` goes from `#3b82f6` to `#219b84`, backgrounds warm off pure white and pure black (`#ffffff` to `#fbfaf7`, `#0a0a0a` to `#131110`), and `--paul-font-family-display` shows up for the first time, led by Bricolage Grotesque.
- The seam that made this a one-line change is now tested. Every `var(--paul-*)` the app reads has to be a name the installed package actually declares -- all 139 of them resolve today, and a rename upstream would have failed silently rather than loudly, because an alias pointing at a missing custom property is invalid at computed-value time and falls back to inherited instead of erroring. The same test holds the owned ramps to aliases only, so a hex copied back in is caught rather than working on the day and drifting later.
- Nothing else moved. `@paul-portfolio/react` stays on 0.5.1, and the app-specific tokens this repo genuinely owns -- feature pastels, the glass and modal systems, `--color-surface-raised`, the extended spacing and weight steps -- are untouched, because the package does not ship them.

## 2026-08-14 - version 4.5.9

- **/thoughts/security-audit** picks up what happened when its own admitted gap got closed. That page said the audit was a one-off pass by hand with nothing to repeat it; the counts, changelog, exhibits and crawler-file checks are that repeat. The part worth reading is that two of the checks already there were holding mistakes in place — one asserted `/seven tabs/` against a sentence and kept the wrong number green when an eighth tab landed, and my own duplicate-heading check could never fail because `Set.add()` returns the Set rather than a boolean.
- **/thoughts/security** records the `connect-src` fix. The policy named a hostname, so the referral-links demo was blocked by our own CSP on every local checkout. That page had already written down the gap that let it hide: nothing reports violations, so a policy blocking something legitimate is found by a broken page.
- Both closing blocks brought current. The security-audit page still listed private networking and to-do history as upcoming; both shipped days ago.

## 2026-08-14 - version 4.5.8

- **Research Explorer has an exhibit in the world.** It was the one feature with a hub card and no landmark, while five places claimed the city held an exhibit for every feature. It sits at the MaRS Discovery District on University Avenue, which is where Toronto actually does medical research, a block from the hospitals the tool is about.
- The exclusion that recorded this as debt comes out of the exhibits test, so `research` is now covered by the same check as everything else.

## 2026-08-14 - version 4.5.7

- **Backfilled twenty undocumented versions**, 3.20.1 through 4.5.6. The log stopped at 4.0.0 while the app shipped 4.5.6, and the README went on calling it "a running log of changes/additions" the whole time. Each entry is written from the PR that shipped it rather than from the commit subjects, so it says why rather than what.
- A test now asserts that whatever version `package.json` is on has a changelog entry with at least one bullet under it. Nothing read the file before, which is exactly why it fell twenty versions behind without anything going red.
- It is deliberately the weakest useful check: it cannot tell whether an entry is any good, only that the version bump and the note about it happen together instead of the note being left for later, which is where it was always lost.

## 2026-08-14 - version 4.5.6

- **The site was quoting two different test counts for the same thing.** Two places said "640+ tests (623 unit + 17 e2e)" while the v2 stats strip rendered `TEST_COUNT` from the file `scripts/count-tests.mjs` regenerates on every build — so one page said 640 and another said 2,525, a click apart. Both now import the constant the strip already used.
- Counts that had moved while the prose stayed put: learn is 14 topics not 13 (the landing panel said it twice), `src/components/ui/` holds ten primitives not eight, the store detail page has eight tabs not seven, and there are four rate-limit tiers not three — `/api/geo` GET is capped at 30, so "all other API routes at 300 as a backstop" was plainly false on a public page.
- **A green test was pinning a wrong number.** `OperatorDashboardContent.test.tsx` asserted `/seven tabs/`. A tab was added, the prose wasn't updated, and the test kept guaranteeing the stale count — it was pinned to the sentence rather than to what the sentence is about. It now checks the prose names every entry in `TABS`.
- The world exhibits and `llms.txt` had the same shape: every check ran the direction that cannot fail (everything named exists) when the real failure mode is omission. Research Explorer had no exhibit while five places claimed one for "every feature", and `llms.txt` was missing four public features. Both now check the other direction, with exclusions named rather than counted.
- Historical figures are left alone deliberately. "108 tests across 7 files" in a dated chat was true then, and the guard carries it as frozen history. `/thoughts/project-review` gets an "as of July 2026" line instead of six edits, because refreshing a census in place turns a snapshot into a claim that rots again next week.

## 2026-08-14 - version 4.5.5

- **The CSP named `https://api.paulsumido.com` in `connect-src`.** The browser fetches portfolio_api directly for the referral-links demo, so on any local checkout — where `.env.example` and the README both say to use `localhost:3001` — that demo was blocked by our own policy. A different port is a different origin, and `connect-src 'self'` does not cover it.
- Nothing rescued it: the `dev` flag `buildCsp` takes only widens `script-src`, and `src/proxy.ts` sets the policy on every response regardless of `NODE_ENV`. The existing test only asserted on `img-src`.
- `connect-src` now follows `API_URL`, the same constant the fetch uses, so the policy allows exactly where the app goes and stops being a thing to remember when the API moves. `API_URL` rather than the raw env var, because it carries the localhost fallback.
- Verified on production builds both ways: built with localhost the production hostname appears nowhere in `.next`; built with the production URL it is back in 53 chunks.

## 2026-08-14 - version 4.5.4

- **The work-portfolio was advertising two demos that are not there.** It launched with 24 features across 11 projects; Economy & Financial Health and Streaming Ops came out afterwards, taking it to 22 across 10. `catalog.test.ts` was updated both times so nothing failed, but the nine places that write the number out in prose were not.
- The counts derive from the catalog now. The server page reads `PROJECTS` and `FEATURES` and hands the numbers to the write-up as props — the write-up is `"use client"`, so importing the catalog there would put 21KB of it in that route's bundle to render two integers.
- One place has to stay a literal: `featureData.data.ts` feeds the command palette registry, which sits in the root layout, so importing the catalog there would put it in every route in the app. A test checks that string against the real array lengths instead.

## 2026-08-14 - version 4.5.3

- **The frontend's type check was type-checking the API.** The operator E2E tier clones `portfolio_api` into `api/`, and the frontend `tsconfig` included `**/*.ts` while excluding only `node_modules` — so the API's sources were always in scope, resolved against the frontend's dependencies. Nothing surfaced because that tier ran `next dev`, which does not type check. Building for CI made it fatal. The build change did not break this; it found it.

## 2026-08-14 - version 4.5.2

- **The pre-release E2E gate was testing a dev build.** Playwright started `next dev`, so the tier meant to catch what ships was exercising a different compiler, different bundling, and no production minification. Anything that only breaks once compiled passed it happily.
- Turbopack also panicked mid-run on release #369 and took the whole job down with no test failing. A gate that fails for reasons unrelated to the code is worse than no gate, because the next red one gets waved through.
- CI now drives `pnpm build && pnpm start`. Locally it stays on the dev server, because waiting for a build to check one spec is how a suite stops being run.

## 2026-08-13 - version 4.5.1

- Third tranche of the four-things audit, closing what `/thoughts/learn` admitted about itself: the step-player hook was covered, but nothing stopped a page wiring the keyboard up differently. There is a test across the demos now.

## 2026-08-13 - version 4.5.0

- **Editing an existing to-do from the page it appears on.** Quick add deliberately takes a title and a project, so everything else had to be fillable later — and "later" meant running a script against the database. `reason` had shipped as a column and a display with no way to set it.
- It lives in the panel that already holds history and comments, because the three are the same thought: what this item is, what it has been, and what I said about it. Only changed fields are sent, so the revision it writes says what actually moved.

## 2026-08-13 - version 4.4.0

- **History and comments on the to-do page.** An expandable panel per row with History and Comments tabs, keeping the ordered list rather than navigating away from it.
- Reverting restores an earlier revision as a _new_ one rather than discarding what came after, so the history only ever grows. It reads destructive and is not.
- The panel mounts only when a row is opened, and the comments query does not fire until its tab is selected — there are tens of rows, and loading a timeline for each on the chance someone looks means paying for the feature on every render.

## 2026-08-13 - version 4.3.0

- Wrote up the database work as one piece rather than leaving it scattered across commit messages: `DATABASE_URL` pointed at a public proxy host, and the only control on that path was the password. Every control I had built — Auth0, the email allowlist, the owner checks — lives in Express, which Postgres has never heard of.
- README brought current with the to-do history work. It also claimed 58 write-ups when there were 60; that number had gone wrong twice in a day without anyone noticing.

## 2026-08-13 - version 4.2.2

- Two tranches of the four-things audit. The write-ups said what broke and what changed but not why it got past me or what catches the class, so each page's own `couldImprove` became a test instead of more prose.
- `/thoughts/messenger-auth` listed its own missing regression test. The original bug was not wrong code — the root page read the session and rendered correctly, it just never said it must not be cached. Being dynamic was a property the framework granted it, not one it asked for. The test found a second page relying on the same detection: `/to-do`, the admin list.

## 2026-08-13 - version 4.2.1

- Guards for the two crawler files whose failure modes are silent. `security.txt` requires an `Expires` field, and a lapsed one is worse than none: the file still serves, still looks maintained, and researchers are told to disregard it. Nothing announced the date passing, so a test now fails thirty days early.
- Also fixed a page that contradicted itself.

## 2026-08-13 - version 4.2.0

- The security write-up, held back until the fix was live. Publishing a detailed account of what was wrong while it is still wrong is disclosure in a different costume.
- Two navigation gaps on the to-do page, plus a test so the first cannot come back: `/thoughts/to-do` shipped with no link to `/to-do`.

## 2026-08-13 - version 4.1.1

- The frontend README audited against the code rather than against itself. The tech stack listed unovis; there is no unovis dependency.

## 2026-08-13 - version 4.1.0

- **`/to-do` became writable.** Until now the list was only editable by scripts run against the database, which made it a list I tick rather than one I keep. Adding and removing items now happens on the page.
- Write-ups brought up to date for everything landed that week. I checked for an existing home before adding anything, and four of the five turned out to be updates — including two pages that had gone actively wrong rather than merely stale.

## 2026-08-12 - version 3.27.1

- A section on `/thoughts/deployment` about telling whether a deploy actually landed. Three times in one evening of security work I checked something adjacent to the claim, saw green, and treated the claim as proven — the adjacent thing is always faster to check, which is why it gets checked.
- The worst of them: I encrypted the stored Google OAuth tokens in production having confirmed the PR was _merged_. The running build was five releases old with no decryption code, so the database briefly held credentials the app could not read. Nothing user-facing broke because that integration had been dormant for months. Luck, not process.

## 2026-08-12 - version 3.27.0

- **An admin-only `/to-do` page**, listing what is still outstanding across both repos, ordered by phase, tickable and filterable. It records what has _not_ been fixed yet and both repos are public, so the rows live in a backend table rather than in either one.
- It 404s rather than 403s for anyone not on the allowlist, because a 403 confirms a page exists.
- CI was red on every branch: the operator E2E job runs `pnpm migrate` against an ephemeral Postgres, and migration 020 refuses to run without `TOKEN_ENCRYPTION_KEY`.

## 2026-08-11 - version 3.26.0

- Hardened the BFF. An unclassified feature flag now defaults to the admin rung rather than the open one — `getFlag` only searched the local seed while the API served a wider set, so upstream-only keys were landing on the rung that needs no session.
- Every dynamic route param interpolated into an upstream URL goes through a shared `safeSegment` guard; a rejected segment answers 400.

## 2026-08-11 - version 3.25.1

- The chalk backdrop and the retired v3 landing came off first paint. The tegaki font ships its glyph outlines as JSON inlined into JavaScript — about 200KB plus the engine, for a decorative background that already renders empty on its first pass and is skipped entirely under reduced motion. v3 was statically imported into `/` even though v1 and v2 were already lazy and v3 is only reachable with `?version=v3`.

## 2026-08-11 - version 3.25.0

- The crawler and AI files, none of which existed. The tell was already in the codebase: `src/proxy.ts` had been excluding `/robots.txt` from its matcher for as long as it has existed, pointing at a file nobody ever wrote.
- Plus `metadataBase`, which Next had been warning about — without it every relative metadata URL resolves against localhost.
- robots.txt is a hint, not a fence. Disallowing `/settings` does advertise that it exists, and that is fine: the session check protects it, and a crawler ignoring the file meets the same check. Treating robots.txt as the protection would be the actual mistake.

## 2026-08-11 - version 3.24.0

- **CSV exports were a way to run code on someone else's machine.** A cell opening with `=`, `+`, `-` or `@` is executed as a formula by Excel and Sheets, and the operator exports carry product and store names. RFC 4180 quoting was already correct and is not the defence — the quotes come off at parse time and the formula runs anyway.
- Only strings get the leading apostrophe. A negative number is data, and prefixing it would corrupt every negative figure in the finance export, which is a worse bug than the one being fixed. There is a test pinning that.
- Two dependencies removed without adding anything in their place.

## 2026-08-11 - version 3.23.0

- The usability pass over the operator feature. Store detail already met the bar — every displayed thing had an action wired to a real endpoint — but the fleet-level reports ranked the worst store, named the SKU to cut, counted the stores needing attention, and then stopped.
- Restock history was the clearest case: the completed counts that the entire shrink report is built on could not be reviewed after the fact.

## 2026-08-11 - version 3.22.0

- **Flag writes gated by tier rather than by "signed in or not".** That was the wrong question: the console is a playground meant to be touched by whoever wanders in _and_ a live kill switch, at the same time, and one rule across both makes either the playground useless or the switch reckless.
- Every locked card says why, because nobody should learn the rule by clicking a switch that does not move. 401 and 403 stay distinct — sending a signed-in person to a login screen does not help them.
- Each bug here was found by driving the running app, and every one passed the route tests first. Those mock the API client, so they proved the decision was right while the transport was wrong.

## 2026-08-11 - version 3.21.0

- `pnpm audit` was reporting 41 vulnerabilities, 17 of them high. Nearly all the highs were Next.js itself, including several middleware/proxy bypass advisories. That class matters more here than it would elsewhere: session enforcement and the CSP both live in `src/proxy.ts`, so a proxy bypass is a bypass of the only thing guarding `/settings` and `/calendar`.
- `next` to 16.3.0 and `@auth0/nextjs-auth0` to 4.26.0, plus the response headers a CSP does not cover.

## 2026-08-11 - version 3.20.1

- Dragging a node in the workflow-editor demo dropped the whole thing to its error boundary. `onPointerMove` reached through the drag ref from inside the `setNodes` updater, which React may call more than once.

## 2026-08-11 - version 4.0.0

- **The Web Vitals dashboard was crediting the landing page's load metrics to whatever page you clicked into.** `WebVitalsReporter` registers all five observers once and reported the pathname read at the moment each one fired. That is right for INP and CLS, which describe the view you are on. It is wrong for FCP, LCP and TTFB, which describe the initial document load — and LCP in particular only flushes on first interaction, which on this site is usually a click on a nav link. By then the ref has moved to the destination, so the number lands on the wrong row. Load metrics now use the pathname captured when the observers are registered; the interaction metrics keep following the navigation.
- The tell was `/thoughts/design-system-showcase` reporting FCP and LCP both at 22.8s. It is a 216-line prose page with no heavy imports, no data fetching and a loading skeleton — there is no code path on it that can take 22 seconds to paint. The three worst rows in the table ranked by how deep into a click chain from `/` they sat, not by how heavy they were, which is the shape of a misattribution rather than a performance problem. `/work-portfolio` made it undeniable: FCP 25.9s against LCP 1.8s. First paint cannot come after largest paint within one load, so those two columns were being filled from different page loads.
- **`/` was genuinely slow, and it was the only page in the table with enough samples to say so.** 112.5 KB of compressed JavaScript came off its critical path, measured on production builds of both branches with resource timing split at FCP: 340.0 KB blocking first paint down to 227.5 KB, identical across three runs each. The chalk backdrop was the bulk of it — the tegaki font ships its glyph outlines as JSON inlined into JavaScript, about 200KB of it plus the engine, for a decorative background that already renders empty on its first pass and is skipped entirely under reduced motion. It loads after paint now.
- The other three were all the same mistake in different places: shipping code for a path nobody takes. The retired v3 landing was statically imported into `/` even though v1 and v2 were already lazy and v3 is only reachable with `?version=v3`. `LazyMotion` was handed `domMax` as a static import, which puts framer-motion's largest feature bundle in the root layout's synchronous chunk on every route — the one thing `LazyMotion` exists to prevent. And six files imported the `featureData` barrel, which is `"use client"` and drags framer-motion plus twenty preview components, to read two arrays; the command palette registry was one of them, and it sits in the root layout, so that one leaked into every route in the app. A test now pins which files may import the barrel, and it caught a seventh while I was writing it.
- I left TTFB alone and said so rather than finding something to change. It was Good on all eleven 3.x versions at the summary level, and the only two Poor rows in the by-page table were single samples. `force-dynamic` on `/` is the one real lever and it stays: it is what stops a signed-in hub render being edge-cached and served to a signed-out visitor. That restructure is worth doing and worth reviewing on its own.
- I also dropped a change I had planned, to stop `.reveal-up` starting the LCP text at `opacity: 0`. The reasoning behind it was that CSS animations stall while the main thread hydrates, and that is simply not true of opacity and transform, which run on the compositor. The comment in `globals.css` already says the animation was chosen deliberately for that exact reason. Worth at most tens of milliseconds against a real chance of regressing a considered decision.

**Major, and here is why.** Nothing here breaks an API. What breaks is the meaning of the data. Every FCP, LCP and TTFB row recorded before this release is attributed to a page that may not be the page it was measured on, and none of it can be repaired — the correct pathname was never written down, so there is nothing to backfill from. That makes this release a boundary rather than an improvement: the numbers on either side of it are not comparable, and averaging across it produces something that is not a measurement of anything. The dashboard already has a version selector, so the practical instruction is short enough to remember — filter to 4.x and read that. A minor bump would have buried that boundary in the middle of a long 3.x series, and the one thing a reader of this dashboard has to know is where the trustworthy data starts.

## 2026-08-10 - version 3.20.0

- **All 56 write-ups now close by saying where they stand** — what the current shape is and why, where it falls short, and what is genuinely queued. The sweep is finished. The real problem it was solving was not missing prose: a page written once and never revisited looked identical to one that was current, and the closing block forces the question of which it is.
- **"Nothing scheduled" is used where it is true.** Around a dozen of these document one-off passes that are genuinely finished — the pnpm migration, the macOS menu bar, the retired search bar, the earlier redesigns — and inventing a roadmap for them would be worse than silence.
- Writing them surfaced three things I would not have seen feature by feature. Two independent write-ups concluded a bundle-size budget in CI is the missing piece, having each reached it from a different direction. The vitals page reporting without alerting is the same shape as tree-shaking analysis with nothing gating it — measurement that informs rather than constrains. And reduced motion is honoured by the motion components and ignored by exactly the two pages that animate continuously, which is now written on all three.
- A test fails if any write-up drops its closing block, so a new page gets one or CI says so.

## 2026-08-10 - version 3.19.0

- **Every one of the fifteen features now has a write-up with a closing block on where it stands**, and dated updates wherever the feature actually moved. Calendar, the playoffs bracket and the TCG browser gained updates from their real history; Ketsup got a closing block and no update, since the work happens in a different repo and listing its roadmap here would be pretending otherwise.
- Calendar: the scroll-jump fix written up properly — compensating for a _known_ mutation is a trap, because the next mutation won't be known, and anchoring on what the reader is looking at makes the mechanism independent of what changed. The accessibility pass is noted as the invasive kind: enforcing axe best-practice rules on a grid of interactive cells meant changing markup rather than adding attributes.
- Playoffs bracket: the write-up used to describe a tiered testing strategy the repo didn't have. It has one now, and the gap is named rather than quietly closed — a write-up describing an intention reads exactly like one describing a practice, and only one is true. Also the deadline work: an empty state and a hung request are indistinguishable to a reader, and the empty one is a confident lie.
- TCG: virtualising the lists and memoising the card content are the two halves of one problem, and doing either alone leaves most of the win unclaimed. Gating the Pocket page on a real flag gave the flags console its first genuine consumer — a flag system with nothing behind it is a demo of a flag system.
- Operator dashboard and research explorer already had timelines, so they gained the closing block only.

## 2026-08-10 - version 3.18.0

- **Seven feature write-ups now carry dated updates and a closing block on where they stand.** Every update is written from that feature's actual commit history, and a page whose feature genuinely hasn't moved gets no timeline rather than a manufactured one — Craft is written up with no update and an explicit "nothing scheduled", because that's true.
- Work Portfolio: the tickers couldn't reach every chip, so they were made scrollable before being unified onto the shared component — unifying around a broken shape spreads the bug. Both drag failures (NFT transfer, post queue) were the same bug: a dragged item rendered inside its source container gets clipped when it leaves, which is what a drag overlay exists for. And side effects had crept into state updaters here exactly as they had in the Learn steppers, which makes it a shape worth watching rather than a one-off.
- Explore Toronto: it had no way out except the browser back button, the right rail resized as content came and went until it was laid out as a grid, the phone got its own HUD rather than the desktop controls shrunk onto a screen they'd cover, and the synthesised soundscape was silent for most people until the audio context was resumed on a real gesture. The rail problem turned out to be the same root cause as the calendar jump — content changing size with nothing holding position.
- Gallery Wall: walls are saved to S3 with open, rename and delete, so arranging isn't a single-sitting activity. The print-size default was backwards — cautious sizing quietly produced small prints, and it now takes the largest size the photo can carry and steps down only when resolution forces it. Photos are paired to images by position, which is what fixed the wrong picture appearing in a frame when uploads resolved out of order.
- Web Vitals: the page and its routes no longer require a login, because there's nothing private in a P75 LCP and gating it meant nobody looked. The version selector and the initial fetch disagreed, so the numbers on screen weren't the ones the control claimed — two sources of truth for "which version am I looking at" was the defect.
- Feature Flags: the console was reorganised around a live test user rather than a flag list, which turned explainability from a feature into a property since the engine already returned a reason for every decision. The transparency strip names which flags are demo and which is real.
- Design System: the gallery renders the published `@paul-portfolio` package rather than a local reimplementation, so adopting 0.5.0 was a version bump instead of a hunt for private copies of primitives.

## 2026-08-10 - version 3.17.0

- **Three features had no write-up you could reach.** `learn` and `lab/particles` had none at all, and `work-portfolio` had one sitting on disk that nothing linked to — its `thoughtsHref` was never added to the registry, so the page was orphaned. All three are wired now, and the two missing ones are written: Learn on the thirteen demos that each rebuilt the same stepper, the `useStepPlayer` hook that replaced them, and the step-past-the-end overrun the characterisation tests caught before the refactor; Particle Lab on why the field is two `BufferGeometry` point clouds rather than an object per particle, and why the connection-distance slider is really the performance dial since the neighbour check is quadratic while the points are nearly free.
- **The timeline format is a shared component now.** The operator dashboard grew it by hand — timeline nav, dated anchored sections, and a closing block for what shipped, where it falls short, and what is genuinely next. Copying forty lines of markup into fifty files is the duplication a refactor pass would flag later, so it lives in `src/app/thoughts/_shared/ThoughtUpdates.tsx` once. Empty sections are dropped rather than rendered as a heading over nothing.
- **`world` was the only write-up hand-rolling its metadata**, and it had quietly drifted: its Twitter card carried no image, so sharing it looked different from sharing any other write-up. It uses `buildArticleMetadata` like the other fifty-three, and a test now fails if any page stops. `world` was also the only write-up falling into the uncategorised "More" bucket; it is filed under Features with the two new pages.
- A slot test had used work-portfolio as its example of "a feature without a write-up". Giving that feature a write-up broke a test that was really about the rule, so it now asserts against whichever features genuinely lack one rather than a named fixture.

## 2026-08-10 - version 3.16.7

- **The particle lab ignored `prefers-reduced-motion` entirely.** The landing sections get the preference from framer-motion, but a 3D scene animates in a render loop that never touches a motion component, so it had no way of hearing the setting. `usePrefersReducedMotion` is a small hook on `useSyncExternalStore` — read during render, false on the server — and works in both worlds without adding a dependency to a bundle where three.js is already the expensive part. The drift speed becomes zero rather than the field being hidden: the point of the page is the network of points and the lines between them, and the drifting is decoration, which is what the setting is asking to drop. Camera parallax and pointer attraction stay, because both are the reader moving something rather than the page moving on its own.
- Worth recording that I had assumed the world was the other offender and audited before fixing: it already gates every ambient animation, and the components that do not — the player, the trail that follows them, other explorers — are movement someone caused rather than the page animating itself. The assumption was wrong, which is the sort that sends a fix at the wrong page.

## 2026-08-10 - version 3.16.6

- **Adopted `@paul-portfolio/css` 0.6.0, which meets touch targets by default, and deleted the local equivalents.** The two utilities this app invented are now `.paul-touch-min` and `.paul-touch-target` from the package, and the `Button`, `IconButton`, `Input` and `Select` wrappers went back to being thin pass-throughs — the package's own `.btn`, `.icon-btn`, `.input` and `.select` carry the floor now. Net 97 lines added against 160 deleted, which is the right direction for a change whose whole point was that the app was compensating for something the design system should have owned.
- **The audit script was reporting a false positive, and fixing it mattered more than the count.** It excluded controls carrying a known class name, so it flagged the design system's switch — which is visually 20px and has a 44px `::before` overlay, exactly as intended. It now measures the effective hit area instead of matching class names, so it is correct regardless of how the area is provided. A checker that fails on something already right is worse than no checker: it sends someone to "fix" working code.

## 2026-08-10 - version 3.16.5

- **Finished the tap-target pass across every route.** Every page now measures clean at 390px except one control, which lives in the published design system rather than here. Two utilities carry it, and which one a control gets is the actual decision: `.touch-min` grows a control that has room — a button, a text input, a filter pill — and `.touch-target` leaves the visual alone and centres an invisible 44px box on it, for things that genuinely cannot grow. A checkbox scaled to 44px looks broken, a toggle switch has a conventional size people recognise, a colour swatch has to stay a small round chip, and the world's HUD floats over the view it controls where every pixel of chrome is a pixel of city you cannot see.
- Both are keyed on `pointer: coarse` rather than a width breakpoint, because this is about fingers rather than screen size — a touch laptop wants it and a narrow desktop window does not. Nothing moves on a mouse-driven screen.
- Applied at the primitive level where possible: `Button`, `IconButton`, `Input` and `Select` now carry it, which closed most of the long tail in one change rather than page by page. The rest were hand-rolled controls that bypass those primitives.
- `scripts/mobile-audit.mjs` knows about both utilities, so it stops reporting a control whose hit area is supplied by a pseudo-element the bounding box does not include.

## 2026-08-10 - version 3.16.4

- **Some work-portfolio ticker chips did nothing when clicked.** The cause was upstream: the shared `Ticker` duplicates its chips so the ambient loop looks seamless, and the clone carried `inert` — which removes a subtree from the accessibility tree _and_ from the pointer. The loop wraps at half the scroll width, so roughly half of what is on screen at any moment was the clone, and clicking those chips silently did nothing. It came back because unifying the bespoke tickers onto the shared component adopted a copy that had `inert` added for a real reason: tabbable controls inside an `aria-hidden` container is a serious axe violation. Right instinct, aimed one notch too broadly. Fixed in `@paul-portfolio/react` 0.5.1 — the clone stays `aria-hidden` with its focusables dropped from the tab order in a layout effect, which runs before paint and closes the same window `inert` was closing, without touching the pointer.
- A guard test on this side asserts nothing on the page renders with `inert`, so a future version of the package cannot quietly bring it back. It is written as an attribute assertion rather than a click, because jsdom does not implement `inert` — a click test passes whether or not the bug is present, which is very likely how it shipped the first time. The same shape of test exists upstream.

## 2026-08-10 - version 3.16.3

- **Tap targets across the app were too small on a phone.** I rendered every route at 390px and measured rather than guessing, and the biggest finding was in the shared header: breadcrumb links were 20px tall, the write-up pill and the theme trigger 28px. That is one fix that lifts every page, since every page uses it. Also fixed the Craft evidence links (31 of them at 28px), the Web Vitals version selector, and seven links on the v4 landing. The `InfoTip` trigger keeps its 14px dot — shrinking or growing it would change every layout it sits in — and gains an invisible 44px hit area on touch screens only.
- No page scrolls sideways at 390px, which was the first thing I checked and the one that would have been worst.
- `scripts/mobile-audit.mjs` is kept as a tool: run it against a dev server and it reports, per route, sideways scroll, elements escaping the viewport without a scrollable parent, and undersized targets. It is deliberately not a unit test — jsdom has no layout, so none of this is measurable there, and the honest way to check a phone layout is to render it at phone size and look.

## 2026-08-10 - version 3.16.2

- **Fixed the calendar jumping while you scroll it.** The infinite scroller compensated for exactly one kind of change: prepending a period at the top, where it captured `scrollHeight` before the insert and corrected `scrollTop` after. Right idea, applied too narrowly. Period content also changes height when event data arrives, when a refetch lands, and when countdowns load — `renderPeriod` depends on all three — and any of those growing above the viewport shoves what you're reading down the screen. That was the jump. Rather than add a second special case, the scroller now anchors on what you're actually looking at: it remembers which period sits at the top of the container and where, and puts it back after any render. One mechanism covers prepends, data arrival, and whatever gets added later. The anchor is seeded on mount too, since the top sentinel can fire before you've scrolled at all and that first prepend used to go uncompensated. Sub-pixel drift is ignored so layout rounding doesn't cause its own jitter, and a deliberate jump — the header's month nav — clears the anchor rather than fighting it.

## 2026-08-10 - version 3.16.1

- **Twelve of the fourteen feature routes had no error boundary.** Any render error escaped to the global boundary, which throws away the page shell and leaves a reload as the only way back — on the operator dashboard, the world, the flags console, gallery wall, the NBA hub and seven others. They all have one now, using the same `RouteError` the calendar and research pages already used, so a failure keeps the header and offers a retry in place. Five routes were also missing a loading state (learn, craft, gallery wall, the NBA hub, the Pokémon hub) and now have skeletons shaped like the page that follows rather than a spinner.
- A test walks the feature registry and fails if any route is missing either file, so the next feature added gets the same treatment instead of quietly shipping without them.

## 2026-08-08 - version 3.16.0

- **Journal club can filter to papers doing something new, and shows why.** An "only papers doing something new" toggle, plus innovation-first ordering by default. Detection is two kinds of signal — claims of novelty (first-in-human, proof of concept, initial experience) and named emerging technologies (machine learning, robotic, 3D printing, gene and cell therapy) — and the matched signals are shown as badges on the paper rather than folded into a hidden score, because "this is innovative, trust me" is not useful to someone deciding what to spend an hour on. Negations are handled: "no novel complications were observed" is the opposite claim and doesn't count.
- **Being turned away from the ask box now says so in a dialog.** A signed-out visitor or an account not on the allowlist gets a "Beta users only" popup explaining that asking is limited while it is being tried out, and that everything else on the page — topics, counts, publications, discussion points — works without signing in. Previously both cases produced a line of grey text under the box, which reads as "the request went wrong" rather than "you are not allowed", and those deserve different treatment. Other failures stay inline, since a quota message is a status update rather than something to interrupt for.
- **The ask box offers three models with the sensible one preselected.** Quick (`gpt-4o-mini`), Balanced (`gpt-4.1`, recommended) and Deepest (`gpt-5`), each with a line saying what it is actually for, so the choice isn't a guess. Balanced is the default because it handles critical appraisal at a fraction of top-tier cost, and the volume here is a handful of questions behind a per-minute cap — the cheap tier saves pennies and costs the thing the feature exists for. The response reports which model answered, and any model not on the list is rejected server-side rather than forwarded, so a crafted request can't point the account's credit wherever it likes.
- **Locked the ask box down to named accounts, rate-limited it, and stopped using the weakest model.** It shipped as an open, unauthenticated route that spends real money on a public site — anyone who found the path could drain the API account, which was the actual exposure rather than anything about where the handler runs. It now requires a signed-in session whose _verified_ email is on an allowlist (an unverified email claim can be typed in at signup, which would make the list decorative), and caps each person at ten questions a minute. Signed-out and non-allowlisted requests never reach the paid API at all. The allowlist lives in `RESEARCH_ASK_ALLOWED_EMAILS` rather than the source, because this repo is public and committing a personal address publishes it to scrapers permanently; unset means nobody, since an access list that silently opens when misconfigured is worse than one that locks you out. The model moved off `gpt-4o-mini` to `gpt-4.1` — critical appraisal is a reasoning task and the mini tier is exactly where that goes vague — and is now settable via `OPENAI_MODEL`.
- **Added an "Ask about this paper" box.** A question goes to a server route that calls the OpenAI API with the paper's title and abstract as the only context, and the model is instructed to say when the abstract doesn't contain the answer rather than filling the gap from general knowledge — a confident invented number in a journal club is worse than no answer. The key is server-side only and never reaches the browser; a test asserts it appears in the upstream Authorization header and not in the response. Without `OPENAI_API_KEY` the route returns a 503 that explains the setup instead of failing like a bug. Worth stating plainly: a ChatGPT Plus or Pro subscription does not include API access — the key comes from platform.openai.com and is billed separately.
- **Added a Journal club tab that hands over papers ready to be discussed, not just found.** Pick a topic and it pulls papers from the last two years, each with at least three points to raise and three questions to put to the room. The prompts had to be grounded or not exist — the easy version writes three questions that fit any paper, which is worse than none because it looks like preparation and teaches nothing. There is no LLM here, so the substance comes from two things Europe PMC returns as structured JSON: NLM publication types, which name the design authoritatively instead of leaving it to be guessed from prose, and abstracts marked up with `<h4>Methods</h4>` headings. A retrospective cohort gets told confounding by indication is the standing threat; a meta-analysis that it inherits every bias of the studies pooled into it; a case report that it can prove something is possible and never how often. The results sentence is quoted back with a nudge to check whether the effect is absolute or relative, and the paper's own conclusion becomes a question — what would have to be true of these patients for that to hold for yours? Sample size is read from the methods when stated and deliberately not guessed when it isn't, since a wrong number in a prompt is worse than no number. Papers without an abstract are skipped rather than given filler.

## 2026-08-07 - version 3.15.0

- **Added a plain-numbers view to the research explorer, and fixed the write-up route I shipped broken.** The new Counts tab lists every topic with how many papers it has in the last five years, sortable fewest-first so the thin topics rise to the top. Pick a population and each row also shows the count within it and the share of that topic's own total — a raw count can't tell a small topic from an underrepresented one, the share can, and reading `0 of 15 · 0%` down a sorted column is the fastest way I've found to see where a population simply hasn't been studied. Expanding a row gives that topic's full demographic split over the same five-year window, so the split and the headline number are answering the same question. No new endpoints: `/api/research/topics` takes an optional `demo` and `/api/research/demographics` an optional `window`, and the share is computed client-side from two responses already in cache.
- **`/thoughts/research-explorer` was registered in both registries with no `page.tsx` behind it**, so it appeared on the index and loaded an error page. Its own test rendered the content component directly, which passed happily without a route — the test asserted the wrong thing. Beyond adding the route, `routeRegistry.test.ts` now walks `THOUGHTS` and `FEATURES` and fails if any internal href has no page on disk, so the next registry entry without a route breaks CI instead of shipping.
- **Recalibrated the evidence badges against what the topics actually return, and admitted the green one is unreachable.** The original thresholds were guessed before I had any data, and against the real numbers they failed twice over: 20 of the 25 topics landed in a single "Active" bucket, collapsing a 15-to-502 range into one word, and the "No research yet" badge never appeared at all. It can't — every curated topic is a recognised area of vascular surgery and the quietest still has eight papers. A genuine zero lives in the _intersection_ of a topic and a population, which is exactly what the Counts tab shows as `0 of 15 · 0%`. So the bands now follow the observed spread of five-year counts (4 to 502, median 74, lower quartile ~20): under 20 is Sparse, under 75 the new Emerging, above that Active — 6/7/12 instead of 0/5/20. Recency leads the classification, because a topic with 824 papers all-time and six in five years is a field that has moved on, and calling it crowded would be the wrong steer. The write-up's guide, which cheerfully told you to "scan for the green badges", now says plainly that there aren't any and points at where the zeros really are.
- **Fixed three things the merged publication lists got wrong, all found by looking at real output rather than tests.** The header said "5 matching papers" above eight rows, because the total counted PubMed while the list merged Europe PMC on top; it now reports what is actually on screen and labels the PubMed figure as the corpus size. The merged list claimed "newest first" while appending Europe PMC after PubMed, so a 2026 preprint sat below a 2004 paper — the union is now sorted by publication date, across the several date formats the two sources emit. And titles arrived carrying markup (`&lt;i&gt;Escherichia coli&lt;/i&gt;`), which is formatting, not content, and is now stripped from both sources.
- **Europe PMC was returning papers with nothing to do with the search.** Stripping PubMed's field tags left bare terms, and an unfielded Europe PMC term matches the entire document — so ANDing ordinary words like "screening" and "female" pulled in knee arthroplasty and hepatitis B under a query about AAA screening. Each term is now scoped to title and abstract, the closest equivalent of PubMed's `[tiab]`. On that query it took Europe PMC from 6,041 hits to 240, and the top results from unrelated to exactly on topic.
- **Publication lists under a population open at five with a Show more control**, rather than dropping twenty papers in and burying the next population off the screen.
- **Populations on the Demographics tab open to their own research.** Each row is now a button; clicking it lists the recent papers for that group underneath, scoped to the open topic when there is one and to the whole field when there isn't. Seeing that Indigenous peoples appear in 80 papers and having no way to read one of them was a dead end.
- **Filters that lead nowhere are disabled rather than offered.** Once a population is selected on a topic, the remaining ones are counted on top of it and any combination returning zero papers is greyed out with its count shown. `/api/research/demographics` takes the already-chosen facets (and a `mesh` term, for discovered topics) to work that out.
- **A scan in progress no longer looks like a finding.** Sixteen paced upstream counts take about twenty seconds, and the bars used to render at zero width the whole time — on a page where a zero is the entire point, that is the worst possible ambiguity. It now says it is counting, and withholds the numbers until they are real. Same treatment on the Counts scan and each topic's split.
- **The write-up carries a dated update timeline**, matching the operator dashboard: a Timeline nav that jumps to each entry, and per-topic anchors. It also records the node-graph view I want next — papers as nodes linked to their topics and populations, so the gaps between clusters are visible at a glance instead of one query at a time.
- **Laid the explorer out for phones first.** The tab row didn't wrap, so on a 390px screen Demographics was clipped and Sources was unreachable entirely — two of six tabs. Demographic rows pinned fixed-width label and count columns against a flexible bar, leaving the bar a sliver; the label and number now share a line with the bar full-width beneath. Tap targets are 44px on mobile, the topic and discovered cards stack instead of cramping, and the provenance sentence in the header is hidden below `sm` because it was pushing the first real number off the screen.

## 2026-08-07 - version 3.14.0

- **Built a research explorer for picking a vascular surgery project.** New `/research` feature aimed at the actual problem a resident has, which isn't generating ideas — it's knowing which idea is unclaimed. Around two dozen curated vascular topics, each carrying its own PubMed query in PubMed's own syntax so every number on the page traces back to a search you can paste in and verify, are scored live against the literature: zero hits reads as "No research yet", under 25 papers ever or under 10 in the last five years as "Sparse", everything else as "Active". Open a topic and it expands into the most recent papers with links; filter chips for sex, age band, race and ethnicity, and health populations (diabetes, CKD and dialysis, smokers, obesity, rural, frail) re-query scoped to that group, so a topic with 300 papers collapsing to 4 under one filter shows the hole rather than the field. A Demographics tab inverts the same data to chart coverage across every population before you've committed to a question, and a Journals tab browses recent output journal by journal for aiming the finished paper. Two sources: NCBI E-utilities and Europe PMC, merged and deduped by DOI then by normalized title, with each list naming the databases it searched. Evidence levels stay PubMed-only on purpose — one consistent denominator beats a number that shifts with whichever index answered. A fourth tab, Discovered, derives topics from the MeSH headings of the last hundred vascular papers, drops the boilerplate and anything already curated, and scores the rest the same way, so the tool isn't bounded by the gaps I happened to think of. Nothing is stored; it's live through BFF routes behind a day-long CDN cache, and an upstream outage returns an error rather than rendering every topic as "no research yet", which would be a lie in the most damaging direction. A Sources tab lists both databases with what each is for and lets Europe PMC be switched off, hides journals I don't care about, and takes custom journals by their PubMed abbreviation — saved on the device, since this is a reading preference and not data. PubMed itself can't be switched off; it carries the counts.

- **Refreshed the résumé and unified the landing header controls.** `/resume` now serves the 2026 résumé in all three formats — the PDF, the plain-text version, and the Word export all carry the current content: an Open Source section for the helika-web-sdk, commit-count metrics from the Helika work, the retitled Refmint and PeopleInsight roles, and the current project write-ups. Filenames are unchanged, so the page itself needed no edit. On the v4 landing and hub, the four header controls (search, Résumé, the theme menu, and the log-in call to action) previously mixed four different treatments and even sat at slightly different heights; they now share one pill spec — `h-9 rounded-full` on `border-border bg-surface/70` with a backdrop blur, the height pinned explicitly rather than left to derive from padding — with the Résumé pill keeping its orange accent as the single highlighted control. The menu trigger reaches the new look through an opt-in `triggerClassName` on `HeaderMenu`, so every other page keeps the standard trigger.

## 2026-08-05 - version 3.13.13

- **Wrote up the angular-paul hybrid-rendering pass.** New Thoughts page on giving each Angular route the render mode it actually needs: the SEO-critical Thoughts routes prerender to static HTML at build time via per-route `RenderMode`, with `getPrerenderParams()` enumerating every slug so each thought gets its own static page, a `SeoService` writing the head and JSON-LD `BlogPosting` on the server, and the interactive desktop shell left client-rendered. Covers the hydration bugs that surfaced once the shell really server-rendered (the clock interval, the menu bar's `ngSkipHydration`) and the build-output proof that the essay body and head tags land before any JavaScript runs. Filed under Architecture & Backend.

## 2026-08-05 - version 3.13.12

- **Broke up the next tier of oversized write-ups.** After the operator dashboard, five more `*Content.tsx` write-ups ran 1,000–2,000 lines in a single component: the landing-page, accessibility, render-perf, design-system, and calendar dev-notes. Each is now a small orchestrator plus focused section files — the chat view and the summary sections split apart, and where the chat itself was the bulk (calendar), it's broken at `Timestamp` boundaries into thread parts. Cut only at `<section>` and timestamp boundaries so every chunk is balanced and no prose changed; the rendered text is byte-identical, verified page by page, and each page carries a test (existing suites kept green, smoke/order tests added where there were none). The remaining write-ups are all comfortably readable now. The `learn/*` algorithm pages are left alone — they're interactive demos with real state, not prose.

## 2026-08-05 - version 3.13.11

- **The refactor is documented like the operator dashboard is: a hub plus per-feature updates that link both ways.** The Refactor Pass write-up is now the comprehensive record — every step's why, how, and tradeoff, the non-goals and their reasoning, and a "How it actually shipped" section covering the stacked-PR decision, characterisation-tests-before-behaviour-preserving-swaps, `satisfies` over a type assertion, and the `@paul-portfolio/*` env-drift caveat. Each feature the pass touched now carries a dated update section that links back to it: the operator dashboard (the read hooks factored through `useOperatorResource`, and this write-up split from 5,113 lines), the TCG browser (list routes on `serveTcg`, detail routes left alone), and the styling decisions page (the shared chat stylesheet relocated out of that folder). Documentation only.

## 2026-08-05 - version 3.13.10

- **Broke up the 5,113-line operator write-up.** `OperatorDashboardContent.tsx` was the biggest file in the repo — a single component holding the chat view and forty summary sections, too big to read or edit in one pass. It's now a 32-line orchestrator plus five focused files under `operator-dashboard/sections/` (the chat, the timeline+overview, the original build write-up, and the dated updates in two halves), cut only at `<section>` sibling boundaries so every chunk is balanced and no prose changed. The page's exhaustive test suite — 72 assertions on exact text, section order, and every anchor link — passes unchanged, which is the proof nothing moved. Deferred Tier 3 cleanup from the maintainability pass, done now that the chat view already uses `ChatThread`.

## 2026-08-05 - version 3.13.9

- **The TCG list routes share one SDK-serving helper.** The three list routes (`series`, `sets`, `cards`) each hand-wrote the same block — call the TCGdex SDK, turn a thrown error or a null result into a 502, strip the SDK's circular refs with `toPlain`, and forward the JSON with an identical cache header. That's now `serveTcg(errorLabel, produce)` plus a shared `TCG_CACHE_CONTROL` in a **server-only** `lib/tcg-route.ts` — kept out of `lib/tcg.ts` on purpose, since client components import that module and shouldn't pull `next/server`. The two detail routes (`sets/[setId]`, `cards/[cardId]`) keep their own 404-on-miss contract and just adopt the shared cache constant. Behavior is pinned by characterization tests written against the old routes that still pass. Sixth step of the maintainability pass; closes out the API error-handling convergence.

## 2026-08-05 - version 3.13.8

- **The NBA proxy routes share one upstream helper.** All four (`teams`, `players`, `stats`, `shots`) hand-wrote the same public GET proxy — call `portfolio_api` with a deadline, turn a transport failure into 504/502, pass a non-2xx through as `{ error }` at the same status, forward the JSON with a cache header, and 502 on a bad body. That shape is now `proxyUpstream(url, { errorLabel, cacheControl })` in `lib/upstream.ts` (beside `fetchUpstream`), and each route is a one-liner. Behavior is provably unchanged: characterization tests pinning each route's cache window and error label were written against the old code and still pass against the new. First of the API error-handling convergence (one route family per PR, mapped to the nearest existing pattern — no uber-wrapper); vitals/google/tcg follow separately.

## 2026-08-05 - version 3.13.7

- **The five operator read hooks share one factory.** `useOperatorSales`/`Stores`/`Inventory`/`Activity`/`Planogram` each hand-wrote the same React Query wrapper — fetch, throw on a bad response, `schema.parse`, expose `{ data, loading, error }` — differing only in key, URL, schema, response field, and error text. That plumbing now lives in `useOperatorResource`, and each hook is a thin adapter that keeps its exact public return shape, so no component changed. The response field is a `select` function (schema-validated, no casts) rather than a magic string, and the per-hook polling tiers stay explicit because they're intentional. Fourth step of the maintainability pass; the existing hook contract test passes unchanged.

## 2026-08-05 - version 3.13.6

- **The chat "phone" shell is one component, and its CSS moved out of the styling thought.** The iMessage-style wrapper — the three-div `flex justify-center` → `.phone` → `.chat` nest — was hand-rolled in 36 write-ups, and the stylesheet it reached into lived inside the `styling` thought's own folder while 40 other pages imported it. There's now a `ChatThread` component in `lib/threads.tsx` (next to the `Sent`/`Received`/`Timestamp` bubbles it already owned) that the 36 pages wrap their bubbles in, and the stylesheet moved to a neutral `thoughts/_shared/chat.module.css`. Net −203 lines, the render is byte-identical (same markup and classes), and a cross-cutting tweak to the chat frame is now one edit. Third step of the maintainability pass.

## 2026-08-05 - version 3.13.5

- **One leaf module owns the backend URL.** The fallback `process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001"` was re-declared in 18 files. `backendFetch.ts` already exported `API_URL`, but importing it from there would have pulled its server-only deps (`auth0`, `next/server`) into client bundles — the vitals and calendar pages, `flags-client`, `referrals`. So the constant now lives in a dependency-free `lib/apiUrl.ts` that everything imports; `backendFetch` re-exports it so server code is unaffected. Second step of the maintainability pass — fixes a latent client-bundle smell, not just the copy-paste.

## 2026-08-05 - version 3.13.4

- **Every write-up page builds its social metadata from one helper.** All 50 `thoughts/*` and 14 `learn/*` pages hand-wrote the same ~25-line `Metadata` block — the openGraph and twitter shape copy-pasted per page, ~1000 lines of duplication that made any OG-convention change a 65-file edit. There's now a `buildArticleMetadata({ title, description, path, ogType })` helper beside the existing `SITE_URL`/`OG_IMAGE` in `lib/site.ts`, and the pages call it: net −737 lines. It deliberately doesn't source the description from the hub's `THOUGHTS` registry, since that stores the shorter card `preview`, not the SEO description — coupling them would have silently changed the meta text. The `world` write-up keeps its hand-written block because its social copy intentionally differs from its meta description; the `routing` page, which had been missing og/twitter tags entirely, gains them.
- **A new "Refactor Pass" dev-notes page lays out the roadmap.** Companion to the project-review write-up, it records the whole maintainability plan — what I'm deduping against abstractions that already exist, the overfits I'm deliberately avoiding (no merging the learn/thoughts scaffolds, no splitting the giant content files yet), and the order I'm shipping in — with this metadata helper as the first landed step.

## 2026-08-05 - version 3.13.3

- **The operator-live nightly checks out portfolio_api's `main`, not `develop`.** The nightly job that runs the operator screens against a real backend pinned portfolio_api's `develop`, and a `develop → main` release merge auto-deletes that branch — so the first nightly after a backend release failed at the checkout, fetching a `develop` that no longer existed. It was the wrong target anyway: the deployed dashboard only ever talks to the deployed backend, which is `main`. Pinning `main` fixes the failure and tests against what actually ships, and `main` is release-only so it can't be auto-deleted out from under the job. Also records the case in the test-tiers write-up.

## 2026-08-04 - version 3.13.2

- **The vitals auth E2E matches public Web Vitals.** Web Vitals went public (3.5.0), but `e2e/public/auth.spec.ts` still expected `/vitals` to redirect an unauthenticated visitor to login, so it failed against current behavior. Dropped `/vitals` from the protected list (only `/calendar` and `/settings` are session-gated now, matching `protectedPaths.ts`) and added a positive test that `/vitals` stays public, so the behavior is locked in rather than merely untested.

## 2026-08-04 - version 3.13.1

- **CI runs on pull requests into any base.** The workflow only triggered on PRs into `main` or `develop`, so a stacked PR — one targeting a feature branch — got no checks at all until it retargeted develop on merge. The `pull_request` trigger is unfiltered now, so every PR gets the quality, integration and smoke tiers regardless of where it's headed; the heavy nightly tiers stay gated by event name, and `push` stays scoped to `main`/`develop`.

## 2026-08-04 - version 3.13.0

- **Fixed what a review of the live-backend work turned up.** A cross-repo parity test now pins that the app's aggregation models and portfolio_api's copies compute the same numbers — the same canonical scenarios asserted against identical expected outputs in both repos, so a formula drift fails in milliseconds instead of only in the heavy live-backend E2E. The product-performance loader passes the range id straight to the API instead of mapping it to a day count and back (lossy for any non-standard window). And the finance platform-fee's "one unit per store" assumption is now an explicit named constant rather than a bare `storeCount` multiply, since a store's hardware count isn't modelled yet.
- **Wrote the review up honestly.** The operator dev-notes page records the whole pass: the shrink report that rendered blank against the real backend (its DB seed had no completed sessions — fixed in portfolio_api), the duplicated arithmetic with no agreement test, the stacked PRs that got no CI, and the findings I deliberately left as documented tradeoffs rather than over-building for a demo.

## 2026-08-04 - version 3.12.0

- **The five fleet features now read the real backend.** The planner benchmarks, product performance, shrink report, quick-search and finance all computed their numbers in the BFF from the in-memory seed and never called the API. Their loaders now try the live `portfolio_api` endpoints first and fall back to the seed on any failure — the same live-first-with-fallback pattern every other operator read already uses. Paired with portfolio_api's `ps/operator-live-aggregations`, which adds the SQL behind them; the app degrades gracefully until that deploys, so the two can ship in either order.
- **The contract is a shared schema, parsed on arrival.** Each `fetchX` validates the API response through the exact Zod schema the feature already defines, so a drift in either repo surfaces as a caught validation error (which falls back) rather than quietly wrong numbers. The new endpoints are mocked in MSW so the route tests exercise the live path instead of silently validating the seed.
- **Write-up.** The operator dev-notes page records the two-repo change: five SQL endpoints mirroring the app's pure models so the live and seed numbers match, the fallback that makes merge order not matter, and the paired-branch CI that drives it against a real Postgres.

- **Itemized CSV export on the product performance page.** A "Download CSV" button exports the current range's per-product numbers — product, category, units, daily rate, revenue, category index — as a spreadsheet an operator can hand to a bookkeeper. Mirrors MicroMart's itemized sales export.
- **The escaping is tested, not trusted.** A small RFC-4180 `toCsv` serializer wraps any field with a comma, quote or newline in quotes and doubles the inner quotes, because the failure mode of a naive join is a comma in a product name silently shifting every column after it. Five tests pin the escaping; the download itself is a Blob and an anchor click.

## 2026-08-04 - version 3.10.0

- **An operator finance view.** New `/operator/finance` page with weekly payout history reconciled from real sales: gross revenue, transaction count, the fees, and the net that actually lands, newest week first. Reached from a "Finance" link on the fleet page. Mirrors MicroMart's Finance page (payout history + fee transparency).
- **Fees shown, not folded in.** The transaction cut (a rate plus a flat amount per sale) and the platform fee are broken out rather than baked into a single number, because an operator who can't see the fees can't tell a slow week from an expensive one. The fee model is the exact one the location planner projects with — imported from one place, so the number you're quoted and the number you're paid can't drift apart.
- **Aggregated behind one endpoint.** `GET /api/operator/finance` rolls the fleet's sales into weekly payouts in the BFF, the same coarse-rollup tradeoff as the other fleet views.

## 2026-08-04 - version 3.9.0

- **Operator quick-search.** New `/operator/search` combobox that finds anything across the fleet — stores, products and the operator tools — as you type, keyboard-first. A hand-rolled ranker puts a prefix match above a word-boundary match above any substring above a loose subsequence, so the obvious hit lands first, and it falls back to a subsequence so fast typing still finds things. Reached from a "Search" link on the fleet page. Mirrors MicroMart's "find anything, faster" global search.
- **Built to the ARIA combobox pattern.** The input owns `aria-activedescendant`, so arrow keys move the highlighted result without ever pulling focus off the field, and enter jumps you there. Selection is handed up through an `onSelect` callback, so the combobox itself carries no navigation dependency and the one place a pick becomes a route change is the page wrapper — which is also what keeps the component testable without a router.
- **One small index endpoint.** `GET /api/operator/search-index` returns the stores and the distinct fleet product names; the ranking runs on the client so it stays instant as you type. Aggregated in the BFF like the other fleet views, with the same note that a production build would expose a real search service.

## 2026-08-04 - version 3.8.0

- **A shrink and loss report, the thing operators actually ask for.** New `/operator/loss` page that reconciles what the system expected on the shelf against what a restocker physically counted, and splits the gap two ways: unexplained shrink (stock missing with no reason logged — the theft-or-miscount signal) kept apart from explained loss (removals with a reason: expired, damaged, other). Stores are ranked worst-first by the value of unexplained shrink, valued at each item's price. Reached from a "Shrink & loss" link on the fleet page.
- **Seeded the count history it needed.** The restock sessions that feed this were only ever created at runtime, so a fresh seed had nothing to reconcile and the report would have rendered empty. Added a couple of completed historical sessions per store with deterministic variance — a shortfall here, a reasoned removal there, a skipped count — so every category the report separates is exercised without the numbers drifting between server starts.
- **Coverage is part of the honesty.** A skipped count can hide shrink, so the report shows how many slots were actually counted rather than implying a clean shelf where nobody looked. Aggregated in the BFF from completed sessions, the same coarse-rollup tradeoff as the other fleet views — a production build would compute it in SQL.

## 2026-08-04 - version 3.7.0

- **A fleet product-performance view.** New `/operator/products` page ranking every product across the fleet by revenue, with its daily sales rate and an index against its own category average — so a $1 gum is judged against other snacks, not against a sandwich. Reached from a "Product performance" link on the fleet page, with a 7/30/90-day range toggle. Mirrors the "Sales by Product" work on MicroMart's own platform ("Avg Sold" and "Performance vs category").
- **Dead SKUs stay visible.** Stocked products with no sales in the window are kept in the table and flagged, rather than dropping out of a report that only lists what sold. A report you cut products from has to show you the products worth cutting, and those are exactly the rows a sold-only list hides.
- **Aggregated behind one endpoint.** `GET /api/operator/product-performance?range=` rolls the whole fleet's sales and inventory into the per-product table in the BFF, the same coarse-rollup tradeoff as the planner benchmarks — a production build would compute it in SQL next to the other fleet aggregations rather than fanning out per store.

## 2026-08-04 - version 3.6.0

- **A location planner for the operator dashboard.** New `/operator/planner` page that models a new store's revenue and payback before you commit to it: sliders for foot traffic, conversion, basket price, items per order, margin and units, with location/price/product-mix presets, and a projection that recomputes live. It mirrors the payback calculator on MicroMart's own pricing page, but built frontend-first over a pure `projectLocation` model. Reached from a "Plan a location" link on the fleet page.
- **The honest non-answer when a location never pays back.** When net profit after fees is zero or negative, the planner refuses to invent a payback number — it says the location never pays back at those numbers and shows the monthly shortfall instead. Same rule the rest of this dashboard already holds to: a fabricated figure reads as a promise. It also caps a margin over 100%, because a gross margin above total revenue isn't a real margin no matter what the source calculator allows.
- **Defaults drawn from the fleet's own sales.** New `GET /api/operator/planner/benchmarks` derives the mean basket price and items-per-order from real fleet sales, offered as a "use fleet averages" nudge on a fresh visit. It's aggregated in the BFF rather than proxied per store, since a benchmark is one coarse number and a per-store fan-out would be N calls for a single average — a production build would compute it in SQL next to the other fleet aggregations.
- **A planned location is a shareable link.** The assumptions round-trip through the URL, so you can send someone the exact scenario. A shared link keeps the sender's numbers and skips the fleet-defaults nudge.
- **Scanned MicroMart's roadmap and what operators actually ask for.** The write-up on the operator page now records the feature scan behind this: what MicroMart ships that we already had, the real gaps, and that theft/shrink reconciliation is the loudest real-world operator demand — the next feature to build.

- **Web Vitals is public now, and not auth-gated anywhere.** The dashboard shows site-wide, non-personal P75 aggregates — there was never anything account-specific in it — but it sat behind a login and got described inconsistently everywhere: the menu link only showed when signed in, and half the copy called it "protected" while the other half called it "site-wide." The proxy no longer redirects `/vitals` (that gate now lives in a small `isSessionProtectedPath` helper listing only `/settings` and `/calendar`), the page and BFF routes forward a token when the visitor has one but no longer require it, and the menu shows Web Vitals to everyone. The backend read endpoints still verify a JWT, so until that side opens up too, a signed-out visitor sees the dashboard shell with empty numbers rather than the full picture — it degrades gracefully. Updated the README, the feature copy, and the write-up to match.
- **The vitals dashboard shows the right data on first load.** The selector defaults to "Current Major," but first load was fetching all-time aggregates, so switching to a version and back to the default showed different numbers than you started with. First load now resolves to the current major, the same scope the selector claims, via a shared `resolveVitalsFilter` helper.

## 2026-08-04 - version 3.4.3

- **The v4 landing gets the settings menu back.** Every other page carries the little theme dropdown — system/light/dark plus a Settings link folded inside — but the slot machine landing never had it, and the signed-in hub had grown a bare Settings button sitting next to Log out instead. Both variants now share a `LandingActions` cluster that drops in the same `HeaderMenu` the rest of the site uses, and the standalone Settings button is gone: Settings lives only inside the menu now, where it belongs.
- **The machine fits a phone screen instead of clipping.** It was never actually zooming — the viewport is the correct `width=device-width, initial-scale=1` and the scale measures 1. It just stood taller than a short mobile viewport, so at 390×640 the caption and bottom nav fell 147px past the fold and you had to scroll to reach the links. Trimmed the top and bottom padding, the header data line, the spin button and the result caption on mobile, all restored to their desktop sizing at the `sm` breakpoint. Nothing important lands below the fold now.

## 2026-08-04 - version 3.4.2

- **Brought the operator page's testing section up to date.** It described the tiers and what each one structurally cannot see, but stopped before the two things that cost the most time since: that the mock-registration fix was partial and produced output identical to a complete one, and that every finding this week came from reading a _passing_ build rather than a failing one. Both are now recorded there alongside the tier table, with the guards that make each fail loudly.

- **Two app-wide endpoints had no mock at all.** A full CI run logged 23 unmatched calls to `/api/geo` and 19 to `/api/me`. Unmatched is not harmless: the request rejects, the component updates state after the test has finished, and React reports it as an update outside `act()`. All 30 of those warnings were the visible half of missing coverage, and I had been reading them as noise. Both endpoints now have handlers shaped like the real routes.
- **A test was reaching for a public Ethereum node on the open internet.** The wagmi config called `http()` with no argument, which falls back to the chain's default public RPC, so every run fired real `eth_call` requests at a third party. Nothing left the machine only because the request mocker rejects anything unmatched — protection by accident. It points at an explicit local URL now; a test should not depend on someone else's uptime or put traffic on their infrastructure.
- **`WeatherCanvas` asserted a canvas context it might not get.** `getContext("2d")!` twice, and under any browser without 2d support the next line throws out of a decorative effect. Both sprite builders degrade to an empty canvas instead, which the renderer already handles. The test environment now returns null there deliberately, so every run exercises that path rather than relying on jsdom to throw somewhere out of sight — and 45 lines of "Not implemented" stop burying everything else.
- **The run is clean now, which is the point.** Noise is not a category of output; it is a decision to stop reading, made once and then held. The unmatched mocks that took days to find were sitting in that same stream the whole time. Zero unmatched requests, zero `act()` warnings, zero canvas lines — so the next unexpected line is worth looking at.

## 2026-08-04 - version 3.4.1

- **Four MSW handlers had been missing since the fix that was supposed to catch them.** Reading a passing CI log showed 54 unhandled requests and 13 silent fallbacks — the same symptom as before, in the four registrations written across several lines rather than one. The earlier repair used a pattern that only saw single-line ones, so planogram, restock lines, session completion and promotions kept their bare paths and kept missing. A partial fix and a complete one produce identical test output, which is why this needed reading a green log to find rather than a red one.
- **Guards for the mistakes that kept recurring, each proven by making it fail first.** The handler registrations are now asserted against the source file, because the symptom never appears in test results. The installed `@paul-portfolio/*` versions are checked against `package.json`, with a message naming the fix — a suite run against an older build than the manifest asks for passes while proving nothing, and that happened twice. A guard nobody has watched fail is just another claim.
- **Wrote the pattern up on the tiered-testing page.** Four separate failures in a week, none of them a red build: mocks that never matched, a partial fix that looked complete, dependencies that were not the ones installed, and a browser suite reusing a dev server from another branch. Tiering is about spending test time where it pays; nothing in that idea protects you from measuring the wrong thing carefully.

## 2026-08-04 - version 3.4.0

- **Adopted the published design system: react 0.5.0, css 0.5.1, tokens 0.2.0.** This needed an explicit bump rather than an install. The dependencies were pinned with a caret on a `0.x` range, and a caret on a zero-major does not cross a minor — so the app would have sat on 0.4.4 indefinitely while appearing to track the package. Verified the published bundle actually carries the Ticker accessibility fix rather than trusting the version number.
- **Documented the fourteen components the new release added.** The bump immediately failed the gallery's integrity test, which asserts this app documents every component the package exports — eleven charts plus TiltCard, Spotlight and GradientBackground. That test does the job a changelog cannot: it makes an undocumented component a build failure rather than a gap someone notices months later. Every entry carries the accessibility guarantees read off the component itself, and every one is marked as shipping in the package but not yet adopted here, because none of them are imported by this app and claiming otherwise would be the easy lie. `chartGeometry` and `usePrefersReducedMotion` are reclassified as non-component exports, since a geometry core and a media-query hook are not renderable primitives.
- **Wrote up the Ticker fix and the adoption on the design system page.** Including where the bug was found: not in the library, which carried a comment asserting the opposite, and not in its own test suite — but in an accessibility scan on a page in this app that happened to render it.

## 2026-08-03 - version 3.3.0

- **A dev-notes write-up on the framework-agnostic charts.** New `/thoughts/design-system-charts` page documenting the work that generalized this app's recharts and unovis charts into pure-SVG primitives — Sparkline, BarChart, and DonutChart computed from one dependency-free geometry core, so React and Angular render identical output with no charting runtime in the published packages. Covers the shared-geometry approach, mirroring the test suite in both packages to stop the copies drifting, the token-driven `--paul-chart-1..6` palette, and the `role="img"` accessibility contract every chart holds to. Registered under Design & UI in the thoughts index, with a matching test.
- **Stopped the page describing shipped work as deferred.** It was written before the follow-up landed and still said the Angular package had no TestBed infrastructure — which had been true, and no longer was. The original paragraph stays as written rather than being edited into looking prescient; a new section records what landed and what the deferred tests had been hiding: the Angular package was built with plain `tsc`, so it published raw decorators with no compiled component definitions and every consumer binding a signal input got nothing back, silently, for as long as the package had existed.

## 2026-08-03 - version 3.2.0

- **The design system write-up now covers the charts, and the three bugs that were older than the charts.** Adding eleven chart forms to `@paul-portfolio` meant writing the Angular package's first render tests, and the first probe failed: the template rendered and `setInput` did nothing. The package was built with plain `tsc`, so what it published was raw decorators with no compiled component definitions, and every component in it uses signal `input()`, which needs the compiler. Any consumer binding an input got nothing back, silently, for as long as the package had existed. Nothing caught it because every test imported source files and nothing consumed the build. The page records that, plus the two others the work turned up: a chart palette whose first two series were 1.3 apart under deuteranopia (12 for normal vision, against a floor of 15), and a CSS package with 21 test files, a vitest config, and no `test` script, so 139 assertions had never run once.
- **Also written down: the encoding decisions that needed an argument rather than an API.** The pareto chart has one y axis, because two scales have an arbitrary alignment and invent a relationship the data does not contain. Funnel stages and heatmap cells use a sequential ramp, because identity colours on ordered data spend the only free channel on information the chart already shows. The word cloud ships with its own objection in its doc comment, since glyph area is not a comparable encoding. And reduced motion means removing the rotation, not slowing it: the spinner had been answering `prefers-reduced-motion` by going from 0.6s to 1.5s, which is the same motion for longer.
- **Eight new takeaways on the page**, the load-bearing one being: test the artifact you publish, not the source you wrote. A green suite that imports source files says nothing about what consumers install.

## 2026-08-03 - version 3.1.1

- **Fixed the operator timeline's dates, which had drifted off their entries.** Each new update was inserted into the previous row's list item, so every title sat against the wrong date and the newest entry was stamped with a day that had not happened yet. Two tests now pin it: every row's date must match the date encoded in the anchor it links to, and the list must stay newest-first. The kind of thing worth a test precisely because it is invisible until someone reads it and quietly stops trusting the rest of the page.
- **Said what the page's two halves are, before they start.** The write-up runs original build notes first and dated updates after, newest first, but the handoff line claimed "newest first" about content that opens with the oldest thing on the page. There is now a short intro immediately above it saying which part is which.

- **A whole file of route tests was asserting against the seed, not the API.** Reading a green CI log turned up 93 unhandled requests and 46 silent fallbacks. The MSW handlers were registered on bare paths, which resolve against the jsdom origin on port 3000, while the BFF calls the API on 3001 — so nothing matched. `onUnhandledRequest` is set to `"error"` and MSW did refuse the request, which should have been the end of it. But the BFF catches a failed call and falls back to seeded data by design, so it swallowed the refusal and returned a plausible answer. A test named "returns a list of stores that pass schema validation" was validating the seed, 40 times in one file, and the only evidence was warnings in a passing log. Handlers are now registered against both bases, since component tests fetch the Next route relatively and the BFF calls the API absolutely. Both suites now run with zero unhandled requests and zero fallbacks.
- **Those tests now fail if they fall back.** The mismatch is fixed, but nothing stopped it recurring, and it had already proved it could hide for as long as nobody read a green log. The route tests throw if the fallback warning fires; the handful that are deliberately about degradation opt in by name. Trusting the wiring is what let this sit there in the first place.

- **A loading placeholder carried `aria-label` on a bare `span`.** Mine, added with the honest-loading-states work. A span has no role, so there is nothing for the label to name and ARIA prohibits it — serious impact. The repo already had the right pattern one file away in `Bone.tsx`: hide the shape with `aria-hidden` and put the words in an `sr-only` element. It survived because the route-level scan on `/operator` had been timing out rather than running.
- **Accessibility scans now pin the theme before anything renders.** Once the scan actually ran it went intermittently red on whichever route lost a race, and the shape of the failure was the tell: every muted and foreground element failing contrast at once. If the foreground token really failed, the app would be unreadable rather than slightly off. Every colour comes from a custom property and which set is live depends on a runtime preference, so an unpinned scan sometimes measured muted text against the other theme's surface. It now pins the theme the same way the screenshot workflow does, waits for the tokens to resolve, and lets animations settle — three waits, all facts about the page rather than about a third party. Four consecutive clean runs where one in three had been failing.
- **Fixed upstream: an `aria-hidden` marquee clone that still held focusable buttons.** It lives in the shared component library rather than here, so the fix went there — the clone is now marked `inert` declaratively instead of having its focusables stripped by an effect after render, which is what left the gap. The Angular port of the same component carried the identical bug and was still in review, so that copy got fixed before it ever shipped. Reaching this app needs `@paul-portfolio/react` ≥ 0.5.1 published and picked up.

- **The offline seed still stamped every store with the same four alerts.** The API was fixed for this a release ago; its copy in this app was not, and that copy is what serves the demo whenever the backend is asleep — so it is the one most people actually see. "Turkey Club Sandwich out of stock" appeared on stores holding eight of them, and a store reading 3°C warned it had reached 8.2°C. Alerts are now derived from the store's own inventory and temperature, exactly as the API derives them. Four tests assert an alert can never contradict the row beneath it, checked across every seeded store.
- **Store names were clipped off the left edge of the inventory chart.** The y-axis was 110px and the labels were wider, so Recharts drew them past the chart's own edge and the container cut the first characters off — "Break Room Cooler" rendered as "3reak Room Cooler", which reads as a typo rather than a layout bug. The axis now drops the location suffix, since every row is already one store and the fixture name earns more than the building does, and truncates anything still too long. The full name stays in the tooltip and the chart's aria-label.

## 2026-08-03 - version 3.1.0

- **Wrote the findings into the pages that own them, not just the operator one.** The accessibility write-up now records the scan that had silently stopped running, why `document.fonts.ready` matters to a contrast rule, and the real violations that were shipping behind the timeout. The tiered-testing write-up gains a section on what tiering does not protect you from — a tier can be green for reasons unrelated to what it checks, and a tier can quietly stop running, and neither is a cost-or-cadence problem. The API overhaul write-up gains the timeout contract and the point underneath it: graceful degradation assumes a definite answer, so a dependency that neither succeeds nor fails gives the fallback nothing to trigger on, and the interface ends up presenting "still waiting" as "nothing here".

- **Every BFF route now calls the API with a deadline.** `stats.nba.com` stopped answering for the deployed API, so `/api/nba/teams` took 71 seconds to return a 500 while `/api/health` answered in 0.1s. The API was fine; its upstream was not. But the route in front of it called `fetch()` with no timeout, so it waited the whole time, React Query never rejected, and the page's existing error branch never ran. A survey found 47 unbounded call sites across 31 routes — `nba`, `calendar`, `google`, `graphql`, `vitals`, `walls`. Exactly one route already got this right, `/api/geo`, so its `AbortSignal.timeout(8_000)` became `src/lib/upstream.ts` and everything now uses it. Reusing a number that has survived production beat inventing one.
- **A timeout is now a 504, not a 502.** Unreachable and slow are different operational facts and only one is worth paging about. A non-2xx upstream still passes straight through, because a real 404 from the API is information and rewriting it as a transport failure discards the only thing the upstream actually said.
- **Loading a list no longer looks like an empty list.** What a visitor saw on Court Vision was not an error or a spinner: a Team dropdown reading "Select a team…" with nothing in it, for 71 seconds. Indistinguishable from a league with no teams. That is the same failure the operator dashboard was just fixed for — absence rendered as a normal empty state — sitting in a different feature. Both fantasy pages now say "Loading teams…" and disable the control while the request is in flight.
- **Two real accessibility violations that a timeout had been hiding.** The a11y suite waited on `networkidle`, which is a promise about someone else's infrastructure rather than about the page — when the third party stalled, two routes went red with nothing wrong in the diff, and a check that fails for unrelated reasons gets ignored. Waiting for the page's own `load`, its `main` landmark and `document.fonts.ready` instead. That made axe actually run on two routes it had only ever timed out on, which surfaced genuine serious-impact contrast failures: `text-white/40` on the particles lab and a translucent amber banner on Court Vision. Both fixed, the second by adopting the light/dark warning pair the rest of the app already uses.

## 2026-08-03 - version 3.0.0

- **The nightly public E2E run was pointing a write flow at production.** Opening the release PR made the heavy tiers run for the first time, and the restock specs failed with my own error text: `401. OPERATOR_SERVICE_TOKEN is likely unset here or different from the one portfolio_api expects`. The code was right — a rejected write is a misconfiguration, not an outage, so it refused to fall back and fake success. The job was wrong. It runs against the deployed API, and those specs drive restock writes, so the obvious fix of handing CI the secret would have turned a red build into scheduled write traffic against the real database. The only reason it had never written a real row is that the auth it lacked also happened to stop it, which is luck standing in for a decision. They are tagged `@operator-write` and excluded from that job; the live-backend tier already covers them against its own disposable Postgres.

- **Release runs now validate against the API's `main`, not its `develop`.** The live-backend tier always checked out portfolio_api's develop. On a release PR that is the wrong target: it would pass against unreleased backend code and say nothing about whether the version actually deployed can serve the release — a green check for reasons unrelated to what it claims to verify. Harmless the day I found it, since both branches were identical, which is exactly when to fix it rather than after it has quietly passed a release it should have failed. Also fixed the branch-pairing lookup to read `head_ref` on pull requests; `ref_name` is the merge ref there, so it could never have matched a real branch name.

- **The pre-release CI gate was skipping releases.** Both heavy tiers — the full E2E/accessibility run and the new live-backend operator run — were conditioned on `schedule` or `workflow_dispatch` only. A develop→main PR is neither, so the job literally named "nightly / pre-release" sat out the one PR that is actually a release. Found by opening this release PR and watching them skip. They now also run on any pull request into `main`; releases are rare, so the minutes are cheap, and the alternative was a gate that protected everything except the merge it was named for.

- **Wrote up how the operator feature is actually tested, as its own section.** Almost every bug in this feature was caught by a different tier than you would expect, and two were caught by no tier at all — they only surfaced when a process tried to start. So the section leads with what each layer is structurally incapable of seeing rather than what it covers: a component test cannot see a seam between components, a mocked repository will happily return rows for SQL Postgres rejects, and nothing written in JavaScript notices that the server did not boot. It also records the two pieces of cross-repo friction (the repos pin different pnpm majors; the E2E credential loader checked truthiness rather than presence) and the one gap left open on purpose — CI only triggers on PRs into `main`/`develop`, so a stack of eight PRs targeting each other ran no CI automatically. Widening it is a spending decision, not a correctness one, which is why it is written down rather than quietly changed.

**Major, and here is why.** The version number is not about a breaking API — it is that this release and the four before it turned the operator dashboard from something that ran on its own seeded data into something that needs a backend configured to be correct. Deploying this without `OPERATOR_SERVICE_TOKEN` set on both sides, and without portfolio_api 4.0.0 and its migrations applied, gets you a dashboard that looks fine and quietly does less than it says. A patch bump would understate what an operator has to do to ship it, and the whole point of the last week's work was to stop understating things.

- **A pseudonymous visitor id, so fairness limiting and the audit trail have something to key on.** The shared service token answers _can this caller write at all_; it never answered _which visitor is this_, so every operator request reached the API from this server and rate limits saw one caller for the entire internet — one person in a loop could have started returning 429s to everybody. This app already minted a stable, opaque, httpOnly `visitor_id` cookie in the proxy for server-side flag rollouts, so the operator routes now forward that to the API alongside the service token rather than inventing a second one. Nothing about the person goes into it: no fingerprint, no IP hash, just a random value the server issues and the server reads. Limits are now per visitor, and a restock records `anonymous:v_…` instead of the same hardcoded `operator@smartstore.example` for everyone.
- **Caught a server-crashing bug by finally running the E2E specs.** I first built this as a new `src/middleware.ts`. This app is on Next 16, which renamed that convention to `proxy` — and it already had a `src/proxy.ts`, which already minted a visitor cookie. Having both files is a boot-time fatal: the dev server threw `Both middleware file and proxy file are detected` and served 404 for every route. Unit tests, integration tests, typecheck, lint and dead-export checks were all green, because not one of them starts Next. It took the first real browser request to find it. The fix deleted my file and reused the existing cookie, which is the better design anyway — one browser, one id, one lifetime to keep in step.
- **The restock E2E specs were only ever testing the seed, even with the backend up.** They navigated to the hardcoded seed id `store-002`. With portfolio_api running, the real fleet comes back as UUIDs, the API 404s for `store-002`, and the BFF quietly falls back to the seed — so the specs passed identically whether or not the backend worked, which makes them useless for catching an integration regression. That is the same blind spot that let a missing `/stores/:id/sales` endpoint sit unnoticed: the fallback that keeps the demo alive also hides whether the real path works. Switching them to read a store id off the fleet page turned CI red, and the test was right: the deployed API is on an older release with no restock-session routes and no migrations 016-018, so the flow genuinely could not open a session. But that is not this tier's question. These specs exist to catch the seam between `InventoryTab` and `RestockFlow` — the bug where "Start restock" led to another "Start restock" — and pinning a UI-composition test to a separately-deployed service means the suite reports someone else's deploy state and changes colour for reasons unrelated to the change under review. So the seed is now the default deliberately and visibly rather than by accident, with `OPERATOR_E2E_LIVE=1` switching to fleet discovery to drive whatever is really serving. Both verified: six real restock sessions through Postgres in live mode, and the seed path as the default.
- **Added a CI tier that runs the operator flow against a real backend.** Pinning the specs to the seed was right for a UI-composition tier, but on its own it documents the blind spot rather than closing it — nothing would have run live mode, so an integration regression still had nowhere to fail. There is now a job that stands up Postgres, builds portfolio_api from source, applies the migrations, seeds the operator tables, points the BFF at it and drives the restock flow end to end. It checks out a portfolio_api branch of the same name when one exists, so a frontend change that needs a backend change is tested as the pair it actually is rather than against an older API. Live mode also asserts the fleet handed it a UUID: if the API failed to come up, the BFF would fall back, serve seed ids, and every assertion would still pass — a green run proving nothing, which is the exact failure this tier exists to prevent. It now names the seed id it got instead and fails.
- **Sign-in is wired but optional, and the demo still needs no account.** A signed-in caller is attributed properly, an anonymous one carries on. What this deliberately does not claim to solve: the visitor id is self-asserted, so clearing the cookie gets you a fresh budget — that is fine, because the service token already decides who reaches these endpoints at all, and a fairness limit only has to tell honest visitors apart. And you cannot have both no login and trustworthy attribution for the same action. That is definitional, not a gap I plan to close. Real attribution for people who identify themselves, honest labelling for people who do not, and no pretending the second is the first.

## 2026-08-02 - version 2.23.0

- **Stopped rendering "we don't know" as zero.** Every store card read 0% inventory while nothing errored on screen, because three layers each quietly chose to keep going: the fleet summary request failed and the fallback said nothing, the response was cast rather than parsed, and a store with no summary rendered `?? 0`. Individually defensible, together a confident dashboard full of zeroes. An operator who sees an empty Tax tab concludes the store made no sales and acts on it — the failure mode of a silent error is misplaced confidence, not confusion. The interface now separates three states it had collapsed into one: loading shows a pulsing placeholder, absent shows an em dash, and only a real measurement shows a number. A test asserts the word "null" never reaches the screen, because it briefly did.
- **A failed load now says so and offers a way out.** When the API is unreachable and the seeded demo data has nothing for that store, the route answers 503 rather than 200 with an empty array, since an empty list from a failed request is a lie with a plausible shape. The tab states plainly that this is an error and not an empty store, reassures that nothing was changed, and offers a retry plus a contact link. That last part is not boilerplate: anyone can use this without an account, so nobody has a support channel by default, and without one their only options are to believe the zero or close the tab.
- **Every read fallback now logs.** Falling back to seed data was silent, which is how a failing summary turned into 0% everywhere with nothing in any log to explain it.
- **Parsed the two responses that were being cast.** `fleet-summary` and the activity feed both crossed a service boundary with a TypeScript assertion and no runtime check, while their Zod schemas sat unused in the same codebase.
- **Charts drawn by hand now have hover values.** You could see one month was taller than another and never learn by how much, which makes a chart decorative rather than useful. The chart-library ones already had tooltips, so the hand-rolled half was quietly worse for no reason anyone had chosen. Deliberately not focusable: every bar as a tab stop would add seven to twelve per chart and buys nothing for screen-reader users, who already get a list of the same values beside each chart.

## 2026-08-02 - version 2.22.0

- **Operator writes now carry a shared secret so the API can tell the dashboard apart from curl.** Reads stay open because the demo has to work without a login, and user auth on the writes would have been the wrong tool: it would 401 every restock from the demo and the BFF would fall back to its in-memory seed, which is the fiction the last releases removed. The BFF sends `x-operator-token` on every write, server-side only and never `NEXT_PUBLIC_`, so the browser never sees it and a visitor is unaffected while a direct caller gets a 401. Needs portfolio_api 3.9.0 and a matching `OPERATOR_SERVICE_TOKEN`; leave it unset locally and the API skips the check. The write-up is honest about what this does not solve: it authenticates a service rather than a person, so the restock audit trail's actor is still the same string for everybody, per-user rate limiting is still impossible, anyone holding the secret has full write access, and setting it on the API but not here would present as a baffling partial outage.
- **A rejected write is now treated as a misconfiguration, not an outage.** The BFF caught a 401 in the same handler it uses for "the API is asleep" and fell through to the seed, so a missing or mismatched `OPERATOR_SERVICE_TOKEN` would have made writes look like they succeeded while persisting nothing. That is the exact fiction the last releases removed, rebuilt inside the code meant to protect it. An unreachable API still falls back, because that is expected and the fallback is the point. A 401 or 403 is rethrown with a message naming the variable to check, so the write fails visibly. A silent success is worse than an error.
- **Fixed operator writes failing with a 500 after a hot reload or branch switch.** The seeded demo data lives on `globalThis` so every route handler in one dev server shares a copy, and `getDataStore` only checked whether that object existed, not whether it had the collections the current code expects. A store created before `restockSessions` or `promotions` existed kept coming back without them, so the restock button returned 500 with "cannot read properties of undefined" while reads carried on working, which is a confusing way to discover the cache is a version behind. It now validates the shape and reseeds when a collection is missing. Tests cover the seed helper, the BFF path the failing button actually took, and that a healthy store is not needlessly reseeded.
- **Restructured the operator write-up so it opens with where things ended up.** It went timeline, then straight into the story of the original build, which meant anyone landing on it had to read the whole history to find out what the thing currently does. Now it is timeline, then a "How it works today" overview covering the two screens, the seven store tabs, where the data actually lives, the polling tiers, the three features worth looking at and who can use it, then a line handing off to everything below as the reasoning and the mistakes. A test pins that ordering, since it is the sort of thing that quietly drifts as sections get appended.
- **Fixed a store's shelf showing the same product several times.** The seed picked a random product per slot, so a six-slot store routinely stocked the same sandwich three times and the pricing table read like a bug. It walks the product list in order now and only repeats once it runs out.
- **Wrote the BFF fallback tests I had planned three times and never written.** The BFF prefers the live API and drops to the in-memory seed when it is unreachable, which is what keeps the demo working when the backend is asleep. The tests drive whole features through the fallback (a full restock session, scheduling and measuring a promotion) rather than asserting a try/catch exists, because what is worth pinning is that the seed satisfies the same contract the API does.

## 2026-08-02 - version 2.21.0

- **Promotions report back now, closing the loop the calculator opened.** The measurement endpoint shipped in portfolio_api 3.8.0 with nothing calling it, so the "measures itself" claim was true of the API and not of the product. Each promotion that has actually started now has a Results control, and opening it fetches the comparison for that one promotion rather than firing a query for every promotion a store has ever run. The readout shows before and during **side by side** rather than only the delta, because a lone "up 60%" invites you to read a cause into it, whereas two columns and a labelled change make it obvious you are looking at two periods. The range actually measured is named underneath in the store's timezone, since anything over 180 days is clamped to its most recent stretch. Where there is no baseline the cell reads "no baseline" instead of a percentage, because dividing by zero politely is still making something up. Writing the tests turned up a real bug: the API gained `measuredFrom`/`measuredTo` with the clamp and the client schema never did, and since Zod strips unknown keys silently the fields arrived and were discarded, so the component threw `Invalid time value` on an undefined date. Silent stripping is what you want from a parser at a trust boundary right up until the thing being dropped is something you added yourself. New `PromotionPerformance` component, `comparePerformance` and `measurementWindow` mirrored client-side for the seed fallback and covered by the cross-repo parity vectors, plus a BFF route. 11 new tests, 1808 pass across both test projects.

- **Fixed a cache key that silently ignored the timezone.** `queryKeys.operator.salesAnalytics` took a `timeZone` argument and never put it in the key, so every zone shared one cache entry and switching zones would serve the previous zone's buckets. Introduced earlier in this stack and caught by lint flagging the unused parameter, which is a good argument for treating unused-argument warnings as real. Fixed here rather than by rebasing the stack.
- **Promotions now read through TanStack Query** like every other operator surface, instead of a bespoke fetch inside an effect. Refetching after a write is one invalidate, and there is no second copy of loading state to keep in step.
- **`RestockFlow` derives its drafts instead of syncing them.** The full draft set is computed from inventory overlaid with only the slots actually edited, so arriving inventory can never clobber an in-progress edit, and two `useEffect` calls that existed purely to keep state in step are gone. The resume check reads localStorage in a lazy initialiser rather than an effect.
- Removed a leftover `MS_PER_DAY` and a dead `RemovalReason` export.

Needs portfolio_api 3.8.1.

## 2026-08-02 - version 2.20.1

- **Wrote up the pre-merge review of the operator work, including a claim of my own that turned out to be wrong.** Before merging the three stacked operator features I went back over them, and the most useful thing that came out of it was discovering that the timezone PR's "it degrades gracefully if the migration hasn't run" was false. Drizzle emits an explicit column list rather than `select *`, so before migration 016 Postgres raises 42703 and every store read 500s, taking the fleet list, the store detail page and everything that looks a store up on the way to doing something else. The province fallback never runs because the query never returns a row for it to run on. The fix is to run the additive migrations before merging rather than after, since the deployed version doesn't select the column or know the new tables exist, so the schema can sit ahead of the code with nothing noticing. The write-up also covers why the operator write endpoints deliberately did **not** get `checkJwt`: the operator client sends no token, so auth would 401 every restock from the public demo, the BFF would fall back to its in-memory seed, and the dashboard would look like it worked while persisting nothing, which is the exact fiction the previous three releases removed. Rate limiting is what actually bounds that exposure, and the write-up covers getting that wrong too: I copied the feature-flags module's limits without thinking about where the traffic comes from. Flags requests arrive per visitor; operator requests all reach the API server-side from this app's BFF, sharing a handful of egress IPs, so a 120/min ceiling would have started refusing real users at about fifteen concurrent tabs while doing nothing about distributed abuse. Fixed in portfolio_api 3.8.1 with much higher limits and `trust proxy`, alongside a 180-day clamp on the promotion performance window and the operator module's first OpenAPI registrations. Docs and tests only here, no behaviour change. Needs portfolio_api 3.8.1.

## 2026-08-02 - version 2.20.0

- **The Pricing calculator can now schedule a promotion and report back on it.** The tab modelled a discount but persisted nothing, so it could predict and never be wrong out loud — you couldn't run the promotion, and you certainly couldn't find out afterwards whether the prediction held. A new `PromotionsPanel` below the calculator schedules a discount on one product or the whole store, with the currently modelled percent and product pre-filled so "model it, then run it" is two clicks. Live promotions list with a status **derived from the window and the clock rather than trusted from the payload**, so a tab left open overnight can't keep calling a finished promotion active — that's a test. Nothing mutates `inventory.price`: the discount applies at read time so the list price survives, which is the number every margin calculation needs. Overlapping promotions resolve to the deepest rather than stacking, which is predictable and favours the customer at the fridge. Ending a promotion closes it rather than deleting it. The schedule form names the store's timezone via `TimeZoneNote`, because a promotion that starts "at midnight" has to say whose — the reason the timezone work had to land first. Performance is reported as a before-and-after against the equal-length period before the promotion, and the UI says in words that this is a comparison and **not** proof the promotion caused the change; seasonality and a warm fridge move the same number. Scheduling finally writes the `price-update` activity type, which has had a label, colour and icon since the beginning and had never once been created. **Also pays off a debt**: the timezone and restock features both shipped deliberately duplicated helpers with the parity test recorded as missing in their recaps — `promotions.test.ts` now runs the API's own vectors through the client copies, so an unmirrored change fails the build. 24 new tests, 1790 pass. Needs portfolio_api 3.8.0.

## 2026-08-02 - version 2.19.0

- **Restocking is a real slot-by-slot workflow instead of one button.** Micromart's most documented workflow is restocking, done on a phone in front of the fridge: tap a slot, see the expected count, optionally confirm a physical count, add and remove with a required reason, review, complete. Mine set every slot to capacity and logged "Restocked N item(s) to full capacity" — a fiction that couldn't express six yogurts binned because they expired or a sensor reading eight where the shelf held five, which is exactly where an operator's margin goes. The new `RestockFlow` walks slot list → slot counter → review, mobile-first with 44px targets, stepper buttons rather than number inputs, and the running result in an `aria-live` region so it can be confirmed without looking away from the shelf. Removals require a reason (expired/damaged/other) as a real radiogroup that becomes required the moment anything is removed. Skipping a count is explicitly supported and recorded as _not counted_, so a spot-checked shelf reads differently from an unchecked one. Drafts are local and a line is pushed on slot-save rather than on every tap — per-keystroke writes over a bad connection is the obvious wrong design — and an in-progress session id is parked in localStorage so a reload resumes rather than losing twenty slots of counting. Nothing touches stock until Complete; the server 409s a second completion, so the client needs no idempotency key. New `operator-restock.ts` mirrors the API's arithmetic (`clamp(counted ?? expected + added - removed, 0, capacity)`), with the seed fallback growing session state so the flow works end to end with the backend down. Two component tests failed first run and both were real bugs: a skip-count toggle that relabelled itself as it flipped, and "not counted" appearing twice in two different meanings. 29 new tests, 1762 pass. Needs portfolio_api 3.7.0.

## 2026-08-02 - version 2.18.0

- **Operator charts now bucket days in the store's timezone instead of UTC.** Reading Micromart's changelog against this dashboard, I went looking for a missing feature and found a bug instead: every bucket boundary in the stack was UTC. `buildPeriods` floored with `Date.UTC`, `alertsByDay` divided epoch milliseconds by 86.4e6, and the API truncated with a bare `date_trunc(granularity, occurred_at)`. For a Toronto store that put the day boundary at 8pm the previous evening and for Vancouver at 5pm, so the busiest part of an operator's afternoon was filed under tomorrow. It stayed invisible because the seed data is spread evenly and every store was treated identically. A store's day now belongs to the store — an operator checking a Vancouver fridge from Toronto still sees Vancouver's days — so the zone comes from the store DTO (`useOperatorStore`, already in cache, no extra request) rather than the browser. New `operator-timezone.ts` does the wall-clock math with `Intl.DateTimeFormat.formatToParts` and no date library: the runtime already carries tzdata, and Luxon or date-fns-tz would ship 20–60kB of a second copy. Formatters are cached per zone, but the real win is structural — `dayBoundaries` resolves the 8 local-midnight boundaries once and places every sale with integer comparisons, so eighteen months of history costs 8 zone resolutions rather than tens of thousands. The fleet chart can't be every store's local day at once (BC through ON), so it buckets in one zone and `TimeZoneNote` names it; bucketing per-store and summing would make the windows overlap and the bar heights quietly meaningless. `timezone` is optional on `storeSchema` and every helper defaults to UTC, so this renders correctly against an API that hasn't shipped the field yet. 25 new tests including the 23-hour spring-forward and 25-hour fall-back days and Newfoundland's half-hour offset. Needs portfolio_api 3.6.0 for the server-side half.

## 2026-08-02 - version 2.17.0

- **A Pricing & Promotions tab on the store detail page, with a profit calculator.** Scanning what the commercial smart-store platforms give operators, the one whole section mine was missing was products and pricing — manage what you sell and how you price it, run a discount across the shelf, and a profit calculator for what a promotion does to the numbers. The new tab (between Sales and Tax) lets an operator model a per-product or store-wide discount and see the immediate weekly tradeoff: projected revenue and profit at list vs with the promos, the delta, tax-included price per product, and how many items are on promo at what average discount. Because inventory carries a sale price but no cost, the profit side runs off an assumed gross-margin the operator plugs in (30/40/50/60%) — cost of goods is derived from it, so the tab can show projected weekly profit per product and flag anything a steep clearance discount pushes below cost. It's a calculator, not a price editor — deliberately derived client-side from the sales and list prices already in cache (the same derive-not-store call as the Tax tab), so there's no second price ledger to drift and no write round-trip. New pure `operator-pricing.ts` helpers (`promoPrice`, `weeklyUnitsFor`, `summarizePricing`, `unitCost`, `buildProfitTable`, `summarizeProfit`) carry the math; tax-included price reuses `computeTax`. The revenue and profit projections assume weekly volume holds at the new price and say so, rather than inventing an elasticity model. Discount and margin controls are accessible buttons with `aria-pressed` and readable labels, and the breakdown is a proper table.

## 2026-08-02 - version 2.16.0

- **Alert history and analytics on the store's Alerts tab.** Dismissed alerts don't vanish anymore — the tab now has an overview (active vs resolved, a severity split, the most common categories, and a 7-day "alerts raised" trend) and an Active / Resolved toggle so an operator can look back at what was dismissed. Resolved rows are read-only and marked resolved. It's all derived client-side from the alerts the backend already returns (it keeps every alert, active or not), via new pure `summarizeAlerts` and `alertsByDay` helpers, so there's no extra request.
- **A heads-up note on the operator dashboard.** Now that the demo runs on a real database that re-seeds on a schedule, the dashboard says so up front — your changes (a dismissed alert, a rearranged planogram) are saved for real but reset periodically to keep the demo fresh, so the periodic reset isn't a surprise.

## 2026-08-01 - version 2.15.0

- **The operator dashboard is real now — it reads and writes the portfolio_api database instead of an in-memory store.** Every operator route (`/api/operator/*`) is now a thin BFF over the live operator service: stores, store detail, inventory, alerts, activity, sales, planogram, fleet-summary, sales-analytics, plus the restock, dismiss, and planogram writes. New `operator-client.ts` makes the validated HTTP calls (reusing the same Zod schemas the UI uses, so a drifting API is a clear error, not bad state), and `operator-bff.ts` prefers the API but falls back to the in-memory seed when the backend is unreachable — so the demo keeps working and looks identical whether or not portfolio_api is running. Same pattern as the flags console. The fleet-summary and sales-analytics endpoints now hit the DB-backed aggregations (one grouped query each) rather than looping the seed. One contract nudge: list reads for an unknown store now return `200` with an empty list instead of `404`, matching the backend. No visual change — this is a data-source swap.
- **Fixed the "Acknowledge All" quick action reading "No Alerts" while a critical alert was still showing.** Bulk-acknowledge only ever applied to non-critical alerts (critical ones must be dismissed individually), so once the warnings and info were cleared the button fell back to a "No Alerts" label even though a critical alert remained active. It now reads "Critical only" in that state — disabled, but honest about what's left — and only says "No Alerts" when nothing is active.

## 2026-07-31 - version 2.14.1

- **Fixed the operator page hydration error.** The Fleet Analytics section seeded its collapsed state straight from `localStorage` in the initial `useState`, so the server rendered it collapsed (no `localStorage`) while the client rendered it expanded for anyone who had opened it — a server/client mismatch that failed hydration (`aria-expanded` differed). It now reads the preference through `useSyncExternalStore` with a fixed collapsed server snapshot, so the hydrated HTML always matches and the stored preference is applied cleanly on the client.
- **The Sales tab range toggle now filters the whole tab, not just the chart.** Day/Week/Month/Year only re-bucketed the trend; the summary, top sellers, and recent list still counted every sale. A new `filterSalesForRange` scopes all of them to the selected window, so switching the range changes the top sellers and totals too — matching how the fleet analytics already behaves.

## 2026-07-31 - version 2.14.0

- **The planogram has real boxes now — move a product into an empty spot, not just swap two full ones.** The shelves used to be a dense list of occupied slots, so "rearranging" could only reorder products that were already placed; there was nowhere empty to put anything. Now each shelf has a fixed set of boxes, seeded with the store's products plus a spare empty shelf, and a product can be dropped (or arrow-moved) into any empty box — the box it came from is left empty, and if the target already holds something the two swap. A planogram box is now `{ itemId, sensorMatch }` where a null `itemId` means empty; the pure `moveToBox` handles place/vacate/swap and `assemblePlanogram` renders the empty boxes as labelled drop targets. `PATCH /api/operator/stores/[id]/planogram` now takes the new box layout the client computed, still optimistic and still persisted. Re-syncing a drifted sensor is unchanged.

## 2026-07-31 - version 2.13.0

- **Sales analytics: pick a range, per store and across the whole fleet.** The Sales tab's revenue trend gained a Day / Week / Month / Year toggle, so the operator can see the last 7 days, 8 weeks, 12 months, or 5 years of a store's revenue. And the fleet dashboard gained a "Fleet sales" section that rolls every store's sales into the same time buckets, ranks stores by revenue, and totals fleet-wide revenue — with its own range toggle. The bucketing (`salesByPeriod`) and the fleet rollup (`aggregateFleetSales`) are pure functions, unit-tested across all four granularities, and the fleet view aggregates server-side behind `GET /api/operator/sales-analytics?granularity=…` so the dashboard makes one request no matter how many stores there are. The demo sales seed now spreads roughly 18 months of history per store so every range has something to show.

## 2026-07-31 - version 2.12.0

- **The planogram is interactive now — rearrange slots and clear sensor mismatches.** The shelf layout used to be read-only. Now the operator can move a product to a different slot (drag it onto another slot, or use the arrow controls on each slot) and re-sync a slot whose sensor reading has drifted off the expected placement. Both actions apply optimistically and persist server-side, so a rearrange or a re-sync survives the 60-second poll instead of snapping back. The layout gets its own persisted store (an ordered list of slots, each with a sensor flag) behind `GET`/`PATCH /api/operator/stores/[storeId]/planogram`, a `useOperatorPlanogram` query, and reorder/re-sync mutations that mirror the existing optimistic-update pattern. Rearranging is keyboard-operable through the arrow buttons; drag-and-drop is a mouse enhancement on top. The pure `moveSlot` and `assemblePlanogram` helpers do the reordering and the join-with-inventory, so the logic is unit-tested without a component.

## 2026-07-31 - version 2.11.0

- **The operator store detail can now run the store as a business, not just watch its health.** Three additions to the per-store tabs, all on top of the existing in-memory demo data. **Store arrangement**: the planogram addresses every slot (`A1`, `B3`, …) so it's obvious which product sits where, and a "refill run" panel lists exactly what needs restocking and in which slot, most-empty first — the operator's walk-the-aisles checklist. **Sales history**: a new Sales tab with revenue / units / transactions / average-sale totals, a 7-day revenue trend, top sellers, and a recent-sales feed, served from a seeded sales store behind `GET /api/operator/stores/[storeId]/sales`. **Tax calculator**: a new Tax tab that, since operators are assumed to be in Canada, reads the store's province and computes GST/HST/PST/QST for it — all 13 provinces and territories, including Quebec's 9.975% QST and Nova Scotia's reduced 14% HST — then rolls the sales into a per-month remittance history and totals what's owed, split into the federal portion (GST/HST, to the CRA) and the provincial portion (PST/QST), so the operator sees how much to pay and to whom. The tax is derived from the sales data rather than a second ledger, so there's nothing to drift. The heavy lifting lives in three pure libs (`operator-sales`, `operator-tax`, and the planogram-slot helpers in `operator-detail`) covered by unit tests, with the province field added to the store schema and factory.

- **Sessions now roll on a six-hour idle timer, and timing out tells you so.** Being on the site and doing anything keeps you signed in — every request from a signed-in user, whether it's the hub, a protected feature, a public write-up, an API call or a client-side navigation, pushes the expiry six hours out, under a seven-day absolute ceiling. Sit idle for six hours and the session expires; come back and a toast says "Your session timed out. Please log in again," and the next login re-shows the Auth0 permission screen. The timeout is detected with a longer-lived marker cookie that outlives the session, so a timed-out user is told apart from someone who was never logged in, and the re-consent rides the same one-shot prompt cookie as the denied-consent case (`prompt=consent` here, `prompt=login` there). Replaces the earlier 24-hour session.

## 2026-07-30 - version 2.10.3

- **After denying the consent screen, log in again actually asks who's logging in.** Declining consent doesn't end the Auth0 session — I authenticated fine, I just said no to the permissions — so the next login saw the live session and jumped straight back to the consent screen without ever asking who I was. Now a denied consent sets a one-shot cookie, and the proxy adds `prompt=login` to the very next `/auth/login` (then clears the cookie), so Auth0 re-authenticates once and normal logins stay smooth. I used the prompt rather than a full Auth0 logout because logout's return URL has to be whitelisted in the tenant and this needs no config.

## 2026-07-30 - version 2.10.2

- **Login lands you back where you started.** Every "Log in" link across the app pointed at a bare `/auth/login`, so Auth0 defaulted the post-login redirect to the home page no matter which route I signed in from. The proxy now fills in a `returnTo` from the same-origin `Referer` before handing off to Auth0, so logging in from the calendar (or anywhere) brings me back to the calendar. It's one fix at the choke point instead of touching ten link sites, and any future login link gets it for free. Cross-origin and `/auth/*` referers are dropped so it can't become an open redirect or loop.
- **Declining the consent screen no longer 500s.** The SDK's default callback returns a raw 500 on any callback error, so hitting "Deny" on the Auth0 permission screen dropped me on a bare error page. I added an `onCallback` that catches `access_denied` specifically and sends me back to the page I came from with a small toast -- "You can't log in without granting permissions." -- while every other error keeps the 500 so genuine misconfig still surfaces.

- **Turned the v4 win confetti off on phones.** It fell smoothly on my laptop and in the mobile emulator but was laggy and jumpy on an actual phone -- the emulator borrows the laptop's GPU and hides it. I tried thinning the count and dropping the translucent foil sheen (which a phone re-blends across dozens of overlapping, tumbling layers every frame), and promoting the layers upfront to kill the start-of-burst hitch. On real hardware it still stuttered: a fall of dozens of tumbling layers is a fill-rate cost a phone GPU can't carry, and no emulator on a desktop GPU reproduces it. So the confetti is decoration, and decoration is the thing that gives -- it's disabled on mobile entirely. The win still reads there through the reels landing, the result bar, and the sound. Desktop keeps the full 110 pieces and the foil look, now promoted upfront with `will-change: transform`.

## 2026-07-30 - version 2.10.0

- **Added the Visual Plans dev-note**, a write-up on how I bracket every real change with a visual plan before any code and a visual recap after it ships -- the reasoning, the pros and cons, and how I run it step by step. The first couple of paragraphs are open; the rest sits behind an owner-only gate. New `Paywall` component reuses the existing `GET /api/me` session read, so only the signed-in owner sees the full thing and everyone else gets an "interview me first" panel. It fails closed on purpose, so the gated prose never flashes for a visitor while the session request is in flight, and none of it reaches the browser at all.
- **The gate routes through the résumé.** "Get in touch to read on" no longer opens a mailto. It goes to `/resume?from=interview`, and a modal there explains why you got bounced and points at the email on the résumé itself. Handing over an address is cheap; I'd rather anyone asking has seen the work first. A plain visit to `/resume` never sees the modal, and dismissing it is local state, so it doesn't rewrite the URL or break the back button.
- **The gate reads like a paywall now.** Behind the lock is a tall blurred wall of text with a small panel floating centred over it, pinned as you scroll through the haze and gone once you're past it. The blurred text is deliberately not the write-up -- it's five sections on why the rest is worth asking for and what I'd bring, written to be read by anyone who unblurs it in devtools. So the page looks like there's plenty behind the gate, which there is, without shipping a word of it.

## 2026-07-30 - version 2.9.1

- **Fixed the v4 win celebration on mobile.** Two things were broken on a phone. The jingle never played, because it built its AudioContext inside the post-spin timeout -- outside the click -- and iOS leaves a context born without a gesture suspended for good. It now opens and resumes one context during the spin click and reuses it when the jingle fires, so the win actually makes noise. And the confetti stuttered, since 110 tumbling pieces are 110 GPU layers; phones now drop 45, enough to still read as a party without dropping frames.

## 2026-07-29 - version 2.9.0

Release to production. Rolls up everything since 2.3.0, all of it the same feature: **Explore Toronto**, a walkable 3D low-poly downtown at `/world` where every landmark hosts one of this site's features.

- **The world itself.** A night-time downtown built from primitives over the real street grid -- Yonge, Queen, Spadina, University, Front -- with the CN Tower, City Hall, Union, the arena, OCAD and the Gooderham flatiron built by hand and the blocks between them filled by a seeded generator (the seed is 416). Every texture is drawn on a canvas at mount, so nothing is downloaded. The whole game core -- movement, collision, proximity, routing -- is pure functions in `src/lib/world`, TDD'd without ever mounting a canvas; the R3F layer only copies results onto three.js objects.
- **Ghost stroll**, the multiplayer-shaped feature with no infrastructure: a translucent replay of your own last walk, sampled and stored locally, or a generated tour of six exhibits on a first visit.
- **Live presence.** With a realtime key configured, other visitors walk the same city as outfit-coloured explorers with curated animal names -- snapshots throttled to ten a second, zod-checked at the boundary, interpolated a beat behind, gone after five silent seconds. Without a key your own other tabs count as company. Behind a real flag in the flag console; the ghost covers the empty room.
- **Reasons to keep walking**: twenty-five TTC tokens hidden around the city (three of them only reachable by jumping), a minimap that starts fogged and clears block by block, and a camera that stops hiding behind buildings.
- **City life**: ride the 501 Queen, take the CN Tower elevator to an observation deck that will walk you to any landmark, and meet the raccoons that scurry off when you get close.
- **Real weather and a photo mode.** The city reads the live forecast through the site's existing weather hook -- rain, snow, thicker fog, storm lightning -- and photo mode drops the HUD for a free orbit and a working shutter.
- **A costume you have to earn** by sweeping every street for tokens, plus roof rides on the streetcar and a guided walk that asks before it opens anything.
- **Sound with nothing to download.** Every sound is synthesised in the browser: filtered noise for traffic and the lake, detuned saws for the streetcar motor, noise bursts for footsteps. The mix is a pure function of where you stand, and snow muffles the city. No audio files at all.
- **A HUD that works on a phone.** The rail, the placard and the site menu used to land on each other on a 390px screen. Phones now get three bands -- menu and one toggle up top, cards in the middle, joystick and E/Jump on the bottom corners -- with the whole rail behind that toggle as a sheet. Touch also gained an **E** button, without which the streetcar and the elevator were unreachable. The page also stopped subtracting a 3.5rem header it never had, which was a white strip under the city in light theme.
- Accessibility: the canvas is decoration, so everything it does has a DOM twin -- an "All exhibits" panel of real links (also the no-WebGL fallback), a real `<Link>` in the placard, a labelled SVG minimap. Geometry on phones is verified in a real browser at 390x844, since jsdom has no layout engine.

## 2026-07-28 - version 2.3.0

- ran a second tree-shaking and efficiency pass. Both dead-code checks (`depcheck`, `ts-prune`) were already green, framer-motion already runs on the lazy `m` build, and every Three.js scene is code-split behind `ssr: false`, so the only weight left was live code dragging unused barrel siblings along. Named the four barrel packages Next doesn't optimize by default (`@paul-portfolio/react`, `@react-three/drei`, `@unovis/react`, `framer-motion`) in `experimental.optimizePackageImports`, which trimmed total client JS from 13,468 KB to 13,320 KB (-148 KB) with no source changes.
- checked web vitals on the main pages with Lighthouse against the production build. Scores landed 82-94 with near-zero CLS, low blocking time, and a 10ms server response. LCP was the soft spot on the heaviest pages (home 4.1s, operator 4.8s, pokemon 4.4s), and the single failing audit on each was "reduce unused JavaScript".
- **fixed the LCP.** The largest above-the-fold element on every page was shipping at `opacity:0` in the server HTML, because the framer-motion entrance (`initial="hidden"`) renders its hidden state into SSR and only reveals it after the bundle hydrates. Moved the entrance to a CSS keyframe (`.reveal-up`) that paints on the compositor at first paint instead of waiting on JS, with reduced motion handled by a `@media` rule. Applied it to every page that gated first paint on mount -- the v4 slot machine (landing and hub), operator, pokemon, flags, store detail, the design-system sections, and the learn hero -- and left the scroll-triggered (`whileInView`) reveals and interactive animations alone.
- trimmed the genuinely-unused JS: the operator Fleet Analytics charts (recharts, ~66 KB) default to collapsed, so they were 100% unused on load -- lazy-loaded them through `next/dynamic`, dropping operator's unused JS from 118 KiB to 70 KiB and its Lighthouse LCP from 4.8s to 4.2s. Pokemon's flagged bytes turned out to be route prefetch (zod, pulled in by the linked graphql/pocket pages), not page weight, so it was left as-is.
- the interesting part: Lighthouse's _simulated_ LCP barely moved on the reveal fix, but real throttled Chrome (4x CPU, Slow 4G) painted the content 1.2-2.5s sooner -- home 4284ms to 1712ms, operator 3228ms to 1320ms, pokemon 2640ms to 1472ms. The lab model under-credits a compositor animation; the field number is the one users live in.
- wrote it all up in the **Tree Shaking, Round 2** dev-thoughts page.
  Release to production. Rolls up everything since 2.0.0, headlined by the v4 slot machine learning to celebrate a win and to write app names across its background in chalk.

- **A win celebration on the v4 slot machine** -- when all three columns settle on an app you can open, confetti falls across the window in a palette led by the landed colour, the loupe already over the reels catches a shine, and a synthesised square-wave jingle plays. One of four fall styles per win, never the same one twice running, each a single continuous drop. Mute toggle beside the spin button, and nothing renders under `prefers-reduced-motion`.
- **A chalk backdrop on the v4 landing page** -- app names write themselves in between pulls, hold, then dissolve, drawn by **tegaki** so the pen's own stroke path shows rather than an outline trace. Four at a time at most, each at a fresh spot measured to clear the interface, sized uniformly, with lifetime scaled to label length. Clicking a name spins the reels to that app.
- **A one-hop link between a feature and its write-up**, both directions: a Write-up pill on the feature page's header, an Open app pill on the write-up (issue #247).
- **A dev-thoughts write-up at `/thoughts/typescript-7`** on why this project stays on TypeScript 5.9 now that 7.0 is GA: `typescript-eslint` peer-caps below 6.1, TypeScript 7.0 shipped without the stable programmatic API type-aware linting needs, and a measured 4.05s type-check over 725 files makes the 8-12x speedup worth about three and a half seconds.
- Fixes: the log in / log out control is back on the six pages that had switched it off (issue #244), and the landed v4 reel row opens its destination instead of re-selecting the row you were already on (issue #241).
- Internals: the raw feature and write-up data now lives in a plain `featureData.data.ts`, so the v3 graph data, the v4 slot data and the header link no longer drag a `"use client"` module and framer-motion in for a list of hrefs.

## 2026-07-28 - version 2.2.5

- every chalk word is now the same size, and clearance is checked against measured render dimensions rather than guessed ones. The height was the one that mattered: a script face renders about 3.6em tall once ascenders, descenders and canvas padding are counted, against the 1.4em I had assumed, which is why words kept clipping the interface even after the keep-out list was right.
- long labels no longer fade mid-stroke -- the per-character time budget now clears tegaki's actual draw rate, and the hold runs to 76% of the cycle rather than 62%.
- the footer, the reel columns and the result panel joined the keep-out list.

## 2026-07-28 - version 2.2.4

- the chalk backdrop now draws with **tegaki**, which renders the pen's own stroke path rather than tracing around the glyph outline the way a stroke-dasharray on SVG text does. That difference is the whole point: an outline trace reads as a shape being outlined, this reads as handwriting. Costs about 135 KB net over the wire, and needs a `FontFace` stub in the test setup because jsdom has no such API.
- at most four words on screen at a time, arriving less often, and each word's lifetime scales with its length -- a fixed one faded long labels like "Work Portfolio" mid-stroke.
- words no longer reappear fully drawn: the life animation used a `backwards` fill-mode, so once it finished the element reverted to its base style and the finished word popped back into view.
- placement now measures eight parts of the interface (header, stats line, loupe, reel columns, spin button, result panel) and tests a word's whole box rather than its centre point, since a long word reached across an obstacle while its midpoint sat clear.

## 2026-07-28 - version 2.2.3

- stopped chalk words landing on the interface. Placement now measures the header, the stats line, the loupe and the spin button at runtime and rejects any spot that would cover one, rather than trusting percentages read off a single window -- the header is a fixed pixel height, so it covers a fifth of a short window and a tenth of a tall one, and a hard-coded band drifted straight under it.

## 2026-07-28 - version 2.2.2

- took the chalk words out of the tab order and hid them from assistive tech. They are decoration with a pointer shortcut attached, not a control: they come and go every few seconds, so a keyboard user could land on one and have focus vanish out from under them. Nothing is lost, because spinning to an app is fully keyboard-operable through the reels themselves (arrows to move, Enter to open) and the spin button.

## 2026-07-28 - version 2.2.1

- added a chalk backdrop to the v4 landing page: app names write themselves in across the background between pulls, sit for a moment, then dissolve, the way ink sinks into Riddle's diary. Each word runs its own loop on its own delay, so at any moment some are being written while others are fading.
- the write-on is a stroke-dash trace on SVG text in a handwriting face, with a soft fill arriving behind the traced line -- not an opacity fade. The dash length scales with the label, because a fixed one repeats on longer words and reveals them in chunks instead of drawing them.
- at most six words are on screen at once, arriving one at a time on a timer and dropping the oldest, each at a fresh random position in a band above or below the reels -- so a name never writes itself into the same spot twice and the page is never briefly empty or briefly crowded. Scheduled in JavaScript rather than looped in CSS, because a CSS loop can only rewrite the same word into the same place.
- clicking a name spins the reels to that app rather than navigating, so the machine stays the way you get anywhere. `spin()` now takes an optional target.
- hidden while the reels turn, and not rendered at all under reduced motion.

## 2026-07-28 - version 2.2.0

- added a win celebration to the v4 slot machine. When all three columns settle on an app you can actually open, party confetti falls across the whole window, the loupe already over the reels catches a shine and glows in the landed colour, and a short square-wave jingle plays.
- the confetti is foil rectangles in a party palette led by the landed option's colour, each with its own size, drift, spin and tumble. One of **four** fall styles is picked per win -- drift, sweep, tumble, spiral -- and never the same one twice running, so consecutive wins don't look alike. Each style is a single continuous drop: a piece never pauses mid-air, since a stall reads as a glitch rather than as air. It falls behind the machine, so it frames the win rather than covering the glass you are reading.
- the jingle is synthesised through the Web Audio API rather than shipped as an audio file: no payload, no licence question, and a timbre that matches. It only ever fires from the click that started the spin, and a persisted mute toggle sits beside the spin button.
- raised the Apps weighting from 1.5 to 4, so wins are common enough to be worth the animation.
- honours `prefers-reduced-motion` by not rendering the celebration at all.

## 2026-07-28 - version 2.1.1

- split the raw feature and write-up data out of `featureData.tsx` into a plain `featureData.data.ts`. The data has no JSX in it, but living beside the preview components meant it was a `"use client"` module importing framer-motion -- so the v3 graph data, the v4 slot data, and the header's feature/write-up link all dragged that in for a list of hrefs, and no server component could read it at all. The `.tsx` re-exports everything, so all existing importers are untouched; the three data-only modules now import the plain one. Added a guard test that the data module never gains a client directive, an animation import, or JSX.

## 2026-07-28 - version 2.1.0

- added a dev-thoughts write-up at `/thoughts/typescript-7` on why this project is staying on TypeScript 5.9 rather than taking the Go-native compiler: `typescript-eslint` peer-caps at `<6.1.0` (and arrives via `eslint-config-next`, so it is easy to miss), TypeScript 7.0 shipped without the stable programmatic API that type-aware linting needs, and a measured 4.05s type-check over 725 files makes the 8-12x speedup worth about three and a half seconds. Ends with how to take the speed anyway via `@typescript/native-preview`, and what to actually watch for (7.1, not 7.0).

## 2026-07-28 - version 2.0.3

- added a one-hop link between a feature and its dev-thoughts write-up, in both directions: a **Write-up** pill in the header on a feature page, and an **Open app** pill on the write-up. Getting between the two used to mean going back to the hub (issue #247). The pairing already existed in the feature data, so nothing new is maintained by hand; the link renders only on pages that are half of a pair.

## 2026-07-28 - version 2.0.2

- made the landed row on the v4 slot machine open its destination when you click it. Clicking a row spins the reel to that row, which on the row you had already landed on meant re-selecting where you already were -- so the big label looked clickable and did nothing, leaving the small links underneath as the only way through (issue #241). Clicking a neighbour still spins to it.

## 2026-07-28 - version 2.0.1

- restored the log in / log out control on the pages that had switched it off: Gallery Wall, Craft, Resume, the thoughts index and every thoughts page, and the design-system showcase. `showLogout={false}` predates the menu learning to resolve the real session, so it now just hides the only account control on those pages (issue #244). Added an integrity test so no page can suppress it again.

## 2026-07-28 - version 2.0.0

Release to production. Rolls up everything since 1.11.3, headlined by the Gallery Wall arranger.

- **Gallery Wall** (`/gallery-wall`) — upload photos, each auto-framed at 11 x 14 (stepping down when the resolution cannot carry it), arranged to scale on a wall you describe. Drag frames by hand, or use rows / masonry / a salon-style aesthetic cluster. Overlaps and off-wall frames block saving. Zoom 100-400% with drag-to-pan and a draggable minimap, a printable hang sheet, and a print-cost estimate with local sales tax.
- **Named walls saved to S3** — save, open, rename, and delete walls, scoped to the signed-in user, with photos uploaded on save and served from the CDN.
- Major bump because the wall's saved format and the API it talks to are new: walls saved by earlier builds do not load, and the app now requires the `walls` endpoints from portfolio_api 3.0.0.
- Also in this release: the v4 slot-machine landing page and hub, the feature-flags console, Pocket TCG gating on a real flag, and the MicroMart scrub from the operator dashboard.

## 2026-07-28 - version 1.17.0

- photos now default to an **11 x 14** frame instead of a size chosen to match their aspect ratio. Since photos are fitted inside the mat rather than cropped, matching the aspect no longer buys anything, and a wall of mixed sizes should be a deliberate choice rather than something you undo on every upload. Orientation still follows the photo.
- the exception is resolution: a photo without the pixels to print sharply at 11 x 14 steps down to the largest size it can actually carry at 150 DPI, rather than being blown up past what it has. `UploadedImage` now records the photo's natural pixel size to make that call.
- default wall width is now 76 inches.
- the per-wall Open / Rename / Delete buttons became a single actions menu, so a wall's name keeps the room it needs instead of being truncated.

## 2026-07-28 - version 1.16.0

- added an **Aesthetic arrange** button that gathers every photo into one tightly interlocked cluster in the middle of the wall, the way a salon wall actually reads. It is a bottom-left skyline pack constrained to a cluster narrower than the wall (given the full width it would just make one long row), plus a deterministic stagger so nothing lines up into columns. Same wall, same arrangement, every time.
- added a **print cost estimate**: subtotal, sales tax for wherever you are, and the total. Prices are Blacks' matte list prices in CAD; the tax rate comes from the existing geo lookup and falls back to a plain pre-tax total when we cannot tell where you are. Sizes with no listed price are called out rather than guessed at.
- **photos now fit inside their frame instead of being cropped.** Changing a frame size or orientation leaves more mat rather than slicing the picture.
- **fixed the page scrolling.** Two causes: the settings column's grid row grew to fit its content, and the `sr-only` labels in the photo list are absolutely positioned, so they escaped the clipped main element and stretched the document. The columns now scroll on their own and the page itself does not.
- **fixed re-adding a photo you already added.** Ids are derived from the file, so a second copy collided with the first, landed in the same spot, and tripped the overlap warning. Duplicates now get a `_2` suffix.
- moved the zoom controls to float over the bottom-left of the wall, moved the how-to text into an info tooltip (it was pushing the page into scrolling), put the Float panel button in line with the Wall & photos heading, moved the print cost to the bottom of the settings column, padded the preview so the wall never runs flush to the edge, and disabled floating on windows too narrow for it.

## 2026-07-28 - version 1.15.3

- fixed saved walls reopening blank. Photos were sent under a multipart field named after the image id, and ids come from filenames -- a screenshot named "... 10.40.57 AM.png" carries spaces and a narrow no-break space, which do not survive as a field name. The photo uploaded fine but the server could not match it back to its image, so the wall kept a `blob:` URL that dies with the page. Photos are now paired to images by position against an explicit `imageIds` list.
- documented the whole debugging run on the gallery wall thoughts page: four separate bugs, all with the identical blank-wall symptom, and the piece of evidence that actually cracked it (the browser made no image requests at all).

## 2026-07-28 - version 1.15.2

- fixed saved gallery walls opening blank. The photos come back from S3 on a different origin, but that origin was not in the CSP `img-src` allowlist, so the browser blocked every one of them -- frames drew, photos did not. The CSP now reads `NEXT_PUBLIC_MEDIA_ORIGIN` and adds it to `img-src` (and `connect-src`), so it can be pointed at a CloudFront or bucket URL per environment without a code change.
- moved the CSP out of `src/proxy.ts` into `src/lib/csp.ts` so the part that varies by environment is unit tested, including that a media origin can never widen `script-src`.

## 2026-07-28 - version 1.15.1

- fixed the floating settings panel not docking again. The panel header doubles as the drag handle and holds the Dock button, so pressing that button started a drag and captured the pointer, which swallowed the button's own click. Presses that land on a control no longer start a drag, so Float and Dock both work. Docked the header has no drag handlers at all, which is why only one direction was broken.

## 2026-07-28 - version 1.15.0

- replaced the single-slot `localStorage` save with named walls you can keep. A new Saved walls panel lets you name the current wall, save it, open a saved wall, rename it, and delete it, all backed by the portfolio API's S3 storage (one folder per wall, scoped to the signed-in user). Saving with a wall open updates that wall; saving without one creates a new one.
- photos upload on save: the original `File` behind each photo is kept alongside the wall state (out of the reducer, so state stays serializable), and only images still held as `blob:`/`data:` URLs are sent. The server optimizes them to WebP and hands back CDN URLs, so re-saving an unchanged wall never re-uploads a thing.
- added the `/api/walls` and `/api/walls/[id]` BFF routes that attach the Auth0 token and forward to the portfolio API, streaming the multipart body through verbatim so the upload boundary survives.

## 2026-07-28 - version 1.14.0

- made the zoomed wall pannable: grab and drag the wall itself to move around when zoomed in (frames still drag on their own), and drag inside the zoom preview to jump the window to that part of the wall. The minimap-to-scroll mapping is a pure `minimapPointToScroll` that inverts `viewportRect`.
- moved the zoom preview minimap to the bottom-right and padded it clear of the preview window's scrollbar when one is showing.
- gave the settings column its own scroll so a tall stack of per-photo boxes no longer scrolls the whole page, and added a Float panel toggle that pops the settings out into a draggable floating panel so the wall gets the full width.

## 2026-07-27 - version 1.13.0

- made the gallery wall arrangeable by hand. Drag any frame anywhere on the wall with a pointer, or focus one and nudge it with the arrow keys (Shift for a bigger step). The first drag freezes every frame at its current auto spot so moving one no longer reflows the others.
- turned overlap into a hard stop. Frames that overlap or hang off the wall turn red, a warning pops over the preview, and Save is disabled until the wall is clean - all driven by pure `findOverlaps`/`findOutOfBounds` checks and a single `canSave` flag. Auto-arrange untangles everything back into a valid layout in one click.
- added a true staggered masonry layout alongside the original rows, picked with a Layout toggle. Both are pure functions that seed the un-dragged frames.
- added a printable hang sheet: a measured table giving each frame's hook position from the wall's left and top edges (following the unit toggle), so the on-screen plan becomes a tape-measure checklist.
- added saving a wall to `localStorage` (gated on a valid arrangement) with a Restore button.
- added zoom to the preview: type a percentage or use the +/- buttons (clamped 100-400%). The preview window is now a fixed size no matter the wall or zoom - the wall fits and centres inside it, and zooming scrolls to let you pan. A minimap shows which slice of the wall you're looking at, and the SVG stays sharp at any zoom.

## 2026-07-27 - version 1.12.0

- added a Gallery Wall arranger at `/gallery-wall`. Upload photos and each one is auto-framed with a best-fit standard size and orientation, every frame is yours to change, and the whole wall renders to scale against a wall size you enter, warning you when the frames don't fit. Built pure-core-first: an aspect-matching auto-framer with a medium tie-break, a centered shelf-packing layout with overflow detection, and an inches-internal model with a cm toggle only at the input edge. The preview is a single SVG whose viewBox is the wall's physical size, so there's no pixel math, and it reads as one labelled image region for screen readers.
- wired the feature into the hub grid, the v3 graph, the v4 slot machine, and the command palette from the same `FEATURES`/`THOUGHTS` data, added a `--color-feature-gallery-wall` token, and wrote the dev-notes page at `/thoughts/gallery-wall`.

## 2026-07-27 - version 1.11.4

- scrubbed the named "MicroMart" reference out of the operator dashboard so it just describes a generic smart-store retail company instead. The hub blurb now reads "a smart-store retail fleet", and the sample operator activity actors use a fictional `@smartstore.example` domain rather than a real-sounding company one.

## 2026-07-27 - version 1.11.3

- removed a duplicate "Feature Flags" write-up entry that the develop merge left in `THOUGHTS` (both sides had added it). The duplicate was breaking two suites - the graph built one fewer node than the non-deprecated write-up count, and the command registry generated two commands with the same id. Also regenerated the v4 docs screenshots to match the current look (single loupe, populated combos, footer version picker).

## 2026-07-27 - version 1.11.2

- kept every column visibly spinning during a pull, even the ones with nothing to cycle. A write-up-only middle reel (a single "Write-up only" placeholder) or an empty write-up reel (an app with no notes yet) now scrolls a blurred filler strip of labels while it turns, then snaps to its real single or empty state the instant it lands, instead of sitting dead still while the outer reels spin. The greyed-out look for a write-up-only reel only applies once it has landed.

## 2026-07-27 - version 1.11.1

- shrank the "No write-up yet" empty-state label and its "Browse all" link on small screens so they fit the narrow write-up column instead of spilling past the loupe.

## 2026-07-27 - version 1.11.0

- reworked the v4 machine's reveal so the reels no longer look decided before they land. A column only shows its landed value (the big serif, the dot glow, the drawn-in arrow label) once it stops turning, which happens strictly left to right; until then it stays a plain smear. The loupe's edge follows the same rule — each third of the border is a neutral hairline until its column lands, then takes that column's accent, so the colour never resolves ahead of the pick.
- merged the three separate magnifier bars into one continuous glass loupe spanning all three columns. The glass is clear with the accent living only on the border ring (painted and masked so nothing bleeds into the middle), and the bar now runs a little past the outer columns so its sides aren't flush with the text.
- let the reel rows wrap to multiple lines instead of clipping with an ellipsis, and shrank the display type on small screens so labels fit the narrow three-column layout.
- restored the footer version picker on v4: a small Versions dropdown listing the retired v3/v2/v1 landings, replacing the single hard-coded v3 link so it stays right as versions come and go.
- an empty write-up reel is now a labelled group rather than an empty listbox, so its "Browse all" link is valid and the machine has no axe violations.
- added an ambient `*.css` type declaration so side-effect stylesheet imports stop tripping the editor's ts(2882), and dropped a duplicate `CommandPaletteRoot` import in the root layout.

## 2026-07-27 - version 1.3.0

- reworked the v4 slot machine's reels. The numbered column headers are gone; instead, once a column settles a small arrow draws itself in to name the result, and write-up-only reels stay unlabelled since they're just a greyed placeholder. The landed row now sits large and sharp under a glass "magnifier" bar while its neighbours soften, so the eye lands on the middle the way a loupe reads. Columns are wider with slightly smaller display type so labels no longer ellipsize, the middle reel reads "App link" under Apps, and the third reel is "Write-up".
- gave the pull a proper casino feel: all three reels now spin at once the moment you hit Spin and lock in left to right, rather than the right-hand columns sitting still until their turn. Every still-turning column wears a vertical motion blur that snaps sharp the instant it lands (single-item reels never smear, since they've nothing to cycle). Columns that free-wheel now just decelerate the short remaining distance onto their target instead of adding a second full rotation, so the middle and right reels no longer look like they spin twice. The result caption sits at a fixed height so the centred machine no longer shifts as blurbs and links change between landings.
- spread the odds: a spin now picks uniformly across every category → option → write-up combination (Apps weighted a little higher) instead of choosing a category first and over-favouring small ones. Each column also draws its own arrow shape, touching its label, so the three marks read as hand-sketched rather than stamped from one template.
- surfaced the feature-flags write-up in the machine, so the newest dev note is reachable through the reels and the /thoughts index.
- fixed the reel keyboard model: Left/Right now hop focus between the three columns (skipping greyed-out reels), Up/Down still step within a reel, and Enter on the category reel opens the landed destination so the leftmost column is never a dead end.
- brought the command palette back. Mounted `CommandPaletteRoot` in the root layout so ⌘/Ctrl+K works on every route again, and since the floating trigger hides itself on the landing, the v4 header gets an inline Search affordance in its place.

- reworked the `/flags` console so it's actually easy to understand at a glance. The old version read like an insider tool — "fallthrough rollout", "kill switch", "bucket 42.3" — and its evaluation playground was a separate island, so you couldn't see what any flag did to a real user. Now "Test a user" is the spine of the page: describe someone (or click a preset — Enterprise user / Beta tester / Anonymous visitor) and every flag card lights up with a plain-English verdict — "`user-42` gets ON, matched the rule 'Enterprise accounts get it first'" or "this user's dice roll landed at 43 of 100, so they get Disabled". Verdicts re-evaluate live through the real deterministic engine whenever you change the user, flip a switch, drag a rollout, or switch environment. Removed the standalone `EvaluationPlayground` (its explainability now lives on the cards) and de-jargoned the copy throughout.
- paginated the audit log (6 entries per page, Prev/Next) so a long change history no longer stretches the page.
- added the feature-flags feature to the architecture map and README (routes, API endpoints, components, hooks, lib, types).

## 2026-07-27 - version 1.2.0

- Two releases went out under 1.2.0, on 2026-07-25 and 2026-07-27 — a version collision between parallel branches. Both sets of notes are kept here rather than renumbering the history after the fact.

- rebuilt the landing page and hub as v4: a full-screen slot machine of three dependent reels (category, option, write-up) over the same ambient backdrop. Everything on the reels is derived by `buildSlots()` from the same `FEATURES`/`THOUGHTS` data the v3 graph reads, including the feature-to-write-up bridge rule, so the machine and the graph can never drift apart. Pulling the Spin key settles the columns one at a time, left to right, through a quick decelerating step (reduced-motion jumps straight to the target); reels 2 and 3 lock their contents to the landed target while reel 1 is still turning, so they no longer thrash through every category the first reel passes.
- categories with no app, just write-ups (Build & Tooling, Deprecated, and the rest of the /thoughts index) show a greyed-out, disabled "Write-up only" marker in the middle reel and stack their write-ups in reel 3, so the result bar offers a single Read link rather than a redundant Open. Apps keep a real middle reel and a Read link to each feature's own notes; options with no write-up show a friendly reel-3 empty state linking to /thoughts. Deprecated notes get an amber tag wherever they surface.
- gave it an editorial, frameless look to suit the new layout: no cabinet windows, reels that fade out at their edges with a hairline payline glowing in the landed accent, the landed row set in a Fraunces serif, and a Spin key tinted to whatever category is up. Short reels render each item once instead of repeating a label to fill the wheel.
- under the chrome each reel is a proper listbox: focusable, `aria-activedescendant`, arrow/Home/End/Enter keyboard support, and a polite live region announcing each landed combo. v4 is now the default version (v3 keeps working at `/?version=v3` and picks up the older-version banner), with a `/thoughts/v4-redesign` write-up covering the design, a dev-only `/dev/v4` hub preview, and tests over the slot data model.

- added a site-wide command palette (⌘K / Ctrl+K, or a bare "/" when not typing). It fuzzy-searches pages, dev notes, and actions built from the same FEATURES + THOUGHTS data the hub renders, with an ARIA combobox (arrow/enter/escape nav via aria-activedescendant) and grouped results. On most pages a floating shortcut pill in the corner is the discoverable trigger; the visible hint is platform-aware (⌘K on Apple devices, Ctrl K on Windows/Linux), resolved after mount so it stays hydration-safe (the shortcut itself already worked on every platform). The graph landing and hub fill every corner with their own chrome, so there the floating pill is hidden and a "Search" affordance sits in the header instead; it opens the same palette through a shared `commandpalette:open` window event. Fixed the two jsx-a11y lint errors on the option rows (false positives for this combobox pattern, where keyboard nav lives on the input, not the individual options), and bumped the shortcut-hint text to a readable colour so it clears WCAG AA contrast.

## 2026-07-27 - version 1.9.0

- added a "Motion Components" dev-thoughts write-up at `/thoughts/motion-components`, documenting the pointer-driven motion primitives built for the shared design system — TiltCard, GradientBackground, and Spotlight. Covers the static-first approach (each renders a plain, usable component before any motion attaches), reduced motion as the default rather than an afterthought via one shared `usePrefersReducedMotion` hook, and the pointer math behind the tilt and spotlight effects. Registered in `THOUGHTS` and the Design & UI category, with a matching test asserting registration, categorization, and that the page renders its sections.

## 2026-07-27 - version 1.8.0

- added a "macOS Menu Bar" dev-thoughts write-up at `/thoughts/mac-menu-bar`, documenting the menu bar work shipped in the angular-paul desktop clone: turning the static Apple / File / Edit / View / Window / Help labels into a working, signal-driven menu system. Covers the `MenuBarService` that derives every menu from live window and dock state via `computed` signals, the real actions each item runs, and the keyboard/screen-reader access (roles, `aria-haspopup`/`aria-expanded`, Escape-to-close-with-focus-return, arrow-key nav). Registered in `THOUGHTS` and the Features category, with a matching test asserting registration, categorization, and that the page renders its sections.

## 2026-07-27 - version 1.7.0

- reorganized the apps so the list leads with what matters. The shared `FEATURES` catalog is now ordered by priority — Work Portfolio, Design System, Feature Flags, Operator Dashboard, Web Vitals, Learn, then the rest — and since that one array drives the hub grid, the command palette, the node graph's Apps cluster, and the flat list, they all reflect the new order at once. Résumé now leads the flat list too, moved to the top of the graph's root sections. The three Pokémon apps (the TCG browser, TCG Pocket, and the GraphQL Pokédex) are consolidated behind a single "Pokémon" app: a new static `/pokemon` hub links out to all three, and they collapse from three near-identical cards into one in every apps surface. The individual routes stay live.
- trimmed the feature-flags console to three honest flags and split them into sections. The seed now carries just `pocket-tcg` (the one real flag, gating `/tcg/pocket`) plus two demo flags, and each flag is marked `real` in the schema. The console renders "Gating a real feature" first, then "Demo flags" below, so the flag that actually ships leads the page. Note: the seed store is a `globalThis` singleton, so a running dev server needs a full restart to reseed.
- scoped the write gate to the flag that matters. Demo flags are now editable by anyone, signed in or not — only the one real flag needs a session to change. The `PATCH /api/flags/[flagKey]` route enforces it server-side: a write to a `real` flag with no Auth0 session returns 401, a demo write never even checks. On the client each card's `canEdit` is `!flag.real || isLoggedIn`, so demo controls stay live for everyone and only the real flag's card locks with a sign-in link. Updated the info strip, the feature-flags write-up, and the architecture map to match.
- fixed the flag console's live verdicts, which flickered and could go stale when you dragged a rollout. The playground had been POSTing to `/api/flags/evaluate`, which reads the flag config from the server store — but a rollout change is applied optimistically on the client, so the re-evaluation raced the write: the slider would read 100% on while the verdict still showed the pre-write bucket (a real read-your-writes bug), and the async round-trip blanked the cards mid-flight. The console now evaluates every card client-side through the same pure `evaluateAllFlags` engine, against the exact flags it is showing — the way a real flag SDK evaluates locally after fetching configs. Verdicts are now instant, always in lockstep with the switches and sliders, with no round-trip to race and no flash. Writes still go to the API; the `/api/flags/evaluate` endpoint stays for SDK-style server evaluation. Removed the now-unused `useEvaluateFlags` hook.
- clarified the environment picker with an info tooltip: development, staging, and production are three independent configs for the same flag, and the picker is local UI, not wired to a real deploy pipeline. Added an optional `multiline` variant to the shared `Tooltip` primitive to carry the explanatory copy.

## 2026-07-27 - version 1.6.0

- put a real, visible feature behind a flag. The `/tcg/pocket` Pokémon TCG Pocket page is now gated by a new `pocket-tcg` flag, evaluated server-side for the actual visitor: middleware sets a stable, anonymous first-party `visitor_id` cookie once (a year long, forwarded on the same request it is minted on so the first render already sees it), and the page reads that key, runs the pure engine against the persisted flag, and renders the on/off branch with no client flicker. When the flag resolves off, the page shows an honest "not rolled out to you yet" state that links to the flags console. The gate fails open (a missing flag never hides the feature) and the flag is seeded fully on, so nothing is hidden today — but flipping the kill switch or dialing the rollout down in the console now changes what a real visitor sees, sticky to their bucket. Reading the cookie makes the route render dynamically rather than as a cached static page. Documented the gate in the feature-flags dev-notes write-up.

## 2026-07-27 - version 1.5.0

- made the `/flags` console tell the truth now that the store is live. Replaced the old "demo data, real engine" line with an honest status strip: a "Backed by a live API" badge, a plain note that flags are stored in `portfolio_api` and evaluated by a deterministic engine, and a live "resets in ~2h 14m" countdown derived from the fixed 6-hour UTC reset cadence (a pure, unit-tested function — no clock needed). Signed-out visitors now see the write path locked instead of hitting a silent 401: the kill switch and rollout slider disable and each card offers a "Sign in to change flags" link, while viewing, the verdict strips, and the playground stay fully usable. Auth state is detected the same way the header does, via `/api/me`. Documented the transparency work in the feature-flags dev-notes write-up.

## 2026-07-27 - version 1.4.0

- repointed the `/flags` BFF at a real backend. The four `/api/flags` routes now prefer portfolio_api's `feature-flags` service and only fall back to the in-memory seed when it is unreachable, so the console reads and writes live, shared data once the service is deployed and still works (looking identical) when it is not. Added a typed `flags-client` that validates every payload against the same Zod schemas the console uses, so a drifting API surfaces as a clear error instead of bad UI. Writes forward the signed-in visitor's bearer token and propagate a genuine 401/404 from the API rather than masking it, laying the groundwork for the "sign in to change flags" and audit-actor work still to come. The deterministic evaluation engine stays in the BFF, unchanged.

## 2026-07-26 - version 1.2.5

- brought the `/design-system` showcase back in line with what actually ships on npm. The gallery had drifted: it documented only the 10 primitives this app wraps locally, while `@paul-portfolio/react` had grown to 19 components. Added the missing nine — `Ticker`, `Card`, `Badge`, `Avatar`, `Switch`, `Spinner`, `Skeleton`, `Divider`, and `VisuallyHidden` — each with a live preview rendered straight from `@paul-portfolio/react` (the source of truth the showcase exists to reflect), a usage note, and its accessibility guarantees. Re-anchored the integrity test from this app's thin `@/components/ui` barrel to the package's own exports (minus the `cx` helper), so the next time the package adds a component and the catalog forgets it, CI goes red instead of the gallery quietly falling behind. Only `Ticker` is adopted in this app today (Work portfolio); the rest ship in the shared package and are used by the sibling Angular app and Ketsup, so their cards show an honest "Availability" note rather than a fabricated in-app link, and a new test requires every component to carry provenance (a real route or that note).
- surfaced the token updates the gallery was missing: completed the shadow ramp through `--shadow-2xl` and added a type-scale specimen (`--text-xs` … `--text-5xl`) rendered at real sizes. Called out the cross-framework story in the copy — the same package backs this Next.js app, an Angular app, and Ketsup.
- fixed a visual glitch on the component cards: every live preview was wrapped in a `Tooltip` repeating the tagline, which stacked a second popover on top of the Tooltip and InfoTip cards' own overlays (and merely echoed the visible tagline everywhere else). Dropped the redundant wrapper — the tagline stays as text, the per-card `InfoTip` carries the depth, and `Tooltip` is still demonstrated live by its own card.

## 2026-07-26 - version 1.2.4

- added an interactive `/design-system` feature: a live, Storybook-style gallery of the shared `@paul-portfolio` design system. Every primitive exported from `@/components/ui` (Button, IconButton, Input, Textarea, Select, FilterBar, Chip, Modal, Tooltip, InfoTip) is rendered for real, not screenshotted, with a props playground that changes a Button's variant/size/loading/disabled/label through the design system's own controls and updates a generated code snippet alongside the live button (the snippet omits props left at their defaults). Each card teaches with an `InfoTip`, links to the real pages the component ships on, and there's a token gallery driven straight from the CSS custom properties plus an accessibility section backed by a `vitest-axe` scan. It's driven by a plain-data `catalog.ts` with an integrity test asserting the documented set is exactly the barrel's exports and every "used on" link is a real route. Wired into the hub (`FEATURES`, `PREVIEW_MAP`, `FEATURE_TOKEN`, `--color-feature-design-system`) with a mini card preview so it appears in the signed-in grid and the v3 node graph, a route skeleton, and a dev-notes write-up at `/thoughts/design-system-showcase` registered in the "Design & UI" category.
- backfilled the dev-notes write-up for the command palette at `/thoughts/command-palette`, which shipped in 1.2.0 without one. Covers the design: one globally mounted instance opened by a `⌘K`/`Ctrl+K`/`/` hotkey or the shared `commandpalette:open` window event, a registry rebuilt from the same `FEATURES` and `THOUGHTS` data the hub renders (so a new feature is searchable for free), a hand-rolled greedy-subsequence fuzzy matcher that scores prefix/word-boundary/consecutive hits and returns highlight ranges, and an honest ARIA combobox that keeps the caret on the input and tracks the active row via `aria-activedescendant`. Registered in `featureData.tsx` (THOUGHTS) and the Features category, with a test asserting the heading and the hub/dev-notes links.

## 2026-07-26 - version 1.2.3

- added a `/craft` feature: an interactive matrix of the traits a lead front-end developer is measured on — performance, system design, working with libraries, accessibility, testing, type safety, design systems, security, build & tooling, and mentorship. The point is evidence over adjectives: every trait expands to chips that link to real features and dev-notes already shipped in this site (`/vitals`, `/lab/motion`, `/thoughts/*`, …), so the page argues from things you can open. Trait data lives in `src/lib/craft.ts` and is kept honest by an integrity test that walks every evidence href and asserts it resolves to a real `FEATURES`/`THOUGHTS` entry (or a small known-routes allow-list), so a dead citation fails CI rather than the reader. Accessible by construction: each trait is a header `button` owning `aria-expanded` + `aria-controls`, keyboard operable with a visible focus ring, bulk expand/collapse, reveal gated on `prefers-reduced-motion`, and a `vitest-axe` scan in the suite. Wired into the site with a hub feature card (skills-matrix mini-preview), auto-appears in the v3 node graph, and a dev-notes write-up at `/thoughts/craft` registered in the Features category.

## 2026-07-26 - version 1.2.2

- implemented the tiered testing strategy that the new `/thoughts/test-tiers` write-up describes, instead of leaving it as a "next step" the page only talked about. `ci.yml` went from a two-job gate (fast `quality` + full `e2e-accessibility`, both on every push/PR) to three jobs on three cadences. `quality` (lint, typecheck, dead-code, unit tests) still runs on every push/PR. A new `e2e-smoke` job runs only the `@smoke`-tagged Playwright tests on every push/PR, so pull requests keep a real-browser signal without paying for the whole suite. The heavy `e2e-full` job — the full public + authenticated flows plus axe scans — moved off the per-commit path onto a nightly `schedule` (07:00 UTC) and a manual `workflow_dispatch` for pre-release runs. Flaky tests are now quarantined: `@flaky`-tagged tests are kept off the blocking path with `--grep-invert @flaky` and re-run nightly in a `continue-on-error` step, so a flake gets exercised but can never fail a build. Also carved out the integration tier: `vitest.config.ts` now defines two Vitest projects (`unit` and `integration`), integration tests opt in with a `.integration.test.tsx` suffix, `pnpm test` runs the unit project only while `pnpm test:integration` runs the integration one, and a new `integration` CI job runs those on every push/PR and nightly. (The textbook cadence gates integration on merge, but these tests run in milliseconds here, so keeping them on every PR is a deliberate deviation — the per-PR cost is trivial and catching a wiring bug on the PR beats catching it after merge. The write-up documents the call.) Reclassified the full component + data-layer tests (the operator dashboard + its tab error/empty states, and the two playoffs data-layer components) into the integration tier — 22 tests across 4 files. Tagged the two landing smoke tests `@smoke`, updated the write-up (and its tests) to describe the shipped four-job, three-cadence setup rather than a future plan, and noted the CI shape in `context/tech-stack.md`.

## 2026-07-26 - version 1.2.1

- added a dev-notes write-up at `/thoughts/test-tiers` on tiered testing strategy: why you shouldn't run every test on every commit, and how to split tests by cost into fast unit (every push/PR), integration (on merge or scheduled), end-to-end (nightly or pre-release), and quarantined flaky tiers. Grounded in this repo's `ci.yml` quality/e2e job split, and mirrors the existing `ci-e2e` write-up's structure (summary sections + iMessage-style chat) via `ThoughtLayout`. Registered in `featureData.tsx` (THOUGHTS) and the "Testing & Quality" category, with a test asserting the heading, each tier section, and the category registration.

## 2026-07-25 - version 1.1.2

- fixed the flat/graph toggle flicker on the v3 hub. Toggling between the two graph views swapped them by unmounting one and mounting the other, so every switch replayed that view's intro animation — and under dev Strict Mode's double mount, flashed it twice. Now both views stay mounted and the toggle just swaps visibility, so a switch is a paint change instead of a remount. FlatGraph still loads lazily on first use, then stays mounted.

## 2026-07-25 - version 1.1.1

- fixed the v3 landing footer. The node-type legend was lying: it showed a single purple "Category" dot and a pink "Write-up" dot, but the graph actually colours every feature one blue and then colours each category (and the write-ups under it) by topic, so those two pills didn't match anything on screen. Collapsed them into an honest "By topic" swatch built from the real category palette, and kept "Feature" as the shared blue. Also replaced the hard-coded "v2 ↗" corner link, which pointed at one arbitrary old design, with a small "Versions" picker that lists the retired landings (v2, v1) so it stays right as versions come and go.

## 2026-07-25 - version 1.1.0

- release to `main`, rolling up the recent develop work: the résumé page and its entry points (1.0.11), the shared `@paul-portfolio` `Ticker` migration (1.0.10), the v3 graph small/zoomed-viewport and interaction fixes (1.0.9), and the landing look-and-feel rollout across the app (1.0.8). See the entries below for details.

## 2026-07-25 - version 1.0.11

- served my résumé and made it an obvious, top-level destination. Added a public `/resume` page that embeds the PDF inline (with Download PDF and Word buttons and an open-in-new-tab fallback), and surfaced it in two places on both the guest landing and the signed-in hub: a warm-accent "Résumé" button in the graph header chrome, and a "Résumé" node wired off the root of the node graph (visible in both the force and flat views) in the same accent so they read as one thing. The files live in `public/resume` and are served statically. Since the page embeds its own PDF, the CSP now allows same-origin framing (`frame-src 'self'`, `frame-ancestors 'self'`); cross-origin framing, the actual clickjacking risk, stays blocked. The résumé node reuses the `category` node kind for its always-labelled styling, so the two tests that assert category nodes deep-link to `/thoughts` sections are scoped to the real `cat:*` categories. In the flat list's vertical (mobile) view the Résumé row now links straight to the page rather than being an empty expander, and on the résumé page the download actions moved from the fixed-height header (where "Download PDF" wrapped and overflowed on narrow screens) to a button row under the heading. Also added a Résumé link to the shared header menu (below the divider, above Settings) so it's reachable from every page.

## 2026-07-25 - version 1.0.10

- swapped the work-portfolio tickers over to the shared `@paul-portfolio` `Ticker` (scroll mode), now that it's published. Both this app and ketsup had grown their own ticker, so it got generalized into the design system; this drops the local `Ticker`, its css module, and the `useReducedMotionPref` hook (all extracted upstream) and imports the shared one instead. Same props (`label`/`edge`/`direction`) and same behaviour: ambient auto-scroll, pause on hover/touch, seamless cloned loop, and reduced-motion collapsing to a static single copy. Bumped `@paul-portfolio/react` to 0.4.4 and `@paul-portfolio/css` to 0.4.5, kept the translucent strip look with a `bg-surface/30` className, and updated the ticker test for the shared component's structure (`data-direction` sits on the labelled section now). All 836 tests green.

## 2026-07-25 - version 1.0.9

- reworked the v3 landing graph to hold up on small and zoomed-in viewports. The flat view now switches to the stacked vertical layout whenever the columns wouldn't fit without side-scrolling (measured against the container, not just a phone breakpoint), and that vertical list became a progressive-disclosure accordion like the column view. Hovering a flat node now reveals the full category column it connects to (a feature and its write-up) with only the connected nodes highlighted, and fixed a header/item misalignment where the intro tween was stripping each card's centring transform. In the force view the hover popover and the zoom-out hint moved below the header (they overlapped it once it wrapped when zoomed), the hint folds into the popover when the graph is too cramped to show it separately, and the "drag the nodes" idle hint shares that same slot so the popover replaces it the moment a node is hovered. The viewport fit now reserves the header and bottom-chrome bands so nodes settle clear of them, hovered nodes are hard-clamped inside the viewport so a fast spread can't fling them off-screen, and a drag-drop that ends on a node no longer opens it. The Graph/Flat choice is remembered in localStorage. Flat nodes no longer do a hover lift (it flickered as children opened), and a hover now lingers briefly after the pointer leaves so you can travel to the connected nodes it revealed before they hide.

## 2026-07-24 - version 1.0.8

- started extending the v3 landing page's look and feel to the rest of the app so it reads as one product. Extracted the landing's ambient backdrop (dotted grid + drifting aurora blobs) into a shared, accent-parameterised `AmbientBackground` — the landing's `GraphBackground` now just wraps it — and added a `.glass-card` utility (the landing's frosted, semi-transparent, backdrop-blurred surface, theme-aware and accent-tintable). Applied them, each tinted to the page's feature accent, across `/operator`, `/graphql`, `/fantasy/nba`, `/thoughts`, `/vitals` (all with glass cards), plus `/learn`, `/tcg/pokemon`, and `/calendar` (ambient behind the untouched grid). Tables and dense surfaces keep flat backgrounds for legibility. Also covered every `/thoughts/*` write-up page in one shot via the shared `ThoughtLayout`, and `/work-portfolio` via a bespoke integration (its opaque full-bleed content root is now transparent so the ambient shows through the ticker layout). Remaining: an optional `PageShell` convenience wrapper and an axe contrast sweep. See `docs/landing-look-rollout.md`.

## 2026-07-24 - version 1.0.7

- consolidated the five separate NBA/fantasy entries (Stats, Matchups, Court Vision, League History, Playoffs) into a single "Fantasy NBA" feature in the shared `FEATURES` list, so it reads as one thing under Apps everywhere it surfaces: the v3 landing graph (one node instead of five), the signed-in feature hub, and the v2 landing. Added a new `/fantasy/nba` hub page — a PageHeader + FantasyNav + a card grid linking out to all five pages — as the single entry point (there wasn't one before), and pointed the consolidated feature at it; its write-up bridge still goes to `/thoughts/playoffs`. Removed the four now-unused card-preview mockups (NBA/Matchups/Court Vision/League) and their data, keeping the playoffs preview for the consolidated card. Updated the v2 "NBA"/"Fantasy & NBA" category groupings to the new id. Verified in the browser: the hub renders and the graph shows one Fantasy NBA node.
- added a "deprecated" concept for write-ups whose feature no longer exists. A `deprecated` flag on `ThoughtItem` drops the write-up from the graphs (node + any feature bridge), routes it into a trailing "Deprecated" section on the `/thoughts` index (with a badge on the card), and shows a banner on the write-up page — but the page stays reachable for the history. Marked **Search Bar** and **Messenger Auth Bug**. Verified in the browser: the Deprecated section + badges render, the pages show the banner, and neither node appears in the graph.
- reordered `FEATURES` most-impressive-first (Operator, Work Portfolio, Learn, Fantasy NBA, Calendar, …), which sorts the flat Apps column, the graph's feature cluster, and the signed-in hub. Replaced the old `.reverse()` with an explicit order so the intent is readable.

## 2026-07-24 - version 1.0.6

- polished the v3 landing graph. A batch of fixes:
  - **Graph view — the highlight now lingers so you can reach a hovered node's children.** Leaving a node used to release the focus immediately, which un-pinned it and let its (spread-out) children snap back before you could get to them. The release now waits out a grace window (cancelled the moment you hover another node), so you can travel to a child without the graph rearranging under you.
  - **Flat view — main sections now read as sections.** The root, the Apps hub, and the category headers used to look almost identical to the leaf cards (only a slightly larger font). They now get a colour-tinted fill, a full-colour border, a glow, and a bigger dot, so the columns' headers stand out.
  - **Flat view — hovering now actually dims the rest.** The intro animation's `clearProps` only cleared `transform`, leaving an inline `opacity: 1` on every node that overrode the hover-dim class, so hovering did nothing. Clearing opacity too lets the dim apply: hovering a node fades everything except it and its connected cluster (down to 0.2).
  - **Graph view — the hover popover no longer covers nodes.** It was pinned at `top-24`, right on top of the categories that fan upward from the centre. Moved it to the top edge and, so a node never sits behind it at any viewport size, taught the simulation a keep-out: while the popover is up, nodes within its rectangle get pushed down past its bottom edge (read from the popover's real DOM rect, inverse-mapped through the frozen fit). The push isn't alpha-scaled so it holds at rest, skips pinned nodes (root and the focused node, which stays under the cursor), and releases when you move away. Verified in the browser: zero node centres under the panel, with a comfortable buffer.
  - **Graph view — a focused node's neighbours no longer spread off screen.** Hovering a category with many write-ups pushed some of them past the viewport edge, because the fit is frozen during a hover (to hold the focused node under the cursor) so the graph can't zoom out. Added a containment force, active only while a hover is up, that pulls any node past the visible edge back inside — with extra clearance at the bottom so labels don't collide with the legend/hint chrome. Verified: hovering the busiest category leaves zero nodes off screen or over the bottom pills.
  - **Flat view — the root node is no longer hidden behind the header.** `paul-explore` sat at the top of the column layout, under the ~120px fixed header. Dropped the root (and the column row below it) down so it clears the header.
  - **Flat view — progressive disclosure.** The flat view now opens collapsed to just the root and its section headers (Apps + the thought categories). Hovering a header reveals that section's items; it stays open after you move away and only collapses when you hover a different header. Edges and the canvas height follow what's shown. Hovering a header never dims the other headers (they're the persistent navigation) — only hovering an item fades the rest, and never the headers.
  - **Flat view — hovering a card expands it to its full label.** Cards truncate to fit their column; on hover the hovered card grows to its full, untruncated text and floats above the rest. It never shrinks below its resting width, so a short-label card (e.g. the root) doesn't shrink out from under the cursor and flicker.
  - **Graph view — a "zoom out" hint when zoomed in.** When you've zoomed in or the viewport is genuinely tiny, a hint pill suggests zooming out — shown only when nothing is hovered so it never collides with the popover. Zoom is estimated absolutely (page zoom shrinks the CSS viewport while the window frame stays, so `outerWidth / innerWidth` ≈ the zoom factor), independent of the zoom level at page load.
  - **Both views — the bottom chrome pills no longer overlap.** The centered interaction hint shared the bottom row with the legend and corner nav, so they collided at narrower/zoomed widths. The hint now lifts onto its own row below ~1400px and stays inline above it.

## 2026-07-24 - version 1.0.5

- fixed the landing graph's category nodes linking to the top of `/thoughts` instead of the matching section. Every category node (Design & UI, Performance, Security, …) had a hardcoded `href: "/thoughts"`, so clicking one dropped you at the page top with no indication of where its write-ups were. Added a shared `categoryAnchor()` helper, tagged each category `<section>` on the `/thoughts` index with that id (plus `scroll-mt-20` so the sticky header doesn't cover the heading), and pointed the category nodes at `/thoughts#<anchor>`. Individual write-up nodes already deep-linked correctly; this was only the category hubs. Tested: the anchor slugs, the graph hrefs, and a render cross-check that every category deep-link resolves to a real section on the index
- made the deep link actually scroll on arrival. Because the index is client-rendered (and shows the loading.tsx skeleton first), the browser's one-shot hash jump fires before the target section is in the DOM and Next never retries, so `/thoughts#architecture-backend` sat at the top. Added a mount effect that re-runs the jump via `scrollIntoView` (which honours the section's scroll-mt). Verified in the browser: the section lands just below the sticky header

## 2026-07-24 - version 1.0.4

- trimmed the README down to what actually belongs in a repo README. It had grown to ~390 lines that reproduced the site itself — a per-feature deep-dive for every page, a "Key technical decisions" list, and an ~80-bullet "Things I learned" log, all of which are the live site's and the `/thoughts` write-ups' job to tell. Removed those three sections, condensed the two public/login feature lists into one compact index of links to the live routes (plus a pointer to `/thoughts`), and kept the parts a README is actually for: run-locally steps, tech-stack and deployment tables, and project structure. From 389 lines to ~140
- corrected the feature/auth lists while trimming — the old README had wrong routes and wrong auth labels. Real auth-gated set (verified against prod: 307 to `/auth/login`) is exactly `/vitals`, `/settings`, and `/calendar*`, matching the `proxy.ts` middleware. Fixed: "NBA Stats" was listed as login-only but the fantasy NBA pages (including player stats at `/fantasy/nba/player/stats`) are public; the TCG browser is `/tcg/pokemon` not `/tcg`; the Pokédex is `/graphql` not `/pokedex`; there is no `/nba` route

## 2026-07-23 - version 1.0.2

- moved the learn-page demos off their hand-rolled play/step engines and onto the shared `useStepPlayer` hook. Fifteen widgets across nine lessons (two-pointers, binary-search, sliding-window, hash-maps, stacks-queues, dynamic-programming, recursion-backtracking, trees-graphs, async-patterns) each carried their own ~40-line copy of the same stepIdx + interval logic — the exact duplication the hook was extracted to kill. They now destructure `advance`, `play`, `stop`, `reset` from the hook and keep only their own bits: the visualization, and the target/preset/snippet pickers that reset the player before swapping data. Behavior is unchanged — the hook keeps the synchronous ref write so batched interval ticks stop exactly on the last step. Verified page by page: `tsc`, `eslint`, `next build` (all 14 learn routes prerender static), the hook's 6 unit tests, and a click-through of Play/Step/Reset on the migrated demos. That closes the second follow-up noted in 1.0.0

## 2026-07-23 - version 1.0.1

- finished the `ThoughtLayout` rollout: moved the remaining 33 chat-style write-ups off their hand-rolled scaffold and onto the shared component, using its toggle mode. Each page kept its own `useState` view flag, breadcrumb header, "Dev notes" eyebrow + heading + intro, and the summary/chat branch inline — now they pass `breadcrumb`, `title`, `intro`, `chat`, and their sections and let `ThoughtLayout` own the shell and the summary/chat toggle. Purely structural: the section and conversation content moved across verbatim (only the wrapper and its indentation changed), so nothing about how the pages read or render changed. One incidental tidy — `api-backend-overhaul` had used `space-y-12` for its section stack where every other page used `space-y-10`, so it now matches. That closes the follow-up noted in 1.0.0; the whole `/thoughts` section is on one layout, so a fix to the shell lands everywhere at once

## 2026-07-23 - version 1.0.0

- extracted the shared dev-notes scaffold every thoughts write-up had been repeating by hand into a single `ThoughtLayout` component. The page shell, the breadcrumb header (with the optional summary/chat toggle), and the "Dev notes" eyebrow + heading + intro of the summary view now live in one place, so a cross-cutting fix to any of them lands everywhere instead of being copy-pasted across pages. Migrated the two summary-only write-ups (`v3-redesign`, `project-review`) onto it as the pilot; the toggle-mode adoption for the remaining chat-style pages follows incrementally since each wires its own conversation content. Also caught a pre-existing contrast miss while in there — the "notes" tag on the v3 write-up was `text-muted` at 10px (3.8:1), now `text-foreground/70` — so both pages pass the axe scan at WCAG 2.1 AA and best-practice with zero violations. Ships as 1.0.0

## 2026-07-23 - version 0.25.82

- extracted the learn-page step player into a shared `useStepPlayer` hook. Each of the 14 lessons hand-rolled the same ~40-line play/step/reset engine — and the same play/advance off-by-one bug (a batched interval tick reading a stale index and overrunning the steps array) had to be fixed in every one of them. The hook owns that logic once, keeping the crucial detail: the step index is written to a ref synchronously inside advance/play, so ticks read a fresh value and stop exactly at the last step. It also adds the keyboard control the review wanted — an `onKeyDown` handler (arrows to step, space to play/pause) a focusable container can spread on. Unit-tested (6 tests: advance/back bounds, reset, play-to-end without overrun, replay-from-end, keys). The per-lesson migration onto the hook follows incrementally, since each lesson wires its own animation refs

## 2026-07-23 - version 0.25.81

- audited the direct `fetch()` calls in client components (the review flagged ~26 as possibly bypassing TanStack Query). The audit found the count was misleading: almost all are legitimate — inside a query/mutation `queryFn`, the fire-and-forget Web Vitals beacon (which must not be a Query), or lesson demos that are literally _about_ `fetch`. The one genuine bypass was the referral-links demo recording a click with a raw lib call plus a manual `stats.refetch()`. Added a `useRecordReferralClick` mutation that invalidates the stats query on success, and moved the demo onto it — so the count updates through the cache, no manual refetch

## 2026-07-23 - version 0.25.80

- added a `withBackend()` wrapper so the authenticated BFF proxy routes stop repeating their auth + failure plumbing. Each proxy route hand-rolled the same shape: resolve the token (401 on failure), fetch the backend, catch a thrown network error into a 502, log. `withBackend(label, handler)` owns the auth and the 502-on-throw with consistent logging; routes keep only their own fetch + status mapping. Adopted it across the calendar event routes (calendars, events, events/[id]) — covering GET/POST/PUT/DELETE and dynamic params — as the proven pattern; the remaining proxy routes can move over incrementally. (The operator/tcg routes flagged in the review aren't proxies — local mock data / an SDK — so they don't need it.) Unit-tested: 401 when the token can't resolve, a clean 502 when the handler throws, and passthrough on success

## 2026-07-23 - version 0.25.79

- fixed the work-portfolio explainer dialog so it reliably closes on Escape. Two real bugs: Escape only closed the dialog when focus had already landed inside it (which raced the focus effect, and left mouse users — whose focus is still on the trigger — unable to close it at all), and a pending 350ms hover-to-open timer could immediately reopen what you just closed. Escape now closes it whenever it's open, and closing cancels the hover timer. The previously-flaky e2e is now deterministic (4/4)
- added a one-line "what am I looking at" intro to the operator fleet dashboard so a cold visitor gets context before the dense grid

## 2026-07-23 - version 0.25.78

- de-duplicated the fantasy filter bars into two shared components. The four fantasy pages each hand-rolled the same `<section>` + styled `<select>` (7 copied selects, a per-file `selectChevron`/`selectStyle` pair) — the accessibility pass had to fix each one individually. Extracted a `LabelledSelect` UI primitive (label span + accessible name + the shared chevron styling, once) and a `FilterBar` wrapper (the named landmark + centered row) and moved court-vision, player-stats, matchups, and league-history onto them. The copied styles are gone; the next filter/a11y change is a one-file edit. Verified: the fantasy a11y e2e still pass

## 2026-07-23 - version 0.25.77

- v3 force-graph now has unit coverage (21 tests). The pure helpers were the riskiest, most-reused, least-tested code in the repo — `simulation.ts` and `graphData.ts` take plain data in and out but had no tests. Covers: the graph-data wiring (a node per feature/write-up, unique ids, every edge resolves, a bridge for every `thoughtsHref`, root wired to hub + categories) and the layered layout; and the physics — the root pins at the origin, forces behave (overlapping nodes repel, connected far-apart nodes spring together, lone nodes fall toward centre), alpha decays to its floor with finite positions, settled nodes never stack on one point, `reheat` only ever raises alpha, and the reduced-motion radial layout spreads to distinct points

## 2026-07-23 - version 0.25.76

- added `/thoughts/project-review`: an evidence-backed review of the whole codebase, gathered from an axe scan across every route, a lines-of-code/duplication census, a production build, and a test-file census. Findings, each with why-we-looked, pros/cons, and the expected gain: ~37% of `src` (~35,500 lines) is prose authored as React with no shared layout (highest-leverage refactor → MDX + a shared ThoughtLayout); the fantasy filter bar is copy-pasted 5× (7 duplicate selects); the v3 physics engine (1,503 lines, pure and load-bearing) has zero tests; BFF error handling is inconsistent (35/46 routes); the v3 landing carries product-grade engineering for a page most visitors skim (the honest answer to "did we overfit"); plus a per-feature UX pass and an ROI-ordered roadmap. Includes the one place with real before/after numbers — the accessibility work (2 → 14+3 scanned routes, AA → AA+best-practice, ~120 contrast + ~10 landmark violations → 0). registered it in the graph + thoughts index

## 2026-07-23 - version 0.25.75

- accessibility colour-contrast pass (WCAG AA) plus the remaining structural fixes across the last six public routes, so every public route now passes AA + axe best-practice. tinted-badge text (the GraphQL Pokémon type pills via `POKEMON_TYPE_COLORS`, and the fantasy/playoffs pills) is now theme-aware — a darker shade in light mode, the bright shade kept for dark; the fantasy matchup team colours (`#00D4FF` / `#FF6B35`) get accessible light-mode variants while the win-bar fills keep the brand colour; the motion-lab dark-UI label opacities were raised (and its gesture-card palette deepened one step so white labels clear contrast); operator status colours (success/warning) went theme-aware and its primary tab uses `primary-600`. structural fixes on the same routes: `<main>` on graphql/lab-motion, named `<section>` filter bars + named `<select>`s on the fantasy pages, the sr-only `h1`s moved inside `<main>`, a labelled + focusable scroll region in the motion lab, an accessible name on the leaderboard's spacer `<th>`, and the operator store-card heading promoted to `h2` for correct heading order. extended the public a11y e2e spec to all fourteen fixed routes
- with this, the whole scanned surface — public routes here + the authenticated routes (calendar / vitals / settings) — is clean at AA + best-practice

## 2026-07-23 - version 0.25.74

- accessibility sweep across the rest of the public routes to meet AA + axe best-practice, for the routes whose only issues were structural. added `<main>` landmarks to `/tcg/pocket`, `/tcg/pokemon/sets`, and `/lab/particles`; named the previously-unnamed controls (the particle-lab range sliders and mouse-attraction toggle, and the fantasy team/player selects); wrapped the fantasy filter bars in named `<section>` landmarks and moved their sr-only `h1` inside `<main>`; and gave `PageHeader`'s breadcrumb nav an `aria-label` ("Breadcrumb") so it's distinguishable from a page's other navs — one shared fix that clears `landmark-unique` on every learn topic page. added public e2e a11y coverage for the eight now-clean routes (learn, learn/binary-search, work-portfolio, tcg/pocket, tcg/pokemon/sets, lab/particles, and the fantasy court-vision + player-stats pages). the routes that also need colour-contrast work (graphql, operator, lab/motion, some fantasy pages) are handled in the contrast follow-up

## 2026-07-22 - version 0.25.73

- raised the automated accessibility bar in the shared `checkA11y` e2e helper from WCAG 2.1 A/AA to AA + axe best-practice (a single main landmark, all content contained by landmarks, a top-level heading, non-redundant alt text, heading order), and fixed the routes it flagged: wrapped `/tcg/pokemon` (browse), `/tcg/pokemon/card/[cardId]` (detail), and `/calendar` content in `<main>`, and marked the browse card image decorative (`alt=""`) since the card name is already the link's visible text (`image-redundant-alt`). `/vitals` and `/settings` already had a main + heading. verified against the public landmark + axe e2e

## 2026-07-22 - version 0.25.72

- v3 landing: replaced the scrolling landing/hub with an interactive node graph of every feature and write-up, wired by category and by each feature's own notes (the existing `thoughtsHref`). two views toggled by a switch in the header — a draggable force-directed graph and a flat grouped-column layout. the force layout is a hand-rolled physics sim (repulsion, springs, gravity, collision) that runs in a rAF loop and is written straight to the DOM; it runs in an abstract coordinate space and the renderer fits-and-scales it to the viewport every frame, so "lay out" and "use the available space" are decoupled. on phones the flat view becomes a stacked, grouped list. GSAP for the intro reveal and click sparks; an animated aurora backdrop. wired into `page.tsx`'s `VERSIONS` registry as the current version — v1/v2 stay reachable via `?version=` and show a version-aware banner. new dependency: gsap
- v3 interaction hardening: disabled native link drag (the nodes are anchors) so dragging actually works; freeze the viewport fit while dragging/focusing and pin the focused node so it stays under the cursor as neighbours push away; label-aware collision so label boxes (not just dots) never overlap; the neighbour push is delayed ~0.5s so the highlight locks in first
- v3 accessibility: real `main` / `header` / `nav` landmarks and a single `h1`, a visible focus ring on every node with keyboard-openable links, `aria-hidden` on decorative layers, and a static reduced-motion layout — passes the axe WCAG 2.1 AA scan with zero violations
- v3 performance: the rAF loop sleeps when the graph settles, positions are written to the DOM instead of through React state (no per-frame re-render), force/radius buffers are reused instead of allocated each frame, GSAP tweens are killed on unmount, and the flat view is dynamically imported so its code stays out of the initial bundle
- added the `/thoughts/v3-redesign` write-up (design, the hand-rolled physics, the interaction bugs, the audit) and registered it in the graph + thoughts index

## 2026-07-22 - version 0.25.68

- added a doctor.config.json that mutes react-doctor's no-array-index-as-key rule after auditing all 65 hits (all static/append-only lists, recharts Cells, or pure-render maps; the reorderable lists already use stable ids). the rule key needs the react-doctor/ prefix or it silently no-ops. wrote up the audit and the config gotcha on the thoughts page

## 2026-07-22 - version 0.25.67

- react-doctor follow-up (framer-motion sample): mounted a LazyMotion provider app-wide (domMax features, non-strict) and converted three components from motion to the lighter m — proves the recipe before sweeping the remaining ~50 files. verified the converted components still animate. documented on the thoughts page
- fixed a stepper overrun the new tests caught: the play/advance guard read stepIdxRef, but that ref is only refreshed by an effect after commit, so batched interval ticks read a stale value and ran stepIdx off the end of the steps array (crash). now the callbacks write the ref synchronously, so back-to-back ticks stop at the last step. also reset the ref on replay-from-end. applies to all nine learn steppers. wrote up the timing gap on the thoughts page

## 2026-07-22 - version 0.25.66

- added tests for the learn-page steppers: a parameterized suite over all nine pages that locks in the play/step/reset contract (stepping advances the counter, reset returns to the start, play runs to the last step and stops) — the behavior the recent react-doctor refactor touched, previously untested
- added matchMedia, IntersectionObserver, and ResizeObserver polyfills to the shared test setup so component tests can render pages that use them

## 2026-07-22 - version 0.25.65

- updated the React Doctor thoughts page to close the loop on the stepper story: the "fought back" section now shows the correct fix shipped across all ten steppers, with a before/after

## 2026-07-22 - version 0.25.64

- react-doctor fixes: reworked the ten learn-page steppers so the play/advance controls stop the run from the interval/handler (via a synced ref) instead of calling stop() inside the setStepIdx updater — clears every impure-updater finding there with no setState-in-effect, and playback/step/reset behavior is unchanged

## 2026-07-22 - version 0.25.63

- Email Studio: swapped the imported-image preview from a raw <img> to next/image (fill + unoptimized, since it's a local data URL), clearing the last lint warning. documented on the thoughts page

## 2026-07-22 - version 0.25.62

- filled in the remaining before/after snippets on the React Doctor thoughts page (GraphQL typewriter, infinite calendar scroll, and the graphql proxy guard) so every fix on the PR has one

## 2026-07-22 - version 0.25.61

- react-doctor fixes: moved two operator timestamps' toLocaleString() out of render into a useSyncExternalStore hook (server renders empty, client fills in) so there's no hydration mismatch and no setState-in-effect. documented the fix on the thoughts page

## 2026-07-22 - version 0.25.60

- react-doctor fixes: memoized the Theme and Toast context values so consumers stop re-rendering on every provider render

## 2026-07-22 - version 0.25.59

- added before/after code snippets to each fix on the React Doctor thoughts page, including the before/attempt/correct triptych for the stepper fix that fought back

## 2026-07-22 - version 0.25.58

- added a "React Doctor" dev-thoughts page documenting the full journey of the static-analysis pass: the fixes that landed, the fix that fought back (and got reverted), the false positives, what was deferred and why, and what the tool got right and wrong

## 2026-07-22 - version 0.25.57

- react-doctor fixes: check response.ok before reading the body on the /api/me and calendar-cards fetches (fetch does not reject on 4xx/5xx), and guard the graphql proxy's json parse so a non-JSON upstream error can't throw

## 2026-07-22 - version 0.25.56

- react-doctor fixes: gave the NBA playoff auto-save effect a proper cleanup (aborts the in-flight save and clears the reset timer on unmount) so it can't set state after the component is gone
- moved side effects out of state updater functions (which React may replay) in the game demo, weather + fleet-analytics preference toggles, the landing GraphQL typewriter, and the infinite calendar scroll — updaters are now pure, with the persistence/timer/scroll work done in effects or handlers
- added an explicit type="button" to 48 buttons across 30 files (none in forms) so none of them can accidentally act as a submit

## 2026-07-22 - version 0.25.55

- work-portfolio now keeps both tickers pinned to the viewport and scrolls the demo area between them when it needs more height, instead of the page growing and pushing a ticker off screen
- drove the ticker's ambient loop with scrollLeft instead of a CSS transform, which fixes the empty space you could scroll into (the transform had shifted the content out from under the scroll area)

## 2026-07-22 - version 0.25.54

- fixed NFT transfer-mode drag the same way as the Post Queue board: the dragged chip now follows the cursor across both wallet panes (drawn in a drag overlay instead of clipped inside its own pane) and drops wherever the pointer is

## 2026-07-22 - version 0.25.53

- work-portfolio tickers are now real horizontal scroll containers, so every project and feature chip is reachable by scrolling (wheel, trackpad, drag, or touch) instead of only appearing as the marquee passes. the ambient auto-scroll still runs and pauses on hover/touch; scrollbar is hidden
- fixed the WalletConnect connect flow in the gamer-hub demo: allowed the WalletConnect verify iframe in the CSP frame-src, and patched the QR library (cuer's `qr` dep rejected the `border: 0` it is called with) so the connect QR renders instead of crashing the modal

## 2026-07-22 - version 0.25.52

- fixed Post Queue drag-and-drop: the dragged card now follows the cursor across columns (drawn in a drag overlay instead of clipped inside its own column) and you can drop it straight into any column, skipping over one, instead of only moving one column at a time

## 2026-07-21 - version 0.25.51

- fixed the work-portfolio wallet and referral demos being blocked by the Content-Security-Policy: allowed the referral API, the WalletConnect relay/endpoints, and the wallet RPC hosts in connect-src (plus wallet icons in img-src), and pinned the wagmi RPC endpoints so the allowed hosts stay in sync with what actually gets called

## 2026-07-21 - version 0.25.50

- final polish pass: updated the README for the rebuild (real wallet connect, referral service, drag-and-drop editors, simulated agent UI) and corrected the feature and project counts. full suite and axe a11y checks green

## 2026-07-21 - version 0.25.49

- rewrote every work-portfolio feature explainer into a longer, interview-style talk-through (what it did, the hard part, the skill shown) and brought the real-vs-mocked notes up to date with everything that became real across the rebuild

## 2026-07-21 - version 0.25.48

- LLM Assistant now shows the full set of agent-UI patterns (all simulated): an agent/chat mode toggle, a plan of steps that ticks off, the tool-call row running then done, streamed tokens, citation chips, and stop/retry controls

## 2026-07-21 - version 0.25.47

- Workflow Editor is now editable: drag nodes around the graph, edit a node's label and config in place, and add or remove connections between nodes

## 2026-07-21 - version 0.25.46

- Email Studio blocks are now editable in place (heading, body, button text type right in the preview) and image blocks import a local file straight to a data URL, no server

## 2026-07-21 - version 0.25.45

- Dashboard Designer drag-drop reworked on dnd-kit: drag a widget by its title onto another to drop it into that slot, or onto a trailing zone to send it to the end, so it lands in empty cells reliably. move and resize buttons still work

## 2026-07-21 - version 0.25.44

- Auth Flows fields are now actually typeable with inline validation (email format, password length, matching confirm, 6-digit code). still a walkthrough, nothing authenticates

## 2026-07-21 - version 0.25.43

- Referral Links now shows real click stats from the API, polling so the total ticks up, with a recent-clicks list and proper loading and empty states. an "open link" button records a click so you can watch it move

## 2026-07-21 - version 0.25.42

- Referral Links now creates real links against the portfolio_api: pick where it points on paulsumido.com, optionally name the slug, and the server enforces uniqueness (a taken slug comes back as a friendly error). shows the created link with copy

## 2026-07-21 - version 0.25.41

- UA Campaign Builder is now a stepped flow (basics, targeting, review) that only lets you move on once the campaign has a name, with the live preview card carrying across every step

## 2026-07-21 - version 0.25.40

- Web3 Gamer Hub now uses a real wallet connect (the shared wagmi/RainbowKit setup): connect a browser wallet and it shows your actual address, ENS, and balance. the NFT grid stays fixture data. the demo mounts its own Web3Provider so wallet code only loads here, not app-wide

## 2026-07-21 - version 0.25.39

- Web3 Gamer Hub: added a transfer mode with two wallet panes, drag an NFT from one to the other (or use the arrow button) to move it across, both grids update. simulated, no real transaction

## 2026-07-21 - version 0.25.38

- Web3 Gamer Hub: click an NFT to open a detail modal with its metadata, attributes, and a provenance/history timeline (fixture data)

## 2026-07-21 - version 0.25.37

- each Public Dashboards slug is now actually its own dashboard: different chart type (line, bar, area, radial), its own tiles, and metrics that read the right way (counts, percentages, dollars, latency) instead of the same layout recolored. added an acquisition slug too

## 2026-07-21 - version 0.25.36

- Public Dashboards now shows the JSON config each slug renders from, in a read-only syntax-highlighted panel, so you can see the config-in dashboard-out idea directly

## 2026-07-21 - version 0.25.35

- the Conference Game minigame now runs a 20-second round with a countdown, a game-over screen, a locally-persisted best score, and a play-again button

## 2026-07-21 - version 0.25.34

- fixed the Conference Game demo hanging on "building": the booth build now loads to 100% and drops into a small reflex minigame (tap the targets to score) instead of an endless spinner

## 2026-07-21 - version 0.25.33

- the AI Content Module can now "post to social (not really)": a confirm modal lets you pick a character voice (Hype Announcer, Grumpy Veteran, Lore Keeper, Meme Lord) and posts the copy restyled in that voice, streamed in

## 2026-07-21 - version 0.25.32

- Admin Suite rows can now reassign in place: move a user to another org, a key to another owner, or a config to another org, all persisted locally

## 2026-07-21 - version 0.25.31

- reworked the Admin Suite into a tabbed console (orgs, users, API keys, configs) with create flows that assign each new user/key/config to an org or user, plus per-key reveal/copy. Persists to local storage (local memory), no backend, via a new `usePersistentState` hook

## 2026-07-21 - version 0.25.30

- made the authenticated e2e login setup resilient to fix intermittent CI timeouts: it retries the Auth0 login once from a clean state, handles an occasional consent screen, and gives the login-to-app redirect a longer (45s) timeout

## 2026-07-21 - version 0.25.29

- reworked Per-title Dashboards (portal v1) into a config-driven view: one config array drives every title's dashboard, with a single mode that reskins per title and a compare mode that diffs two titles' KPIs with per-metric deltas and an overlaid chart

## 2026-07-21 - version 0.25.28

- computed the Pareto chart's cumulative line without a mutable render-scoped variable, satisfying the react-compiler immutability lint

## 2026-07-21 - version 0.25.27

- reworked Standard Analytics into an interactive dashboard: KPI cards double as metric selectors and a range (7/30/90d) and segment (all/new/returning) filter recompute a live area chart per domain tab. Also fixed the chart not drawing (recharts needs a definite-height parent)

## 2026-07-21 - version 0.25.26

- Chart Library charts can now be renamed and re-accented through a settings modal (opened from a gear on each chart); the accent recolors that chart's series via a scoped CSS variable

## 2026-07-21 - version 0.25.25

- Chart Library charts now use a shared design-system tooltip (a label plus a colored swatch and formatted value per series) instead of the default recharts one

## 2026-07-21 - version 0.25.24

- fixed the Chart Library focus mode: recharts charts rendered blank because their flex container measured zero height on mount; the focused chart now has a concrete min-height and renders

## 2026-07-21 - version 0.25.23

- expanded the Chart Library demo to all 17 chart types (added cohort heatmap, Pareto, sentiment word cloud, DAU trend/KPI, DAU-vs-MAU, session histogram, regional split, stacked revenue, correlation scatter, balance radar, and KPI tiles), all re-rolling on one seed

## 2026-07-21 - version 0.25.22

- removed unused `@dnd-kit/sortable` and `@dnd-kit/utilities`; the kanban only needs `@dnd-kit/core` (they can come back if a later drag demo needs sortable)

## 2026-07-21 - version 0.25.21

- Character Sheets now has a roster of characters and a stepped create modal (identity, then class, then the stat-point budget) for adding new ones

## 2026-07-21 - version 0.25.20

- Community Mode likes now tick up live on an interval, and clicking a post opens an analytics modal with its likes, replies, and a like-over-time trend

## 2026-07-21 - version 0.25.19

- Community Mode now lets you compose a new post or reply to a post through a modal; replies thread under their post with a count

## 2026-07-20 - version 0.25.18

- Post Queue kanban cards now open an edit modal on click (or keyboard activation) to change a post's title, scheduled day, and column

## 2026-07-20 - version 0.25.17

- reworked the Post Queue demo into a kanban board (Backlog / Scheduled / Published): cards drag between columns with dnd-kit, with keyboard-reachable move buttons as the accessible equivalent, and the week strip recomputes. Adds `@dnd-kit`

## 2026-07-20 - version 0.25.16

- scoped the wallet provider off the root layout so wagmi/RainbowKit and their telemetry no longer load (and trip the site CSP) on every page. It will mount around the gamer-hub NFT demo when that lands, keeping wallet code off pages that do not use it

## 2026-07-20 - version 0.25.15

- added a live store inspector to the Campaign Manager demo: a redux-devtools-style pane showing the dispatched-action log and a snapshot of the store, updating as you create and toggle campaigns

## 2026-07-20 - version 0.25.14

- reworked the Campaign Manager demo: creating a campaign now runs through a stepped modal (basics, then targeting/schedule, then a review) with progressive disclosure and per-step gating, backed by a reducer, instead of the inline one-field form

## 2026-07-20 - version 0.25.13

- marked the wallet/referral public exports (`ConnectWallet`, `useCreateReferral`, `useReferralStats`, `getReferral`) with `ts-prune-ignore-next` so the dead-code CI passes; the demos that consume them land in later phases

## 2026-07-20 - version 0.25.12

- added a typed client and react-query hooks for the portfolio_api referrals endpoints (create, resolve, click, stats), for the upcoming referral-links demo

## 2026-07-20 - version 0.25.11

- added a reusable `useWallet` hook (address, ENS, balance, connection status) and a design-system-styled `ConnectWallet` button, both usable anywhere under the wallet provider

## 2026-07-20 - version 0.25.10

- added app-wide wallet-connect support (wagmi + viem + RainbowKit) via a `Web3Provider` mounted in the root layout, themed to match light/dark. Groundwork for the gamer-hub wallet demo and reusable across the app. The WalletConnect project id reads from `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID` (injected wallets work without it)

## 2026-07-20 - version 0.25.9

- trimmed the work-portfolio stage padding and gaps so the demo surface gets a bit more room, groundwork for the demos that now use the extra space

## 2026-07-20 - version 0.25.8

- the work-portfolio info popup now stays open once shown (whether opened by hover or click) until you dismiss it with the close button or Escape; hovering away or pressing outside no longer closes it

## 2026-07-20 - version 0.25.7

- removed the Economy & Financial Health demo from the work-portfolio catalog and registry; it overlapped too much with the other analytics demos to earn its slot in the revamp

## 2026-07-20 - version 0.25.6

- gave the Work Portfolio hub card an animated mini dual-ticker preview (two rows of accent-dotted chips marqueeing in opposite directions, mirroring the real feature) so it stands out, with a static fallback under prefers-reduced-motion

## 2026-07-20 - version 0.25.5

- reordered the feature categories on the hub and landing so Engineering, Labs, and the everyday tools lead, and filed Work Portfolio under Engineering in both places

## 2026-07-20 - version 0.25.4

- bumped `@paul-portfolio/css` to 0.4.1, which fixes the ghost button label losing contrast on hover in dark mode. The work-portfolio ticker chips read correctly on hover now

## 2026-07-20 - version 0.25.3

- removed the Streaming Ops demo and its Ops Console project from the work-portfolio catalog, registry, and tests, trimming the set down as part of the demo revamp

## 2026-07-20 - version 0.25.2

- updated menu settings to include Work Portfolio

## 2026-07-20 - version 0.25.1

- fixed the work-portfolio tickers so chips under the trailing (cloned) half of a marquee are clickable again. The aria-hidden clone was `inert`, which kills pointer events, so everything to the right of the last real chip (e.g. past Analytics Portal v2 in the top ticker, and intermittently in the bottom one) was a dead zone. The clone now stays out of the a11y tree and the tab order but is clickable
- added the shared `PageHeader` to the work-portfolio page, so there's a back link to the dashboard and a light/dark theme toggle. The stage fills the space below it without scrolling
- known follow-up: the ghost chip label loses contrast on hover in dark mode. That's a design-system bug (`.btn--ghost:hover` uses a fixed light neutral); fixed in `@paul-portfolio/css` 0.4.1 and lands here on the next dependency bump

## 2026-07-19 - version 0.25.0

- version-only bump to control merge order (sits after the ds-backed-primitives stack). No functional change

## 2026-07-19 - version 0.24.0

- version-only bump to control merge order (sits after the work-portfolio stack). No functional change

## 2026-07-19 - version 0.23.5

- bumped `@paul-portfolio/react` and `/css` to 0.2.0 and `/tokens` to 0.1.9, which add IconButton, Textarea, InfoTip, Switch, Spinner, and Divider to the shared design system
- re-backed `components/ui/IconButton` onto the design system's `IconButton` (it was hand-rolled Tailwind before), so its styling now comes from the shared `.icon-btn` class like Button and Input already do. Kept it a thin wrapper so every call site keeps working. Left `Textarea` and `InfoTip` local for now: their local versions are richer than the new DS ones (a character counter / hideLabel on Textarea, rich `ReactNode` popover content on InfoTip), so backing those cleanly needs a DS enhancement rather than a lossy rewrap

## 2026-07-19 - version 0.23.4

- moved the content/ops/game demos onto design-system primitives: the campaign-manager name field and character-sheet name/class are `Input`, the character-sheet stat steppers and post-queue reorder controls are `IconButton`, and the streaming-ops run-script button is a `Button`. Accent CTAs (Create, Connect wallet, Start demo), the like buttons, and colored status toggles stay as-is

## 2026-07-19 - version 0.23.3

- moved the UA-batch demos onto design-system primitives: the signup wizard fields, campaign-builder name/reward, and referral handle are now `Input`; the signup Back / Start-over and admin reveal/copy buttons are `Button`. Accent CTAs (Next, Submit, Copy link, Generate), the budget slider, channel select, and template chips stay as-is

## 2026-07-19 - version 0.23.2

- moved the portal-v2 demos' neutral controls onto design-system primitives: the wallet-lookup address field and the LLM message field are now `Input`, the dashboard-designer palette and email-studio add-block buttons are `Button`, and the widget move/resize/remove controls are `IconButton`. Accent CTAs (Look up, Send), tabs, and segmented toggles stay as-is

## 2026-07-19 - version 0.23.1

- swapped the chart library's neutral controls onto design-system primitives: the Reroll button is now a `Button`, and the focus-mode prev/next are `IconButton`s from `@/components/ui`. Left the Grid/Focus segmented toggle custom (no segmented-control primitive)

## 2026-07-19 - version 0.23.0

- moved the work-portfolio chrome onto the app design-system primitives instead of hand-rolled buttons: the stage arrows, the chip info buttons, the explainer close, and the stage-header info button are now `IconButton`, and the ticker chip select body is a ghost `Button`, all from `@/components/ui` (which wraps `@paul-portfolio/react`). Kept the explainer window's anchored positioning custom since the shared `Modal` is centered-only

## 2026-07-19 - version 0.22.1

- work-portfolio write-up and docs, closing out the feature. Added a `/thoughts/work-portfolio` dev-notes page (summary + chat views) covering the reasoning: reconstruction over emulation, anonymizing client work and enforcing it with a test, the no-new-deps rule, the dual-ticker UX and its click-a-moving-target tradeoff, and shipping the whole thing as merge-order-independent PRs. Registered it in the thoughts hub
- listed the page in the README feature list and noted both routes in the architecture map

## 2026-07-19 - version 0.22.0

- work-portfolio e2e coverage (public Playwright project): intro state, clicking a feature chip and a project chip, arrow + keyboard navigation, `?feature=` deep link, and the explainer window open/close. Freezes CSS animations in the ticker-click tests so the marquee can't move mid-click

## 2026-07-19 - version 0.21.6

- wallet + NFT inventory demo from the gamer hub, the last of the 24: a fake wallet-connect that reveals an on-chain asset grid with rarity-tagged items. With this the whole demo set is wired, once all the demo PRs land every ticker feature has a real reconstruction behind it

## 2026-07-19 - version 0.21.5

- conference game demo: a faux game-embed frame with a booth-build start screen and a running-scene state, plus a note on how the original streamed WebGL gameplay events back into the analytics pipeline. The real engine build isn't shipped, so this stands in for the embed pattern

## 2026-07-19 - version 0.21.4

- streaming ops demo from the ops console: a topic table with consumer-lag badges (green/amber by threshold) and a fake maintenance console that appends rebalance-script output on run. Brings in a copy of the seeded-RNG helper for this batch

## 2026-07-19 - version 0.21.3

- character sheet demo from the content engine: edit a game character's name and class and spend a 30-point stat budget across STR/AGI/INT/LCK with live bars, capped both per-stat and at the total budget

## 2026-07-19 - version 0.21.2

- community mode demo from the content engine: a likeable community feed with a per-post engagement bar and a running total, standing in for the posts and community-analytics views

## 2026-07-19 - version 0.21.1

- post queue demo from the content engine: a reorderable list of scheduled posts (move up/down) with a week strip that shows how many posts land each day, recomputed from the queue

## 2026-07-19 - version 0.21.0

- first content-batch demo, the content engine's campaign manager: a list with a create form and an inline draft/live status toggle, standing in for the original's CRUD routes

## 2026-07-19 - version 0.20.6

- auth flows demo, last of the UA batch: a walkthrough of the identity screens (sign in, verify email, reset password, wallet passport) with dot navigation and a next-screen cta. Read-only fields, nothing authenticates, it's the shape of the hosted-identity flows. Also moved the referral-links seed write off the synchronous effect path for lint

## 2026-07-19 - version 0.20.5

- referral links demo from the UA tools: type a handle to mint a referral link, copy it, and watch a simulated click counter tick up (seeded off the handle so it's stable). Brings in a copy of the seeded-RNG helper for this batch

## 2026-07-19 - version 0.20.4

- campaign builder demo from the UA tools: a form (name, reward, budget slider, channel) with a live preview card that updates as you type, including an estimated-installs figure derived from the budget

## 2026-07-19 - version 0.20.3

- AI content module demo from the platform console: pick a template (patch notes, event teaser, store blurb), hit generate, and the canned copy streams in word by word. No model behind it, just the shape of the assisted-writing flow

## 2026-07-19 - version 0.20.2

- admin suite demo from the platform console: a members-and-roles table with color-coded role chips, plus a live API key you can reveal and copy (copy faked with local state, the key is obviously fake)

## 2026-07-19 - version 0.20.1

- signup flow depth: per-step validation (required fields plus a real email check) blocks advancing with inline errors, a campaign-attribution chip rides along from the entry link's utm source, and submitting lands on a completion screen that credits the campaign. Start-over resets it

## 2026-07-19 - version 0.20.0

- first UA-batch demo, the driver signup flow shell: a three-step wizard (contact, vehicle, review) with a step indicator and back/next navigation that carries entered values through to the review step. Validation, campaign attribution, and the completion screen come next

## 2026-07-19 - version 0.19.7

- workflow editor demo, the last of the portal-v2 batch: a hand-built SVG node graph (trigger, filters, enrich, action with connecting edges) where clicking a node shows its read-only config below. Stands in for the original's node-graph library plus code editor
- decoupled the stage placeholder test from any specific slug (it now renders the coming-soon demo directly) so wiring a demo can't break it, and moved the wallet-lookup loading flag off the effect path to satisfy the render-safety lint rule

## 2026-07-19 - version 0.19.6

- email studio demo from portal v2: a block-based email composer (add heading/text/button/image blocks to a live preview) next to a campaign table with per-campaign status chips and open rates

## 2026-07-19 - version 0.19.5

- LLM assistant tool-call rows: each answer now runs a fake tool first (query_warehouse, segment_players, search_docs) shown as a monospace row that ticks from running to done before the text streams. Makes it read like a real agent, retrieve then answer, not just a canned chatbot

## 2026-07-19 - version 0.19.4

- LLM assistant demo, chat shell: a chat surface that streams canned answers word by word, routed by keyword (retention, revenue, whales) with a fallback. Suggestion chips and a text input, send disabled while a response streams. Tool-call rows come next

## 2026-07-19 - version 0.19.3

- wallet lookup depth: the NFTs tab shows a rarity-tagged asset grid (or an empty state for wallets with none) and the Transactions tab a send/receive history. Switching to a data-heavy tab shows a brief skeleton-loading state first, like the original waiting on the chain-data API

## 2026-07-19 - version 0.19.2

- wallet lookup demo, shell: paste (or pick a sample) address and get an overview card of balance, tokens, NFTs, and first-seen, with Overview / NFTs / Transactions tabs. Data is a deterministic fake keyed off the address so the same address always resolves the same, no chain calls. NFT and transaction tabs come next

## 2026-07-19 - version 0.19.1

- dashboard designer gets its interactivity: widgets reorder by pointer drag or with left/right move buttons, and resize between one and two columns with a size toggle. Kept the button controls alongside drag so the reorder is keyboard-reachable and testable, not drag-only

## 2026-07-19 - version 0.19.0

- first portal-v2 demo, the dashboard designer shell. The original used a gridstack drag-drop engine; this rebuilds the idea as a CSS-grid canvas you compose from a widget palette (KPI tile, trend line, bar chart), with per-widget remove and an empty state. Reorder and resize come next. Carries a copy of the seeded-RNG helper so this demo batch stands alone

## 2026-07-19 - version 0.18.6

- slug-driven dashboards demo, the last of the analytics batch: a slug picker (`/d/<slug>`) that reshapes one dashboard entirely from config, different tiles, chart type, and accent per slug, which was the whole idea of the original catch-all route. Also tidied a couple of unused imports the linter flagged in the chart library

## 2026-07-19 - version 0.18.5

- economy and financial-health demo from portal v1: a faucet-vs-sink bar chart for an in-game currency next to a KPI grid (net supply, sink ratio, whales, inflation) that color-flags supply pressure

## 2026-07-19 - version 0.18.4

- per-title dashboard demo from portal v1: a game switcher (Game A/B/C, anonymized client titles) that reskins one dashboard with each game's accent color, genre, and its own MAU / ARPU / retention numbers and trend area

## 2026-07-19 - version 0.18.3

- standard analytics demo: the domain-split dashboard sections from the analytics suite. Tabs for Game / Web / On-chain / Sandbox, each swapping its own KPI trio and bar chart. Per-tab numbers are deterministic so switching back and forth is stable

## 2026-07-19 - version 0.18.2

- chart library demo gets its depth: two more chart types (a radial engagement gauge and a ranked-titles bar table) and a Grid/Focus toggle. Focus mode blows one chart up full-size with prev/next to page through all six, so it reads like the real thing where you drill into a single visualization

## 2026-07-19 - version 0.18.1

- first work-portfolio demo: the analytics chart library. The original was 17 documented ECharts components, this rebuilds a representative board on recharts (growth curve, conversion funnel, retention bars, revenue donut). All four charts share one seed so a Reroll button re-rolls the whole board at once, off a small seeded RNG. Wired into the demo registry so it replaces the coming-soon placeholder

## 2026-07-19 - version 0.18.0

- work-portfolio base is feature-complete. Accessibility pass: the stage announces selection changes through a polite live region, and axe scans of both the intro and a selected demo come back clean. Reworked the stage layout so the demo surface fills ~95% of the space between the two tickers (compact header row, arrows hugging the edges) instead of sitting small in the middle
- tightened a few things the linter caught along the way: the demo registry now resolves every slug to a component at module scope so render code does a plain lookup, the explainer's key handling moved to a document listener (a dialog is a container, not an interactive element), and the deep-link and reduced-motion effects defer their state writes off the synchronous effect path

## 2026-07-18 - version 0.17.12

- work-portfolio demo stage. Each feature resolves through a registry to its demo component behind `next/dynamic` (own chunk, skeleton while loading), falling back to a coming-soon placeholder — demo PRs will each flip exactly one registry line, which is what makes them mergeable in any order. The stage surface carries the owning project's accent theme (tint, accent CSS var, mono/sans flavor): site chrome outside, original-app flavor inside
- built the reference demo end to end: the driver-onboarding real-time dashboard, KPI tiles plus a signups line chart (recharts) advancing on a local interval that stands in for the original polling API

## 2026-07-18 - version 0.17.11

- work-portfolio explainer hover intent: resting the mouse on an i button for 350ms opens the window unpinned, and leaving closes it again. A click pins it so mouse-out keeps it open. Timer-based, tested with fake timers

## 2026-07-18 - version 0.17.10

- work-portfolio explainer window. Every chip and the stage header carry a small i button (chips got restructured into a shell with two buttons, since buttons can't nest). Clicking it opens an anchored dialog: feature explainers show what the feature did, the original stack, and what's real vs mocked in the reconstruction; project explainers show the blurb, stack, and the features that didn't make the ticker. Esc, outside presses, and the close button dismiss it; focus is trapped inside while open, and it marks itself as an isolated keyboard scope so arrow keys don't drive the stage from within

## 2026-07-18 - version 0.17.9

- work-portfolio deep links: `?feature=<slug>` selects that demo on load (unknown slugs just leave the intro up), and moving the selection writes the slug back with `replaceState` so the URL stays shareable without polluting history. Tests reset the jsdom URL between cases since the sync effect genuinely writes it

## 2026-07-18 - version 0.17.8

- work-portfolio keyboard navigation: ArrowLeft/ArrowRight cycle the selected feature through the same wraparound logic as the stage arrows. Keys are ignored while typing in a form control, inside contenteditable, or when focus sits inside an isolated keyboard scope (the marker the explainer window will use). Handler guards against window-targeted events, which have no DOM element API

## 2026-07-18 - version 0.17.7

- work-portfolio stage navigation: arrow buttons flank the stage and cycle the selected feature with wraparound. From the intro state, next lands on the first feature and prev on the last (`cycleIndex` helper, unit tested). The stage crossfades on selection change by remounting a keyed motion div, deliberately avoiding AnimatePresence exit-waits which stall under jsdom

## 2026-07-18 - version 0.17.6

- work-portfolio tickers are now interactive. Hover freezes the marquee (`animation-play-state`); on touch, the first touch freezes the strip for a few seconds so a tap can land. Chips are real buttons: clicking a feature selects it on the stage, clicking a project jumps to that project's first feature, and selection rings stay in sync across both tickers (`aria-pressed` carries the state). The marquee's clone copy is `inert` so its buttons can't be focused or clicked

## 2026-07-18 - version 0.17.5

- work-portfolio tickers now actually tick: the strip renders twice inside a track that slides one copy-width on a CSS keyframe loop, top ticker traveling left and bottom traveling right. The clone is aria-hidden so assistive tech only reads one set. `prefers-reduced-motion` swaps the marquee for a plain scrollable row with a single copy, driven by a small matchMedia hook (guarded for jsdom)

## 2026-07-18 - version 0.17.4

- work-portfolio tickers, static first pass: a reusable Ticker strip renders the 11 project chips along the top edge and the 24 feature chips (icon, title, project tag, project-accent dot) along the bottom. No animation yet, that lands next so each behavior stays independently testable. Route skeleton already matches the strip heights

## 2026-07-18 - version 0.17.3

- registered the work-portfolio feature in the hub FEATURES list so it shows up on the landing hub, with a test pinning the entry. Noted the new route in the architecture map

## 2026-07-18 - version 0.17.2

- started the work-portfolio feature: a single page at `/work-portfolio` that will demo features from 11 past projects as self-contained reconstructions. This commit lays the data spine: a typed catalog of 11 anonymized projects and 24 features (5 flagged as flagships), the route with metadata and a layout-matched loading skeleton, and an intro card as the stage's resting state
- everything in the catalog is deliberately anonymized (no employer or client names), enforced by a unit test that scans every work-portfolio source file for a banned-name list so a slip can't ship

## 2026-07-18 - version 0.17.1

- added the `/thoughts/bundlers` dev-notes page and registered it in the THOUGHTS hub. It writes up which bundler this project runs (Turbopack, the Next 16 default for dev and build; webpack only for `pnpm analyze` because the analyzer doesn't support Turbopack), whether it's the right call (yes, and the split setup is best-practice), and the real decision drivers behind when a lead reaches for a different bundler entirely — library output (Rollup/tsup), CLI speed (esbuild), webpack-config migration (Rspack), Module Federation (webpack/Rspack), the framework deciding for you (Vite), and zero-config spikes (Parcel)
- the through-line is the mental model: you don't pick a bundler in the abstract, the deliverable and the dominant constraint pick it. Ties back to the `@paul-portfolio/*` packages this site consumes as the concrete "now you'd use a library bundler" case. Summary and chat views, same pattern as the other thoughts pages

## 2026-07-18 - version 0.17.0

- added the `/thoughts/tree-shaking` dev-notes page and registered it in the THOUGHTS hub. It's the public write-up of this whole pass, and it leans into the reasoning rather than the diff: the three kinds of dead weight (shipped bundle vs. deploy weight vs. source hygiene) and why they pay off in different currencies, why removing an unused export is not a bundle win, the two findings that looked identical to their tools but needed opposite calls (`gltf-transform` kept, the v1 hero components deleted), and the blocking-vs-advisory trade-off behind putting the checks in CI. Summary and chat views, same pattern as the other thoughts pages
- rolled the tree-shaking work (0.16.7 through here) up into a minor version

## 2026-07-18 - version 0.16.14

- cleaned up the cascade left behind by removing the calendar read-side and the duplicate `FleetStats` in 0.16.11. Those functions were the last consumers of a few imports and schemas, which only showed up once the new CI checks and ESLint ran over the result — a nice demonstration that no single tool sees everything
- ESLint flagged the now-unused imports (`EventSearchFilters`, `eventsResponseSchema`, `cardsResponseSchema` in `lib/calendar.ts`, `fleetStatsSchema` in `types/operator.ts`) that `ts-prune` can't see because they're unused _imports_, not exports. Removed them
- removing those imports then orphaned two _exports_ — `cardsResponseSchema` (`lib/schemas.ts`) and the `EventSearchFilters` type (`types/calendar.ts`) — which the new blocking `deadexports` check caught. Removed those too. `eventsResponseSchema` and `fleetStatsSchema` survived because other code still uses them. tsc, lint, and dead-code checks all green

## 2026-07-18 - version 0.16.13

- wired the tree-shaking checks into CI so the cleanup doesn't rot. Added a blocking `Dead-code check` step to `.github/workflows/ci.yml` that runs `pnpm deadcheck` — `depcheck` for unused dependencies, then `ts-prune` for dead exports. Both fail the build on findings
- `depcheck` and `ts-prune` are now pinned devDeps (not `pnpm dlx`) so CI runs them from the frozen lockfile. Known false positives are curated in `.depcheckrc.json` (CLI-only tools, PostCSS plugins, CSS `@import` side-effects, the framework itself) and `.ts-prunerc.json` (App Router convention exports, config defaults, e2e setup, generated files, the `components/ui` barrel)
- `ts-prune`'s own `--error` flag counts `(used in module)` exports as findings, but those are used inside their own file and aren't dead. Added `scripts/check-dead-exports.mjs` to filter those out so only genuinely-unreferenced exports fail the build. Negative-tested it: an injected dead export fails with exit 1, a clean tree passes
- filed the guide that drove this pass under `plans/` (local planning docs, like `context/`) and added a "10. Automating this in CI" section covering what runs, the false-positive problem, and the blocking-vs-advisory trade-offs. The public write-up of all this is the new `/thoughts/tree-shaking` page
- documented both tools in `context/tech-stack.md`

## 2026-07-18 - version 0.16.12

- deleted the two orphaned v1-landing WebGL components `ShaderGradientScene.tsx` and `WaterRipple.tsx`. Nothing imported them — not even the retired v1 landing that `page.tsx` still keeps reachable through the version switch — so they were pure dead code left over from an earlier hero iteration. The ShaderGradient story is still told in `/thoughts/ui-redesign` and `/thoughts/landing-page`, so no history is lost
- dropped the `@shadergradient/react` dependency along with them. `ShaderGradientScene` was its only importer, so removing the component orphaned the whole WebGL package. This is the one change in the pass that actually trims the shipped bundle, not just source. Confirmed `waveSim.ts` stays (it's still shared with the live `WeatherCanvas`), and `tsc` is green

## 2026-07-18 - version 0.16.11

- removed a batch of dead exports that `ts-prune` flagged and I verified by hand (grepped the whole repo, including co-located tests, for each symbol — every one appeared only in its own definition file). Because these are unused _exports_ from modules that are otherwise imported, the bundler already tree-shakes them out, so this is source-hygiene, not a bundle-size win. `tsc` and all 626 tests stay green
- deleted two orphaned components: `PageIntro.tsx` and `PageLayout.tsx` (nothing rendered them)
- dropped unused animation variants `fadeIn` and `calendarSlide` from `lib/animations.ts`
- dropped the dead read-side of `lib/calendar.ts` (`fetchEvents`, `fetchEvent`, `searchEvents`, `fetchEventCards`, `eventsForHour`). The calendar feature fetches through other paths now; the write-side CRUD (`createEvent`/`updateEvent`/`deleteEvent`) is still live and untouched. The response schemas these used are shared with the API routes, so nothing cascaded
- dropped unused helpers `getPlayerTier` (`lib/fantasyHelpers.ts`) and `getAlert` (`lib/operator-data.ts`), plus dead type aliases `PokemonType`, `PokemonTypeName`, `GraphQLResponse`, `ESPNOwner`, `PlayerStatsMap`, and a duplicate `FleetStats` (the live one is the interface in `lib/operator-utils.ts`)
- left the two orphaned v1-landing WebGL components (`ShaderGradientScene`, `WaterRipple`) alone for now — they're unreachable but tangled up with the retired-version system, so they get their own decision

## 2026-07-18 - version 0.16.10

- moved the source `.glb` models out of `public/` and into a new `models-src/` directory. The eight raw models (256K) are the regeneration source for the landing 3D models, but nothing at runtime loads them — only the optimized copies in `public/models/` get served. Everything under `public/` ships with every deploy, so the raw sources were 256K of never-loaded weight riding along on each one. They stay in the repo (still version-controlled) but no longer ship
- kept the `@gltf-transform` toolchain. It first looked like an unused devDep (depcheck flags it), but it's the documented, manually-run asset-prep pipeline that strips Draco compression from GLBs for a real CSP reason — `depcheck` just can't see CLI-only usage. Added a `models-src/README.md` with the regenerate command and noted the source/output split in `context/architecture-map.md`

## 2026-07-18 - version 0.16.9

- deduped `.gitignore`: `.DS_Store` was listed twice (once under `# misc`, once under a separate `# macOS` block). Checked that no `.DS_Store` files are actually tracked (`git ls-files "*.DS_Store"` was empty), so nothing needed untracking — just collapsed the duplicate ignore rule down to the single `# misc` entry

## 2026-07-18 - version 0.16.8

- removed the five Next.js starter SVGs that came with `create-next-app` and were never used: `file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg`. Grepped the whole app (src, e2e, context, README, CSS) for each filename first to confirm zero references. Everything in `public/` ships with every deploy whether or not anything points at it, so unreferenced starter assets are pure dead weight

## 2026-07-18 - version 0.16.7

- started a tree-shaking pass following `docs/tree-shaking-guide.md`. First up: dropped `autoprefixer`. Tailwind CSS v4 runs Lightning CSS internally, which already does vendor prefixing, so the separate autoprefixer pass in `postcss.config.mjs` was doing redundant work. Removed the plugin and the dependency, confirmed the production build still compiles CSS cleanly

## 2026-07-18 - version 0.16.6

- fixed Web Vitals recording every beacon's `app_version` as "unknown", which is why new app versions never appeared in the vitals dashboard (it stayed stuck on 0.15.x). The `/api/vitals` BFF route validates the beacon with `vitalsBeaconSchema` and forwards the parsed result, but the schema only declared `metric`, `value`, `rating`, and `page` — so Zod's default key-stripping dropped `nav_type` and `app_version` before they reached the backend. Added both fields to the schema. Regression from the API-hardening commit that introduced schema validation on this route
- audited every other `parseBody`-based route (all calendar + operator routes) for the same "schema strips a forwarded field" bug — they're safe because their client payloads are strongly typed (`Omit<CalendarEvent,"id">`, `Pick<Calendar,...>`) to match the schemas exactly, unlike the hand-built vitals beacon

## 2026-07-17 - version 0.16.5

- fixed poor FCP and CLS on the `/` route (guest landing). Real-user vitals for the current minor version (0.15.x) showed FCP p75 jump to ~2.6s and CLS reach ~0.2 on `/`, both regressions from the previous minor
- FCP: `LandingContentV2` was one big `"use client"` bundle that eagerly pulled framer-motion in through all four sections. Restored the eager-Hero + lazy-below-fold pattern the v1 landing already used, splitting `ProjectsSection`, `StatsStrip`, `ThoughtsPreview`, and `FooterSection` into async chunks via `next/dynamic` (`ssr: true`, so the streamed HTML and SEO are unchanged). Smaller initial chunk means first paint lands sooner
- CLS: the hero used `min-h-dvh`, which grows when the mobile URL bar hides on scroll and shifts every section below it. Switched to `min-h-svh` (stable smallest-viewport height) so the hero never resizes mid-scroll
- no change to markup, landmarks, or accessibility semantics on the landing

## 2026-07-17 - version 0.16.4

- fixed thoughts loading skeleton flashing the chat/phone layout before snapping to the Summary view — rebuilt `ThoughtsSkeleton` to mirror the Summary layout (sticky header, title block, stacked section shimmers) so the loading state matches what actually renders
- updated the Vitals CLS note that described the old chat-bubble skeleton

## 2026-07-17 - version 0.16.3

- expanded the API backend overhaul write-up with the full reasoning — per-phase "why it holds up" rationale, explicit "the pivot" callouts for every course change (response envelope shelved, legacy-JS restore, Swagger CSP), a collected pivots list, a system-design principles synthesis, and a frontend dev's framing throughout
- extended the chat view to match the expanded content

## 2026-07-17 - version 0.16.2

- added `/thoughts/api-backend-overhaul` dev-notes page walking through all twelve phases of the portfolio_api TypeScript overhaul — from the consumer-contract constraint through the three data-access patterns, middleware, caching, testing, pnpm, and the architecture audit
- registered the API backend overhaul entry in the THOUGHTS hub list (featureData)

## 2026-07-16 - version 0.16.1

- add dev thoughts page about pnpm switch

## 2026-07-16 - version 0.16.0

- linting with pnpm

- migrated package manager from npm to pnpm — content-addressable store, strict dependency resolution, faster installs
- added `packageManager` and `engines` fields to `package.json` for pnpm/node version enforcement
- replaced `package-lock.json` with `pnpm-lock.yaml`
- updated GitHub Actions CI to use `pnpm/action-setup` with `--frozen-lockfile` installs
- bumped dependency minimums exposed by pnpm's strict resolution: eslint `^9.39.5`, typescript `^5.5`, `@types/node` `^20.19`, `@playwright/test` `^1.61.1`, `@axe-core/playwright` `^4.12.1`
- fixed new `react-hooks/refs` lint errors in ParticleScene (moved ref writes into useEffect)
- suppressed intentional `react-hooks/set-state-in-effect` and `react-hooks/immutability` false positives
- added `package-lock.json` to `.gitignore` to prevent accidental npm usage
- updated README, next.config.ts, and docs to use pnpm commands
- added npm-to-pnpm dev thoughts page

## 2026-07-15 - version 0.15.35

- added AI Security & Bare Repo Attacks thoughts page — covers prompt injection via CLAUDE.md, hardened least-privilege agent configs, deny lists, PreToolUse boundary hooks, and sandboxed environments (frontend and backend) for untrusted code
- hardened `.claude/settings.local.json` — stripped auto-approved permissions from 143 to 23 (read-only only), added 20-rule deny list blocking destructive and privileged commands
- added PreToolUse hook in `.claude/settings.json` — blocks destructive shell patterns and prompts for confirmation on commands targeting paths outside the project directory
- added AI Security entry to thoughts index (featureData)
- re-order dev notes
- bumped version to 0.15.35

## 2026-07-15 - version 0.15.34

- (superseded by 0.15.35)

## 2026-07-15 - version 0.15.33

- fix: E2E globalSetup Auth0 login times out in CI — added `networkidle` wait for Auth0 SPA hydration, broadened email input selector for New Universal Login
- fix: globalSetup Auth0 failure blocks public E2E tests in CI — override credentials to empty for `--project=public` so public tests aren't gated on auth
- added failure screenshot capture in globalSetup for CI debugging (`auth-failure.png` uploaded as artifact)
- extracted `loginAndSetup` helper from globalSetup for cleaner error handling
- removed duplicate `storageState` call in globalSetup

## 2026-07-15 - version 0.15.32

- fix: calendar today circle `bg-red-500` fails WCAG AA contrast vs white (~3.1:1) — changed to `bg-red-600` (~4.6:1)
- fix: calendar out-of-month day numbers `text-muted/50` fails contrast — changed to `text-muted`
- fix: calendar "+N more" overflow text fails contrast on tinted backgrounds — changed to `text-foreground/80`
- fix: TCG browse axe `document-title` violation from React 19 hydration clearing `<title>` — added `networkidle` wait before title check
- fix: vitals a11y test navigated to removed `/protected/vitals` URL — updated to `/vitals`
- fix: vitals page 274 color-contrast violations — `text-green-600`/`text-yellow-600` → `-800` for WCAG AA on white/surface backgrounds
- fix: vitals VersionSelector `<select>` missing accessible name — added `aria-label`
- fix: calendar E2E used static event title causing parallel test interference — switched to `uniqueTitle()` for isolation
- fix: calendar UI test used optimistic temp UUID for delete — added page reload after POST to get server-assigned IDs
- fix: calendar API test missing required `color` field and wrong response shape (`{id}` vs `{event:{id}}`)
- fix: calendar E2E removed non-existent "Confirm" delete step (EventModal deletes directly)
- updated landing page stats: tests 108→640+, write-ups 17→25
- updated testing thoughts page counts (108→640+) and metadata
- added E2E Testing and NBA Playoffs Bracket to thoughts index (featureData)
- updated testing thought preview to mention Playwright and e2e count
- bumped version to 0.15.32

## 2026-07-15 - version 0.15.31

- (superseded by 0.15.32)

## 2026-07-15 - version 0.15.30

- fix: E2E globalSetup clicked "Continue with Google" instead of database login — tightened button regex to `/^continue$/i` and switched to a dedicated Auth0 database user
- fix: globalSetup parsed calendar POST response as `{ id }` but backend returns `{ calendar: { id } }` — calendar ID was `undefined`, silently breaking all CRUD tests
- fix: calendar day numbers used `opacity-25` failing WCAG AA contrast — switched to `text-muted/50`
- fix: calendar infinite scroll container not keyboard-accessible — added `tabIndex={0}`, `role="region"`, and `aria-label`
- fix: settings a11y test locator matched both `<main>` and `<h1>` — switched to `getByRole("heading")`
- fix: proxy.ts auth catch block silently swallowed errors — added error logging
- docs: updated E2E thoughts page with "what broke when we actually ran them" section
- bumped version to 0.15.30
- update CI to include secrets

## 2026-07-15 - version 0.15.29

- updated Design System imports for CSS fix for padding/spacing

## 2026-07-15 - version 0.15.28

- docs: expanded design system thoughts page with spacing token mismatch and modal focus bug — now 9 bugs documented with 10 takeaways
- bumped version to 0.15.28

## 2026-07-14 - version 0.15.27

- fix: modal inputs losing focus on every TanStack Query background refetch — the `useEffect` in Modal had `handleKeyDown` in its dependency array, which changed whenever the parent re-rendered (new `onClose` reference). Each re-run called `requestAnimationFrame(() => focusable[0].focus())`, stealing focus from the active input. Fixed by storing `handleKeyDown` in a ref so the effect only runs when `open` changes.
- bumped version to 0.15.27

## 2026-07-14 - version 0.15.26

- switched from individual component CSS imports to `@paul-portfolio/css/components.css` entry point — one import gets all design system component styles without the reset that conflicts with Tailwind
- added `@paul-portfolio/css` as an explicit dependency (was previously only transitive through the React package)
- updated design system thoughts page with the `components.css` entry point section and chat thread
- updated context docs (`ui-system.md`, `tech-stack.md`) to reflect design system package usage
- bumped version to 0.15.26

## 2026-07-14 - version 0.15.25

- docs: expanded design system thoughts page with Storybook CI and Chromatic lessons — monorepo source aliases, esbuild automatic JSX runtime, and portal component snapshot gotchas
- bumped version to 0.15.25

## 2026-07-13 - version 0.15.24

- fix: resolved circular `@theme` references in globals.css — Tailwind v4's `@theme` block creates new CSS custom properties, so `--color-X: var(--color-X)` was self-referencing and resolving to the guaranteed-invalid value. All Tailwind utilities for colors, shadows, and border radii were silently broken. Fixed by referencing `--paul-*` prefixed source tokens
- fix: removed `@paul-portfolio/css` import — the full CSS package brought in competing resets, base typography, heading sizes, and `@layer` declarations that conflicted with Tailwind v4, shifting spacing and layout. Only the tokens package is needed since React components handle their own CSS
- fix: restored distinct `--color-surface-raised` values (was incorrectly aliased to same value as `--color-surface`)
- docs: expanded design system thoughts page with circular reference and CSS layer conflict lessons
- bumped version to 0.15.24

## 2026-07-12 - version 0.15.20

- fix: `WebVitalsReporter` now skips registration on localhost and 127.0.0.1. Dev-mode pageviews were sending slow CWV metrics (unminified JS, turbopack overhead, devtools) to the backend, polluting the vitals dashboard with poor scores for the latest versions.
- fix: NavBar always renders `border-b` (transparent when not scrolled, `border-border` when scrolled). Previously the border was conditionally added on scroll, causing a 1px CLS.
- bumped version to 0.15.20

## 2026-07-12 - version 0.15.19

- added AI Agent Patterns to the Thoughts hub in `featureData.tsx` so it appears on the `/thoughts` page
- bumped version to 0.15.19

## 2026-07-12 - version 0.15.18

- added AI Agent Patterns to README.md features list and Learn section description (updated topic count from 13 to 14)
- bumped version to 0.15.18

## 2026-07-12 - version 0.15.17

- fix: allow starting a new agent run from terminal states (completed, error, cancelled). Previously the START action only worked from idle, so after a run finished the demo was stuck until a page refresh. The reducer now only blocks START during running or awaiting_approval.
- fix: switching scenarios now clears previous output. Added RESET action to the reducer and `reset()` to `useAgentRun`. Scenario selector calls reset on change, returning state to idle so the demo area shows the placeholder instead of stale results.
- bumped version to 0.15.17

## 2026-07-12 - version 0.15.16

- `context/architecture-map.md` — added `/learn/ai-agent-patterns` and `/thoughts/ai-agent-patterns` routes, `useStreamingText`/`useAutoScroll`/`useAgentRun` hooks, `src/lib/agent/` modules, and `src/components/agent/` component section.
- `context/INDEX.md` — added AI Agent Patterns to the features table.
- bumped version to 0.15.16

## 2026-07-12 - version 0.15.15

- `src/app/thoughts/ai-agent-patterns/page.tsx` — server component with metadata, OG tags, `revalidate = 86400`, renders AgentPatternsContent.
- `src/app/thoughts/ai-agent-patterns/AgentPatternsContent.tsx` — dev thoughts page with summary/chat view toggle. Summary view covers 10 sections: SSE vs WebSockets vs polling, SSE wire format, fetch + ReadableStream, state machines over booleans, streaming markdown, auto-scroll UX, error taxonomy, performance at 50 tokens/sec, anti-patterns, and testing streaming UI. Chat view is an iMessage-style conversation covering the same topics using Sent/Received/Timestamp components.
- bumped version to 0.15.15

## 2026-07-12 - version 0.15.14

- `src/app/learn/ai-agent-patterns/page.tsx` — server component with metadata, OG tags, and dynamic import of AgentPatternsContent.
- `src/app/learn/ai-agent-patterns/AgentPatternsContent.tsx` — interactive feature page demoing all agent UI patterns. Scenario selector (5 scenarios as pill buttons), live demo area with AgentTimeline + StopButton + auto-scroll, status indicators for each run state, and 8 explanatory sections covering SSE parsing, state machines, streaming text, tool calls, approval gates, auto-scroll, error handling, and anti-patterns.
- `src/app/learn/LearnHub.tsx` — added "AI Agent Patterns" topic (category: Frontend Patterns, difficulty: 3) with AgentPatternsMark SVG icon.
- bumped version to 0.15.14

## 2026-07-12 - version 0.15.13

- `src/components/agent/AgentTimeline.tsx` — vertical timeline rendering a sequence of `AgentStep[]`. Maps each step kind to its component: thinking (pulsing dot + italic text), text (StreamingMarkdown), tool_call (ToolCallCard), approval_request (ApprovalGate), error (red-tinted banner). Uses `staggerContainer` and `fadeInUp` from `@/lib/animations` for entrance animations.
- `src/components/agent/StopButton.tsx` — cancel button for in-progress agent runs. Uses `Button` with `variant="danger"` and `size="sm"`, square stop icon, `aria-label="Stop generation"`.
- `src/components/agent/AgentTimeline.test.tsx` — 8 tests covering empty steps, thinking/text/tool_call/approval_request/error step rendering, multiple steps in order, and axe accessibility scan with mixed step types.
- `src/components/agent/StopButton.test.tsx` — 4 tests covering button text, onStop callback, aria-label, and axe scan.
- bumped version to 0.15.13

## 2026-07-12 - version 0.15.12

- `src/components/agent/ApprovalGate.tsx` — human-in-the-loop approval gate component. Displays action name and description with Approve (primary) and Deny (outline) buttons when pending, or a status label when resolved. Uses `role="alertdialog"` with `aria-labelledby`/`aria-describedby` via `useId()`. Framer Motion `scaleIn` entrance animation. Warning-style left-border card styling.
- `src/components/agent/ApprovalGate.test.tsx` — 12 tests covering action name/description rendering, Approve/Deny button clicks firing callbacks, `role="alertdialog"` with proper ARIA ID references, keyboard accessibility, approved/denied status labels replacing buttons, and axe accessibility scan.
- bumped version to 0.15.12

## 2026-07-12 - version 0.15.11

- `src/components/agent/StreamingMarkdown.tsx` — lightweight markdown renderer for mid-stream content. Hand-rolled parser handles paragraphs, code fences (auto-closes unclosed fences during streaming), inline code, bold, italic, and bullet lists. Wrapped in `React.memo` for memoization. No external markdown dependencies.
- `src/components/agent/StreamingMarkdown.test.tsx` — 10 tests covering plain text paragraphs, bold/italic/inline code rendering, complete code fences, unclosed code fence auto-close during streaming, multiple paragraphs, bullet lists, memoization, and axe accessibility scan.
- bumped version to 0.15.11

## 2026-07-12 - version 0.15.10

- `src/components/agent/ToolCallCard.tsx` — expandable tool call card component. Displays tool name with animated status indicator (spinner for running, checkmark for done, x for error). Clicking the header toggles an expand/collapse panel (Framer Motion `AnimatePresence`) showing formatted input JSON and result or error message. `aria-expanded` tracks state, keyboard accessible via native button element. Props: `step: ToolCallStep`, `defaultExpanded?: boolean`.
- `src/components/agent/ToolCallCard.test.tsx` — 13 tests covering tool name rendering, three status indicators, click toggle, formatted JSON display, result text, error message with `data-error` styling, `aria-expanded` attribute, keyboard Enter/Space toggle, and axe accessibility scans for all three status states.
- bumped version to 0.15.10

## 2026-07-12 - version 0.15.9

- `src/hooks/useAgentRun.ts` — orchestrator hook wiring together `agentReducer`, `createMockStream`, `createSSEParser`, and `AbortController`. Parses SSE events from the mock stream and dispatches reducer actions (text_delta→APPEND_TEXT, thinking→APPEND_THINKING, tool_use_start→ADD_TOOL_CALL, tool_result→COMPLETE_TOOL_CALL, approval_request→REQUEST_APPROVAL, done→COMPLETE, error→ERROR). Returns `{ state, start, stop, approve, deny }` with abort support and approval flow resume.
- `src/hooks/useAgentRun.test.ts` — 9 tests covering initial idle state, start transitions to running, simple scenario completion with thinking+text steps, stop preserves partial steps, approval flow (awaiting_approval→approve→completed, deny→completed with denied status), error_recovery scenario, and no-op on duplicate start.
- bumped version to 0.15.9

## 2026-07-12 - version 0.15.8

- `src/hooks/useAutoScroll.ts` — React hook that tracks whether a scrollable container is near the bottom and provides a `scrollToBottom()` function with smooth scrolling. Attaches a passive scroll listener to avoid blocking the main thread. Returns `{ containerRef, isAtBottom, scrollToBottom }` with configurable threshold (default 100px).
- `src/hooks/useAutoScroll.test.ts` — 5 tests covering initial state (isAtBottom true), scrollToBottom calling `scrollTo`, isAtBottom true within threshold, isAtBottom false beyond threshold, and passive scroll listener verification.
- bumped version to 0.15.8

## 2026-07-12 - version 0.15.7

- `src/hooks/useStreamingText.ts` — React hook for streaming text accumulation with batched DOM updates. Consumes a `ReadableStream<string>` of SSE-formatted chunks, parses with `createSSEParser`, accumulates `text_delta` content in a ref buffer, and flushes to state via `requestAnimationFrame` batching to prevent per-token re-renders. Returns `{ text, isStreaming, start(stream), reset() }` with cleanup on unmount.
- `src/hooks/useStreamingText.test.ts` — 7 tests covering initial state, streaming start, text accumulation from text_delta events, stream end preserving text, reset clearing state, unmount cleanup, and ignoring non-text_delta events. Uses `renderHook` + `act()` with fake timers and a controllable `createTestStream()` helper.
- bumped version to 0.15.7

## 2026-07-11 - version 0.15.6

- `src/lib/agent/mock-stream.ts` — mock AI agent streaming service with five demo scenarios (simple, tool_calls, thinking, approval, error_recovery). `createMockStream(scenario)` returns a `ReadableStream<string>` producing SSE-formatted chunks on timers with a `resume()` function for the approval scenario's pause/resume flow. Exports `SCENARIOS` metadata array for the UI picker.
- `src/lib/agent/mock-stream.test.ts` — 7 tests covering event sequence for all 5 scenarios, stream cancellation, and SCENARIOS metadata validation. Uses `vi.useFakeTimers()` for deterministic timing.
- bumped version to 0.15.6

## 2026-07-11 - version 0.15.5

- `src/lib/agent/agent-state.ts` — agent run state machine reducer with discriminated union states (idle, running, awaiting_approval, completed, error, cancelled). Pure function, no React dependency. Handles 10 action types: START, APPEND_TEXT, APPEND_THINKING, ADD_TOOL_CALL, COMPLETE_TOOL_CALL, REQUEST_APPROVAL, RESOLVE_APPROVAL, COMPLETE, ERROR, CANCEL. Invalid transitions return state unchanged. All transitions produce new objects (immutable).
- `src/lib/agent/agent-state.test.ts` — 28 tests covering every state transition, content appending, tool call lifecycle, approval flow (approve resumes, deny completes), invalid action guards, and immutability via Object.freeze.
- bumped version to 0.15.5

## 2026-07-11 - version 0.15.4

- `src/lib/agent/sse-parser.ts` — SSE wire format parser with chunked boundary handling. `createSSEParser()` returns a stateful `{ feed(chunk): SSEEvent[] }` that handles split chunks, multi-line data fields, event/id/retry fields, and comment lines. Pure function, no React or DOM dependencies.
- `src/lib/agent/sse-parser.test.ts` — 12 tests covering single events, event type parsing, multi-line data, id/retry fields, comments, multiple events per chunk, split-across-chunk boundaries, incomplete chunks, [DONE] sentinel, empty data, and event type reset between events.
- bumped version to 0.15.4

## 2026-07-11 - version 0.15.3

- `src/lib/agent/types.ts` — type definitions for the AI agent UI feature: `SSEEvent` (parsed SSE frame), `AgentStep` discriminated union (thinking, text, tool_call, approval_request, error), `AgentRunState` state machine (idle, running, awaiting_approval, completed, error, cancelled), `AgentRunAction` reducer actions, `Scenario` and `ScenarioMeta` for demo scenarios. Pure types, no runtime code.
- bumped version to 0.15.3

## 2026-07-10 - version 0.15.2

- Fixed all 14 ESLint issues (2 errors, 12 warnings) that were failing CI:
  - Added `@typescript-eslint/no-unused-vars` config with `argsIgnorePattern`, `varsIgnorePattern`, and `ignoreRestSiblings` for standard `_`-prefix convention
  - Fixed `jsx-a11y/no-noninteractive-tabindex` on scrollable stats table in NbaSection (added `role="region"` + `aria-label`)
  - Fixed `jsx-a11y/no-static-element-interactions` on Tooltip wrapper span
  - Added missing `meQuery.data?.name` dependency to auto-save useEffect in PlayoffBracketContent
  - Suppressed `@next/next/no-img-element` for small decorative team logos in FinalsCard and SeriesPickCard
  - Removed unused imports (`beforeEach`, `vi`) in proxy.test.ts and unused `STATUSES`/`StoreStatus` in operator factory
- bumped version to 0.15.2

## 2026-07-10 - version 0.15.1

- Project-wide WCAG 2.1 AA accessibility audit and remediation across all features:
  - **Operator pages**: added ARIA roles and labels to ToastNotification (`aria-live`), Bone (`aria-hidden`), RefreshBar (`role="status"`), StockBar (`role="meter"`), AlertTrendChart/FleetHealthChart/InventoryComparisonChart (`role="img"` with text alternatives)
  - **Calendar**: full combobox rewrite for CardSearch (keyboard navigation, `aria-activedescendant`, live region for result count), radiogroup patterns for CalendarModal sync/role toggles, tablist for CountdownModal entry type toggle, keyboard-accessible time slots in DayView and WeekView (`role="button"`, Enter/Space handling), event delegation pattern for CalendarGrid day cells
  - **PageHeader**: semantic breadcrumb navigation with `<ol>`/`<li>`, `aria-current="page"`, `aria-label="Breadcrumb"`
  - **Fantasy**: fixed label-control association in PlayerCompare with `htmlFor`/`id` pairs
  - **Learn**: added ARIA roles and keyboard handlers to EventDelegationContent interactive containers
  - **Loading states**: added `aria-busy`/`aria-label` to operator, store detail, and vitals loading pages
- Fixed color contrast violations across 40+ files: replaced `text-muted/30`, `text-muted/40`, `text-muted/60` opacity modifiers with `text-muted` to meet WCAG AA 4.5:1 minimum ratio
- Added visually-hidden `<h1>` headings (`sr-only`) to 14 pages missing level-one headings
- Added `eslint-plugin-jsx-a11y` recommended rules to ESLint config for lint-time a11y enforcement
- New test suites:
  - `src/__tests__/operator/a11y.test.tsx` — 16 axe scan and semantic assertion tests for operator components
  - `src/__tests__/calendar/a11y.test.tsx` — 13 axe scan, keyboard accessibility, and ARIA assertion tests for calendar components (CountdownModal, CardSearch, DayView, WeekView, CalendarGrid)
- Updated accessibility dev thoughts page with comprehensive WCAG masterclass content, three-layer defense strategy, and tooling documentation
- All 506 tests passing, zero lint errors
- bumped version to 0.15.1

## 2026-07-09 - version 0.15.0

- Added WCAG primer and learning path to the `/thoughts/accessibility` dev notes page:
  - "WCAG for the uninitiated" section: POUR principles, conformance levels (A/AA/AAA), success criterion numbering system
  - "Getting up to speed" section: keyboard-first testing, axe browser extension, semantic HTML before ARIA, WAI-ARIA Authoring Practices, recommended courses, the dozen criteria that cover most day-to-day work
  - Matching chat-view messages for both new sections
- bumped version to 0.14.13

## 2026-07-09 - version 0.14.12

- Added accessibility testing patterns and PR review checklist to the `/thoughts/accessibility` dev notes page:
  - Color contrast section covering SC 1.4.3/1.4.11 findings and design token approach
  - Testing patterns for new components: three-layer pattern (axe scans, label/ARIA assertions, keyboard behavior) with WCAG criteria numbers
  - 11-item PR review checklist for UI changes
  - Matching chat-view messages for all new sections
- bumped version to 0.14.12

## 2026-07-09 - version 0.14.11

- Fixed 6 WCAG AA color contrast failures across light and dark themes:
  - `text-error-600` on dark surfaces (3.71:1) — added `dark:text-error-500` for 4.76:1 ratio
  - `text-success-600` on light backgrounds (3.30:1) — bumped to `text-success-700` for 5.02:1
  - `text-warning-600` on light backgrounds (3.19:1) — bumped to `text-warning-700` for 5.02:1
  - danger button `text-red-500` (3.76:1) — bumped to `text-red-600` for 4.83:1
  - `text-muted/50` on both themes (1.96:1 / 2.70:1) — replaced with full `text-muted` across 41 files
- Updated Input, Textarea, Button, SeverityBadge, InventoryRow, FleetStatsBar, PlanogramSlot, SensorOfflineCallout, ConnectionQuality, StoreCard, PlanogramTab, and all thoughts/calendar/fantasy pages
- bumped version to 0.14.11

## 2026-07-09 - version 0.14.10

- `e2e/public/landmarks.spec.ts` — 5 E2E tests verifying skip-to-content link (exists, visually hidden until focused, targets `#main-content`), navigation landmark, and main landmark on the landing page
- `LandingContentV2.tsx` — wrapped page sections in `<main>` element so the v2 landing page has a proper main landmark. Footer stays outside `<main>` as expected
- bumped version to 0.14.10

## 2026-07-09 - version 0.14.9

- `e2e/authenticated/a11y.spec.ts` — axe accessibility scans for calendar, vitals, and settings pages behind auth. Self-skips when `E2E_TEST_EMAIL` / `E2E_TEST_PASSWORD` are not set so CI without credentials stays green
- `package.json` — added `test:e2e:auth` script (`playwright test --project=authenticated`) for running authenticated E2E tests locally
- **Known gap**: CI only runs `--project=public`. Authenticated axe scans require real Auth0 credentials and run locally via `npm run test:e2e:auth`
- bumped version to 0.14.9

## 2026-07-09 - version 0.14.8

- verified all 477 tests (45 files) pass via `npm test`, including all new axe-based a11y tests. No jsdom or CI config changes needed — vitest-axe runs in the existing jsdom environment without additional setup
- bumped version to 0.14.8

## 2026-07-09 - version 0.14.7

- `Chip.tsx` — added `onRemove` prop: renders a remove button with accessible name (`Remove ${label}`) and an x icon. Static, clickable, and removable chips all pass axe scans
- `Chip.test.tsx` — 5 tests: axe scans for static/clickable/removable variants, remove button has accessible name including chip label, onRemove fires on click
- bumped version to 0.14.7

## 2026-07-09 - version 0.14.6

- `Modal.tsx` — mark sibling DOM content with `aria-hidden="true"` when modal is open so screen readers ignore the background. Cleaned up on close
- `Modal.test.tsx` — 6 tests: axe scan, role/aria-modal attributes, focus moves to first focusable on open, Tab cycles within focus trap, Escape closes, background marked inert
- `Tooltip.tsx` — added `onFocus`/`onBlur` handlers so tooltip shows on keyboard focus (not just hover). Added Escape dismiss and `aria-describedby` linking tooltip content to trigger via generated ID
- `Tooltip.test.tsx` — 5 tests: axe scan, shows on focus, hides on blur, Escape dismiss, aria-describedby linking
- `InfoTip.tsx` — changed root element from `<span>` to `<button>` for proper button role. Added `onFocus`/`onBlur`, Escape dismiss, `aria-describedby`, configurable `delay` prop
- `InfoTip.test.tsx` — 5 tests: axe scan, trigger has accessible name, shows on keyboard focus, aria-describedby linking, Escape dismiss
- bumped version to 0.14.6

## 2026-07-09 - version 0.14.5

- `Textarea.tsx` — added character count display when `maxLength` is set, with `aria-live="polite"` so screen readers announce changes. Count is linked to the textarea via `aria-describedby`
- `Textarea.test.tsx` — 9 tests: axe scans (visible label, hidden label, error state), label association, aria-invalid on error, aria-describedby for errors, character count display, count updates on typing, aria-live on count element
- bumped version to 0.14.5

## 2026-07-09 - version 0.14.4

- `Input.test.tsx` — 9 tests: axe scans (visible label, hidden label, error state), label association via htmlFor/id, aria-invalid on error, aria-describedby linking error messages and helper text. Confirms existing implementation covers WCAG label and error announcement requirements
- bumped version to 0.14.4

## 2026-07-09 - version 0.14.3

- `IconButton.test.tsx` — 4 tests: axe violation on empty aria-label (button-name rule), no violations with descriptive label, aria-label renders on the button element, focus-visible outline classes. Confirms existing required `aria-label` prop covers the accessible name requirement
- bumped version to 0.14.3

## 2026-07-09 - version 0.14.2

- `Button.tsx` — replaced native `disabled` attribute with `aria-disabled` so disabled buttons remain focusable for screen reader discovery. Click prevention via guard on `onClick` instead of native disabled. Swapped `disabled:` Tailwind prefix classes for direct `pointer-events-none opacity-50` applied conditionally
- `Button.test.tsx` — 11 tests: axe scan for all 5 variants (primary, secondary, outline, ghost, danger), loading state, disabled state, focusability when disabled, no native disabled attr, click prevention when disabled, focus-visible ring classes
- bumped version to 0.14.2

## 2026-07-09 - version 0.14.1

- added `vitest-axe` for unit-level WCAG 2.1 AA accessibility scans alongside the existing Playwright axe E2E layer
- `src/test/a11y.ts` — pre-configured axe instance scoped to wcag2a, wcag2aa, wcag21a, wcag21aa tags. Render a component, pass the container, assert `toHaveNoViolations()`
- `src/test/setup.ts` — wired up vitest-axe matchers globally via `expect.extend()`
- `src/test/a11y.test.ts` — two smoke tests: accessible markup passes, inaccessible markup (img without alt) is caught
- `/thoughts/accessibility` — new thoughts page covering the approach: two-layer axe scanning, primitive component audit strategy, what axe catches vs. behavioral tests, 3D page accessibility, CI story
- bumped version to 0.14.1

## 2026-07-07 - version 0.14.0

- bumped to 0.14.0 for v2 redesign milestone
- README.md — added V2 Redesign section: versioning scheme (`?version=v1`), Adam Hartwig design inspiration, what changed (editorial layout replacing 3D hero), bundle impact (zero WebGL bytes on default path)
- `/thoughts/ui-redesign` — added V2 redesign section documenting: editorial layout direction, what was removed (WeatherCanvas, ShaderGradient, Three.js globe), what was added (CSS gradient, scroll animations, project showcase), versioning approach, bundle impact. Added corresponding chat view messages

## 2026-07-07 - version 0.13.15

- page.tsx — refactored version routing from if/else branching to a `VERSIONS` registry pattern. Each version maps to a `{ Landing, Hub }` component pair. `CURRENT_VERSION` constant controls the default. `resolveVersion()` validates the URL param against the registry. Adding a future version (v3, etc.) is a single entry in the registry with no branching logic to update
- single rendering path: determines content from `VERSIONS[version]`, conditionally wraps with `VersionBanner` for old versions. `satisfies` constraint ensures every version entry matches the expected component types
- updated V2 Redesign thoughts page with version registry section
- bumped version to 0.13.15

## 2026-07-07 - version 0.13.14

- VersionBanner.tsx — fixed-position amber banner at `src/app/v2/VersionBanner.tsx` shown when `?version=v1` is active: "You're viewing v1 — switch to current ↗" with link to `/` (no version param). `bg-amber-500/10 border-b border-amber-500/20 text-amber-700 dark:text-amber-300`, z-50 above nav
- page.tsx — renders VersionBanner above v1 components when `isV1`, wraps v1 content in `pt-8` div to account for banner height. v2 path unchanged
- updated V2 Redesign thoughts page with VersionBanner section
- bumped version to 0.13.14

## 2026-07-07 - version 0.13.13

- v2 quality gate — verified all 7 checklist items:
  - **Reduced motion**: every Framer Motion animation in v2 has `useReducedMotion()` guard — HeroSection, ProjectCard, ThoughtsPreview collapse delays to 0 and use `instantTransition`; StatsStrip count-up hook shows final values immediately; scroll indicator bob disabled
  - **TypeScript**: `npm run build` passes with zero errors
  - **Bundle splitting**: zero 3D imports (`three`, `@react-three/*`, `shader-gradient`) in `src/app/v2/`; 19/124 client chunks contain 3D deps, all lazy-loaded via `next/dynamic` and only fetched on `?version=v1`
  - **Hydration**: HeroSection and StatsStrip use `useSyncExternalStore` mounted flag — SSR renders final visible state, animation only after hydration. ProjectCard and ThoughtsPreview use `whileInView` (below-fold, no mismatch risk)
  - **LCP**: hero H1 renders with `initial={false}` on SSR so text is visible in initial paint
  - **CLS**: HeroSection reserves `min-h-dvh`, ProjectCard preview reserves `min-h-[200px]`, all other sections use padding-based height
  - **Tests**: 421 tests passing across 36 files, no regressions
- updated V2 Redesign thoughts page with quality gate section
- bumped version to 0.13.13

## 2026-07-07 - version 0.13.12

- dark mode and responsive audit — verified all v2 components use design token classes (`text-foreground`, `text-muted`, `bg-background`, `bg-surface`, `border-border`) with no hardcoded colors. Responsive breakpoints confirmed: hero text scales (`text-5xl`/`6xl`/`7xl`), project cards stack on mobile (`flex-col sm:flex-row`), stats grid goes 2x2 (`grid-cols-2 sm:grid-cols-4`), thoughts grid goes single column (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`), footer stacks (`flex-col sm:flex-row`). Ambient gradient has explicit dark variant in `hero.module.css`. Nav blur uses token-based `bg-background/80`
- HeroSection.tsx — removed year from badge pill ("Full-Stack Engineer · 2026" → "Full-Stack Engineer")
- updated V2 Redesign thoughts page with audit section
- bumped version to 0.13.12

## 2026-07-07 - version 0.13.11

- Settings icon button on Feature hub only redirected to Settings page. Lost the Settings menu
- made sure settings menu shows link to Settings Page
- bumped version to 0.13.11

## 2026-07-07 - version 0.13.10

- FeatureHubV2.tsx — replaced placeholder with full authenticated hub: NavBar (authenticated), hero header with personalized greeting and inline stats, category filter tabs (All/NBA/Pokemon/Calendar/Engineering/Labs) with pill-shaped buttons and horizontal scroll on mobile, filtered FeatureCard grid with stagger animation, and ThoughtCard dev notes section with scroll-triggered reveal
- page.tsx — updated to pass `initialMe` prop to FeatureHubV2 so user name renders on first paint without a client-side fetch
- updated V2 Redesign thoughts page with FeatureHubV2 section
- bumped version to 0.13.10

## 2026-07-07 - version 0.13.9

- LandingContentV2.tsx — replaced placeholder with full composition of all v2 landing sections: NavBar (unauthenticated), HeroSection, ProjectsSection, StatsStrip, ThoughtsPreview, FooterSection. Wrapped in `scroll-smooth bg-background` div for smooth anchor scrolling across the whole page
- updated V2 Redesign thoughts page with landing composition section
- bumped version to 0.13.9

## 2026-07-07 - version 0.13.8

- FooterSection.tsx — minimal server component footer at `src/app/v2/landing/FooterSection.tsx` with "paul-explore" wordmark, copyright year, and links to GitHub (external), Thoughts, and "View v1 →" (`?version=v1`). `border-t border-border`, stacks vertically on mobile, row on desktop. No animations, dark mode aware
- updated V2 Redesign thoughts page with FooterSection section
- bumped version to 0.13.8

## 2026-07-07 - version 0.13.7

- ThoughtsPreview.tsx — curated dev thoughts grid at `src/app/v2/landing/ThoughtsPreview.tsx` showing all write-ups from the shared THOUGHTS array in a responsive grid (1-col mobile, 2-col tablet, 3-col desktop). Each card has a colored left accent border, title, preview text, and hover shadow. Section heading "How it's built" with subtitle, centered. Framer Motion staggered fade-up on scroll (50ms stagger, `whileInView`, `once: true`), guarded by `useReducedMotion()`
- updated V2 Redesign thoughts page with ThoughtsPreview section
- bumped version to 0.13.7

## 2026-07-07 - version 0.13.6

- StatsStrip.tsx — full-bleed evidence strip at `src/app/v2/landing/StatsStrip.tsx` with 4 key stats (14 features, 108+ tests, 17 write-ups, 5 CWV metrics tracked) in a 2x2 mobile / single-row desktop grid. Count-up animation on scroll intersection via `useCountUp` + Framer Motion `useInView`. `useSyncExternalStore` mounted flag renders final values during SSR for hydration safety. `bg-surface` background band with `border-y border-border`
- useCountUp.ts — added optional `inView` parameter (defaults to `true` for backward compat) and `hasAnimated` ref so animation only fires once when the element scrolls into view
- updated V2 Redesign thoughts page with StatsStrip section
- bumped version to 0.13.6

## 2026-07-07 - version 0.13.5

- ProjectsSection.tsx — main showcase section at `src/app/v2/landing/ProjectsSection.tsx` that renders all 14 features as ProjectCard components, grouped by category (Fantasy & NBA, Pokemon, Productivity, Engineering, Labs & Learning, Social) with sticky category labels and thin horizontal rules. Cards alternate `reversed` prop for zig-zag layout. Section has `id="projects"` as the hero scroll CTA target
- updated V2 Redesign thoughts page with ProjectsSection section
- bumped version to 0.13.5

## 2026-07-07 - version 0.13.4

- featureData.tsx — extracted FEATURES, THOUGHTS, PREVIEW_MAP, FEATURE_TOKEN, all 14 mini-preview components (NBAPreview, MatchupsPreview, etc.), all static preview data arrays, and FeatureCard/ThoughtCard presentational components into `src/app/_shared/featureData.tsx` so both v1 FeatureHub and v2 can share them
- FeatureHub.tsx — imports all data and sub-components from `@/app/_shared/featureData` instead of defining inline; default export and internal logic unchanged
- updated V2 Redesign thoughts page with shared data extraction section
- bumped version to 0.13.4

## 2026-07-07 - version 0.13.3

- ProjectCard.tsx — reusable project showcase card at `src/app/v2/landing/ProjectCard.tsx` with two-column layout (60% preview / 40% text, reversible), color-tinted preview area, category dot, title, description, "View project →" and optional "Read about it →" links. Framer Motion scroll-triggered `whileInView` entrance with stagger delay, hover lift. `useReducedMotion()` guard
- updated V2 Redesign thoughts page with ProjectCard section
- bumped version to 0.13.3

## 2026-07-07 - version 0.13.2

- HeroSection.tsx — v2 hero at `src/app/v2/landing/HeroSection.tsx` with CSS-only ambient gradient background (violet/blue tints, 20s drift animation, dark/light aware), staggered word-reveal H1 using `fadeInUp` + `spring.wordReveal`, badge pill, subtitle, scroll-to CTA, and bobbing scroll indicator line. Uses `useSyncExternalStore` mounted flag for LCP safety and `useReducedMotion()` guard
- hero.module.css — CSS module for the ambient gradient with `background-size: 400% 400%` drift keyframes
- updated V2 Redesign thoughts page with HeroSection section
- bumped version to 0.13.2

## 2026-07-07 - version 0.13.1

- NavBar.tsx — fixed top nav at `src/app/v2/landing/NavBar.tsx` with wordmark left, auth-aware right side (Log in link for guests, settings gear for authenticated users), transparent-to-frosted scroll transition at 50px
- updated V2 Redesign thoughts page with NavBar section
- bumped version to 0.13.1

## 2026-07-07 - version 0.13.0

- page.tsx — added URL parameter-based version routing (`?version=v1` serves original, default serves v2) with `searchParams.version` from Next.js App Router page props
- v1 components (LandingContent, FeatureHub) wrapped in `next/dynamic` so Three.js / R3F / ShaderGradient chunks only load on the v1 path
- v2 placeholder components at `src/app/v2/LandingContentV2.tsx` and `src/app/v2/FeatureHubV2.tsx` — statically imported, no 3D deps
- added V2 Redesign thoughts page at `/thoughts/v2-redesign`
- bumped version to 0.13.0

## 2026-07-07 - version 0.12.16

- VersionSelector.tsx — rewrote version dropdown with grouped options: Current Major (default, all data in the major version), Current Minor (all patches in latest minor), last 3 minor versions with individual patch versions in optgroups, and older minors aggregated as single entries
- page.tsx — updated version filtering to support mode-based URL params (`major:0`, `minor:0.12`, or exact `0.11.3`); fetchVitals and fetchByVersion now forward `mode` param to the backend
- updated Web Vitals thoughts page with version selector grouping section
- bumped version to 0.12.16

## 2026-07-07 - version 0.12.15

- HeroSection.tsx — extracted 3 theme-dependent inline style objects to module-level constants (dark/light variants for vignette, h1 text-shadow, subtitle text-shadow) to avoid recreating objects on every render for Framer Motion diffing
- 9 learn pages (15 intervals) — added `document.hidden` guard to all `setInterval` play callbacks so auto-step animations pause when the tab is hidden
- updated Render Performance thoughts page with both sections
- bumped version to 0.12.15

## 2026-07-07 - version 0.12.14

- useOperatorStores, useOperatorAlerts, useOperatorInventory, useOperatorActivity — replaced inline `data ?? []` fallbacks with module-level typed `EMPTY` constants to prevent new array reference on every render during loading phase
- updated Render Performance thoughts page with empty array reference stability section
- bumped version to 0.12.14

## 2026-07-07 - version 0.12.13

- ModelLazyMount.tsx — converted from one-shot lazy mount to bidirectional observer: unmounts WebGL canvases when they scroll 1000px+ offscreen, remounts when they approach again. Keeps active WebGL context count low to avoid context eviction flicker on mobile (browsers limit to ~4-8 contexts)
- updated Render Performance thoughts page with WebGL context lifecycle section
- bumped version to 0.12.13

## 2026-07-07 - version 0.12.12

- FeaturesSection.tsx — extracted whileHover object literal to module-level `HOVER_ANIMATION` constant (11 FeatureCard instances were each creating new objects + spreading spring.snappy on every render)
- updated Render Performance thoughts page with whileHover section
- bumped version to 0.12.12

## 2026-07-04 - version 0.12.11

- StoreCard.tsx — wrapped in React.memo (re-renders on every 30s poll cycle)
- CardTile in BrowseContent.tsx — wrapped in React.memo (20+ instances per page)
- PokemonCard.tsx — wrapped in React.memo (rendered in GraphQL grid)
- package.json — bumped to 0.12.11

## 2026-07-04 - version 0.12.10

- code-split all 13 learn page routes using `next/dynamic`: async-patterns, binary-search, debounce-throttle, dynamic-programming, event-delegation, from-scratch, hash-maps, memoization, recursion-backtracking, sliding-window, stacks-queues, trees-graphs, two-pointers -- each page now lazy-loads its content component so the router only ships lightweight server-rendered shells until the user navigates to a topic (`ssr: false` removed since page.tsx files are Server Components that export metadata)
- updated Render Performance thoughts page with learn pages code splitting section
- bumped version to 0.12.10

## 2026-07-04 - version 0.12.9

- fixed loading state flicker across 7 hooks (useOperatorStores, useOperatorAlerts, useOperatorInventory, useOperatorStore, useOperatorActivity, useCalendarEvents, useCountdowns): changed `loading` from `isLoading || isFetching` to just `isLoading` so skeletons only show on initial load, not on every background poll cycle; `RefreshBar` already handles the subtle "updating" indicator via `isFetching`
- updated Render Performance thoughts page with loading flicker section
- bumped version to 0.12.9

## 2026-07-04 - version 0.12.8

- added `refetchIntervalInBackground: false` to all four operator polling queries (useOperatorStores 30s, useOperatorAlerts 15s, useOperatorInventory 60s, OperatorDashboard fleet-summary 15s) so TanStack Query pauses polling when the tab is hidden; combined with existing `refetchOnWindowFocus: true`, dashboard refreshes immediately on tab return
- updated Render Performance thoughts page with background polling section
- bumped version to 0.12.8

## 2026-07-04 - version 0.12.7

- eliminated `window.innerWidth`/`innerHeight` reads from WeatherCanvas mousemove handler (60+ Hz): Clear and Storm effects now receive cached canvas dimensions via `setMouse` instead of querying the DOM on every event, avoiding potential layout reflow
- updated Render Performance thoughts page with mousemove dimension caching section
- bumped version to 0.12.7

## 2026-07-04 - version 0.12.6

- replaced `transition-all` with explicit property lists in 8 production components: `transition-[border-color,background-color]` for HeroSection/FooterSection auth buttons, `transition-[width,background-color]` for StockBar/StoreCard/PredictionPanel/NbaSection progress bars, `transition-[background-color,border-color]` for SeriesPickCard/FinalsCard team rows, `transition-[opacity,border-color]` for SeriesPickCard/FinalsCard containers
- updated Render Performance thoughts page with transition-all cleanup section
- bumped version to 0.12.6

## 2026-07-04 - version 0.12.5

- added `content-visibility: auto` with `contain-intrinsic-size` to TCG `CardTile` and GraphQL `PokemonCard` to gate rendering of offscreen cards in infinite scroll lists; browser skips paint, layout, and style recalculation for offscreen elements and can release image decode buffers — no JavaScript or new dependencies needed
- updated Render Performance thoughts page with infinite scroll content-visibility section
- bumped version to 0.12.5

## 2026-07-04 - version 0.12.4

- replaced HeroSection scroll-hint `motion.rect` infinite Framer Motion animation with a CSS `@keyframes` animation (`animate-scroll-hint` utility); Framer Motion infinite animations run RAF callbacks for the entire session even when scrolled offscreen, CSS animations are compositor-friendly and browsers throttle them when not visible
- bumped version to 0.12.4

## 2026-07-04 - version 0.12.3

- fixed flash of authenticated hub skeleton for unauthenticated users on the root page: replaced the FeatureHub-shaped `loading.tsx` (header, 7 feature cards, 8 thought cards) with a neutral `bg-background` div since `auth0.getSession()` is a local cookie decrypt that resolves in milliseconds
- bumped version to 0.12.3

## 2026-07-04 - version 0.12.2

- reduced FeaturesSection `backdrop-filter` blur radius from 16px to 4px across all 11 FeatureCards (Gaussian kernel cost scales with radius squared, so ~1/16th GPU compositor cost per card while preserving frosted glass aesthetic)
- updated Render Performance thoughts page with backdrop-filter blur reduction section
- bumped version to 0.12.2

## 2026-07-04 - version 0.12.1

- debounced WeatherCanvas resize handler at 150ms to prevent dozens of offscreen canvas allocations per second during window drag-resize (cloud effect was calling `makeCloudSprite` 14 times per resize frame, each allocating a `document.createElement('canvas')` with gradient fills)
- updated Render Performance thoughts page with resize debounce section
- bumped version to 0.12.1

## 2026-07-04 - version 0.12.0

- fixed WeatherContext value instability causing cascading re-renders: wrapped `toggle` and `setSelectedEffect` in `useCallback`, wrapped context value object in `useMemo` keyed on actual values so consumers only re-render when data changes
- created Render Performance thoughts page at `/thoughts/render-perf` documenting the runtime performance review and incremental fixes (starting with WeatherContext, with 17 more issues queued)
- bumped version to 0.12.0

## 2026-07-04 - version 0.11.17

- added Operator and Learn to the landing page feature grid in FeaturesSection (new IconLearn + IconOperator SVGs, FeatureCards with design tokens and links)
- created dedicated OperatorSection landing component with mock fleet dashboard (4 store rows with status dots, health bars, alert badges), 3 highlight cards, and violet-themed CTA
- created dedicated LearnSection landing component with dot-grid topic list (8 topics with category labels), 3 highlight cards, and emerald-themed CTA
- wired OperatorSection and LearnSection into LandingContent.tsx as dynamic imports, rendered after FeaturesSection
- bumped version to 0.11.17

## 2026-07-04 - version 0.11.16

- polished all 13 learn pages for Visual Style Guide consistency: fixed PageHeader breadcrumbs and maxWidth on async-patterns and from-scratch pages, changed code block containers from `<div>` to `<pre>` on debounce-throttle and memoization pages, reduced code block span colors from 4 to 3 (removed redundant text-foreground identifier spans) on two-pointers/hash-maps/stacks-queues/binary-search/trees-graphs pages, added missing monospace complexity notes to "spot this pattern" boxes on debounce-throttle/memoization/event-delegation/async-patterns pages, standardized dot-grid positioning and outer shell structure on async-patterns and from-scratch pages
- added missing learn routes to architecture map (dynamic-programming through from-scratch)
- bumped version to 0.11.16

## 2026-07-04 - version 0.11.15

- added From Scratch topic page at `/learn/from-scratch` -- tabbed interface with five pill-toggled challenges (once(), pipe(), Promise.all(), bind(), Array.map()), each with a guided line-by-line code walkthrough where lines reveal one at a time via motion.div + fadeInUp with "Next line" pill button, each revealed line paired with a text-[11px] annotation explaining what it does (hidden on mobile), progress counter showing lines revealed; "Run tests" pill appears when all lines are revealed, test cases render as thin-bordered rows with AnimatePresence staggered entrance, monospace ✓ at text-foreground/50 for pass and ✗ at text-foreground/30 for fail; tab content swaps with AnimatePresence mode="wait" crossfade; Reset pill to restart walkthrough; bottom nav with "← Async Patterns" and "Back to all topics" with small 3×3 dot-grid SVG motif; no "spot this pattern" box (the whole page is the pattern); follows Visual Style Guide
- bumped version to 0.12.5

## 2026-07-04 - version 0.11.14

- added Async Patterns topic page at `/learn/async-patterns` -- interactive event loop simulator with three preset code snippets (console logs, setTimeout + Promise, nested microtasks), three-column layout (Call Stack, Microtask Queue, Macrotask Queue) with motion.div blocks moving between columns via AnimatePresence + spring transitions, output line accumulating below, step-by-step narration, Step/Play/Reset pill controls at 800ms interval; Promise combinators section with three stacked SVG timeline diagrams (Promise.all, Promise.allSettled, Promise.race) showing task bars as motion.rect at varying fillOpacity with scaleX scroll-triggered animation and resolution dots at different positions; sequential vs parallel pitfall section with two code blocks and companion SVG timelines (end-to-end bars for sequential ~3s vs overlapping bars for parallel ~1s); three stacked code templates (event loop quiz answer with output order, Promise.all parallel fetch, try/catch/finally error handling); "spot this pattern" callout; follows Visual Style Guide
- bumped version to 0.12.4

## 2026-07-04 - version 0.11.13

- added Event Delegation topic page at `/learn/event-delegation` -- interactive bubbling visualizer with nested DOM boxes (document > body > div > ul > li) built via Array.reduce, clicking the innermost li triggers staggered activation up through each layer (120ms per step) with ring pulse and accent border, "Bubble!" pill button resets and replays; cost comparison section with two scrollable 50-item lists side by side (50 individual onClick handlers vs single parent handler using data-idx delegation), click highlights the selected row in both, handler count labels show 50 vs 1; dynamic list demo with add/remove items via AnimatePresence, single parent handler using data-item-id delegation, counter tracks dynamically added items to prove no re-binding needed; capture vs bubble static SVG diagram with three nested boxes and directional arrows showing capture (down) and bubble (up) phases; vanilla JS delegation code block (~12 lines) with target.closest pattern; React synthetic events left-border callout explaining built-in delegation; "spot this pattern" callout; follows Visual Style Guide
- bumped version to 0.12.3

## 2026-07-04 - version 0.11.12

- added Memoization topic page at `/learn/memoization` -- interactive cache visualizer demo with three compute(n) pill buttons triggering a 1-second progress bar on cache miss (requestAnimationFrame-driven), instant return with row flash on cache hit, cache table grows via AnimatePresence + fadeInUp, status text shows miss/hit state; React.memo component tree demo with Parent and three children (List/Form/Chart) as thin-bordered boxes connected by lines, render counts in monospace, "Re-render parent" pill button cascades to all children without memo vs parent-only with React.memo toggle; "build it from scratch" annotated memoize() utility (~10 lines) with JSON.stringify key derivation; "when not to memoize" left-border callout with four anti-patterns; "spot this pattern" callout; follows Visual Style Guide
- bumped version to 0.12.2

## 2026-07-04 - version 0.11.11

- added Debounce & Throttle topic page at `/learn/debounce-throttle` -- live click timeline demo with three horizontal timelines (Raw, Debounced 300ms, Throttled 300ms) showing DOM-based dots at time-proportional positions with scaleIn entrance and flash-to-settle opacity on debounced/throttled dots, real debounce (trailing) and throttle (leading) logic via setTimeout/Date.now refs, Clear button resets all state; leading vs trailing edge section with two side-by-side static SVG timeline diagrams showing event dots, 300ms brackets, and handler fire position; "build it from scratch" section with annotated two-column code blocks (code left, annotations right via flex layout hidden on mobile) for debounce (~8 lines) and throttle (~10 lines); "when to use which" left-border callout with four use cases; "spot this pattern" callout; follows Visual Style Guide
- bumped version to 0.12.1

## 2026-07-04 - version 0.11.10

- added Dynamic Programming topic page at `/learn/dynamic-programming` -- static fib(5) call tree SVG as bridge from recursion page (dashed borders on duplicate nodes), interactive bottom-up Fibonacci table demo with 8 cells filling left to right via AnimatePresence (step/play/reset controls), interactive Unique Paths grid demo with preset size pills (3×3 through 6×6) filling in diagonal-wave order with narration explaining each cell's formula, top-down vs bottom-up section with left-border callouts and small static SVG direction diagrams (tree with recurse/combine arrows, row of cells with iterate arrow), climbing stairs mini-demo as SVG staircase with 6 thin-bordered steps and ways-to-reach counts auto-animating bottom to top via motion.text with staggered delays on scroll, three stacked code templates (top-down memoized recursion, bottom-up table iteration, climbing stairs concrete example), "spot this pattern" callout with O(n²) or O(n\*m) time; follows Visual Style Guide
- bumped version to 0.12.0

## 2026-07-03 - version 0.11.9

- added Recursion & Backtracking topic page at `/learn/recursion-backtracking` -- interactive Fibonacci call tree demo with SVG binary tree built dynamically for n=3-6 presets, memoization toggle that prunes redundant subtrees (dashed borders without memo, fade-to-invisible with memo), DFS step-through with vertical call stack panel and cache chip row (AnimatePresence entries), call count comparison showing savings; interactive backtracking subsets demo for [1,2,3] with 15-node binary decision tree, +n/−n edge labels, active path highlighting at strokeOpacity 0.5 with backtracked paths dimmed, result chips accumulating with AnimatePresence, leaf labels showing subset notation; "why recursion feels hard" left-border callout; two stacked code templates (recursive template, backtracking choose/explore/unchoose); "spot this pattern" callout with O(2^n) or O(n!) time; follows Visual Style Guide
- bumped version to 0.11.9

## 2026-07-03 - version 0.11.8

- added Trees & Graphs topic page at `/learn/trees-graphs` -- interactive tree traversal demo with SVG binary tree (7 nodes), pill-toggled DFS modes (pre-order, in-order, post-order) and BFS, edges animate with pathLength as they're followed, visited nodes fill to fillOpacity 0.2 with strokeOpacity 0.7, vertical call stack panel for DFS (thin-bordered blocks with spring entries) and horizontal queue panel for BFS, visit order accumulates as monospace chips with AnimatePresence; DOM tree analogy section with mini SVG tree showing querySelector is DFS; interactive graph BFS demo with SVG undirected graph (6 nodes, 7 edges, cycles), three preset start/target pairs plus click-to-change-target, BFS explores level by level with staggered fill delays (level \* 0.08), shortest path edges highlighted at strokeOpacity 0.6, queue and visited set shown as chip rows; three stacked code templates (tree DFS recursive, tree BFS iterative, graph BFS with visited set); "spot this pattern" callout with O(V+E) time; follows Visual Style Guide
- bumped version to 0.11.8

## 2026-07-03 - version 0.11.7

- add Vitals and Learn quicklinks in settings menu

## 2026-07-03 - version 0.11.6

- added Binary Search topic page at `/learn/binary-search` -- two interactive demos: classic binary search on a sorted 10-element array with L/R/mid pointer labels that spring between cells via motion.div, three preset targets (found-quick, found-longer, not-found), eliminated cells fade to opacity-[0.15]; search-the-answer-space demo ("minimum ship capacity to deliver packages in D days") with capacity range cells, lo/hi/mid pointer labels springing inward, package day-assignment visualization below showing how packages distribute across days for each candidate capacity; "the real insight" left-border callout with static F/T monotonic predicate row and boundary accent; two stacked code templates (classic find-target, search-the-answer predicate boundary); "spot this pattern" callout with O(log n) time; follows Visual Style Guide with dot-grid background, thin-bordered rounded-sm cells, hoverSpring animations, step/play/reset pill controls, narration with monospace values
- bumped version to 0.11.6

## 2026-07-03 - version 0.11.5

- added a not-found page for when we navigate to pages that don't exist

## 2026-07-03 - version 0.11.4

- added Stacks & Queues topic page at `/learn/stacks-queues` -- side-by-side interactive Stack (LIFO) and Queue (FIFO) with push/pop and enqueue/dequeue controls using spring-animated blocks via AnimatePresence, Valid Parentheses demo with preset pills scanning characters left to right while a stack visualization grows/shrinks with push/pop/mismatch highlighting, "when to use which" left-border callout with two concise lists, two stacked code templates (valid parentheses stack, BFS queue), "spot this pattern" callout with O(n) time/O(n) space; follows Visual Style Guide
- bumped version to 0.11.4

## 2026-07-03 - version 0.11.3

- added Hash Maps & Sets topic page at `/learn/hash-maps` -- interactive Two Sum (unsorted) demo with array cells on top and map table growing below via AnimatePresence as each value is stored, SVG hashing diagram with pathLength-animated arrows drawing in on scroll, Set operations mini-visual with add/has/delete chips that enter with scaleIn, flash on has, and exit on delete, three stacked code templates (Map pattern, Set pattern, frequency counting), "spot this pattern" callout with O(n) time/O(n) space; follows Visual Style Guide with dot-grid background, thin-bordered cells, left-border accent callouts, prev/next navigation
- bumped version to 0.11.3

## 2026-07-03 - version 0.11.2

- added Sliding Window topic page at `/learn/sliding-window` -- two interactive demos (Max Sum Subarray with window size selector and spring-animated window overlay that slides across cells, Longest Substring Without Repeats with variable window overlay that expands/contracts and seen-characters chips via AnimatePresence), fixed vs variable window comparison with mini-cell diagrams, stacked code templates for both patterns, step/play/reset controls, narration per step; follows the Visual Style Guide with dot-grid background, thin-bordered cells, left-border accent callouts, prev/next navigation
- bumped version to 0.11.2

## 2026-07-03 - version 0.11.1

- added Two Pointers topic page at `/learn/two-pointers` -- first topic page, sets the quality bar for all others; two interactive demos (Two Sum on sorted array with target selector, Remove Duplicates in-place with read/write pointers), step/play/reset controls, narration per step, code template, "spot this pattern" box, prev/next navigation; follows the Visual Style Guide with dot-grid background, thin-bordered cells, spring-animated pointer indicators, left-border accent callouts
- bumped version to 0.11.1

## 2026-07-03 - version 0.11.0

- added `/learn` hub page with 13 algorithm and frontend pattern topics grouped by category (Core Algorithms, Frontend Patterns) -- editorial design with dot-grid background, monospace numbering (01-13), no card borders, unique geometric SVG marks per topic that animate on hover to demonstrate each concept (two pointers converge, sliding window slides, DP grid fills in a diagonal wave, etc.)
- added learn entry to FeatureHub with preview component echoing the hub's dot-grid + monospace-number aesthetic
- added `--color-feature-learn` design token
- added dashboard back-link to learn page header via PageHeader breadcrumbs
- updated `/learn` implementation plan with comprehensive Visual Style Guide and specific styling details for all 13 topic page steps
- bumped version to 0.11.0

## 2026-07-03 - version 0.10.40

- fixed alert dismiss not persisting across route handlers -- Next.js bundles each route handler independently in dev mode, so the dismiss PATCH route and the alerts GET route had separate instances of the in-memory data store; dismissing an alert updated one instance while the 15-second poll refetched from another where the alert was never dismissed; moved the data store onto `globalThis` behind a singleton accessor so all route handlers share the same state (same pattern Next.js docs recommend for Prisma clients)
- added operator dashboard to the thoughts section in FeatureHub with a card linking to `/thoughts/operator-dashboard`, and added `thoughtsHref` to the operator feature card so it gets an "About" link like the other features
- bumped version to 0.10.40

## 2026-07-02 - version 0.10.39

- fixed all stores showing "Offline" connection quality and sensor offline callouts -- `lastPing` timestamps in the factory were generated 0-2 hours in the past at module load time and never refreshed, so they always drifted past the 10-minute offline threshold; store accessors now recompute `lastPing` relative to `Date.now()` on every read (online stores get 0-60s old pings, degraded store gets 7-minute old ping), and the factory default was tightened from `Math.random() * 2` hours to `Math.random() / 60` hours
- bumped version to 0.10.39

## 2026-07-02 - version 0.10.38

- updated operator dashboard thoughts page to cover the full self-review pass -- added a new "The self-review" section explaining the audit process (correctness, performance, UX, code quality, testing) with specifics on what was found and fixed, updated the tradeoffs section to reflect that the fan-out query pattern and unmemoized chart transforms have been resolved, and added a matching conversation thread to the chat view
- bumped version to 0.10.38

## 2026-07-02 - version 0.10.37

- strengthened `useRestockStore` rollback test to close a mutation testing gap -- previously the test only asserted the final state (`currentStock === 3`), which a mutant that removes the `onMutate` optimistic update could survive (stock never changes from 3, so it trivially passes); now the test adds a 300ms delay to the 500 response and asserts the optimistic update fires first (`currentStock === 10`) before verifying the rollback reverts it
- bumped version to 0.10.37

## 2026-07-02 - version 0.10.36

- added test for `RefreshBar` "last refreshed" display -- verifies the component reads `dataUpdatedAt` timestamps from the operator query cache and renders the correct relative time via `formatDistanceToNow`, picks the most recent entry when multiple operator queries exist, and falls back to "less than a minute ago" when no queries are cached
- bumped version to 0.10.36

## 2026-07-02 - version 0.10.35

- added component-level tests for error and empty states across all four store detail tabs (InventoryTab, AlertsTab, ActivityTab, PlanogramTab) -- previously only utility function tests existed; new tests use MSW to return 500s and empty arrays, verifying each tab renders the correct error message on fetch failure and the appropriate empty state when no data exists
- bumped version to 0.10.35

## 2026-07-02 - version 0.10.34

- added integration test for `OperatorDashboard` render with MSW -- verifies store cards appear for every store in the fleet, checks worst-first sort order (offline > degraded with alerts > online), asserts per-card alert count and inventory health from fleet summary, and confirms fleet stats bar renders
- bumped version to 0.10.34

## 2026-07-02 - version 0.10.33

- added `/api/operator/fleet-summary` endpoint that returns aggregated alert counts, inventory health, fleet stats, and alert trend data per store in a single request -- the dashboard previously fanned out 2N parallel queries (alerts + inventory per store, each polling independently), which doesn't scale past ~20 stores; now the fleet overview makes 1 request every 15s regardless of fleet size
- refactored `OperatorDashboard` to replace the two `useQueries` fan-outs with a single `useQuery` to `/api/operator/fleet-summary`, cutting per-store `alertsByStore`/`inventoryByStore` maps in favor of a flat `StoreSummary[]` lookup
- updated `FleetAnalytics`, `AlertTrendChart`, and `InventoryComparisonChart` to accept pre-computed data from the server instead of raw alert/inventory arrays
- bumped version to 0.10.33

## 2026-07-02 - version 0.10.32

- moved `allAlerts` flat-array computation from `FleetAnalytics` up to `OperatorDashboard` -- `FleetAnalytics` was receiving `alertsByStore` only to flatten it via `useMemo`, but the parent already has all alert data; now `OperatorDashboard` computes the flat array once and passes it down as an `allAlerts` prop, removing the redundant transform from the child
- bumped version to 0.10.32

## 2026-07-02 - version 0.10.31

- unified duplicate `STATUS_CONFIG` objects from `StoreCard` and `StoreHeader` into a single export in `operator-detail.ts` -- the two copies had different shapes (`border` vs `bg` fields), now one config carries all fields both components need
- bumped version to 0.10.31

## 2026-07-02 - version 0.10.30

- added per-item restock feedback in `InventoryTab` and `InventoryRow` — previously `isRestocking` was a single global boolean so all rows showed "Restocking..." at once and there was no success indicator; now tracks in-flight and recently-restocked item IDs via sets, each row shows its own "Restocking..." state, and a green checkmark "Restocked" badge appears for 2 seconds after success
- bumped version to 0.10.30

## 2026-07-02 - version 0.10.29

- added expand/collapse animation to `FleetAnalytics` — the chart section previously toggled instantly via conditional render; wrapped in `AnimatePresence` + `motion.div` with height and opacity animation (0.25s easeInOut) for a smooth transition
- bumped version to 0.10.29

## 2026-07-02 - version 0.10.28

- fixed alert banner filter callbacks in `OperatorDashboard` — `onFilterCritical` and `onFilterWarning` both set `statusFilter("degraded")` which is wrong (store status !== alert severity); replaced with a new `severityFilter` state that narrows visible stores to only those with unacknowledged alerts of the selected severity; shows a dismissible chip when active; "Clear filters" resets it too
- bumped version to 0.10.28

## 2026-07-02 - version 0.10.27

- added "Back to fleet" link above `StoreHeader` in `StoreDetail` — store detail page had no way to navigate back to the fleet dashboard without using browser back; now shows a subtle link at the top pointing to `/operator`
- bumped version to 0.10.27

## 2026-07-02 - version 0.10.26

- fixed unreadable tooltip text in dark mode across all three fleet analytics charts (`InventoryComparisonChart`, `FleetHealthChart`, `AlertTrendChart`) — `contentStyle.color` alone doesn't reach Recharts' inner text elements; replaced with `labelStyle` and `itemStyle` using `var(--color-foreground)` so both the tooltip title and value lines are readable in dark mode
- bumped version to 0.10.26

## 2026-07-02 - version 0.10.24

- fixed silent error swallowing in `InventoryTab.handleRestock` — the `restockStore` promise had no `.catch()`, so a failed restock would optimistically roll back the UI but give the user no feedback; now catches the rejection and shows an error toast via `useToast`
- bumped version to 0.10.24

## 2026-07-02 - version 0.10.23

- added "Clear filters" button to the empty store grid state in `OperatorDashboard` — resets both `statusFilter` and `search` to defaults; only renders when filters are actually active so it doesn't appear when the fleet is genuinely empty
- bumped version to 0.10.23

## 2026-07-02 - version 0.10.22

- surfaced per-store sub-query failures in `OperatorDashboard` — the `useQueries` `combine` callbacks now track `isError` alongside `data`; a `storeQueryErrors` set identifies stores whose alert or inventory fetches failed, and `StoreCard` shows a subtle "Data error" indicator with a warning icon in the footer when `hasQueryError` is true
- bumped version to 0.10.22

## 2026-07-02 - version 0.10.21

- added "Retry" button to the stores fetch error state in `OperatorDashboard` — previously a failed fetch showed only the error message with no way to recover; now calls `queryClient.invalidateQueries` on the stores query key so the user can re-trigger the fetch without refreshing the page
- bumped version to 0.10.21

## 2026-07-02 - version 0.10.20

- wrapped chart transform calls in `useMemo` inside `FleetHealthChart`, `AlertTrendChart`, and `InventoryComparisonChart` — `toFleetHealthData`, `toAlertTrendData`, and `toInventoryComparisonData` were called inline on every render; now memoized on their respective props so they only recompute when the underlying data changes
- bumped version to 0.10.20

## 2026-07-02 - version 0.10.19

- fixed unstable `useMemo` deps in `OperatorDashboard` caused by `useQueries` returning a new array reference on every render — added `combine` callbacks that select just the `.data` arrays from each query result, so TanStack Query's `replaceEqualDeep` structural sharing keeps the reference stable between renders when no query data has actually changed; this stops the cascade where `alertsByStore` → `alertCounts` → `fleetStats` → `inventoryHealthByStore` → `visibleStores` all recalculated on every render
- bumped version to 0.10.19

## 2026-07-02 - version 0.10.18

- extracted inline SVG icons scattered across operator components into shared `src/components/operator/icons.tsx` — deduplicated WarningTriangle (was in StoreCard, SensorOfflineCallout, AlertSummaryBanner), RefreshIcon (was in QuickActions, RefreshBar); consolidated RestockIcon, CheckmarkIcon, CheckCircleIcon, ChevronDownIcon, OfflineXIcon, SignalBarsIcon as named exports with `size` and `className` props for flexible reuse
- bumped version to 0.10.18

## 2026-07-02 - version 0.10.17

- extracted shared `Bone` skeleton component to `src/components/operator/Bone.tsx` — was duplicated identically across 8 files (OperatorDashboard, StoreDetail, operator/loading, stores/[storeId]/loading, InventoryTab, AlertsTab, ActivityTab, PlanogramTab); all now import from the single source
- bumped version to 0.10.17

## 2026-07-02 - version 0.10.16

- fixed direct object mutation in `operator-data.ts` — `dismissAlert()` and `restockItems()` were mutating in-memory objects directly (`alert.acknowledged = true`, `item.currentStock = item.capacity`), which violates immutability and can cause stale reference bugs with React's diffing; both now return new objects via spread and replace entries in their respective maps/arrays
- fixed shared `isDismissing` state in `AlertsTab` — previously a single boolean from `useDismissAlert()` was passed to every `AlertRow`, so dismissing one alert disabled all dismiss buttons; now tracks in-flight alert IDs via a `Set<string>` so only the specific row being dismissed shows "Dismissing..." and disables its button
- fixed ARIA tab pattern in `StoreTabs` — tab buttons now have `id="tab-{id}"` and the tab panel's `aria-labelledby` references it, completing the `aria-controls`/`aria-labelledby` relationship
- made `toAlertTrendData` deterministic — added optional `now: Date` parameter (defaults to `new Date()`) so tests can pass a fixed date instead of depending on wall-clock time
- made `getConnectionQuality` deterministic — added optional `now: number` parameter (defaults to `Date.now()`) matching the pattern in `operator-freshness.ts`
- bumped version to 0.10.16

## 2026-07-01 - version 0.10.14

- added operator dashboard thoughts page at `/thoughts/operator-dashboard` — design write-up covering tiered polling rationale (15s alerts, 30s stores, 60s inventory), optimistic update lifecycle, severity-first sorting UX, data freshness system (three-tier thresholds with deterministic `now` parameter), fleet analytics collapsible section, toast notification architecture (framework-agnostic `createToastStore` with `useSyncExternalStore` bridge), store detail tabs (inventory/alerts/activity/planogram with `?tab=` URL sync), and tradeoffs (in-memory data, per-store fan-out at scale, chart transform recomputation); includes future improvement discussion — WebSocket/SSE for sub-second alert delivery, push notifications for off-screen operators, historical anomaly detection, role-based multi-tenant auth, mobile-first field technician view, and geographic map overlay; both summary and iMessage chat views
- updated README.md with Operator Dashboard feature section, architecture-map.md with thoughts route, and context INDEX.md with feature entry
- bumped version to 0.10.14

## 2026-07-01 - version 0.10.13

- polished operator dashboard for accessibility, responsive design, and motion — added `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500` to all interactive elements across 13 operator components (AlertSummaryBanner filter buttons, StoreCard links, StoreFilters status pills, RefreshBar button, FleetAnalytics toggle, StoreTabs tab buttons, InventoryRow restock button, AlertsTab severity filters, AlertRow dismiss button, ActivityTab load-more button, QuickActions action buttons, ConfirmModal cancel/confirm buttons); FleetStatsBar now uses CSS grid `grid-cols-2 sm:grid-cols-4` so stats wrap into a 2x2 grid on mobile instead of a cramped single row; StoreTabs scrolls horizontally on mobile with hidden scrollbar (`overflow-x-auto`, `scrollbarWidth: none`) and `whitespace-nowrap` on tab buttons; FleetAnalytics charts stack full-width on mobile (`grid-cols-1 md:grid-cols-3`); PlanogramTab grid is responsive (`grid-cols-2 sm:grid-cols-4`) instead of hardcoded 4-column; added Framer Motion `fadeInUp` entrance animation with `spring.smooth` transition to both OperatorDashboard and StoreDetail page content

## 2026-07-01 - version 0.10.12

- integrated operator dashboard into app navigation and feature hub — added "Operator Dashboard" card to `FeatureHub.tsx` with a mini-preview showing store status dots, inventory health bars, and health percentages; added `--color-feature-operator` design token (`#c4b5fd`, violet-300) to `tokens.css`; added "Operator" link with control-panel icon to `HeaderMenu.tsx` dropdown (visible on all pages, not gated behind auth); added "Fleet Operator" card with monitor icon to the landing page `FeaturesSection.tsx` grid
- upgraded store detail breadcrumb from generic "Operator > Store" to "Dashboard > {Store Name}" by calling `getStore(storeId)` server-side in the page component; store detail metadata is now dynamic via `generateMetadata` — page title shows the actual store name (e.g. "Lobby Fridge - Building A — Operator") and description references it; OG URL now includes the specific storeId

## 2026-07-01 - version 0.10.11

- added Fleet Analytics collapsible section to the operator fleet overview — three Recharts visualizations placed between the stats bar and store filters: (1) fleet health donut chart showing distribution of store statuses (online/degraded/offline) with color-coded slices and inline legend, (2) alert trend area chart bucketing all alerts across stores into 24 one-hour slots so operators can see whether alert frequency is rising or falling, (3) inventory comparison horizontal bar chart showing per-store inventory health percentage with color-coded bars (green >= 60%, amber >= 30%, red < 30%) for quick identification of which store needs restocking most; section collapses/expands via a toggle button with chevron animation, collapse state persisted in localStorage so operators who prefer the compact view don't re-collapse every visit (defaults to collapsed); pure data transform functions (`toFleetHealthData`, `toAlertTrendData`, `toInventoryComparisonData`) in new `src/lib/operator-chart-transforms.ts` handle all data shaping — status counting, hourly alert bucketing with 24h cutoff, and per-store health averaging with zero-capacity safety and name truncation; 18 TDD tests covering status distribution, zero-store edge cases, alert bucketing accuracy, 24h cutoff, chronological ordering, health computation, zero-capacity division safety, and input immutability

## 2026-07-01 - version 0.10.10

- added quick action buttons to the store detail page — row of three actions below the store header: "Mark All Restocked" (resets all low/critical/out-of-stock items to full capacity via batch `restockStore` mutation), "Acknowledge All Alerts" (dismisses all non-critical unacknowledged alerts via parallel `dismissAlert` mutations), and "Force Sensor Refresh" (simulates a sensor re-sync with 2-second spinner then invalidates the store query); bulk actions (restock, dismiss) show a `ConfirmModal` before executing since they affect multiple records; all actions use optimistic updates and show toast notifications on completion ("Restocked 4 items", "Dismissed 3 alerts", "Sensor refresh complete"); toast system built as a framework-agnostic `createToastStore` in `src/lib/operator-toast.ts` with `useSyncExternalStore` bridge via `ToastContext`; toasts auto-dismiss after 3 seconds, render as animated bars at bottom-right via `ToastNotification`; pure helper functions `getLowStockItemIds` and `getDismissableAlerts` added to `src/lib/operator-detail.ts`; 22 TDD tests covering toast state management (add, remove, auto-dismiss timing, subscriber notifications) and quick action item selection logic (low stock filtering, dismissable alert filtering, boundary conditions)

## 2026-07-01 - version 0.10.9

- added data freshness visual system across the operator dashboard — `FreshnessLabel` now shows green text with pulsing dot for data under 2 minutes old, amber for 2-10 minutes, red for over 10 minutes; `RefreshBar` component at the top of the fleet overview shows "last refreshed X ago" (derived from TanStack Query cache timestamps) with a manual refresh button that invalidates all operator queries; `StoreCard` gains an amber border-2 treatment when sensor data is older than 10 minutes; `ConnectionQuality` expanded from 3 tiers to 4 — strong (3 bars), weak (2 bars), poor (1 bar), offline (X icon) — with thresholds at 2, 5, and 10 minutes; `SensorOfflineCallout` warning banner appears on the inventory tab when sensors haven't reported in 30+ minutes, showing offline duration and last reading timestamp; pure threshold functions (`getFreshnessLevel`, `isStaleData`, `isSensorOffline`) in new `src/lib/operator-freshness.ts` with deterministic `now` parameter for testing; 26 TDD tests covering all freshness and connection quality threshold boundaries

## 2026-07-01 - version 0.10.8

- added Activity tab to the store detail page — chronological feed of recent events (restocks, maintenance, alert dismissals, status changes, price updates) sorted newest-first with alternating row backgrounds, color-coded type icons and labels, actor email, and relative timestamps; shows 50 events at a time with "Load more" button; full data pipeline: `getActivity` accessor in `operator-data.ts`, `GET /api/operator/stores/[storeId]/activity` API route, `useOperatorActivity` hook with refetch-on-focus, `activity` query key, and MSW handler seeding 15 events per store
- added Planogram tab to the store detail page — CSS grid layout representing store shelves, each slot showing product name, category, stock level dot (green/amber/red), fill percentage, and sensor match status; mismatched slots highlight with amber border and "Mismatch" label; legend bar with stock level key and mismatch count; grid generated from inventory data via `generatePlanogramGrid` with deterministic sensor match derived from item ID hash
- pure helper functions added to `src/lib/operator-detail.ts`: `getActivityTypeConfig` (maps activity type to label + color), `ACTIVITY_TYPE_CONFIGS` constant, `generatePlanogramGrid` (chunks inventory into shelf rows with simulated sensor match); 16 TDD tests covering type config completeness, distinct colors, grid chunking, shelf width, slot data integrity, deterministic sensor match, and mismatch distribution
- all four store detail tabs (Inventory, Alerts, Activity, Planogram) are now fully wired up with no remaining placeholders

## 2026-06-30 - version 0.10.7

- added Alerts tab to the store detail page — alerts sorted by severity (critical first, then warning, then info) with category icons (sensor-offline, low-stock, temperature, door-ajar, power-issue), severity badges (red/amber/blue), message text, "X ago" timestamps, and per-alert dismiss button; dismiss uses `useDismissAlert` mutation with optimistic update (alert vanishes immediately, rolls back on failure); severity filter pills (All/Critical/Warning/Info) narrow the visible alerts; only unacknowledged alerts are shown; "All clear" empty state with checkmark when no active alerts remain; live alert count badge on the Alerts tab label updates via the 15-second polling hook; loading skeleton matching real layout; pure helper functions (`sortAlertsBySeverity`, `filterAlertsBySeverity`, `countActiveAlerts`) added to `src/lib/operator-detail.ts` with 24 TDD tests covering severity ordering, stable sort, filter composition, dismiss pipeline, and count badge behavior

## 2026-06-30 - version 0.10.6

- added Inventory tab to the store detail page at `/operator/stores/[storeId]` — summary bar showing total items, items needing restock, and average fill percentage; inventory rows with product name, category, stock bar (color-coded green/amber/red by fill ratio), status badge (Healthy/Low/Critical/Out of Stock), 7-day simulated stock trend sparkline via Recharts, "last restocked" timestamp, and per-item "Mark Restocked" button; critical and out-of-stock items highlighted with red left border accent; restock button uses `useRestockStore` mutation with optimistic update (stock jumps to capacity immediately, rolls back on failure); restock disabled for healthy items; loading skeleton matching real layout; pure helper functions (`categorizeStock`, `computeInventorySummary`, `generateSparklineData`) added to `src/lib/operator-detail.ts` with 34 TDD tests covering categorization thresholds, boundary conditions, summary aggregation, sparkline determinism, restock eligibility, and urgent border treatment

## 2026-06-30 - version 0.10.5

- added store detail page at `/operator/stores/[storeId]` — header showing store name, address, status badge (online/degraded/offline), uptime percentage, sensor connection quality indicator (strong/weak/offline with signal bars icon), and "last reading X ago" freshness timestamp; tab bar with Inventory, Alerts, Activity, and Planogram tabs synced to `?tab=` URL search param via `router.replace` so the active tab survives page refresh and back/forward navigation (defaults to Inventory when param is missing or invalid); tab panels render placeholders for now; loading skeleton matching the real layout for both the Next.js route `loading.tsx` and the client-side fetch state; pure helper functions in `src/lib/operator-detail.ts` (`parseTab`, `getConnectionQuality`, `TABS` constant) with 13 TDD tests including boundary conditions at the 2-minute and 5-minute thresholds

## 2026-06-30 - version 0.10.4

- added operator fleet overview page at `/operator` — alert summary banner with fleet-wide critical/warning counts (clickable to filter), stats bar showing total stores, stores needing attention, low-stock items, and average inventory health %; responsive grid of store cards sorted worst-first (offline > degraded with alerts > degraded > online) with status badges, alert counts, inventory health bars, and freshness timestamps via `formatDistanceToNow`; status filter pills and name search box; loading skeleton matching page layout; page metadata for SEO/OG; pure utility functions (`sortStores`, `filterStores`, `computeFleetStats`) in `src/lib/operator-utils.ts` with 20 TDD tests covering sorting priority, filtering, stats computation, and edge cases; store cards link to `/operator/stores/[storeId]`; dashboard fans out parallel `useQueries` for alerts (15s poll) and inventory (60s poll) per store to power sorting, stats, and card data without waterfall requests

## 2026-06-30 - version 0.10.3

- added TanStack Query hooks for operator dashboard data layer — `useOperatorStores` (fleet list, polls every 30s), `useOperatorStore` (single store detail), `useOperatorInventory` (store inventory, polls every 60s), `useOperatorAlerts` (store alerts, polls every 15s); all hooks use `staleTime: 0` and `refetchOnWindowFocus: true`; added `useDismissAlert` and `useRestockStore` mutations with optimistic updates (cache updated immediately, rolled back on server error, invalidated on settle); added operator keys to the centralized query key factory (`src/lib/queryKeys.ts`); 15 hook tests covering data fetching, error handling, optimistic update verification, and rollback on failure

## 2026-06-30 - version 0.10.2

- added Next.js API routes for operator dashboard following the BFF pattern (`src/app/api/operator/`) — 6 endpoints: `GET /stores` (fleet list), `GET /stores/:id` (detail), `GET /stores/:id/inventory`, `GET /stores/:id/alerts`, `PATCH /alerts/:id/dismiss`, `POST /stores/:id/restock`; routes use shared in-memory data store (`src/lib/operator-data.ts`) seeded from factory functions for demo mode (no real backend needed); restock route validates request body via `parseBody` + new `restockBodySchema`; 12 route handler tests call exported functions directly with mock `NextRequest` objects

## 2026-06-29 - version 0.10.1

- added MSW mock API handlers for operator dashboard (`src/test/handlers/operator.ts`) — 6 endpoints: fleet list, store detail, inventory, alerts, alert dismiss, and restock; handlers use factory functions to seed realistic data, include 100-300ms simulated latency, and one store is always seeded as degraded with elevated temperature and reduced uptime; registered handlers as defaults in MSW server (`src/test/server.ts`); 17 handler response tests validate schema compliance, 404s, mutation side-effects, and degraded store presence

## 2026-06-29 - version 0.10.0

- added smart mini-retail operator dashboard domain layer — Zod schemas (`src/lib/operator-schemas.ts`) for stores, inventory items, alerts, and activity events; TypeScript types derived from schemas via `z.infer` (`src/types/operator.ts`); factory functions (`src/test/factories/operator.ts`) that generate realistic mock data with store names, product catalogs, and contextual alert messages; 38 schema validation and factory integration tests

## 2026-05-17 - version 0.9.20

- fixed calendar weekly view arrow navigation bug — clicking backward (and sometimes forward) would flash the correct header then revert, or show the wrong week grid; root cause was stale scroll events from accumulated periods, IntersectionObserver prepends, and layout compensation overriding `currentDate` after programmatic scroll; replaced the unreliable boolean scroll-suppression flag with a nav-target guard that rejects stale scroll handler updates within a settling window, and changed `scrollToPeriod` to always reset to a clean 3-period window so scroll state is predictable regardless of navigation history

## 2026-05-01 - version 0.9.19

- fixed dark theme mode for some surfaces

## 2026-04-30 - version 0.9.18

- fixed bug where not correctly settting calendar event height. Tooltip wrapper was not taking the full height it should.

## 2026-04-20 - version 0.9.17

- anonymous bracket users now display their Auth0 name instead of "Anonymous" — the frontend sends `displayName: meQuery.data?.name` on every save (auto-save and submit); the backend stores it in the new `nba_playoff_brackets.display_name` column and uses it as a fallback in the leaderboard (chain: profile display_name → profile username → bracket display_name → "Anonymous")
- public bracket viewing now works for users without a profile — leaderboard rows for non-profiled users link via bracket UUID (`?view=<uuid>`); the picks API route detects UUID vs username and forwards the correct query param to the backend
- added `portfolio_api/migrations/007_bracket_display_name.sql` — `ALTER TABLE nba_playoff_brackets ADD COLUMN IF NOT EXISTS display_name TEXT`; needs to be run on Railway DB via dashboard Query tab or CLI
- fixed share URL security — bracket share links for profiled users now use username instead of Auth0 sub (which exposed the OAuth provider); anonymous users share via bracket UUID
- updated `src/app/api/nba/playoffs/picks/[sub]/route.ts` — identifier is now treated as UUID or username, not Auth0 sub; UUID pattern detected via regex, username forwarded as `?username=` query param

## 2026-04-20 - version 0.9.16

- added public bracket viewing — leaderboard rows link to `?view=<sub>` so any user's bracket can be opened in read-only mode; viewed user's row highlights in blue, own row stays orange; hover arrow reveals a direct link
- added `src/app/api/nba/playoffs/picks/[sub]/route.ts` — fetches picks for any user by Auth0 sub, used by the public view mode
- added `src/lib/nbaTeamColors.ts` — team color and logo URL lookup; series and Finals cards now render team logos alongside abbreviations
- added share button to the bracket header — copies a direct bracket link to the clipboard with a "Copied!" confirmation
- added animations throughout the bracket page — stagger enter on bracket cards and leaderboard rows, spring-physics score bars, animated save indicator with enter/exit transitions (framer-motion)
- fixed `src/components/HeaderMenu.tsx` — menu now invalidates the `/api/me` query on every route change via `usePathname` + `invalidateQueries`; the root layout never remounts in Next.js App Router so the QueryClient persisted stale `{ sub: null }` data across navigations, including the return from Auth0's login redirect which stays in the same tab and never fires a window focus event; also added `refetchOnWindowFocus: "always"` as a secondary guard for session expiry
- updated `.env.example` — added `NEXT_PUBLIC_SITE_URL` (used for OG image URLs in `src/lib/site.ts`); removed stale `APP_BASE_URL` which was not referenced anywhere in source

## 2026-04-20 - version 0.9.14

- fixed `src/components/HeaderMenu.tsx` — auth button now auto-detects login state via `/api/me` instead of always rendering "Log out"; unauthenticated users on public pages (e.g. `/fantasy/nba/playoffs` opened from Facebook Messenger) now correctly see "Log in" rather than "Log out", which was making them think they were logged in; button is hidden while the fetch is in flight to prevent any flash of the wrong state
- removed `showLogin` prop from `HeaderMenu` — replaced by auto-detect; `showLogout={false}` still hides the auth button entirely for pages where it is irrelevant (thoughts pages)
- updated `src/app/landing/HeroSection.tsx` — removed explicit `showLogout={false} showLogin` now that `HeaderMenu` handles auth state automatically

## 2026-04-19 - version 0.9.13

- fixed `src/app/page.tsx` — added `export const dynamic = "force-dynamic"` so Next.js never serves a cached HTML response at the edge; without this, a logged-in user's FeatureHub render could be cached and served to unauthenticated visitors opening the site from Facebook Messenger's in-app browser
- fixed `src/proxy.ts` — root `/` route now calls `auth0.middleware(request)` when a session cookie is present; previously the route skipped middleware entirely, meaning `auth0.getSession()` in `page.tsx` read the session cookie without validating the underlying Auth0 token — expired sessions appeared valid and FeatureHub rendered for users whose actual token was revoked or expired
- fixed `src/app/FeatureHub.tsx` — email line in the hub header is now always rendered; previously it was hidden when `userEmail` was null/undefined, which meant users who authenticated via a provider that didn't supply an email (Facebook, Apple, etc.) saw the hub with no identity information at all; now renders "no email on file" as a fallback so the header always shows something
- added `/thoughts/messenger-auth` — write-up covering the two root causes and the diagnosis

## 2026-04-18 - version 0.9.12

- updated landing page to fully respect light/dark theme — removed all hard-coded `data-theme="dark"` overrides from `Section.tsx`, `GraphQLSection.tsx`, `FooterSection.tsx`; `HeroSection.tsx` now uses `useTheme()` to conditionally apply dark vignette vs. light veil, theme-aware text shadow, and globe wireframe color (`#1a1a2e` dark → `#c8d8f0` light blue-gray)
- updated `LandingContent.tsx` — `bg-black` → `bg-background` so wrapper adapts to theme
- updated `Section.tsx` — veil changed from `bg-black/52` to `dark:bg-black/52 bg-background/95` so light mode covers the dark weather canvas
- updated all landing section components (`AuthSection`, `CalendarSection`, `DesignSection`, `FeaturesSection`, `GraphQLSection`, `KetsupSection`, `NbaSection`, `TcgSection`, `VitalsSection`, `FooterSection`) — replaced `text-white` with `text-foreground`, `bg-white/N` with `bg-foreground/N`, `border-white/N` with `border-foreground/N`; CTA buttons get `dark:text-X-300 text-X-700` for accessible contrast on light backgrounds
- updated `src/app/globals.css` — hotspot dots gain `box-shadow: 0 0 0 1.5px rgba(0,0,0,0.35)` outline for legibility on light backgrounds; pulse ring gets a darker amber tint in light mode via `[data-theme="light"] .hotspot-ring`
- updated `VitalsSection.tsx` — `RATING_TEXT` uses `dark:text-X-300 text-X-700` so green/yellow/red values pass contrast on white
- updated `GlobeModel.tsx` — wireframe color adapts to theme via `useTheme()`

## 2026-04-17 - version 0.9.11

- added `src/app/landing/models/sections/NodeClusterModel.tsx` — procedural GraphQL logo: regular hexagon outer ring (6 tube edges, radius 0.038) + equilateral inner triangle connecting alternating vertices at 12/4/8 o'clock + 6 sphere nodes in GraphQL brand pink (`#e535ab`); slow Y-axis rotation via `useFrame` at 0.22 rad/s; no hotspots (decorative background canvas)
- added `src/app/landing/models/sections/SpeedometerModel.tsx` — loads `speedometer.glb?v=3`; `Box3` auto-fit in `useEffect` computes bounding box of cloned scene and sets `scale = TARGET_SIZE / maxDimension` + `position = -center * scale` so the model centers at the origin regardless of native coordinate values; needle traversal tries common name keywords (`needle`, `pointer`, etc.), falls back to second scene child; needle lerps from `NEEDLE_REST` to `NEEDLE_GOOD` on `inView` via `useFrame`; 3 `HotspotDot` components
- added `src/app/landing/models/GraphQLSectionCanvas.tsx` — bare R3F Canvas (`frameloop="always"`, `alpha: true`, `opacity: 0.3`, `pointer-events: none`) wrapping `NodeClusterModel`; full-bleed at z-[2] between the dark veil and glow so the cluster reads as atmospheric depth behind section text
- added `src/app/landing/models/VitalsSectionCanvas.tsx` — bare R3F Canvas (`frameloop="always"`) with `OrbitControls` (no zoom/pan) + `SpeedometerModel`; accepts `inView: boolean` and `prefersReduced: boolean` props to drive needle animation
- updated `src/app/landing/GraphQLSection.tsx` — replaced `<Section>` with a raw `<section>` element; canvas at z-[2], dark veil at z-[1], glow at z-[3], content at z-[4]; `ModelLazyMount` wraps canvas as `absolute inset-0 pointer-events-none`; removed `Section` import, added `dynamic` + `ModelLazyMount` imports
- updated `src/app/landing/VitalsSection.tsx` — replaced mock dashboard (5-metric cards + by-page table) with speedometer `ModelLazyMount` (360px, max-width 520px, centered) followed by 3 stat cards (LCP/INP/CLS) in a `grid-cols-3` row; removed `MOCK_METRICS` and `MOCK_ROWS` constants; adjusted highlight and CTA animation delays; added `VitalsSectionCanvas` dynamic import
- fixed `public/models/speedometer.glb` — reprocessed from raw with `gltf-transform optimize --compress false`; previous optimize run applied Draco by default (55KB → 5.5KB), which the default `GLTFLoader` cannot decode without a WASM decoder; new file is 45KB with no extensions required
- updated `SpeedometerModel.tsx` — bumped GLB URL from `?v=2` to `?v=3` to bust `THREE.Cache` and browser HTTP cache of the Draco-compressed file
- updated `context/architecture-map.md` — added `GraphQLSectionCanvas`, `VitalsSectionCanvas`, `NodeClusterModel`, `SpeedometerModel` to component tables
- bumped `package.json` version 0.9.10 → 0.9.11

## 2026-04-17 - version 0.9.10

- added `src/app/landing/models/sections/GlobeModel.tsx` — procedural wireframe icosahedron (`icosahedronGeometry` radius 2, detail 4), slow Y-axis rotation via `useFrame` at 0.12 rad/s; no GLB, no hotspots
- added `src/app/landing/models/HeroGlobeCanvas.tsx` — bare R3F Canvas (`frameloop="always"`, `alpha: true`, camera `[0,0,2.5]` fov 60) wrapping `GlobeModel`; sits absolute inset-0 with `pointer-events: none`; dynamically imported with `ssr: false`
- updated `src/app/landing/HeroSection.tsx` — inserted `HeroGlobeCanvas` behind the vignette as hero ambient depth layer; bumped vignette from `z-[1]` to `z-[2]` to maintain correct stack order (background → globe → vignette → text)
- updated `context/architecture-map.md` — added `HeroGlobeCanvas` and `GlobeModel` to component tables; added decision #14 documenting always-on hero canvas pattern

## 2026-04-17 - version 0.9.9

- fixed `CalendarSection.tsx` clock canvas — switched from `height: 400px` to `aspect-square` with `height: 100%` so the container is always square; clock no longer appears octagonal from asymmetric clipping
- fixed `CalendarSection.tsx` clock canvas — added `zIndex: 10` to the absolute wrapper so `Html` tooltips from the clock face render above section highlight cards that follow in DOM order
- fixed `CalendarSectionCanvas.tsx` — removed `<group scale={1.2}>` wrapper; square canvas no longer needs compensating scale, clock fits naturally
- fixed `CardModel.tsx` — added `label` and `description` to cards at indices 1 (`URL-Synced State`) and 3 (`Server / Client Split`) so all five cards show a tooltip on hover
- fixed `CardModel.tsx` — adjacent cards at `|i - hoveredIndex| === 1` now duck down by 0.18 units when a neighbor is hovered, preventing overlap with the lifted card

## 2026-04-17 - version 0.9.8

- fixed `CalendarModel.tsx` — replaced `circleGeometry`/`ringGeometry` (single-sided, invisible from behind) with `cylinderGeometry` (body), `torusGeometry` (rim), and `sphereGeometry` (hour markers, center pin); model now renders correctly from all viewing angles when OrbitControls rotates past 90°
- fixed `CalendarSection.tsx` canvas — changed canvas from `inset-y-0` (tall portrait aspect that clipped clock heavily from sides) to `top-1/2 -translate-y-1/2 h-[400px]` (near-square canvas where clock fits and only the rim bleeds past the edges)
- fixed `CardModel.tsx` — added `Z_STACK = [-0.12, -0.06, 0, -0.06, -0.12]` z-depth offsets per card on the rotation group; center card renders in front, prevents z-fighting at overlap regions
- fixed `CardModel.tsx` — added `e.stopPropagation()` to `onPointerEnter`/`onPointerLeave` so raycaster does not fire on cards behind the frontmost hit
- updated `CardModel.tsx` — card geometry from 0.55×0.82 to 0.68×0.98, `FAN_RADIUS` 1.4→1.5 for wider spread, `LIFT` 0.38→0.42
- updated `TcgSectionCanvas.tsx` — camera position `[0, 0.4, 3.5]` → `[0, 0.2, 2.4]` to bring cards closer and fill the canvas
- updated `TcgSection.tsx` — canvas `maxWidth: 580px, margin: 0 auto` so the fan isn't tiny inside the full-width 1000px section

## 2026-04-17 - version 0.9.7

- added `src/app/landing/models/sections/CalendarModel.tsx` — procedural clock face: `circleGeometry` face, `ringGeometry` rim with teal emissive, 12 hour markers (major ticks at 0/3/6/9 in teal, minor in gray), hour and minute hand groups rotated via `useFrame` driven by `Date.now()`, center amber pin, 3 `HotspotDot` components on the face (Custom Calendar Engine, Google Calendar Sync, Optimistic Updates); wrapped in `<Float speed={0.9}>` for gentle idle bob
- added `src/app/landing/models/CalendarSectionCanvas.tsx` — wraps `SectionModelScene` with `autoRotate={false}` and `camera={{ position: [0,0,2.5], fov: 50 }}`; clock group scaled 1.2× so the rim bleeds slightly past the canvas edges for the cropped effect
- updated `src/app/landing/CalendarSection.tsx` — left-crop layout: outer `div ref={ref}` gains `relative md:pl-[45%]`; clock canvas is `position: absolute left-0 inset-y-0` at 43% width, hidden on mobile; heading and description switch to `md:text-left` and `md:mx-0`; dynamically imports `CalendarSectionCanvas` with `ssr: false`
- added `src/app/landing/models/sections/CardModel.tsx` — 5 playing cards in a fanned arc: fan rotations `[0.45, 0.22, 0, -0.22, -0.45]` rad around Z, pivot group at `[0, -FAN_RADIUS, 0]`, per-card lift group lerped via `useFrame` on hover (LIFT=0.38 units, speed delta×12); 3 featured cards (indices 0, 2, 4) show `Html` tooltip above card on hover using existing `.hotspot-tooltip` CSS; cursor set to pointer on hover, cleaned up on unmount
- added `src/app/landing/models/TcgSectionCanvas.tsx` — wraps `SectionModelScene` with `autoRotate={false}` and `camera={{ position: [0,0.4,3.5], fov: 50 }}`
- updated `src/app/landing/TcgSection.tsx` — replaced mock browser UI (filter bar + dealing card grid) with the 3D card fan canvas in a 300px `ModelLazyMount`; removed `MOCK_CARDS`, `TYPE_PILLS`, and `CARD_DEAL_OFFSET` constants; adjusted highlight and link animation delays

## 2026-04-17 - version 0.9.6

- added `?v=2` cache-bust suffix to both GLB URLs in `BasketballModel.tsx` and `LockModel.tsx` — Three.js loader cache retained stale failed entries (from earlier Draco-decode attempts) under the plain URL; versioned URL forces a fresh cache key
- fixed `LockModel.tsx` orientation — `lock.glb` is only 0.09 units wide along X (camera-facing axis); added `rotation={[0, Math.PI/2, 0]}` and `position={[0, 0.05, 0]}` to the inner group to show the wider Z face and center the bounding box vertically

## 2026-04-16 - version 0.9.5

- stripped Draco compression from `basketball.glb` and `lock.glb` using `@gltf-transform/core` + `draco3d`; Draco WASM requires `'wasm-unsafe-eval'` in CSP, blob: URL access, and a runtime decoder — eliminated the entire dependency by keeping GLBs uncompressed
- removed `/draco/` decoder path arguments from `useGLTF` and `useGLTF.preload` calls in both model components (no longer needed)
- removed `public/draco/` Draco decoder files (no longer needed)
- added `@gltf-transform/core`, `@gltf-transform/extensions`, `@gltf-transform/cli` as devDependencies (asset prep tooling)

## 2026-04-16 - version 0.9.4

- fixed GLB texture loading — added `blob:` to `img-src` and `connect-src` in `src/proxy.ts`; Three.js GLTFLoader creates blob: URLs for embedded textures and loads them via `<img>` / ImageBitmap fetch, both of which are blocked without `blob:` in the CSP
- fixed scene sharing — added `useMemo(() => scene.clone(), [scene])` in both `BasketballModel.tsx` and `LockModel.tsx`; `useGLTF` returns a cached singleton and `<primitive object={scene} />` without cloning can corrupt the scene graph on remount

## 2026-04-16 - version 0.9.3

- fixed CSP blocking Draco WASM — added `'wasm-unsafe-eval'` to `script-src` in `src/proxy.ts`; `WebAssembly.instantiate()` requires this directive when instantiating the Draco mesh decoder
- fixed `BasketballModel.tsx` — `basketball.glb` is also Draco-compressed; updated `useGLTF.preload` and `useGLTF` calls to pass `"/draco/"` as the `useDraco` argument

## 2026-04-16 - version 0.9.2

- fixed `LockModel.tsx` — `lock.glb` is Draco-compressed (`KHR_draco_mesh_compression`); `useGLTF` without a decoder config silently fell back to `ModelFallback` (pulsing sphere), making the auth section appear identical to the NBA section
- copied Draco WASM decoder files from `three/examples/jsm/libs/draco/gltf/` to `public/draco/` so no external CDN is needed
- updated `useGLTF` and `useGLTF.preload` calls in `LockModel.tsx` to pass `"/draco/"` as the `useDraco` argument — required to activate DRACOLoader; passing `false`/undefined disables it regardless of `setDecoderPath`
- added architecture-map decision #13 documenting the Draco decoder pattern

## 2026-04-16 - version 0.9.1

- added `src/app/landing/models/sections/BasketballModel.tsx` — loads `basketball.glb`, wraps in `<Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.6}>`, 3 hotspot dots anchored inside Float (Live Player Stats, Fantasy Scoring, Zero-latency UI); `useGLTF.preload` called at module scope
- added `src/app/landing/models/sections/LockModel.tsx` — loads `lock.glb`, pendulum oscillation via `useFrame` (`±0.45rad` around Y axis at 0.35 Hz), gentle vertical float with `rotationIntensity={0}`, 3 hotspot dots inside Float (BFF Pattern, Rate Limiting, CSP Headers)
- added `src/app/landing/models/AuthSectionCanvas.tsx` — wraps `SectionModelScene` with `autoRotate={false}` + `LockModel`; OrbitControls stays active for manual drag
- updated `src/app/landing/models/SectionModelScene.tsx` — added `autoRotate` (default `true`) and `autoRotateSpeed` (default `0.8`) props so each section can opt out of continuous camera rotation
- updated `src/app/landing/models/NbaSectionCanvas.tsx` — replaced placeholder sphere with `BasketballModel`
- updated `src/app/landing/AuthSection.tsx` — added centered-bottom padlock canvas below existing 2-col layout; `mt-14 flex justify-center` wrapper, `ModelLazyMount` at `maxWidth: 560px, height: 420px`, dynamically imports `AuthSectionCanvas` with `ssr: false`

## 2026-04-16 - version 0.9.0

- added `src/app/landing/models/` — shared R3F infrastructure for section 3D scenes
  - `SectionModelScene.tsx` — Canvas with `frameloop="demand"`, `dpr=[1,1.5]`, explicit lights (ambient + two directionals), OrbitControls with autoRotate; `pointerEvents: "auto"` on Canvas so OrbitControls gets events despite the wrapper being `pointer-events-none`
  - `HotspotDot.tsx` — R3F `Html` overlay (retained for potential future use; not wired up in current sections)
  - `ModelFallback.tsx` — pulsing sphere mesh shown via Suspense while a model loads
  - `ModelLazyMount.tsx` — IntersectionObserver-based canvas mount deferral (200px rootMargin, accepts `style` prop)
  - `NbaSectionCanvas.tsx` — NBA-specific canvas: rotating basketball placeholder sphere
- updated `NbaSection.tsx` — bleed layout: content div uses `md:w-[52%]` (not padding) so it doesn't extend into the canvas hit area; R3F canvas right-aligned with `style={{ left: "52%", right: "-20vw" }}` so the ball bleeds off the right viewport edge; dynamically imports `NbaSectionCanvas` with `ssr: false`
- added hotspot CSS utility classes to `globals.css` (`.hotspot-root`, `.hotspot-dot`, `.hotspot-ring`, `.hotspot-tooltip`, `.hotspot-tooltip-label`, `.hotspot-tooltip-desc`, `@keyframes hotspot-pulse`)
- revised `NbaSection.tsx` — replaced static highlights grid with a feature carousel: three slides (Live API Proxy, Fantasy Matchups, Court Vision) driven by pill-style dot indicators; active card transitions via `AnimatePresence`; dots are plain HTML (not R3F `Html`) so they stay fixed on screen
- revised `NbaSectionCanvas.tsx` — removed `HotspotDot` usage; R3F `Html` overlays orbit with the camera and conflict with the carousel interaction model
- fixed `SectionModelScene.tsx` — removed `Environment preset="city"` (fetched a remote HDR file, failing in dev/offline); replaced with `ambientLight` + two `directionalLight` primitives
- fixed `NbaSection.tsx` pointer-events — changed left content from `md:pr-[48%]` to `md:w-[52%]`; padding-based layout left a full-width element over the canvas area, causing text selection when starting a drag on the ball's left side; `md:w-[52%]` ends the element at the canvas boundary

## 2026-04-16 - version 0.8.10

- fixed TCG search E2E test still failing after page.route mock was added
  - root cause: `BrowseContent` passed `initialData` (unfiltered server cards) to all React Query keys, including filtered ones like `{ q: "Pikachu" }`; React Query seeded the "Pikachu" cache entry with the wrong data and considered it fresh within the 30s `staleTime`, so no fetch was issued and the mock never fired
  - fix: `initialData` and matching `staleTime` are now only applied when `!debouncedSearch && !type` — i.e., the unfiltered key that matches what the server actually rendered
- removed unused `initialHrefs` variable from `e2e/public/tcg.spec.ts` (leftover from Attempt 2 — no longer needed after the assertion changed to `toContainEqual`)
- updated `/thoughts/ci-e2e` with Attempt 4 section covering the React Query initialData root cause

## 2026-04-16 - version 0.8.9

- added explicit Submit Bracket button to `PlayoffBracketContent`
  - `submitStatus` state (`idle | submitting | submitted`) drives button label and disabled state
  - on success, clears any pending `saveStatus` to `idle` so "Saving..." doesn't persist after the request settles
- added auto-save checkbox (default off); submit button is disabled while auto-save is on — the two modes are mutually exclusive
- leaderboard now always renders even before official results exist
  - backend returns 0-score entries for all submitted brackets when no results are in
  - entries tied at 0 are ordered by submission date ascending (earlier = higher rank)
  - BFF route adds a `toLeaderboardEntry` transform to map portfolio API field names (`userSub`, `maxPossible`, flat `breakdown`) to frontend types (`sub`, `maxScore`, `roundBreakdown` array)
- added Rules & Scoring section at the bottom of the bracket page (point table + bonus rows)
- fixed CI E2E job (`e2e-accessibility`)
  - Auth0 `Auth0Client` is constructed at module load time; unset GitHub Actions secrets resolve to empty strings and caused the SDK to throw during init, crashing all middleware routes with 500; fixed with `|| 'placeholder'` fallbacks in `ci.yml` and a try-catch around `auth0.middleware()` in `proxy.ts` so `/auth/*` errors fall through instead of crashing
  - TCG search E2E test now mocks `GET /api/tcg/cards*` via `page.route` — eliminates the dependency on TCGdex external API speed in CI; poll assertion changed from `not.toEqual(initialHrefs)` (false-positive on transient empty state) to `toContainEqual` on a specific known href from the mock payload
- updated `PlayoffBracketContent` Vitest tests to cover submit button, auto-save toggle, and submit-clears-saving behavior
- updated `/thoughts/playoffs` with new sections: Submit vs. auto-save, Leaderboard before results
- added `/thoughts/ci-e2e` page covering the Auth0 module-level initialization problem, the three TCG search test attempts (waitForResponse race, expect.poll false-positive on empty state, page.route mock), and the general rule about mocking at your own API boundary
- added NBA Playoffs Bracket feature card to the FeatureHub grid (with `thoughtsHref` linking to `/thoughts/playoffs`)
- added CI E2E Reliability card to the FeatureHub thoughts grid

## 2026-04-15 - version 0.8.8

- fix case where a change in picks in lower round cascades to later rounds

## 2026-04-15 - version 0.8.7

- added NBA Playoffs bracket picker at `/fantasy/nba/playoffs`
  - `PlayoffBracketContent.tsx` — client component; fetches bracket structure (ESPN via BFF proxy) and saved picks in parallel via TanStack Query; merges server picks with local edits using `useMemo` to avoid effect-based state initialization and satisfy `react-hooks/set-state-in-effect`
  - `SeriesPickCard.tsx` — pick a winner (two `aria-pressed` team buttons) and a series length (4-0 through 4-3 select); disabled when either team slot is still TBD
  - `FinalsCard.tsx` — extends SeriesPickCard with combined last-game score (number input) and Finals MVP (text input); both use local state for accumulating keystrokes
  - TBD resolution: a static `PRECEDING` map + `resolveTeam` function walks pick history to display the live team abbreviation in later-round slots rather than "TBD"; unresolved slots are disabled
  - debounced PUT saves (800ms); `userHasPickedRef` guards against spurious saves on initial server data load; `SaveIndicator` shows Saving/Saved state
  - responsive layout: three-column CSS grid at `lg:` (East | Finals | West); horizontal-scroll rows with negative-margin bleed on mobile; `lg:flex-row-reverse` on West column to mirror round order at wide viewports
  - `GET /api/nba/playoffs/bracket` — ESPN bracket proxy (already existed)
  - `GET /api/nba/playoffs/picks`, `PUT /api/nba/playoffs/picks` — authenticated BFF to portfolio API (already existed)
  - `GET /api/nba/playoffs/leaderboard` — public BFF; `Cache-Control: public, s-maxage=300`; proxies to portfolio API scoring endpoint
  - `PlayoffLeaderboard.tsx` — rank medals for top 3, score chip + progress bar, per-round breakdown badges, current user row highlight (orange), empty state, skeleton; receives `currentUserSub` from `/api/me` query
  - added `sub` to `/api/me` response
  - added `playoffBracket`, `playoffPicks`, `playoffLeaderboard` keys to `queryKeys.ts`
  - added `LeaderboardRoundBreakdown`, `LeaderboardEntry`, `PlayoffLeaderboardResponse` to `src/types/nba.ts`
  - 15 Vitest tests across SeriesPickCard (5), FinalsCard (6), PlayoffLeaderboard (4)
- added `/thoughts/playoffs` write-up page (summary + chat views) covering derived state pattern, TBD resolution, debounced save guard, responsive layout, and testing approach
- added Playoffs tab to fantasy nav
- updated `context/architecture-map.md` with new route and API endpoints
- bumped version from 0.8.6 to 0.8.7

## 2026-04-08 - version 0.8.6

- WCAG 2.1 AA accessibility compliance + axe-core enforcement in CI
  - installed `@axe-core/playwright`; added `e2e/helpers/axe.ts` with shared `checkA11y()` helper — runs axe with `wcag2a/wcag2aa/wcag21aa` tags and fails the test with a structured diff of every violation
  - added visually-hidden skip link to root layout (`Skip to content` → `#main-content`); wrapped `{children}` in `<div id="main-content" tabIndex={-1}>`
  - added `suppressHydrationWarning` to `<html>` — the anti-FOUC script writes `data-theme` to the element before React hydrates, which was producing a hydration mismatch warning; this tells React the element is intentionally owned by the inline script
  - fixed four contrast/accessibility violations surfaced by axe:
    - `FeaturesSection` animated `<h2>` was missing `text-white` — axe traced the foreground token up through the DOM past the dark section overlay (a sibling, not a parent) to the white page background and flagged the mismatch
    - `NbaSection` `overflow-x-auto` table wrapper was missing `tabIndex={0}` (`scrollable-region-focusable` violation)
    - TCG type badge colors across `BrowseContent`, `card/[cardId]/page`, and `src/lib/tcg.ts` used translucent `/20` or `/15` backgrounds with light `/300` text — borderline on white; replaced with solid `-100` backgrounds and `-900` text, with `dark:` counterparts using `-950`/`-200`
    - card detail ability type badge hardcoded `text-purple-400 bg-purple-500/15` — same fix: `bg-purple-100 text-purple-900 dark:bg-purple-950 dark:text-purple-200`
  - vitals dashboard: added `aria-label` to the by-page `<table>`, `scope="col"` to all column headers, `scope="row"` on page-name cells, and an `aria-live="polite" aria-atomic="true"` status paragraph that announces the selected version to screen readers on soft navigation
  - added axe scans to all Playwright specs: landing page (smoke), TCG browse page, TCG card detail page, calendar month view (authenticated)
  - fixed pre-existing race condition in TCG card detail test — card detail spec now navigates directly via `page.goto(href)` instead of clicking the link, avoiding a race between `router.replace` (URL sync effect) and the `Link` navigation
  - added `e2e-accessibility` CI job: runs after `quality` passes, installs Chromium, runs `playwright test --project=public` — a WCAG violation blocks the merge
- updated `/thoughts/e2e`: description, "The three suites" section, new "Accessibility scanning in CI" section, "What this improves" paragraph, and chat view covering axe rationale and the four violations found
- updated `/thoughts/testing`: CI section updated to mention the e2e-accessibility job; "what would you add next" answer updated (Playwright is done; component tests and mutation testing are next)

## 2026-04-07 - version 0.8.5

- slight CLS fix for `/fantasy/nba/player/stats`, improved skeleton

## 2026-04-07 - version 0.8.4

- eliminated dark-mode flash (FOUC) — inline `<script>` in `layout.tsx` reads `theme-preference` from localStorage and sets `data-theme` on `<html>` synchronously before any CSS or hydration
- lazy-loaded all below-fold landing page sections via `next/dynamic` — `HeroSection` (the LCP element) stays eager; everything else ships in async chunks to reduce initial JS bundle size
- seeded `FeatureHub` user data from the Auth0 session in `page.tsx` so the user name renders on first paint without a client-side `/api/me` round-trip; query still runs in background and refreshes after 5 minutes
- throttled `WeatherCanvas` animation loop to 30fps (halves main-thread load) and added `scheduler.isInputPending` yield so the browser flushes pointer/keyboard events before canvas work claims the frame — key INP win
- added `Cache-Control: private, max-age=300` to the `/api/geo` route so geo lookups are cached client-side for a session without sharing between users via CDN
- fixed a `BrowseContent` bug where the URL-sync `useEffect` would call `router.replace` during navigation away from `/tcg/pokemon`, canceling the in-progress Link transition — now guarded by `usePathname`
- added `/thoughts/perf` page documenting the above changes with reasoning and tradeoffs
- added "Performance Improvements" card to the FeatureHub thoughts grid

## 2026-04-07 - version 0.8.3

- added Playwright E2E test suite
  - `playwright.config.ts` with two projects: `public` (no auth) and `authenticated` (session cookie)
  - `e2e/global-setup.ts` — logs into Auth0 once via real browser, saves `storageState`, creates `[E2E] Test Calendar` via API
  - `e2e/global-teardown.ts` — deletes the test calendar after the suite finishes
  - `e2e/public/smoke.spec.ts` — root page loads
  - `e2e/public/auth.spec.ts` — `/calendar`, `/vitals`, `/settings` redirect unauthenticated users
  - `e2e/public/tcg.spec.ts` — search filters card grid, scroll-to-sentinel loads next page, clicking a card opens its detail page
  - `e2e/authenticated/calendar.spec.ts` — create event via UI and verify in grid, delete via UI; create via API and verify in week view
  - calendar tests self-skip when `E2E_TEST_EMAIL` / `E2E_TEST_PASSWORD` are absent
  - added `test:e2e`, `test:e2e:ui`, `test:e2e:report` scripts to `package.json`
- added `/thoughts/e2e` page with summary and chat views covering the why, how, and tradeoffs

## 2026-04-04 - version 0.8.2

- moved changelog from ~/changelog/changelog.md to ~/CHANGELOG.md
- updated CI workflow: added lint step, PR trigger now covers `develop`, job renamed to `quality`
- added CI badge to README
- update readme
  - added "Key Technical Decisions" section (BFF auth, no-Apollo GraphQL, custom calendar, RUM pipeline, optimistic update testing)
  - added section for whats public vs what needs auth
  - replaced "Getting started" with a "Run locally" section

## 2026-04-04 - version 0.8.1

- added `vercel.json`
- update readme to indicate our live demo

## 2026-04-03 - version 0.8.0

- added testing infrastructure (108 tests in 7 files)
  - vitest, jsdom, Testing Library, MSW node server
  - `npm test`, `npm run test:watch`, `npm run test:coverage`
    - `src/lib/__tests__/rateLimit.test.ts` — fixed-window rate limiter: allow/block/reset, IP isolation, bucket isolation
    - `src/lib/__tests__/calendar.test.ts` — calendar pure functions: `eventsForDay`, `allDayEventsForDay`, `spanningEventsForDay`, `singleDayTimedEventsForDay`, `layoutDayEvents` (overlap algorithm), `formatHeading`, `formatHour`
    - `src/lib/__tests__/vitals.test.ts` — `formatValue` (ms/s/CLS decimal), `getRatingColor` (all three thresholds across all five metrics)
    - `src/lib/__tests__/tcg.test.ts` — `typeStyle` (known/unknown/case-sensitive), `toPlain` (strips circular SDK refs)
    - `src/lib/__tests__/proxy.test.ts` — rate-limit rule matching, first-match-wins ordering, fallback bucket
    - `src/hooks/__tests__/useCalendarEvents.test.tsx` — fetch, SSR seed, error state, create/update/delete with optimistic updates and rollback
    - `src/hooks/__tests__/useCountdowns.test.tsx` — pagination flattening, hasNextPage, fetchNextPage, create/update/delete with optimistic updates and rollback
- optimistic update tests use MSW delay() on server response, then assert cache change appears before network responds, proving optimistic state
- CI workflow `.github/workflows/ci.yml` that runs typecheck and full test suite on every push to `main` or `develop` branches. Fails block Vercel deployment

## 2026-03-31 - version 0.7.7

- add `useCountUp` hook with ease-out cubic easing via RAF, respects `prefers-reduced-motion`
- matchup card scores now animate up from zero when data loads
- add fantasy points column to the Player Stats table
- rediction table scrolls horizontally on mobile, FantasyNav scrolls instead of wrapping, week arrows and nav links meet 44px touch targets
- accessibility update so that theres `aria-live="polite"` on main content areas, `aria-label` on compare toggle and nav, `role` attributes on nav
- add Fantasy Matchups and Court Vision cards to the feature hub with mini preview components

## 2026-03-31 - version 0.7.6

- add Predictions Panel below the matchup grid with a team selector in the toolbar
- Start/Sit recommendations show each player's real NBA games for the week with per-game and weekly projections derived from ESPN season averages
- injury status (OUT, DTD, Questionable, Doubtful) discounts projections and shows inline badges, OUT players project to 0
- Waiver Wire pulls actual free agents from ESPN (not rostered players), sorted by per-game average with games-this-week count
- Weekly Outlook blends league rank and projected roster totals into a star rating, shows head-to-head projection comparison
- new `/api/nba/schedule` route fetches the NBA game schedule for a date range, `/api/nba/freeagents` returns top unrostered players

## 2026-03-30 - version 0.7.5

- add Court Vision page at `/fantasy/nba/court-vision` with an SVG half-court and shooting zones
- zone colors go cold-to-hot by FG%: blue (<35%), yellow (35-48%), red (>48%), with hover tooltips and a staggered fade-in via Framer Motion
- zone stats table below the court with FG%, FGM, FGA, and attempts per game

## 2026-03-30 - version 0.7.4

- add player comparison radar chart on the Player Stats page. two-player selector with a recharts RadarChart, normalized to 0-100 against league averages and a raw stat comparison table

## 2026-03-30 - version 0.7.3

- add ESPN fantasy matchup page at `/fantasy/nba/matchups` with head-to-head weekly view
- playoff weeks are derived from `matchupPeriodCount` in ESPN schedule settings and labeled in the dropdown and as a badge above the grid
- proxy route at `/api/nba/scoreboard/[season]` calls ESPN scoreboard API with 1hr CDN cache
- add shared `FantasyNav` tab bar across all three ESPN fantasy pages (Matchups, League History, Player Stats)
- replace plain text loading state in League History with a skeleton card grid matching the loaded layout

## 2026-03-30 - version 0.7.1

- add live landing page weather background that detects location via IP and renders a canvas effects (rain, clear, storm, snow, partly cloudy, fog). geo lookups go through the backend and are cached per IP
- menu shows current city and conditions, with a toggle to disable effects and a manual weather override
- weather canvas pauses its RAF loop when off-screen via IntersectionObserver to save CPU
- snow and cloud effects pre-render sprites at init instead of allocating gradients per frame
- fixed localStorage hydration flash for weather toggle with lazy useState initializers
- wave simulation in waveSim.ts used by both WaterRipple and rain effect

## 2026-03-26 - version 0.7.0

- error shape is now consistent across all routes: `{ error: string }` with an appropriate HTTP status, never 200 with empty data masking a failure

## 2026-03-26 - version 0.6.9

- validate `season` dynamic route param in `/api/nba/league/[season]`
- validate `origin` query param in `/api/google/auth/url`, reject non-URLs and anything that isn't http/https so it can't be used for open redirect
- validate `cursor` query param in `/api/calendar/countdowns` — rejects strings that don't look like a cursor token

## 2026-03-26 - version 0.6.8

- add helper that combines Content-Length header check, JSON parsing with error handling, post-parse byte check for chunked encoding, and Zod schema validation into one call
- all 10 calendar POST/PUT routes now respond to oversized bodies get with 413 before auth work or backend calls happen
- `/api/graphql` and `/api/vitals` routes get inline size guards, capping at at 4 KB (tiny metric payloads), graphql at 64 KB

## 2026-03-26 - version 0.6.7

- added thoughts page for improvements
- added in-memory fixed-window rate limiter, mspped by route and IP, prunes stale entries every 60 seconds
- add the rate limiting into `src/proxy.ts` before auth and session checks
- blocked requests return 429 with `Retry-After` and `X-RateLimit-*` headers

## 2026-03-26 - version 0.6.6

- fixed 11 pre-existing lint errors

## 2026-03-24 - version 0.6.5

- validate api/graphql responses with response schemas
- fetches api helpers now use Zod response schemas
- invalid requests return more detailed error details, with backend responses validated at runtime

- added CTAs to all public landing page sections linking to their respective routes (NBA Stats, Pokémon TCG, GraphQL Pokédex, Ketsup); auth-required sections (Calendar, Web Vitals) show "Log in to view →" instead
- `FeaturesSection` cards are now clickable links for all public features; auth-required cards redirect to `/calendar` or `/auth/login` and the middleware handles the bounce
- `/calendar` added to protected routes in `src/proxy.ts` — unauthenticated requests redirect to `/auth/login?returnTo=/calendar`
- `FeaturesSection.FeatureCard` updated to handle `/auth/` paths with full-page `<a>` navigation instead of Next.js `<Link>`
- all cards in the "What I Built" section are now equal height via `h-full` on the card and link wrappers
- landing page `HeaderMenu` now uses `showLogin` prop instead of `ThemeToggle`

## 2026-03-24 - version 0.6.4

- added Ketsup as a feature across the app:
  - `src/app/landing/KetsupSection.tsx` — new landing page section with mock UI and CTA linking to ketsup.paulsumido.com
  - `src/app/FeatureHub.tsx` — added `ketsup` to `FEATURES` (external href, thoughtsHref), `KetsupPreview` mini-preview component, `FEATURE_TOKEN`, `PREVIEW_MAP`, and `THOUGHTS`
  - `src/app/thoughts/ketsup/page.tsx` + `KetsupContent.tsx` — new thoughts page with summary and chat views
  - `src/styles/tokens.css` — added `--color-feature-ketsup: #f9a8d4`
  - `FeatureCard` in `FeatureHub.tsx` now opens external hrefs in a new tab via `<a target="_blank">` instead of Next.js `<Link>`
- added `KetsupSection` to `LandingContent.tsx`

## 2026-03-24 - version 0.6.3

- update landing page to have the consistent menu button we have everywhere else

## 2026-03-16 - version 0.6.2

- extracted all inline sticky nav bars into a single shared `PageHeader` component used across every page:
  - `src/components/PageHeader.tsx` — glassmorphic sticky nav with a breadcrumb trail (`breadcrumbs` prop), optional custom `left` slot, optional `right` slot for extra controls, `showSettings`, `showLogout`, `maxWidth`, `zIndex`, `overlay`, and `as` (nav/header) props
  - `src/components/HeaderMenu.tsx` — client-side dropdown that consolidates theme switching (system/light/dark picker), optional Settings link, and optional Log out link into one control; replaces the previous inline ThemeToggle + logout link pattern
  - updated 21 files to use `PageHeader`: `calendar/page.tsx`, `calendar/events/layout.tsx`, `calendar/countdown/page.tsx`, `settings/SettingsContent.tsx`, `vitals/VitalsContent.tsx`, `graphql/GraphQLContent.tsx`, `lab/layout.tsx`, `tcg/pokemon/page.tsx`, `tcg/pokemon/sets/page.tsx`, `tcg/pokemon/sets/[setId]/page.tsx`, `tcg/pokemon/card/[cardId]/page.tsx`, `tcg/pocket/page.tsx`, `fantasy/nba/player/stats/StatsContent.tsx`, `fantasy/nba/league-history/LeagueContent.tsx`, `FeatureHub.tsx`, and all 11 thoughts `*Content.tsx` files
  - `BreadcrumbItem.onClick` prop threads a click handler through the back-chevron link for cases like `StatsContent` that cancel in-flight queries before navigating
  - `FeatureHub` header uses `as="header"`, `left` (app name), `right` (user info block), `showSettings`, and `overlay` (violet gradient) to match its original design
  - thoughts pages pass `showLogout={false}` and `maxWidth="max-w-3xl"` with `right={<ViewToggle />}`

## 2026-03-16 - version 0.6.1

- all 11 dev notes (thoughts) pages now have a Summary / Chat view toggle defaulting to the direct prose view:
  - `src/app/thoughts/ViewToggle.tsx` — shared segmented pill toggle component
  - each `*Content.tsx` gains `useState<"summary" | "chat">("summary")`, a persistent glassmorphism nav with the toggle, and a prose summary view covering the same material as the chat
  - chat view preserves all existing iMessage bubble content verbatim; phone `.topBar` is replaced by the shared nav so there is no duplicate navigation
  - `RoutingContent.tsx` gains a chat view to match the pattern (it previously had only prose)

## 2026-03-16 - version 0.6.0

- migrated authenticated hub from `/protected` to root `/`:
  - `src/app/page.tsx` converted from static export to async server component; calls `auth0.getSession()` (local cookie decrypt, no network call) and renders `FeatureHub` for authenticated users or `LandingContent` for unauthenticated visitors
  - `src/app/FeatureHub.tsx`, `src/app/loading.tsx` promoted from `src/app/protected/` to root `src/app/`
  - `src/app/vitals/` and `src/app/settings/` promoted from `src/app/protected/vitals/` and `src/app/protected/settings/`
  - `src/proxy.ts` updated: removed `/` redirect block and `/protected` auth enforcement; added equivalent enforcement for `/vitals` and `/settings`
  - `src/types/hub.ts` created (replacing `src/types/protected.ts`); `FeatureHub.tsx` import updated accordingly
  - 21 back-to-hub links updated from `href="/protected"` to `href="/"` across feature pages (calendar, TCG, lab, fantasy, graphql) and thoughts pages
  - `VitalsContent.tsx` TTFB improvement note updated to remove outdated middleware redirect reference
  - `WebVitalsContent.tsx` updated: `/protected/vitals` reference changed to `/vitals`; TTFB landing page prose updated to reflect dynamic server component pattern
  - `SecurityContent.tsx` prose updated: `/protected/*` enforcement references changed to `/vitals` and `/settings`
  - `LandingPageContent.tsx` prose and code snippet updated to reflect auth0.getSession() branch pattern instead of redirect to `/protected`
  - `VitalsSection.tsx` mock data row updated from `/protected/vitals` to `/vitals`
  - `src/app/thoughts/routing/` created with new dev-notes write-up explaining the migration rationale, force-static trade-off, and security model
  - `src/app/dev/skeletons/hub/` created; `src/app/dev/skeletons/page.tsx` updated to reference new hub skeleton route
  - `src/app/protected/` deleted; `src/app/dev/skeletons/protected/` deleted; `src/types/protected.ts` deleted

## 2026-03-15 - version 0.5.32

- fixed visible black line between hero and features sections in light mode: `LandingContent` wrapper was `bg-black` and the `Divider` gradient used `via-white/8`; transparent gradient edges resolved to the black parent background, creating a 1px dark line between two `bg-background` (white) sections; changed wrapper to `bg-background` and divider to `via-foreground/8` so both adapt to light and dark themes

## 2026-03-15 - version 0.5.31

- landing page hero and features sections now respond to theme:
  - **HeroSection**: background changed from hardcoded `bg-black` to `bg-background`; scrim is `bg-background/75` in light mode (white wash keeps gradient as a tint while ensuring `text-foreground` is legible) and `bg-black/50` in dark mode; text uses `text-foreground` / `text-muted`; CTA button uses `bg-foreground text-background` so it inverts correctly in both modes
  - **FeaturesSection**: section changed from `bg-neutral-950 text-neutral-50` to `bg-background text-foreground`; card glass backgrounds and borders now use `var(--glass-bg)` / `var(--glass-border)` tokens instead of hardcoded white rgba values; card text uses `text-foreground` / `text-muted`
  - **`tokens.css`**: glass tokens split by mode — light uses dark-tinted glass (`rgba(0,0,0,0.03)` bg, `rgba(0,0,0,0.08)` border); dark mode overrides restore white-tinted glass

## 2026-03-15 - version 0.5.30

- replaced paginated calendar navigation with infinite bidirectional scroll across all four views:
  - new `InfiniteCalendarScroll` component renders a continuous list of periods; IntersectionObserver sentinels at top and bottom prepend/append periods as the user scrolls; scroll-position preservation via `useLayoutEffect` prevents content jump when prepending
  - day view: scroll continuously through days — each day's full 24-hour time grid stacks vertically; scrolling past midnight flows seamlessly into the next day
  - week view: scroll continuously through weeks — each week's full 7-column time grid stacks vertically
  - month view: scroll continuously through months — each month's grid stacks with a month/year label above it
  - year view: scroll continuously through years — each year's mini-month grid stacks with a year label above it
  - header prev/next buttons and "Today" button now call `scrollToDate` on the infinite scroll container instead of re-mounting the view
  - `currentDate` in the CalendarHeader updates live as you scroll (tracks the topmost visible period)
  - fetch range expands automatically as more periods render — covers earliest to latest period in the current list
  - removed `AnimatePresence` slide animation (replaced by natural scroll motion)

## 2026-03-15 - version 0.5.29

- unified calendar view design and added Google Calendar-style scrollable time grid:
  - **all 4 views** now share the same `rounded-xl border border-border overflow-hidden` outer container
  - **Day/Week views**: time grid is now a fixed-height scrollable container (`clamp(400px, calc(100dvh - 380px), 720px)`); header and all-day row stay pinned above the scroll area; view auto-scrolls to current time on today or 8am on other days on mount/navigation
  - **Month view**: added outer `rounded-xl border border-border` wrapper; replaced raw `bg-neutral-50/60 dark:bg-neutral-900/30` weekend and hover colors with `bg-surface-raised` design tokens
  - **Year view**: wrapped grid in `rounded-xl border border-border` outer panel with consistent padding — matches the other three views
  - standardized `ROW_HEIGHT` to `48px` across both Day and Week views (was 44px in Day)
  - replaced `hover:bg-neutral-50 dark:hover:bg-neutral-900/60` slot hover states with `hover:bg-surface-raised/50` in Day and Week views
  - updated all four skeletons to match the new scroll container structures and dimensions

## 2026-03-15 - version 0.5.28

- fixed calendar view-switch layout bug: `AnimatePresence` was missing `mode="popLayout"`, causing entering and exiting views to stack vertically in document flow — the new view rendered below the full height of the old one, leaving a blank reserved space at the top
  - added `mode="popLayout"` so the exiting element is popped out of flow (absolute-positioned) while the entering element takes its place
  - added `relative` to the wrapper div so the absolutely-positioned exiting element stays contained within the calendar area
  - chose `popLayout` over `mode="wait"` because `mode="wait"` is incompatible with `next/dynamic` — Suspense cleanup fires while the exiting fiber is still mounted, producing console warnings

## 2026-03-15 - version 0.5.27

- fixed GraphQL Pokédex type/name filter not firing: `initialData` in `useInfiniteQuery` was provided unconditionally, so every query key change (including filtered ones) received the unfiltered server seed and `staleTime: 30_000` prevented the actual filter fetch from running
  - gated `initialData` on `!debouncedName && !activeType` so it only seeds the no-filter query key; filtered queries start empty and fetch normally
  - split `staleTime` into two values: `30_000` when seed data is present (short window since we just fetched server-side), `10 * 60_000` for subsequent client fetches

## 2026-03-15 - version 0.5.26

- redesigned League History and Player Stats pages to match dashboard width and glass system:
  - removed `max-w-[480px]` narrow container — pages now use `min-h-dvh bg-background` full layout with `max-w-5xl` content (matching the nav and protected page)
  - replaced gradient backgrounds (`bg-gradient-to-br from-secondary-600 to-primary-700`) with `bg-background`
  - league history: TeamCard uses `bg-surface border-border` glass tokens; text uses `text-foreground`/`text-muted` instead of hardcoded `text-white`; `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`
  - player stats: table wrapped in `bg-surface border-border rounded-xl`; `thBase`/`tdBase` updated to design tokens; sticky column backgrounds use `bg-surface`/`bg-surface-raised`
  - season/team selectors moved to inline `border-b` bar aligned to `max-w-5xl`; replaced `rounded-[10px] focus:border-[#007aff]` with `rounded-lg border-border bg-surface`

## 2026-03-15 - version 0.5.25

- standardized all nav inner divs to `max-w-5xl` — matching the protected dashboard page width
- added Dashboard back-link to all nested pages; pages with a parent now show a breadcrumb trail (Dashboard → Parent → Page):
  - `tcg/pokemon/sets` — Dashboard → Browse → Sets
  - `tcg/pokemon/sets/[setId]` — Dashboard → Sets → [Set Name]
  - `tcg/pokemon/card/[cardId]` — Dashboard → [Set/Browse] → [Card Name]
  - `calendar/events` — Dashboard → Calendar → Events
  - `calendar/countdown` — Dashboard → Calendar → Countdowns

## 2026-03-15 - version 0.5.24

- standardized all nav inner divs to `max-w-[1400px]` — previously mixed between `max-w-5xl`, `max-w-[1400px]`, and `max-w-[480px]`, causing visible width differences across pages
- also fixed remaining old-pattern navs: `settings/SettingsContent.tsx` and `calendar/countdown/page.tsx` migrated to inline glass background; `countdown/page.tsx` back-link changed from `text-red-400` to `text-muted`

## 2026-03-15 - version 0.5.23

- standardized nav headers across all protected pages — canonical pattern: `<nav>` with `sticky top-0 z-20 h-14 border-b border-border`, inline glass background (`color-mix` + `backdropFilter blur(16px)`), back-link in `text-muted hover:text-foreground` with 6×10 SVG chevron, divider pip, page title in `text-xs font-black uppercase tracking-[0.15em]`, `ThemeToggle` + logout on right with `gap-4`
- migrated 9 pages from old patterns (`bg-background/95 backdrop-blur-xl`, `text-red-400`, `<div>` wrapper, centered iOS-style header):
  - `src/app/graphql/GraphQLContent.tsx` — `<div>` → `<nav>`, inline glass, removed two-line title/subtitle, standardized back-link to "Dashboard"
  - `src/app/tcg/pokemon/page.tsx` — inline glass, back-link muted, "Back" → "Dashboard"
  - `src/app/tcg/pokemon/sets/page.tsx` — inline glass, back-link muted
  - `src/app/tcg/pokemon/sets/[setId]/page.tsx` — inline glass, back-link muted
  - `src/app/tcg/pocket/page.tsx` — inline glass, back-link muted, "Back" → "Dashboard"
  - `src/app/tcg/pokemon/card/[cardId]/page.tsx` — inline glass, back-link muted
  - `src/app/fantasy/nba/league-history/LeagueContent.tsx` — full restructure from centered iOS-style nav to standard left-right `<nav>`
  - `src/app/fantasy/nba/player/stats/StatsContent.tsx` — same restructure as LeagueContent
  - `src/app/protected/vitals/VitalsContent.tsx` — added `sm:px-6`, `gap-3` → `gap-4`

## 2026-03-15 - version 0.5.22

- added "Log out" link (`href="/auth/logout"`) to every protected page header — previously only the FeatureHub dashboard had it; now all 12 pages have it:
  - `src/app/calendar/page.tsx`
  - `src/app/calendar/events/layout.tsx`
  - `src/app/lab/layout.tsx`
  - `src/app/protected/vitals/VitalsContent.tsx`
  - `src/app/graphql/GraphQLContent.tsx`
  - `src/app/tcg/pokemon/page.tsx`
  - `src/app/tcg/pokemon/sets/page.tsx`
  - `src/app/tcg/pokemon/sets/[setId]/page.tsx`
  - `src/app/tcg/pokemon/card/[cardId]/page.tsx`
  - `src/app/tcg/pocket/page.tsx`
  - `src/app/fantasy/nba/league-history/LeagueContent.tsx`
  - `src/app/fantasy/nba/player/stats/StatsContent.tsx`

## 2026-03-15 - version 0.5.21

- visual polish pass across landing sections
  - added faint pastel radial glow to `AuthSection`, `NbaSection`, `DesignSection`, `TcgSection`, `CalendarSection`, `GraphQLSection`, `VitalsSection` via new `glow` prop on `Section.tsx`; each glow uses `color-mix(in srgb, var(--color-feature-*) 5%, transparent)` as a full-bleed absolute overlay so the section's existing background gradient is unchanged
  - added hairline gradient dividers (`h-px bg-gradient-to-r from-transparent via-white/8 to-transparent`) between all landing sections in `LandingContent.tsx`
  - standardized highlight card typography in all landing sections: titles `text-[15px] font-semibold` (was `text-sm`), body `text-[13px]` (was `text-xs`)
  - added `border-l-2` pastel accent to `ThoughtCard` in `FeatureHub.tsx`: `borderLeft: 2px solid ${thought.color}` via inline style overriding the `border-border` left edge
- updated `context/concepts/ui-system.md` — added glassmorphism `color-mix` pattern, pastel feature palette table, Framer animation system (spring presets + variant factories), reduced-motion pattern
- updated `context/features/calendar.md` — added "View transitions" section documenting `calendarSlide` variant, `direction` state, `AnimatePresence` mode choice
- updated `context/INDEX.md` — added Particle Lab and Motion Lab rows to Features table
- updated `README.md`:
  - replaced outdated Three.js hero description with ShaderGradient description; added Lab section (Particle Lab + Motion Lab)
  - added Lab entries to project structure tree
  - updated tech stack table (added Framer Motion, React Three Fiber, ShaderGradient rows)
  - added 8 new "Things I learned" entries covering ShaderGradient, R3F, glassmorphism `color-mix`, `AnimatePresence`/`next/dynamic` conflict, `perspective` on grid parent, and the `type: "spring"` TS error
- updated `src/app/thoughts/ui-redesign/UIRedesignContent.tsx` — added section on the Motion Lab (spring physics feel, `LayoutGroup` coordination, the `mode="wait"` + `next/dynamic` conflict and fix)

## 2026-03-15 - version 0.5.20

- created `/lab/motion` route — interactive Framer Motion demo lab
  - `page.tsx`: `"use client"` page with 6 interactive demo sections on `bg-neutral-950`; shared `GLASS` style constant (`rgba(255,255,255,0.04)` bg + `rgba(255,255,255,0.08)` border + `backdropFilter: blur(16px)`); `DemoSection` wrapper component with title, tag badge, description, and demo area
  - **SpringPlayground**: draggable puck with `dragSnapToOrigin`; sliders for stiffness (10–800), damping (1–60), mass (0.1–4.0); crosshair marks origin in 176px arena
  - **StaggerGrid**: 12 colored tiles in a 6-column grid with configurable stagger delay (0.01–0.3 s); Replay button increments `gridKey` to remount and re-run the stagger entrance
  - **ReorderList**: 5 items using `Reorder.Group` / `Reorder.Item` from framer-motion; `touchAction: "none"` on each item; braille `⠿` drag handle
  - **ScrollParallax**: 3 layered elements inside a 208px scrollable container; `useScroll({ container: containerRef })` drives `useTransform` offsets — back layer (-60px + opacity), mid layer (-120px + scale 1→1.5), front layer (180° rotate); scrollbar hidden
  - **GestureCard**: drag + `dragSnapToOrigin` + `whileHover`/`whileTap`/`whileDrag`; live state panel shows idle/hover/tap/drag with color-coded labels; animated dot pulses on state change via keyed `animate={{ scale: [1, 1.5, 1] }}`
  - **SharedLayout**: 3 cards with `layoutId` + `LayoutGroup`; click expands a card to an overlay using `AnimatePresence`; card title animates independently via its own `layoutId`
  - `loading.tsx`: skeleton matching the page layout — header skeleton + 6 section card skeletons at heights matching each demo's actual rendered height

## 2026-03-15 - version 0.5.19

- created `/lab` route group (`src/app/lab/`)
  - `layout.tsx`: sticky nav with "← Dashboard" link, "Lab" badge, ThemeToggle; glass background using `color-mix(in srgb, var(--color-background) 80%, transparent)` + `backdropFilter: blur(16px)`
  - `loading.tsx`: skeleton grid matching the layout structure
  - `page.tsx`: redirects to `/lab/particles`
- created `/lab/particles` route — interactive R3F particle network lab
  - `ParticleScene.tsx`: R3F inner component (no Canvas); rewrites the original `HeroScene.tsx` imperatively-controlled loop as declarative R3F: `useMemo` owns all THREE.js geometry/material lifetime, `useFrame` drives the physics tick, `useEffect` disposes objects on unmount or particle count change; props: `particleCount`, `speedMult`, `connectDist`, `palette`, `mouseAttraction`, `mouseNDCRef`, `camTargetRef`
  - `ParticlesCanvas.tsx`: thin R3F `<Canvas>` wrapper loaded with `ssr: false` via `dynamic`
  - `page.tsx`: `"use client"` page managing all control state; glass panel with speed slider (0.2–3.0×), connection-distance slider (1.5–6.0), color theme picker (5 pastel presets: Cosmic/Ember/Forest/Twilight/Arctic), mouse attraction toggle, live particle count display; pointer-move updates `mouseNDCRef` and `camTargetRef` without triggering React re-renders
  - `loading.tsx`: full-viewport black background with centered pulse orb
- removed `src/app/landing/HeroScene.tsx` (no active importers; particle scene lives at `/lab/particles` now)
- added `particles` feature to `FeatureHub.tsx`: `ParticlesPreview` SVG mockup, token `--color-feature-particles`, href `/lab/particles`
- added `IconParticles` icon and `FeatureCard` entry to `FeaturesSection.tsx`

## 2026-03-15 - version 0.5.18

- added direction-aware view transitions to the calendar (`src/app/calendar/CalendarContent.tsx`)
  - added `calendarSlide` variant to `src/lib/animations.ts`: accepts a `custom` direction value (-1/0/1); `hidden` starts at `x: direction * 40`, `exit` leaves at `x: direction * -40`; direction 0 is a pure crossfade
  - added `direction` state to `CalendarContent` (initial 0)
  - `handleNavigate(dir)`: sets direction to `dir` before updating `currentDate` — forward (+1) slides new view in from the right, backward (-1) from the left
  - `handleToday`: sets direction 0 (crossfade)
  - `handleViewChange`: new `useCallback` wrapper around `setView` that sets direction 0 first; replaces bare `setView` on the `onViewChange` prop
  - `handleMonthClick`: sets direction 0 (year→month is a view-mode change, not navigation)
  - view content wrapped in `AnimatePresence mode="wait" custom={direction}` + `motion.div` with `variants={calendarSlide}`, `key={\`${view}-${currentDate.getTime()}\`}`, `transition={{ ...spring.smooth }}`
  - outer loading wrapper gets `overflow-hidden` to clip the 40px slide offset

## 2026-03-15 - version 0.5.17

- unified glass treatment across all feature cards and nav headers
  - `FeatureHub` card glass: updated base transparency from `var(--color-surface)` / `var(--color-border)` to `rgba(255,255,255,0.04)` / `rgba(255,255,255,0.08)` — matches the landing page `FeaturesSection` spec exactly
  - `FeatureHub` sticky header: switched from Tailwind `bg-background/80 backdrop-blur-md` to inline `color-mix(in srgb, var(--color-background) 80%, transparent)` + `backdropFilter: blur(16px)`; added absolutely-positioned gradient overlay (`linear-gradient(to right, transparent, rgba(139,92,246,0.04), transparent)`) layered under the glass for a subtle violet shimmer
  - `VitalsContent` sticky nav: switched to inline glass style with `blur(16px)` for consistency
  - `calendar/page.tsx` sticky nav: same inline glass update
  - `HeroSection` has no sticky nav — skipped

## 2026-03-15 - version 0.5.16

- replaced RAF/`startTransition`/`setLoaded` entrance stagger in `FeatureHub` with Framer Motion `staggerContainer` + `cardFlipIn` variants
  - card grid is now a `motion.div` with `variants={staggerContainer(0.07)}`, `initial="hidden"`, `animate="visible"`, and `style={{ perspective: "1000px" }}`
  - each `FeatureCard` declares `variants={cardFlipIn}` and inherits `initial`/`animate` from the parent; `transition` is `spring.smooth` or `instantTransition` based on context
  - removed `loaded` state, `useEffect`, `useTransition`, and `STAGGER_MS` from `FeatureHub`
- added `ReducedMotionProvider` to `src/app/providers.tsx`
  - reads `useReducedMotion()` once at the app root and exposes it via `ReducedMotionContext`
  - `useHubReducedMotion()` export lets any client component read the flag without calling the Framer hook directly
  - `ReducedMotionProvider` wraps all children inside `Providers`
- `FeatureCard` now reads `prefersReduced` from props (supplied by `FeatureHub` via `useHubReducedMotion()`) and passes `instantTransition` when true

## 2026-03-15 - version 0.5.15

- applied glass treatment to all feature cards across landing page and protected hub
  - `FeaturesSection`: added `featureToken` prop to `FeatureCard`; each card's background is `color-mix(in srgb, var(--color-feature-*) 6%, rgba(255,255,255,0.04))`, border `color-mix(...15%...)`, with `backdropFilter: blur(16px)`; hover overlay pastel tint at 10%; `whileHover={{ y: -4 }}` with `spring.snappy`; mapped all 7 cards to their tokens (`auth`, `vitals`, `motion`, `nba`, `tcg`, `calendar`, `graphql`)
  - `FeatureHub`: added `FEATURE_TOKEN` map (`nba`, `league→sync`, `tcg`, `pocket→particles`, `calendar`, `graphql`, `vitals`); converted `FeatureCard` from CSS `reveal()` entrance to Framer `motion.div` with `spring.smooth` + stagger delay; applied same glass styles using `var(--color-surface)` and `var(--color-border)` for theme compatibility; preview area tinted at 8%; `whileHover={{ y: -4, transition: spring.snappy }}`
  - updated `FeatureHub` sticky header: `bg-background` → `bg-background/80 backdrop-blur-md`
  - updated `VitalsContent` nav: `bg-background/95 backdrop-blur-xl` → `bg-background/80 backdrop-blur-md`
  - updated `calendar/page.tsx` nav: same update

## 2026-03-15 - version 0.5.14

- rewrote `src/app/landing/VitalsSection.tsx`: replaced `useInView` hook + `reveal()` with Framer Motion animated bars, stats, and badges
  - added `"use client"` directive; removed `./useInView` and `reveal` imports
  - `AnimatedBar`: `useSpring(0, { stiffness: 80, damping: 18 })` drives a `useTransform` width percentage applied via `style={{ width: widthPct }}` on a `motion.div` inside a fixed-height track; added to each metric card and each by-page table row
  - `AnimatedStat`: same pattern as NbaSection — `useSpring` + `useTransform`, preserves suffix (`s`, `ms`, etc.) by splitting the source string; applied to all metric values and by-page LCP values
  - `RatingBadge`: rating dot wrapped in `motion.div`, scales in from `scale: 0` with `spring.bounce` at `delay: 0.6` after bars have settled; used in both metric cards and table rows
  - added `pct` field to `MOCK_METRICS` and `MOCK_ROWS` to drive bar widths (82–92% for good metrics, 52% for needs-improvement)
  - heading uses clipPath wipe; subtitle fades up at `delay: 0.1`; highlights fade up at `delay: 0.8`
  - uses Framer's built-in `useInView(ref, { once: true, margin: "-15% 0px" })`

## 2026-03-15 - version 0.5.13

- rewrote `src/app/landing/GraphQLSection.tsx`: replaced `useInView` hook + `reveal()` with typewriter animation
  - added `"use client"` directive; removed `./useInView` and `reveal` imports
  - replaced mock card grid with a two-panel query inspector layout: left panel shows the typing query, right panel shows result rows
  - `TypewriterQuery` component: `setInterval` at 18 ms/char advances a character count into the query string; blinking `|` cursor via Framer `motion.span` `opacity: [1, 0]` with `steps(1)` easing; cursor disappears when done; reduced-motion skips to full string immediately
  - `RESULT_DELAY = query.length * 0.018 + 0.15` — result rows start fading in only after typing completes; each row staggers an additional `i * 0.05s` with a slight `x: 10` slide
  - feature highlights appear after the last result row (`RESULT_DELAY + results.length * 0.05 + 0.1`)
  - heading uses clipPath wipe; subtitle fades up at `delay: 0.1`; panel frame fades up at `delay: 0`
  - uses Framer's built-in `useInView(ref, { once: true, margin: "-15% 0px" })`

## 2026-03-15 - version 0.5.12

- rewrote `src/app/landing/CalendarSection.tsx`: replaced `useInView` hook + `reveal()` with Framer Motion cell-by-cell grid build
  - added `"use client"` directive; removed `./useInView` and `reveal` imports
  - `MockDay` converted to `motion.div`: each cell animates from `scale: 0, opacity: 0` with `stiffness: 350, damping: 22` and `delay: cellIndex * 0.015` (left-to-right, top-to-bottom across 14 cells)
  - event chips inside each cell are separate `motion.div` elements: start at `opacity: 0`, fade in at `delay: CHIP_DELAY` (= `14 * 0.015 + 0.1 = 0.31s`) so they appear only after all cells are built
  - feature highlights fade up at `CHIP_DELAY + 0.1s` — always after chips
  - `MockDay` accepts `cellIndex`, `inView`, and `prefersReduced` props; row data extracted to `ROW1`/`ROW2` constants so `cellIndex` is derived cleanly (row 2 offset by 7)
  - calendar frame fades up at `delay: 0` as a surface for the cells; heading uses clipPath wipe; subtitle fades up at `delay: 0.1`
  - uses Framer's built-in `useInView(ref, { once: true, margin: "-15% 0px" })`

## 2026-03-15 - version 0.5.11

- rewrote `src/app/landing/TcgSection.tsx`: replaced `useInView` hook + `reveal()` with Framer Motion dealt-card animation
  - added `"use client"` directive; removed `./useInView` and `reveal` imports
  - browser frame fades up at `delay: 0` to give the cards a surface before they land
  - each mock card starts at `y: -60, rotate: (i%3-1)*18, scale: 0.5, opacity: 0` and springs to rest with `spring.bounce` at `delay: 0.2 + i*0.06` — the 0.2s head start ensures the frame is visible before the first card arrives
  - heading uses clipPath left-to-right wipe; subtitle fades up at `delay: 0.1`; highlights fade up at `delay: 0.5` (after all 6 cards have dealt)
  - reduced-motion falls back to plain opacity fade for both frame and cards
  - uses Framer's built-in `useInView(ref, { once: true, margin: "-15% 0px" })`

## 2026-03-15 - version 0.5.10

- rewrote `src/app/landing/NbaSection.tsx`: replaced `useInView` hook + `reveal()` with Framer Motion
  - added `"use client"` directive; removed `./useInView` and `reveal` imports
  - added `AnimatedStat` component: uses `useSpring(0, { stiffness: 60, damping: 15 })` + `useTransform` to count from 0 to the stat value when `inView` flips true; preserves decimal places by parsing the source string; reduced-motion falls back to instant value display
  - `StatRow` converted to `motion.tr` using `slideInRight` variant + `spring.smooth` staggered at `delay: index * 0.05`; all three numeric cells (PTS, REB, AST) use `AnimatedStat`
  - heading uses clipPath left-to-right wipe; subtitle and table container fade up; highlights grid fades up at `delay: 0.35`
  - row data and highlight copy extracted to `ROWS` and `HIGHLIGHTS` constants
  - uses Framer's built-in `useInView(ref, { once: true, margin: "-15% 0px" })`

## 2026-03-15 - version 0.5.9

- rewrote `src/app/landing/DesignSection.tsx`: replaced `useInView` hook + `reveal()` with Framer Motion
  - added `"use client"` directive; removed `./useInView` and `reveal` imports
  - heading uses clipPath left-to-right wipe with `spring.smooth` (consistent with FeaturesSection)
  - subtitle fades up with `spring.smooth` at `delay: 0.1`
  - color swatches each animate individually from a deterministic scattered start: `x: ((i%3)-1)*30`, `y: Math.sin(i*1.7)*20`, `rotate: Math.cos(i*2.3)*12`, `scale: 0.7, opacity: 0` → resting position with `spring.bounce` and `delay: i*0.04`; reduced-motion falls back to a plain opacity fade
  - button variants and radius demo rows fade up at `delay: 0.3` and `delay: 0.4` respectively
  - uses Framer's built-in `useInView(ref, { once: true, margin: "-15% 0px" })`

## 2026-03-15 - version 0.5.8

- replaced emoji icons in `FeaturesSection` with custom 24x24 stroke SVG icons: key (auth), ECG pulse line (vitals), three stacked layers (design system), ascending bar chart (NBA), two offset cards (TCG), calendar grid with dots (calendar), three connected graph nodes (GraphQL); `FeatureCard` prop changed from `icon: string` to `icon: React.ReactNode`
- replaced `&#9654;` triangle bullets in `AuthSection` with per-item 16x16 stroke SVG icons: horizontal key (Auth0 SDK), shield outline (CSP Headers), arrow-through-node (Proxy Middleware), forked path with crossbar (Route Protection)

## 2026-03-15 - version 0.5.7

- rewrote `src/app/landing/AuthSection.tsx`: replaced `useInView` hook + `reveal()` CSS classes with Framer Motion bilateral split
  - added `"use client"` directive; removed `./useInView` and `reveal` imports
  - left column (`motion.div`) slides in from left using `slideInLeft` variant + `spring.smooth`
  - right column (`motion.div`) slides in from right using `slideInRight` variant + `spring.smooth` at `delay: 0.1`
  - added animated SVG lock icon above the heading: shackle arc draws via `pathLength: 0 → 1` (0.45s tween), body outline draws after at `delay: 0.35`, keyhole dot fades in at `delay: 0.65` — fully sequenced before the slide-in reads as complete
  - uses Framer's built-in `useInView(ref, { once: true, margin: "-15% 0px" })`
  - `useReducedMotion()` check: passes `instantTransition` to all motion elements; SVG paths skip to `pathLength: 1` with `duration: 0`

## 2026-03-15 - version 0.5.6

- rewrote `src/app/landing/FeaturesSection.tsx`: replaced `useInView` hook + `reveal()` CSS class pattern with Framer Motion
  - removed imports of `./useInView` and `reveal` from `./Section`; added `"use client"` directive
  - section heading (`motion.h2`) wipes in left-to-right via `clipPath: "inset(0 100% 0 0)"` → `"inset(0 0% 0 0)"` with `spring.smooth`
  - subtitle (`motion.p`) fades up with `spring.smooth` at `delay: 0.15`
  - grid container is now `motion.div` with `style={{ perspective: "1000px" }}` and `staggerContainer(0.07, 0.1)` variants
  - `FeatureCard` is now `motion.div` using `cardFlipIn` variant + `spring.bounce`; accepts `transition` prop for reduced-motion override
  - uses Framer's built-in `useInView(ref, { once: true, margin: "-15% 0px" })` instead of the custom hook
  - `useReducedMotion()` check passes `instantTransition` to all animated elements when true; dropped `visible/delay` props from `FeatureCard`

## 2026-03-15 - version 0.5.5

- tuned `ShaderGradientScene` colors to be visible: `color1: #000000`, `color2: #ffffff`, `color3: #555555`; `uStrength: 3.5`, `uDensity: 1.8`, `uFrequency: 3.0`, `brightness: 1.8`, `cDistance: 20` — previous colors (`#050505`, `#1a1a1a`, `#3a3a3a`) were indistinguishable from the black background
- added dark scrim overlay in `HeroSection.tsx` between the gradient and text: `absolute inset-0 bg-black/50 z-[1]` so white text stays legible over the bright gradient
- added mouse-driven camera parallax to `ShaderGradientScene`:
  - component now accepts `cAzimuthAngle` and `cPolarAngle` as props with defaults `225` and `100`
  - `enableTransition={true}` and `smoothTime={0.18}` on `ShaderGradient` so camera eases to the target angle instead of snapping
- added mouse tracking to `HeroSection`:
  - `onMouseMove` on the section maps cursor X to azimuth `180–270` and cursor Y to polar `85–125`
  - RAF-throttled state update via `useRef` + `requestAnimationFrame` — one `setCameraAngles` call per frame maximum, no batching overhead
  - separate `useEffect` for RAF cleanup on unmount (fixes ESLint `react-hooks/set-state-in-effect` by not mixing `setMounted` and cleanup in the same effect)

## 2026-03-15 - version 0.5.4

- installed `@shadergradient/react@2.4.20`, `@react-three/fiber@9.5.0`, `three-stdlib@2.36.1`
- created `src/app/landing/ShaderGradientScene.tsx`: client component wrapping `ShaderGradientCanvas` + `ShaderGradient` with B&W/grey colors (`color1: #000000`, `color2: #111111`, `color3: #1c1c1c`), `type: waterPlane`, `animate: on`, `uSpeed: 0.15`, `grain: on`, `lightType: 3d`; positioned `absolute inset-0 pointer-events-none`
- rewrote `src/app/landing/HeroSection.tsx`:
  - removed `HeroScene` Three.js import and the two decorative blur blobs
  - removed inline `<style>` block with `@keyframes hero-fade-in` and `@keyframes glow-pulse`; removed `heroReveal` CSS class constant
  - loads `ShaderGradientScene` via `next/dynamic` (`ssr: false`); fallback is `<div className="absolute inset-0 bg-black" />` so LCP fires on the text before WebGL loads
  - `mounted` state pattern: server renders H1 words visible (`initial={false}`) to preserve LCP; client triggers entrance animation on mount
  - H1 split word-by-word into `motion.span` elements using `wordReveal` variant + `staggerContainer(0.08, 0.1)` from `src/lib/animations.ts`; each word has `spring.wordReveal` transition
  - subtitle fades up after title (`spring.smooth`, `delay: 0.5`)
  - CTA button wraps in `motion.div` with `scaleIn` variant + `spring.bounce` (`delay: 0.65`); button style updated from `bg-foreground text-background` to explicit `bg-white text-black` since hero is always dark
  - `useReducedMotion()` check — passes `instantTransition` to all animations when true

## 2026-03-15 - version 0.5.3

- wrapped `LandingContent` in `<div className="bg-black">` — landing page is now always dark regardless of the user's light/dark theme preference; app pages (`/protected`, `/calendar`, etc.) retain `bg-background` and are unaffected
- **HeroSection**: `bg-background` → `bg-black`; `text-foreground` → `text-white`; `text-muted` → `text-white/70`
- **FeaturesSection**: removed `dark:bg-neutral-100 dark:text-neutral-950` overrides (landing is always dark now); removed `dark:text-neutral-600` on subtitle; card `border-border bg-surface` → `border-white/10 bg-white/5`; card text `text-foreground` → `text-white`, `text-muted` → `text-white/60`
- **AuthSection**: section gradient `from-primary-50 to-primary-100 dark:from-primary-950 dark:to-neutral-950` → `from-primary-950 to-neutral-950` (dark variant made permanent); `text-foreground` → `text-white`; `text-muted` → `text-white/70`; bullet icons `text-primary-500` → `text-primary-400` (more readable on dark)
- **DesignSection**: `bg-background` → `bg-black`; heading and body text updated to `text-white`/`text-white/70`/`text-white/50`; secondary button `border-border bg-surface text-foreground` → `border-white/20 bg-white/5 text-white`; radius demo boxes `border-border bg-surface-raised text-muted` → `border-white/10 bg-white/5 text-white/50`
- **NbaSection**: section gradient `from-secondary-600 to-primary-700 dark:from-secondary-900 dark:to-primary-950` → `from-secondary-900 to-primary-950`; `StatRow` — `bg-surface-raised/50` → `bg-white/5`; `text-foreground` → `text-white`; `text-muted` → `text-white/60`; pts column `text-primary-500` → `text-primary-400`
- **TcgSection, CalendarSection, GraphQLSection, VitalsSection**: removed now-redundant `dark:` gradient overrides (all were identical to their light-mode values anyway on a dark page)
- **FooterSection**: `bg-background` → `bg-black`; `text-foreground` → `text-white`; `text-muted` → `text-white/70`

## 2026-03-15 - version 0.5.2

- rewrote `src/components/ui/Modal.tsx`: replaced CSS `animate-modal-enter` with Framer Motion `AnimatePresence`; backdrop fades in/out (`opacity 0→1`, 180ms), modal panel springs in with `spring.smooth` (`opacity 0, scale 0.95, y 12` → resting); glass styling applied — `rgba(15,15,15,0.88)` background, `blur(24px)` backdrop-filter, `rgba(255,255,255,0.12)` border; removed `bg-surface` class so the panel is no longer overridden by the CSS surface token
- removed `@keyframes modal-enter` from `src/styles/tokens.css` and `--animate-modal-enter` Tailwind alias from `src/app/globals.css` — both superseded by Framer Motion

## 2026-03-15 - version 0.5.1

- installed `framer-motion@12.36.0`
- created `src/lib/animations.ts`: shared spring presets (`snappy`, `smooth`, `bounce`, `gentle`, `wordReveal`), reusable Framer variants (`fadeInUp`, `fadeIn`, `scaleIn`, `slideInLeft`, `slideInRight`, `cardFlipIn`, `wordReveal`), `staggerContainer(staggerChildren, delayChildren)` factory, and `instantTransition` for reduced-motion fallback; single import source so spring tuning updates everywhere at once

## 2026-03-15 - version 0.5.0

- UI redesign start — B&W base with pastel feature accents and glassmorphism throughout
- added nine pastel feature color tokens to `src/styles/tokens.css`: `--color-feature-calendar` (#a7f3d0 mint), `--color-feature-tcg` (#fecdd3 rose), `--color-feature-nba` (#fde68a amber), `--color-feature-vitals` (#ddd6fe violet), `--color-feature-graphql` (#bfdbfe blue), `--color-feature-auth` (#fca5a5 salmon), `--color-feature-particles` (#a5f3fc cyan), `--color-feature-motion` (#d9f99d lime), `--color-feature-sync` (#bae6fd sky) — Tailwind-200-level pastels, readable on black, distinct per feature
- added glass system tokens to `src/styles/tokens.css`: `--glass-bg`, `--glass-bg-hover`, `--glass-border`, `--glass-border-strong` — standard frosted-glass recipe used by cards, modals, and navbars going forward

## 2026-03-14 - version 0.4.19

- added `queryKeys.calendar.eventCards(eventId)` to `src/lib/queryKeys.ts`: factory for the event card attachment query; fixes `EventModal` which was using a hard-coded `["calendar", "events", event?.id, "cards"]` key outside the factory
- added `queryKeys.tcg.search(query)` to `src/lib/queryKeys.ts`: separate from `tcg.cards` (the browse page key) since modal card search has no type/set filters and shouldn't share a cache with the browse page
- updated `src/components/calendar/EventModal.tsx`: replaced hand-written query key with `queryKeys.calendar.eventCards(event?.id ?? "")`
- updated `src/components/calendar/CardSearch.tsx`: replaced hand-written `["tcg", "cards", "search", debouncedQuery]` key with `queryKeys.tcg.search(debouncedQuery)`
- updated `src/app/landing/HeroSection.tsx`: added `loading: () => null` to the `next/dynamic` HeroScene import; the scene is a decorative background so there's nothing to hold space for while the chunk downloads, but omitting `loading` entirely throws to the nearest Suspense boundary on slow connections
- added `src/app/protected/vitals/loading.tsx`: route-segment skeleton for the vitals dashboard that matches VitalsContent's exact layout (sticky nav, 5 metric cards on the same grid breakpoints, by-page table with header and rows, improvements grid); previously this async server component had no skeleton and would show a blank page during the parallel backend fetches

## 2026-03-13 - version 0.4.18

- created `src/lib/backendFetch.ts`: `getBackendAuth()` fetches the Auth0 access token, `buildHeaders()` assembles the Authorization header; all 12 calendar BFF routes migrated to use it — removes duplicated `getAccessToken()` boilerplate from every route
- added `InfoTip` component to `src/components/ui`: ⓘ badge that shows a rich multi-line popover on hover using `position: fixed` + `getBoundingClientRect` to punch through `overflow: hidden` containers; supports `side="top"` (default) and `side="bottom"`
- info tips added in `CalendarModal`: sync mode explainer (Local only / Push / Two-way) and invite explainer (account requirement + Editor vs Viewer role descriptions)
- info tips added in `CalendarHeader`: calendar explainer next to the "+" button (pops below), countdowns explainer next to the Countdowns link (pops below)
- fixed owner email not showing in Sharing tab: `upsertUser` middleware now reads `X-User-Email` header as fallback; Auth0 post-login Action is the primary fix (adds `email` claim to the access token); owner member row shows "You" when email is still null as a final fallback
- updated `CalendarAboutContent.tsx`: added thread covering the Auth0 email claim problem, why it silently broke sharing, the JWT custom claim fix, the BFF header approach and why the signed claim is safer on a public backend, and the `backendFetch` utility extraction

## 2026-03-13 - version 0.4.16

- added pencil icon (hover-reveal) to owned calendars in the header dropdown and single-calendar label; clicking opens `CalendarModal` in edit mode wired to `updateCalendar` and `deleteCalendar` — this is how you access the Sharing tab
- added leave icon (hover-reveal) to shared calendars in the header dropdown and single-calendar label; clicking calls `DELETE /members/me` and shows an 8-second warning banner if Google ACL cleanup failed
- non-owners now default to the Sharing tab when the edit modal opens; Details tab fields are disabled with an explanatory note and the Save button is hidden
- `useCalendars` now exposes `isCreating`, `isUpdating`, `isDeleting` loading states; create and edit modals both use them so save/delete buttons show proper loading state

## 2026-03-13 - version 0.4.15

- added sharing chat thread to `src/app/thoughts/calendar/CalendarAboutContent.tsx`: covers why we store a `users` table locally instead of calling the Auth0 Management API, how the membership model works (ownership lives on `calendars.user_sub`, members live in `calendar_members`), editor vs viewer access via `getCalendarForMutation`, and how Google ACL entries are written on invite (fire-and-forget) and revoked on remove (awaited with `googleAclRemoved` flag)

## 2026-03-13 - version 0.4.14

- replaced the native `<select>` in `CalendarHeader` with a custom dropdown so shared calendars can show a person icon next to their name; dropdown closes on outside click via `mousedown` listener; chevron indicates it is interactive; single-calendar static label also gets a person icon when the calendar is shared
- added `PersonIcon` component (head circle + shoulder arc SVG)

## 2026-03-13 - version 0.4.13

- added Sharing tab to `CalendarModal` (edit mode only): tab strip switches between Details and Sharing; owners can invite by email with editor/viewer role selector, change existing member roles via inline tab strip, and remove members; removal checks `googleAclRemoved` and shows an 8-second amber warning when Google access was not revoked; non-owners see a read-only member list with "Shared by [owner email]" header; `SharingTabSkeleton` shows 3 pulsed rows while the member list loads; Save button hidden on Sharing tab

## 2026-03-13 - version 0.4.12

- added `CalendarMember` type to `src/types/calendar.ts`
- updated `Calendar` type to include `role`, `ownerSub`, `ownerEmail` fields returned by the UNION query
- added `calendarMembers(calendarId)` key factory to `src/lib/queryKeys.ts`
- updated `useCalendars` to expose `inviteMember`, `updateMemberRole`, `removeMember` mutations; each invalidates `calendars` and `calendarMembers` on settled
- added `useCalendarMembers(calendarId)` hook for fetching the member list; enabled only when calendarId is non-null; 30s stale time

## 2026-03-13 - version 0.4.11

- added BFF route `src/app/api/calendar/calendars/[id]/members/route.ts`: GET proxies member list (accessible by owner or any member), POST proxies invite-by-email and returns 201
- added BFF route `src/app/api/calendar/calendars/[id]/members/[memberSub]/route.ts`: PUT proxies role update, DELETE proxies member removal and forwards `{ googleAclRemoved }` body so the frontend can warn when Google access was not revoked; memberSub is re-encoded with encodeURIComponent when forwarding to the backend since Auth0 subs contain pipe characters

## 2026-03-12 - version 0.4.10

- added multi-calendar thread to `src/app/thoughts/calendar/CalendarAboutContent.tsx`: covers why a `calendars` table was needed over per-event sync config, the three sync modes (`none`/`push`/`two_way`) and when to use each, how two_way automatically creates the Google Calendar and registers a per-calendar watch channel, the `userId:calId` channel token format for routing webhook notifications to the right calendar, and the import-vs-filter difference between push and two_way

## 2026-03-12 - version 0.4.9

- updated `CalendarModal`: when syncMode is `two_way` and the saved calendar has no `googleCalId`, replaces the modal body with `CalendarModalSkeleton` + "Connecting to Google Calendar…" message while the `POST connect-google` request is in-flight; on success calls `onBanner` with a success message then closes; on failure calls `onBanner` with a warning (calendar is already saved, user can retry by editing) then closes; same flow applies in edit mode when changing syncMode to `two_way`; added `onBanner` prop
- updated `CalendarHeader`: added `banner` state (`success | warning`), auto-dismissed after 5 s with a manual dismiss button; passes `onBanner` to `CalendarModal`

## 2026-03-12 - version 0.4.8

- added `calendarId` field to `CalendarEvent` type
- updated `EventModal`: accepts `defaultCalendarId` prop (from the header's selected calendar), adds `calendarId` form state initialized to the event's own `calendarId` in edit mode or `defaultCalendarId` in create mode, renders a calendar select dropdown (color dot + name) when the user has more than one calendar, includes `calendarId` in the saved event payload
- updated `CalendarContent`: passes `defaultCalendarId={effectiveCalendarId}` to `EventModal`

## 2026-03-12 - version 0.4.7

- added `src/components/calendar/CalendarModal.tsx` with `CalendarModalSkeleton` export: name input, color swatch picker (same pattern as EventModal), three-option sync mode strip (Two-way disabled with tooltip when Google is not connected), connected badge with Disconnect button in edit mode, create-notice when two_way is selected with no linked calendar, inline confirm for delete; on save with syncMode=two_way and no googleCalId, automatically calls POST connect-google to create the dedicated calendar
- added BFF `DELETE /api/calendar/calendars/[id]/google/route.ts` proxying to the backend disconnect endpoint

## 2026-03-12 - version 0.4.6

- added `Calendar` type to `src/types/calendar.ts` with `id`, `name`, `color`, `syncMode` (`none | push | two_way`), and optional `googleCalId`/`googleCalName`
- added `queryKeys.calendar.calendars()` to `src/lib/queryKeys.ts`
- added `src/hooks/useCalendars.ts`: `useQuery` with 60s staleTime, three `useMutation`s (create, update, delete) that each invalidate the calendars key on `onSettled`; no optimistic updates since calendar mutations are infrequent

## 2026-03-12 - version 0.4.5

- added BFF routes for calendar CRUD: `GET`/`POST` at `src/app/api/calendar/calendars/route.ts`, `PUT`/`DELETE` at `src/app/api/calendar/calendars/[id]/route.ts`, and `POST` at `src/app/api/calendar/calendars/[id]/connect-google/route.ts`; all follow the same `auth0.getAccessToken()` + forward-to-backend pattern as the existing event routes

## 2026-03-12 - version 0.4.4

- fixed CSP violation blocking Vercel Live feedback widget: added `https://vercel.live` to `script-src` and `connect-src`, and added `frame-src https://vercel.live` in `src/proxy.ts`

## 2026-03-12 - version 0.4.3

- fixed Google Calendar OAuth connect flow so it works from any environment: `SettingsContent` now passes `?origin=${window.location.origin}` when fetching the auth URL, the BFF forwards it to the backend, and the backend embeds it in the signed state so the callback redirects back to the right origin after OAuth completes; added `http://localhost:3000` to `ALLOWED_ORIGINS` in `routes/google.js` so local dev works too

## 2026-03-12 - version 0.4.2

- fixed off-by-one day bug in countdown `getDaysLabel`: `parseISO("YYYY-MM-DD")` was treating the target date as UTC midnight, causing countdowns to show one day early for users west of UTC; replaced with `new Date(\`${targetDate}T00:00:00\`)`to parse as local midnight in both`CountdownCard.tsx`and`CountdownModal.tsx`

## 2026-03-12 - version 0.4.1

- added `useGoogleCalendarStatus` hook (`src/hooks/useGoogleCalendarStatus.ts`): wraps `useQuery` with `queryKeys.google.authStatus()`, `staleTime: 5min`; returns `{ connected, loading }` with `connected` defaulting to `false` during load so callers never need to check both fields
- added `google.authStatus` key to `queryKeys.ts` under a new `google` namespace
- updated `CalendarHeader`: shows a green dot with title "Synced with Google Calendar" and a small refresh icon button when connected; clicking the button invalidates `["calendar", "events"]` (prefix match) so all range-keyed event queries refetch; both elements are `hidden sm:inline-flex` to avoid cluttering mobile; nothing renders when not connected
- updated `SettingsContent`: uses `useQueryClient` to invalidate `queryKeys.google.authStatus()` on disconnect (so the CalendarHeader indicator disappears immediately) and on return from the OAuth flow when `?gcal=connected` is present in the URL (so the indicator lights up without waiting for the 5-minute stale window)

## 2026-03-12 - version 0.4.0

- added three BFF routes for Google Calendar OAuth: `GET /api/google/auth/url` (returns the Google authorization URL), `GET /api/google/auth/status` (returns `{ connected: boolean }`), `DELETE /api/google/auth/disconnect` (removes tokens and stops the watch channel); all three proxy to the backend with the user's Bearer token via the standard `auth0.getAccessToken()` pattern
- added `/protected/settings` page with a `SettingsContent` client component; shows a "Connected accounts" section with a Google Calendar row; on mount fetches connection status and shows a skeleton while loading; "Connect" redirects to the Google OAuth URL, "Disconnect" calls the DELETE BFF and updates state in place; connected state shows a green "Connected" badge alongside the Disconnect button
- settings page reads the `?gcal` query param on load and shows an inline banner for `connected`, `denied`, and `error` states (the OAuth callback redirects back here with that param); banner is dismissible
- added "Settings" link to the `FeatureHub` sticky header between the theme toggle and "Log out", matching the same `text-[13px] font-medium text-muted hover:text-foreground` style as the logout link

## 2026-03-11 - version 0.3.37

- fixed cookie issue causing HTTP 431 error by adding session limit

## 2026-03-11 - version 0.3.36

- fixed auth routes 404ing: `proxy.ts` was checking `pathname.startsWith("/api/auth/")` but `@auth0/nextjs-auth0` v4 registers its routes at `/auth/*` (login, logout, callback) — not `/api/auth/*`; those requests were falling through to `NextResponse.next()`, Next.js found no page, and returned 404; users could not log in or out
- updated `proxy.ts` to check `/auth/` prefix; updated the unauthenticated `/protected` redirect target and the `vitals/page.tsx` fallback redirect from `/api/auth/login` → `/auth/login`
- no performance impact: the prefix check is a pure string comparison; `auth0.middleware()` scope is unchanged — still only invoked for `/auth/*` and authenticated `/protected/*` requests
- the broken logout was a mild security issue: session cookies had no UI escape path; the fix restores the ability for users to terminate their own sessions

## 2026-03-11 - version 0.3.35

- `EventModal` and `CountdownModal` both show an `[Event] [Countdown]` segmented toggle in the header when opened in create mode; clicking the inactive tab swaps to the other modal, carrying the date across so it pre-fills the new form; in edit mode the toggle is hidden and the header shows the plain title as before; the toggle is implemented via `onSwitchToCountdown` / `onSwitchToEvent` optional props so neither modal depends on the other

## 2026-03-11 - version 0.3.34

- added a `+` button next to the "Countdowns" link in `CalendarHeader` (desktop only, matching the `hidden sm:inline` pattern); clicking it opens `CountdownModal` in create mode directly from any calendar view; header accepts a new optional `onNewCountdown` prop; `CalendarContent` passes `openNewCountdownModal` which carries the `initialDate` through so switching to the event modal also pre-fills the date

## 2026-03-11 - version 0.3.33

- replaced all inline countdown chip divs in `CalendarGrid`, `DayView`, and `WeekView` with a new `CountdownChip` component; styling now matches `EventChip` exactly — same `border-l-[3px]` stripe, same `${color}18` translucent fill, same `text-xs font-medium px-2 py-0.5` sizing — with a small red dot (`h-1.5 w-1.5 rounded-full bg-red-500`) on the far right as the only visual differentiator; chip uses `flex` instead of `truncate` on the outer element so the dot always shows

## 2026-03-11 - version 0.3.32

- migrated `useCountdowns` from `useQuery` to `useInfiniteQuery`; cursor-based pagination using a composite `"YYYY-MM-DD__<uuid>"` cursor so page boundaries are stable across inserts and deletes; `getNextPageParam` returns `lastPage.nextCursor ?? undefined`; `countdowns` is now `data?.pages.flatMap(p => p.countdowns) ?? []` via `useMemo`; adds `fetchNextPage`, `hasNextPage`, `isFetchingNextPage` to the return shape
- `CountdownContent` now destructures `fetchNextPage`, `hasNextPage`, `isFetchingNextPage` and renders a "Load more" button below the list when `hasNextPage` is true
- `page.tsx` SSR seed updated: fetches and passes a full `CountdownPage` object as `initialPage` (was `initialCountdowns: Countdown[]`); hook seeds `initialData: { pages: [initialPage], pageParams: [undefined] }` with `staleTime: 0` — immediately stale so TanStack queues a background refetch on mount without blocking the UI; removed `initialDataUpdatedAt` (was `Date.now() - 29_000`) since it's redundant with `staleTime: 0` and calling `Date.now()` in render violates React's purity rules

## 2026-03-11 - version 0.3.31

- wired countdowns into all four calendar views so they show up inline on their target date
- `CalendarGrid` (month view): countdowns filter by exact day match using `isSameDay(parseISO(targetDate), day)`; events claim chips first, countdowns fill whatever slots are left inside the shared `VISIBLE_CHIPS = 3` budget; countdown chips use a dashed left border in the countdown color to stay visually distinct from event chips
- `DayView`: added countdown props and a `dayCountdowns` memo; all-day banner now shows even when there are only countdowns (no events required); countdown chips render below event chips in the same section
- `WeekView`: countdown chips land in the all-day CSS grid row, one per day column; they share the grid with multi-day event bars so they auto-stack into new rows if both land on the same day
- `YearView`: countdown dots share the 3-dot-per-day budget in `MiniMonth` alongside event dots; no click handler needed since MiniMonth navigates to the month view on click anyway
- `CalendarContent`: added `useCountdowns()` call (no SSR seed needed since this is not the countdowns page), `CountdownModalState` for the inline edit modal, and `CountdownModal` as a lazy dynamic import; countdown click from any view opens the modal in edit mode

## 2026-03-11 - version 0.3.30

- added `/calendar/countdown` page: `page.tsx` is a server component that SSR-seeds countdowns by calling the backend directly (no loopback), same pattern as the calendar page; `CountdownsWithData` wrapped in Suspense with an inline pulse skeleton so the shell streams immediately
- added `CountdownContent.tsx`: client component with the sorted list and modal wiring; `useMemo` re-sorts by `targetDate` after optimistic creates append to the end; `CountdownModal` is dynamically imported since it's only needed on user interaction
- added `CountdownCard.tsx`: memo'd card with a 3px colored left border (same stripe as `EventChip`), formatted target date, and a days-remaining badge that highlights when the date is today
- updated `useCountdowns` to accept `initialCountdowns` so the SSR seed works; same `initialDataUpdatedAt: Date.now() - 29_000` trick as `useCalendarEvents` to queue a background refetch shortly after mount without blocking the UI

## 2026-03-11 - version 0.3.29

- added `src/hooks/useCountdowns.ts` with `useCountdowns`; same TanStack Query + optimistic update pattern as `useCalendarEvents` with one difference: no date-range scoping means there's only ever one cache entry to snapshot and restore, so the mutation logic is simpler; all three mutations (create, update, delete) cancel in-flight fetches, apply optimistically, roll back on error, and invalidate on settle
- added `src/components/calendar/CountdownModal.tsx`; single-column modal using the existing `Modal`, `Input`, `Textarea`, and `Button` primitives; shows a live "X days away / X days ago / Today!" preview below the date input using `differenceInCalendarDays`; `FIELD_LABELS` const at the top keeps all label strings in one place; delete button only renders in edit mode, same danger variant as `EventModal`

## 2026-03-11 - version 0.3.28

- added `Countdown` and `CountdownModalState` types to `src/types/calendar.ts`; countdowns are a separate type from `CalendarEvent` so calendar views can handle the two cases independently without a discriminant field everywhere
- added countdown API client helpers to `src/lib/calendar.ts`: `fetchCountdowns`, `createCountdown`, `updateCountdown`, `deleteCountdown`; follow the same fetch pattern as the existing event helpers (hit the Next.js BFF, auth token never leaves the server)
- added `queryKeys.calendar.countdowns` to `src/lib/queryKeys.ts`; not scoped by date range because countdowns are fetched all at once and displayed wherever their target date falls in the calendar
- added BFF proxy routes at `/api/calendar/countdowns` (GET list, POST create) and `/api/calendar/countdowns/[id]` (GET, PUT, DELETE); same pattern as the events BFF routes, `auth0.getAccessToken()` attaches the JWT server-side

## 2026-03-11 - version 0.3.27

- fixed CLS on `/protected/vitals` caused by the chart skeleton and real chart having different heights: the skeleton was a flat `h-20` (80px) div, but the real `VisXYContainer` at `height={80}` also includes `VisAxis type="x"` which renders version tick labels below the 80px plot area, making the actual rendered height around 100px; all five metric charts swapping simultaneously on hydration caused a ~20px layout shift each
- extracted `CHART_AREA_HEIGHT` and `CHART_CONTAINER_HEIGHT` consts at the top of `VitalsChart.tsx`; both the skeleton div and the real chart wrapper now use `CHART_CONTAINER_HEIGHT` (100px) as their reserved height, so future height adjustments only need to happen in one place

## 2026-03-11 - version 0.3.26

- fixed `src/middleware.ts`: `auth0.middleware()` by itself does not redirect unauthenticated users for non-auth routes — it handles login/logout/callback and touches rolling sessions, then returns `NextResponse.next()` regardless of session state; added an explicit `auth0.getSession(req)` check before `auth0.middleware` for `/protected/*` routes so unauthenticated requests are redirected to login immediately; `getSession(req)` reads from `req.cookies` directly (no network call, no `next/headers`), so this adds no measurable TTFB cost and unauthenticated requests skip `auth0.middleware` entirely which is actually slightly faster
- added accurate comment to `fetchVitals` in the vitals page explaining that `next: { revalidate: 60 }` keys the data cache by URL only (Authorization header is not part of the key), and why that's fine here: the vitals aggregates are site-wide P75 scores, not per-user data, so the cached response is correct for any authenticated caller; auth is still enforced at the page level before the fetch runs

## 2026-03-11 - version 0.3.25

- restored `src/middleware.ts` with a narrow `config.matcher` covering only `/api/auth/:path*` and `/protected/:path*`; the middleware was removed previously because `auth0.middleware()` was running on every route in the app and making a network call to Auth0 on each request, which showed up as TTFB degradation across the whole site; the new matcher limits that cost to only the routes that actually need token refresh and session validation
- `/api/auth/*` is in the matcher so the Auth0 login/logout/callback routes work at all; `/protected/*` is in the matcher so unauthenticated users get redirected to login and access tokens are silently refreshed before they expire
- added `export const dynamic = "force-static"` to `src/app/protected/page.tsx` as an explicit build-time guarantee that the page is always statically pre-rendered; middleware enforcing auth at the edge and the page being statically cached are orthogonal, the middleware runs before the cached HTML is served so a static page can still be auth-protected; if anything dynamic is ever added to the page component the build fails instead of silently downgrading

## 2026-03-11 - version 0.3.24

- fixed LCP and a minor CLS on `/protected` caused by the `reveal()` entrance animation system: the H1 heading was wrapped in `reveal(loaded, "")` which renders it as `opacity-0` until after hydration and a 700ms CSS transition, making LCP consistently bad since the browser doesn't count invisible elements as LCP candidates; removed the `reveal()` wrapper from the heading div so the H1 is visible in the SSR HTML on first paint
- replaced the inline skeleton `<span>` in the H1 for the loading user name with a plain `"there"` fallback; the skeleton span was a minor CLS source when the real name arrived and changed the H1 layout; the text "there" and a typical first name are close enough in length that there's no visible shift
- feature cards and dev notes sections keep their staggered entrance animations since they aren't LCP candidates

## 2026-03-11 - version 0.3.23

- fixed a two-round-trip fetch waterfall on `/protected/vitals` that was hurting TTFB and LCP: `fetchVersions` and `fetchByVersion` ran in parallel, then `fetchVitals` waited for them to finish so it could use `versions[0]` as the default selected version, adding a full extra backend round trip on every page load; all three fetches now run in a single `Promise.all` by passing `urlVersion` directly (or `undefined` for all-time aggregates), then `selectedVersion` is derived from the versions result after everything resolves
- replaced `cache: "no-store"` on the summary and by-page fetches inside `fetchVitals` with `next: { revalidate: 60 }` so repeated requests within the same minute hit the Next.js data cache instead of going to the backend again; versions and by-version stay as no-store since those are quick and need to reflect newly deployed versions
- added JSDoc to all three server-only fetch functions in the vitals page component

## 2026-03-02 - version 0.3.22

- added `/thoughts/landing-page` write-up covering the Three.js particle network: why Three.js in the hero, how the orbital swirl works (tangential nudge per frame instead of explicit orbit math), the pre-allocated `Float32Array` line buffer with `drawRange`, why line colors fade toward black as particles drift apart, how mouse attraction uses `Raycaster.intersectPlane` to get world-space coordinates, the 3-draw-call render loop, and canvas layering with `pointer-events-none` and `z-10` on the text
- updated README with a dedicated landing page hero section, Three.js entry in the tech stack table, and four new "Things I learned" bullets covering the pre-allocated buffer pattern, tangential velocity bias for orbits, mouse world-space unprojection, and `sizeAttenuation: false` for pixel-crisp dots

## 2026-03-02 - version 0.3.21

- added a Three.js particle network to the hero section (`HeroScene.tsx`): 160 nodes (22 larger "star" anchors, 138 small particles) that orbit the center and draw live connection lines to any neighbor within range
- moving the mouse pulls nearby particles toward the cursor, clustering them into a dense web of lines that appears and disappears as particles move in and out of connection range
- each particle has a tangential velocity bias (perpendicular to the radial direction) so the whole field naturally swirls without needing an explicit orbit system
- line color fades to black as the distance between two particles grows toward the connection threshold, so connections look bright when particles cluster and dim as they drift apart
- line geometry is pre-allocated at MAX_PAIRS worst case and uses `drawRange` updated each frame rather than creating new geometry, so there's no GC pressure from 12,720 pairwise checks per tick
- two Points objects (star-sized 3.5px and small 2px) share the color palette of blue, indigo, violet, and cyan matching the design tokens
- canvas uses `alpha: true` and `setClearColor(0, 0)` so the page background shows through on both light and dark mode
- camera parallax on mouse and touch movement, with a reused `Vector3` inside the tick loop to avoid per-frame allocations
- loaded with `next/dynamic` and `ssr: false` so Three.js never runs server-side
- cleanup disposes all three geometries, three materials, and the renderer on unmount
- installed `three` and `@types/three`

## 2026-03-01 - version 0.3.20

- converted `CardSearch` from a manual `useState(results) + useState(loadedQuery) + useRef(AbortController) + useEffect` fetch pattern to `useQuery`; the query key is `["tcg", "cards", "search", debouncedQuery]` so TanStack cancels the in-flight fetch and issues a fresh one automatically on every keystroke — no `abortRef`, no `AbortError` catch, no manual `setResults`
- `enabled: debouncedQuery.trim().length > 0` prevents any fetch until the user starts typing; `staleTime: 5 * 60_000` caches each distinct search term for 5 minutes so re-typing the same query is instant; `placeholderData: []` resets the visible list to empty while the new fetch is in flight so old results never flash for the new query
- `results = (searchQuery.data ?? []).slice(0, DROPDOWN_LIMIT)` and `loading = searchQuery.isLoading && debouncedQuery.trim().length > 0` are derived from the query; a `useEffect([searchQuery.data])` opens the dropdown automatically when results arrive; removed `useState(results)`, `useState(loadedQuery)`, `abortRef`, and the fetch `useEffect`
- converted `EventModal` card loading from a custom `useEffect` that called `fetchEventCards` to `useQuery<EventCard[]>`; the query is `["calendar", "events", event?.id, "cards"]` with `enabled: !!event?.id` and `staleTime: 0` so reopening the modal always shows fresh data with the first render using the cached response while the refetch runs in the background
- a seeding `useEffect([cardQuery.data, cards.length])` copies freshly fetched `EventCard[]` into local `DraftCard[]` state on first arrival; the `cards.length === 0` guard prevents the query's background refetches from overwriting quantity/notes edits the user has made while the modal is open
- removed `fetchEventCards` import from `EventModal`; removed `EventCard` import from `@/types/calendar` that was previously unused after the conversion (it is re-added from the correct location for the `useQuery` type parameter)
- updated three "Things I learned" bullets in the README: IntersectionObserver bullet now mentions `fetchNextPage` and the React 19 `useEffect` requirement; AbortController bullet now describes TanStack's built-in signal handling; `hasServerData` ref bullet now describes the `initialData` option that replaces it

## 2026-03-01 - version 0.3.19

- converted `GraphQLContent` from a manual `useState + useEffect + AbortController + loadedKey/filterKey/hasServerData` pattern to `useInfiniteQuery`; the query key includes `debouncedName` and `activeType` so TanStack cancels the in-flight request and fires a fresh one automatically on every filter change — no `abortRef`, no explicit abort, no `AbortError` catch
- removed `useState(pokemon)`, `useState(total)`, `useState(offset)`, `useState(error)`, `useState(loadingMore)`, `useState(loadedKey)`, `abortRef`, `hasServerData` ref, `EMPTY_FILTER_KEY` constant, and `handleLoadMore`; `useEffect` now exists only for the `IntersectionObserver` reconnect
- `getNextPageParam: (lastPage, allPages) => lastPage.pokemon.length === PAGE_SIZE ? allPages.length * PAGE_SIZE : undefined` drives sequential offset pagination; `initialPageParam: 0` starts at offset 0
- `pokemon` is `useMemo(() => data?.pages.flatMap(p => p.pokemon) ?? [])` and `total` is `data?.pages[0]?.total ?? 0`; `isLoading` replaces the derived `loading = loadedKey !== filterKey`; `isFetchingNextPage` replaces the `loadingMore` boolean
- `initialData` prop seeds the query cache when server-side data is available: `{ pages: [seedPage], pageParams: [0] }` with `staleTime: 30_000`; TanStack skips the initial fetch and considers the data fresh for 30 seconds — replaces the `hasServerData` ref and the pre-seeded `loadedKey` trick
- added `PokemonPage = { pokemon: Pokemon[]; total: number }` to `src/types/graphql.ts` — the per-page shape for `useInfiniteQuery`'s `TData`
- added `fetchPokemonPage({ name, type, offset, signal })` to `src/lib/graphql.ts`; it calls `buildPokemonQuery` + `fetchPokemon` and maps `PokemonListResult` to `PokemonPage`; the component's `queryFn` delegates to this function so the mapping logic stays in the lib
- the live query panel is unchanged; `buildPokemonQuery` is still called with `debouncedName`, `activeType`, `PAGE_SIZE`, and `displayOffset` (derived from `data?.pageParams.at(-1)`) so the panel reflects the most recently fetched page
- added a new iMessage exchange to `/thoughts/graphql` covering the `useInfiniteQuery` migration: what was removed, how the key change replaces `AbortController`, and how `initialData` replaces `hasServerData`

## 2026-03-01 - version 0.3.18

- converted `BrowseContent` and `SetCardsGrid` from manual `useState + useCallback + AbortController + loadedPages` infinite scroll to `useInfiniteQuery`; the query key changes when search or type changes, which causes TanStack to cancel the in-flight request via its own abort signal — removing `abortRef`, `AbortError` catch, and the `useCallback(fetchCards)` wrapper entirely
- `getNextPageParam: (lastPage, _allPages, lastPageParam) => lastPage.hasMore ? lastPageParam + 1 : undefined` drives sequential pagination; `initialPageParam` reads `?page=N` from the URL on mount so the session resumes from the last loaded page without the old sequential restore loop (the `for (let p = 1; p <= targetPage; p++)` loop is gone)
- `data.pages.flatMap(p => p.cards)` replaces the hand-rolled `setCards` append with dedup; `isFetchingNextPage` replaces `loadingMore` state and drives the skeleton tile row appended to the grid while the next page loads; `isLoading` drives the full-grid skeleton (first page only); `hasNextPage` gates the sentinel observer
- `initialData` in `BrowseContent` seeds the query cache with the SSR-fetched page 1 when `initialCards` is provided and the URL has no active filters; `staleTime: 30_000` when seeded, `10 * 60_000` otherwise; the server data is scoped to the no-filter query key so switching to a search automatically fetches fresh filtered results
- `hasServerData` ref, `isFirstMountRef`, `initialPageRef`, `loadedPages` state, and the restore loop are all removed; URL sync now watches `latestPage = data?.pageParams.at(-1)` — a derived number — so the effect only runs when the actual page depth changes
- added `CardPage = { cards: CardResume[]; hasMore: boolean }` to `src/lib/tcg.ts` and exported it; both components import the type from there; `SetCardsGrid` removes its local `CardResume` redefinition and imports from `@/lib/tcg` instead
- added a new iMessage exchange to `/thoughts/tcg` covering the `useInfiniteQuery` migration: what replaces `AbortController`, why the restore loop was dropped, and how the sentinel pattern changed
- updated README TCG section to reflect `useInfiniteQuery` as the pagination mechanism and remove the `AbortController` mention

## 2026-03-01 - version 0.3.17

- converted `EventsContent` from a manual `useState + useEffect + useRef(AbortController) + filterKey/loadedKey` derived loading pattern to `useQuery(queryKeys.calendar.eventsList({ startDate, endDate, cardName: debouncedCardName }))`; when any of the three backend filter params changes, the key changes and TanStack Query fires a fresh fetch automatically — no manual trigger, no AbortController wiring
- added `calendar.eventsList` to `queryKeys.ts` as a separate factory from `calendar.events`; the events list page takes `{ startDate, endDate, cardName }` (raw date strings plus debounced card name) while the calendar grid uses `{ start, end }` ISO timestamps; different shapes warrant separate keys so the two caches never collide
- the `queryFn` receives TanStack Query's abort `signal` from context and passes it to `fetch`; changing a filter cancels the previous in-flight request automatically on key change, replacing the manual `abortRef.current?.abort()` call
- `loading` is `eventsQuery.isLoading` — true only when there is no data for the current filter params and a fetch is in-flight; background refetches (focus, remount with `staleTime: 0`) happen silently without replacing the result list with a skeleton
- title filtering moved from inline `events.filter(...)` to a `useMemo` over `eventsQuery.data`; the memo re-runs only when the returned events or `debouncedTitle` change, not on every render; the `.sort(startDate desc)` is included in the memo so the array is stable until data or title changes
- error message rendered from `eventsQuery.error?.message` so the thrown error text from the `queryFn` reaches the user directly, with a fallback string for unexpected error shapes
- removed `useState(events)`, `useState(error)`, `useState(loadedKey)`, `useEffect`, `useRef`, and the `filterKey` derived string; imports drop `useEffect` and `useRef`, add `useMemo`, `useQuery`, and `queryKeys`

## 2026-03-01 - version 0.3.16

- converted `createEvent`, `updateEvent`, and `deleteEvent` in `useCalendarEvents` from manual `useCallback + setQueryData` handlers to three `useMutation` hooks with the full optimistic update pattern
- each mutation follows the same lifecycle: `onMutate` cancels all in-flight calendar event queries, snapshots the current cache entry for the visible range, and applies the change immediately to the cache so the grid responds before the server round-trip completes; `onError` restores the snapshot so a failed write leaves nothing broken; `onSettled` invalidates all calendar event queries via a `["calendar", "events"]` prefix match so every cached range syncs with the server regardless of which month is on screen
- the prefix invalidation covers multi-day events near month boundaries: deleting an event from the March view now also invalidates the April view's cache so stale data doesn't show up on next navigation
- `UseCalendarEventsReturn` gains `isCreating`, `isUpdating`, and `isDeleting` booleans derived from each mutation's `isPending` state; these replace the local `saving` and `deleting` booleans that `EventModal` was managing itself
- `EventModal` removes `const [saving, setSaving]` and `const [deleting, setDeleting]` state; it now accepts optional `isSaving` and `isDeleting` props which `CalendarContent` passes as `isCreating || isUpdating` and `isDeleting` from the hook; the three buttons (Cancel, Save/Create, Delete) read from props instead of local state; `setSaving(false)` in the catch block is gone because `isPending` resets automatically when a mutation settles
- `CalendarContent` passes `isSaving={calendarEvents.isCreating || calendarEvents.isUpdating}` and `isDeleting={calendarEvents.isDeleting}` to `EventModal`
- added exchange to `/thoughts/calendar` covering the switch to `useMutation` and what the optimistic pattern buys: automatic rollback on error, `isPending` driving button state, and prefix invalidation broadcasting to all cached ranges

## 2026-03-01 - version 0.3.15

- converted the read side of `useCalendarEvents` from a manual `useEffect + AbortController + useState(loadedRange)` pattern to `useQuery(queryKeys.calendar.events({ start, end }))`; the query key includes both `start` and `end` so navigating months automatically triggers a fresh fetch without a manual effect dependency
- the `queryFn` receives TanStack Query's own `signal` from context and passes it to `fetch`, replacing the manual `AbortController`; when the user navigates before a fetch completes, TanStack Query cancels the in-flight request automatically on key change
- `staleTime: 0` so every mount triggers a background check against the server; calendar events can be written from another tab or device at any time, and unlike static reference data (teams, league history) serving a stale cache silently would be incorrect
- `initialData: initialEvents` and `initialDataUpdatedAt: Date.now() - 29_000` feed SSR-seeded events into the query cache on first render so the calendar shows data immediately with no loading state; the 29-second age hint tells TanStack Query the data is almost stale and queues a background refetch after mount without blocking the first paint
- `loading` is `isLoading || isFetching` so the loading indicator covers both the initial fetch and background refreshes; `error` is derived from `isError` and `queryError.message`; `events` is `data ?? []`
- mutation handlers (`handleCreate`, `handleUpdate`, `handleDelete`) now write to the query cache via `queryClient.setQueryData` instead of calling `setEvents`; the effect is identical from the caller's perspective (changes appear immediately), but the data source is now the query cache rather than a parallel `useState`; the `useCallback` deps include `queryClient`, `start`, and `end` so each handler targets the currently visible month's cache key
- removed `useState(events)`, `useState(error)`, `useState(loadedRange)`, `useEffect`, and the derived `loading = loadedRange !== rangeKey` expression; the return signature (`events`, `loading`, `error`, `createEvent`, `updateEvent`, `deleteEvent`) is unchanged so `CalendarContent` needs no updates
- `fetchEvents` import removed since the queryFn now inlines the fetch directly to get access to the abort signal

## 2026-03-01 - version 0.3.14

- created `src/app/fantasy/nba/player/stats/types.ts` to co-locate all types for the Player Stats page; it re-exports `Team`, `Player`, `PlayerStats`, `SortKey`, and `PlayerRow` from `@/types/nba` so `StatsContent` has one local import source instead of reaching into the global types directory
- converted `StatsContent` teams fetch from a bare `useEffect + fetch + setState` to `useQuery(queryKeys.nba.teams(), staleTime: 5 * 60_000)`; the query function fetches, checks `res.ok`, and sorts the list alphabetically before returning, so the selector is always in the right order without extra state
- auto-selection of the first team uses a `useEffect` that watches `teamsQuery.data`; `onSuccess` was removed in TanStack Query v5 so this is the correct v5 pattern; the `selectedTeamId` dep prevents the effect from overwriting a user-selected team on re-renders
- converted players fetch to `useQuery(queryKeys.nba.players(selectedTeamId), enabled: !!selectedTeamId, staleTime: 5 * 60_000)`; when the team selector changes, the key changes and TanStack Query re-fetches automatically with no manual trigger
- converted per-player stats fetches from a `Promise.allSettled` batch loop with `AbortController + useCallback + useRef` to `useQueries`; all player queries fire in parallel instead of in batches of three, which is faster when the network and API can handle the concurrency; `useQueries` also handles cancellation and deduplication automatically
- `remaining` is now `statsQueries.filter(q => q.isPending).length` — a derived value from query state rather than a manually tracked counter; skeleton rows are shown for in-flight queries and disappear as each one resolves
- resolved rows are filtered from `players.map(...)` — only queries that are no longer `isPending` contribute to the rows array; pending players appear as skeleton rows instead of empty data cells; `q.isError` drives the per-row error state that shows the red row and opens the error modal on click
- retry wires to `teamsQuery.refetch()` or `playersQuery.refetch()` depending on which layer failed; per-row errors are retried implicitly by the query cache
- removed `AbortController`, `abortRef`, `useCallback`, `useEffect` for fetching, and five `useState` variables (`teams`, `rows`, `remaining`, `loading`, `error`)

## 2026-03-01 - version 0.3.13

- converted `FeatureHub`'s `/api/me` fetch from a manual `useState` + `useEffect` pattern to `useQuery({ queryKey: queryKeys.me(), staleTime: 5 * 60_000 })`; removes two state variables and the effect entirely; `isLoading` drives the skeleton bones in the header while the request is in-flight, same as before but without the boilerplate
- converted `LeagueContent` from five `useState` variables (`teams`, `members`, `leagueName`, `loading`, `error`) plus `useRef`, `useCallback`, and `useEffect` to a single `useQuery({ queryKey: queryKeys.nba.league(season), staleTime: 60 * 60_000 })`; the query function fetches and sorts teams in one place, returning `{ leagueName, teams, members }` as a single object; switching the season selector now automatically triggers a refetch because `season` is part of the query key; the retry button calls `leagueQuery.refetch()` instead of re-calling the old callback

## 2026-03-01 - version 0.3.12

- added `@tanstack/react-query` and `@tanstack/react-query-devtools` as the data fetching layer for the app; this is the foundation for converting every manual useEffect + fetch + AbortController + derived-loading-state pattern to proper query and mutation hooks over the next several steps
- created `src/app/providers.tsx`, a client component that wraps the app in `QueryClientProvider`; the `QueryClient` lives in `useState` so each server render gets a fresh instance while the browser keeps a stable singleton across navigations; `ReactQueryDevtools` mounts only when `NODE_ENV` is development so there's no bundle impact in production
- created `src/lib/queryKeys.ts` with typed key factory functions for every data domain in the app (me, calendar events, nba teams/players/stats/league, tcg cards, graphql pokemon); centralizing keys here means a `useQuery` call and its corresponding `invalidateQueries` call always use the same shape, change a key once and every reference stays in sync
- wired `Providers` into the root layout wrapping `ThemeProvider`, so `useQuery` and `useMutation` are available anywhere in the component tree

## 2026-03-01 - version 0.3.11

- added `/dev/skeletons` hub page as a dev-only preview tool (404s in production via `notFound()` guard): inline previews of all calendar skeletons (Month, Day, Week, Year), event skeletons (EventList, EventDetail), ThoughtsSkeleton, and FeatureHub header bones; plus linked sub-routes for the full-page skeletons that need their own page to render correctly, `/dev/skeletons/protected`, `/dev/skeletons/tcg-sets`, `/dev/skeletons/tcg-pocket`, `/dev/skeletons/tcg-card`, and `/dev/skeletons/tcg-set-detail`

## 2026-03-01 - version 0.3.10

- updated some skeletons to fully match actual components
- fixed `/protected` TTFB (was 2.1s) and FCP (was 3.0s): `page.tsx` was calling `auth0.getSession()` to pass user info to `FeatureHub`, which forced Next.js to treat the route as dynamic and spin up a cold serverless function on every visit; removed the session call from `page.tsx` so it's now a plain sync component — Next.js statically pre-renders it at build time and Vercel serves the HTML from CDN edge; TTFB drops from cold-start (~2.1s) to CDN-served static (~50ms)
- added `GET /api/me` — reads the Auth0 session cookie server-side and returns `{ name, email }`; same BFF pattern as the calendar routes so the token never reaches the browser; `FeatureHub` fetches this on mount and shows pulsing skeleton bones in the header while in-flight, replacing them with name and email once resolved; the cookie decrypt is fast (~5ms) so even including network round-trip, FCP is unaffected since the page HTML has already painted by then

## 2026-03-01 - version 0.3.9

- refactored stagger delay approach in `FeatureHub`: replaced the hardcoded `STAGGER_DELAYS` array with a single `STAGGER_MS = 75` constant; delay is now computed as `i * STAGGER_MS` and applied via an inline `transitionDelay` style instead of Tailwind delay classes — dynamic class names like `delay-[${ms}ms]` are stripped by Tailwind's scanner at build time, so inline styles are the correct approach; new cards and dev notes automatically get the right delay with no array to maintain
- fixed landing page sections appearing empty in Vercel production: the root cause was `script-src 'nonce-{nonce}' 'strict-dynamic'` in `proxy.ts` — the landing page became fully static (SSG) after moving the auth redirect to middleware in 0.3.5, so Vercel's edge middleware now applies the CSP to every CDN-cached response; Next.js inlines RSC payload scripts (`self.__next_f.push(...)`) directly into the HTML with no nonce attribute, and `'strict-dynamic'` ignores `'self'`, so all scripts were blocked and JS never ran; HeroSection still animated because its animation is a `@keyframes` CSS rule in a `<style>` tag — no JS needed
- fixed `connect-src` missing `https://vitals.vercel-insights.com` — `connect-src 'self'` was silently blocking Vercel Speed Insights from sending its beacons; added the domain explicitly so Speed Insights actually reports
- CSP approach changed from `'nonce-{nonce}' 'strict-dynamic'` to `'self' 'unsafe-inline'`: tried the "correct" fix of making `layout.tsx` async and reading the nonce from request headers to stamp it on the RSC inline scripts — it worked, but making the root layout async opts every page out of static generation (all routes become dynamic ƒ), which directly hurts TTFB and LCP; `'unsafe-inline'` is the standard Next.js CSP for apps with static pages, and the real XSS protection here is React's automatic JSX escaping — no `dangerouslySetInnerHTML` exists anywhere in the codebase, so user-generated calendar data flows through React's escaping pipeline and never reaches the DOM as raw HTML

## 2026-02-28 - version 0.3.8

- fixed build crash on `/tcg/pokemon/sets/[setId]`: `generateStaticParams` already had a try/catch so an SDK list failure returns `[]` and skips pre-rendering, but `generateMetadata` and the page component had bare `tcgdex.set.get()` calls with no error handling. A network timeout during static generation threw an unhandled exception that killed the build worker; both calls now use `.catch(() => null)` so a timeout produces a graceful 404 for that set instead of taking down the whole build

## 2026-02-28 - version 0.3.7

- ThoughtCard text no longer truncates, preview text wraps to new lines instead of getting cut off with an ellipsis
- cards in the same grid row stay equal height: `h-full` on the inner Link fills the grid item's height (CSS grid stretches all items in a row to the tallest by default via `align-items: stretch`); without it, the card background and border stopped at content height even when the grid item was taller

## 2026-02-28 - version 0.3.6

- FCP fix for `/calendar/events/[id]`: was fully client-side (useState + useEffect fetching event + cards after hydration -- blank page, then skeleton, then content); converted to async server component with Suspense using the same CalendarWithData pattern -- EventDetailWithData fetches both in parallel directly from the backend, EventDetailSkeleton streams in the HTML shell, real content on the first paint
- added `loading.tsx` for the `/calendar/events/[id]` route segment so navigating to an event shows the skeleton immediately during SSR
- fixed EventDetailSkeleton grid to match the real content: added `md:grid-cols-5` to the card grid (was `grid-cols-3 sm:grid-cols-4`, missing the wider breakpoint)
- added `loading: () => null` to the EventModal `next/dynamic` call -- without a loading prop, a missing chunk throws to the nearest Suspense boundary (root); explicit null keeps the modal quiet while the chunk downloads on first open
- `transition-all` → specific property lists across 7 files:
  - `FeaturesSection.tsx`: gradient overlay uses `opacity` + `transform` (scale) -- changed to `transition-[opacity,transform]`
  - `YearView.tsx`, `BrowseContent.tsx`, `sets/page.tsx`, `pocket/page.tsx` (×2), `SetCardsGrid.tsx`: all hover only `border-color` + `box-shadow` -- changed to `transition-[border-color,box-shadow]`
  - `EventModal.tsx`: color swatch buttons had `transition-all` on focus-visible outlines; removed the transition (focus indicators should appear instantly per WCAG)
- added `export const revalidate = 86400` to `/tcg/pokemon/page.tsx` -- card data is static, no reason to re-render the RSC per request
- added `export const revalidate = 3600` to `/graphql/page.tsx` -- Pokémon data changes infrequently; cached RSC serves repeat visits without re-hitting PokeAPI
- updated `/thoughts/calendar` with an exchange on the event detail SSR conversion

## 2026-02-28 - version 0.3.5

- TTFB fix on "/": landing page was calling `auth0.getSession()` solely to redirect logged-in users, which forced Next.js to treat the page as dynamic and re-render it on every request; moved the redirect to `proxy.ts` middleware (which already runs per-request) so the page component has no async work and Next.js can statically pre-render it at build time
- updated the TTFB improvement card in the vitals dashboard to mention the static landing page
- updated `/thoughts/vitals` with a new exchange on why the landing page TTFB was bad and how the middleware redirect fixed it

## 2026-02-28 - version 0.3.4

- INP fix: replaced `transition-all` in `Section.tsx`'s `reveal()` with `transition-[opacity,transform]` -- `transition-all` forces the browser to watch every CSS property for changes on every frame, even for an animation that only touches opacity and transform; scoping it to the two actual properties cuts per-frame work across every staggered card on the site
- INP fix: split entrance animation and hover transition onto separate elements in FeatureCard and ThoughtCard -- both previously lived on the same div, which caused the last `transition-property` rule to silently clobber the other; outer div now carries the entrance animation only, inner div carries the hover effect only
- INP fix: wrapped `setLoaded(true)` in `startTransition` inside FeatureHub -- setting loaded kicks off staggered re-renders across 7+ cards; marking it non-urgent lets React drain any queued input events before doing the paint
- INP fix: `VersionSelector` now wraps `router.push()` in `startTransition` for the same reason; the `<select>` goes visually disabled with reduced opacity while the transition is pending so the user gets feedback without a blocked interaction
- updated the INP improvement card in the vitals dashboard to describe what's actually in the codebase: specific transition properties + startTransition, not the old memo/callback note which described calendar optimizations
- updated `/thoughts/vitals` with a new exchange covering why `transition-all` is expensive and how `startTransition` defers non-urgent re-renders

## 2026-02-28 - version 0.3.3

- protected hub CLS fix: FeatureHub's feature card preview area now has a fixed height of 112px with overflow-hidden, matching the skeleton's preview bone exactly; VitalsPreview with 5 rows was taller than 112px and was causing a layout shift on every page load
- vitals chart CLS fix: VitalsChart now renders a matching 5-card skeleton grid on the server instead of returning null; unovis needs the DOM so it was always a client-only render, and the chart popping in after hydration was pushing the by-page table down
- protected hub stagger fix: STAGGER_DELAYS only had 7 entries for 8 thought cards; Styling Decisions (index 7) fell back to delay "" and fired at the same time as Bundle Analysis instead of last in the cascade; added delay-[525ms] to complete the sequence
- `CalendarSkeletons.tsx` code quality: moved GRID_COLS, GRID_CELLS, LAST_ROW_START, and the other view constants to module level instead of inlining them inside functions; added WEEK_DAY_COUNT and YEAR_MONTH_COUNT so magic numbers don't drift from the real views
- improved calendar page metadata description

## 2026-02-28 - version 0.3.2

- calendar CLS fix: day, week, and year views now each have a pixel-matched skeleton shown while the JS chunk downloads; DaySkeleton mirrors DayView's 44px row height and 4.5rem gutter, WeekSkeleton mirrors WeekView's 48px rows and 7-column header, YearSkeleton mirrors YearView's responsive grid of 12 mini month cards
- extracted all four skeletons into `src/app/calendar/CalendarSkeletons.tsx` -- MonthSkeleton (previously inlined in loading.tsx), DaySkeleton, WeekSkeleton, YearSkeleton; loading.tsx now just re-exports MonthSkeleton to keep things in one place
- each `next/dynamic` call for DayView, WeekView, and YearView in CalendarContent now passes a `loading` prop so there's no unsized layout jump on first switch
- updated the CLS improvement card in the vitals dashboard to accurately describe what's in the codebase now
- updated `/thoughts/calendar` write-up to mention the view-specific skeletons and the CLS fix

## 2026-02-28 - version 0.3.1

- `WebVitalsReporter` now includes `app_version` in every beacon -- read directly from `package.json` at build time via a static import, no env var needed; old rows default to `unknown` and still show under "All versions"
- version selector added to the vitals dashboard nav -- a `<select>` that pushes `?v=X.Y.Z` to the URL; selecting a version filters all aggregates to that version and above; defaults to the latest version on first load; "All versions" is always available
- version filtering is semver-aware -- uses `string_to_array(app_version, '.')::int[]` in Postgres so `0.10.0 > 0.9.0` sorts correctly; `unknown` rows are excluded from filtered views
- version trend charts added using unovis -- one sparkline per metric showing P75 across the last 5 versions, color-coded by Good/Poor thresholds; only shows when there are at least 2 versions of data
- new `GET /api/vitals/versions` and `GET /api/vitals/by-version` BFF routes -- both return empty gracefully if the backend endpoints are not deployed yet, so the selector and chart just stay hidden
- `VitalsPage` fetches versions, version trend data, and aggregates in parallel; selected version lives in the URL so filtered views are shareable
- extracted `METRIC_ORDER`, `METRIC_CONFIGS`, `MetricConfig`, `formatValue`, and `getRatingColor` into `src/lib/vitals.ts` -- was duplicated between `VitalsContent` and `VitalsChart`
- updated `/thoughts/vitals` write-up to cover version filtering and the trend chart

## 2026-02-27 - version 0.3.0

- calendar page now streams server-side data on first load -- `CalendarWithData` async server component fetches the current month's events directly from the backend at request time; `CalendarContent` is wrapped in a `Suspense` boundary so the skeleton arrives in the HTML shell and real data replaces it once the fetch resolves
- `loading.tsx` added to the calendar route segment -- 42-cell animate-pulse skeleton matching the month grid exactly (7 columns, 6 rows), prevents layout shift when the stream resolves
- `useCalendarEvents` hook now accepts an `initialEvents` prop; when provided it seeds state from server data and pre-marks the current range as loaded so no redundant client-side fetch fires on mount
- `CalendarContent` uses `next/dynamic` for DayView, WeekView, YearView, and EventModal -- these only load when the user actually needs them; CalendarGrid stays as a static import since it's the LCP element
- extracted `GRID_COLS`, `GRID_CELLS`, and `LAST_ROW_START` as named constants in `loading.tsx` so the skeleton dimensions are readable and won't drift from the real grid
- `proxy.ts` now calls `auth0.middleware()` only for `/auth/*` routes; all other routes use `auth0.getSession()` which reads the encrypted session cookie locally with no network round-trip -- removes TTFB overhead on every protected page load
- server component calls the backend directly instead of going through `/api/calendar/events` to avoid a loopback HTTP call to the same server
- updated `/thoughts/calendar` write-up with a section on the streaming SSR approach and lazy-loaded views

## 2026-02-27 - version 0.2.9

- added `src/app/icon.tsx`, a custom favicon using Next.js ImageResponse (dark background, white "P", served at /icon as PNG; falls back to existing favicon.ico in older browsers)
- added `src/app/opengraph-image.tsx` for shared OG image generated at build time; dark background with site name and feature list
- added `src/lib/site.ts` — SITE_URL and OG_IMAGE config pulled from NEXT_PUBLIC_SITE_URL with paulsumido.com as fallback; single place to update if the domain changes
- added Open Graph and Twitter card metadata to pages
- each page extracts TITLE and DESCRIPTION as module-level consts to avoid repeating the strings across title, openGraph, and twitter fields
- added fallback openGraph and twitter metadata to root layout.tsx so pages without their own get at least the og:image and siteName
- thoughts pages use `type: "article"`, feature pages use `type: "website"`

## 2026-02-27 - version 0.2.8

- added `/thoughts/bundle` write-up covering the bundle analyzer setup
- added "Bundle Analysis" thought card to the FeatureHub dev notes grid
- removed `Auth0Provider` from `src/app/layout.tsx` since `useUser` is never called anywhere in the codebase, so the provider was wrapping the entire app for no reason and pulling the full Auth0 client SDK (`jose`, `oauth4webapi`, `openid-client`, `swr`) into the browser bundle
- removed the `auth0.getSession()` call from the root layout that existed solely to feed the provider
- root layout is now a synchronous function instead of async — no await calls remain at this level
- Auth0 session access still works in protected routes via `auth0.getSession()` in their own server components and API routes
- added `@next/bundle-analyzer` as a dev dependency
- configured in `next.config.ts` to activate when `ANALYZE=true` — wraps the existing config so the analyzer is a no-op in normal builds
- added `npm run analyze` script (`ANALYZE=true next build --webpack`) — the `--webpack` flag is required because `@next/bundle-analyzer` does not work with Turbopack, which Next.js 16 uses by default
- some components were unecessarily client components, so converted them into server components

## 2026-02-26 - version 0.2.7

- removed `src/app/loading.tsx` (root-level hero skeleton) — it was a Suspense boundary that cascaded before every route-specific loading state, causing two completely different skeletons in sequence when navigating to thoughts pages
- restored `src/app/thoughts/loading.tsx` with ThoughtsSkeleton — now the only skeleton shown when navigating to any thoughts page
- routes without a `loading.tsx` (calendar, NBA stats, league history) use React's `startTransition` to keep the previous page visible during navigation, which is correct since those pages have no server-side async work in their page.tsx

## 2026-02-26 - version 0.2.6

- fixed double-skeleton flash when navigating from protected page to any thoughts page
- removed `next/dynamic` from all thoughts `page.tsx` files — App Router already code-splits client components per route, so `next/dynamic` was adding a second Suspense boundary (one server-side from the RSC stream, one client-side from the chunk download) causing two skeleton renders
- added `src/app/thoughts/loading.tsx` — shows `ThoughtsSkeleton` once during the RSC fetch, which is the correct place for this loading state
- updated protected `loading.tsx` skeleton to match the actual FeatureHub layout — replaced the stale iMessage thread-list skeleton with bones for the sticky header, feature card grid (7 cards), and dev-notes thought card grid (7 cards)

## 2026-02-26 - version 0.2.5

- added `VitalsSection` to the landing page after GraphQLSection
- mock dashboard preview shows five metric cards (LCP, FCP, INP, CLS, TTFB) and a mini by-page table with color-coded ratings
- added Web Vitals card to `FeaturesSection` grid
- updated FeaturesSection subtitle to mention real-user performance monitoring

## 2026-02-26 - version 0.2.4

- added "What I'm doing to improve these" section to `/protected/vitals` dashboard
- five cards (one per metric) each showing a short title and plain-English explanation of what is in the codebase to improve that score

## 2026-02-26 - version 0.2.3

- added `/protected/vitals` dashboard showing Core Web Vitals collected from users
- five metric cards at the top (LCP, FCP, INP, CLS, TTFB), each with the global P75 value, a rating badge, and the total sample count
- a by-page breakdown table below the cards, pages with fewer than 5 samples are excluded from the table to keep noise out
- `VitalsContent` formats timing metrics as seconds when >= 1000ms (`2.4s`) and as rounded milliseconds otherwise (`340ms`); CLS stays as a 3-decimal score (`0.042`)
- `src/types/vitals.ts` — shared TypeScript types for the vitals data shape (`MetricName`, `MetricSummary`, `PageVitals`, `VitalsResponse`)
- `page.tsx` fetches both backend endpoints in parallel with `Promise.all` and `cache: "no-store"` so the numbers are always fresh; falls back gracefully to empty state if the backend is down
- vitals card added to the feature hub with a `VitalsPreview` mini-preview showing all five metrics as compact rows with colored dots and a progress bar
- feature hub heading count now derives from `FEATURES.length` so it won't go stale when features are added

## 2026-02-26 - version 0.2.2

- `WebVitalsReporter` client component in `src/components/` — registers all five Core Web Vital collectors (LCP, CLS, FCP, INP, TTFB) once on mount and beacons each one to `/api/vitals` when they fire
- uses `navigator.sendBeacon` with a JSON `Blob` so reports make it through even when the user closes the tab mid-navigation; falls back to `fetch` with `keepalive: true` for browsers that don't support sendBeacon
- a pathname ref keeps the reported page accurate across SPA navigations without re-registering observers on every route change, the ref updates on each navigation, the observers read from it when they fire
- `<WebVitalsReporter />` added to root layout alongside `<SpeedInsights />`, both after the app tree so neither competes with first paint

## 2026-02-26 - version 0.2.1

- added `src/app/api/vitals/route.ts` for web vitals ingestion and dashboard reads
- `POST /api/vitals` is open (no session check) — validates metric name against a whitelist and required fields before forwarding to the Express backend; same shape as the backend's own validation so bad payloads fail fast at the edge
- `GET /api/vitals` fetches `/api/vitals/summary` and `/api/vitals/by-page` from the Express backend in parallel with `Promise.all`; attaches the Auth0 access token server-side so the token never reaches the browser (same BFF pattern as the calendar routes)
- returns `{ summary, byPage }` merged into a single response so the dashboard page only needs one fetch

## 2026-02-26 - version 0.2.0

- added Vercel Speed Insights to the root layout with Core Web Vitals (LCP, CLS, FCP, INP, TTFB) now flow into the Vercel dashboard
- `<SpeedInsights />` renders after the app tree so it never blocks first paint; Vercel injects the beacon script asynchronously
-

## 2026-02-26 - version 0.1.19

- added `error.tsx` route-segment error boundaries to `graphql`, `tcg/pokemon`, `calendar`, and `fantasy` so errors don't crash pages
- shared `RouteError` component with errot message, and a "Try again" button wired to Next.js's `reset()` function
- `reset()` re-renders just the failing route segment without a full page reload

## 2026-02-26 - version 0.1.18

- `ThoughtsSkeleton` widths for messages were collapsing, so changed up the width from percentage to actual widths

## 2026-02-26 - version 0.1.17

- added `next/dynamic` lazy loading to all five thoughts pages (styling, tcg, graphql, calendar, search-bar) — each content component now ships in its own JS chunk instead of being bundled with the page
- `ThoughtsSkeleton` component in `src/components/` — replicates the iMessage phone container, sticky top bar, and a mix of sent/received shimmer bubbles; shown as the `loading` fallback while the chunk downloads on SPA navigation
- the skeleton uses the same CSS module classes as the real pages so bubble shapes, border-radius curves, and layout stay identical to the real content; the typing indicator animation plays from the start
- `StylingContent` is the biggest winner since it imports `Button`, `Modal`, and `Input` — those primitives no longer land in any other page's initial bundle
- `SearchBarContent` also earns a separate chunk since it pulls in `SearchDemo` which includes the full client-side threading logic

## 2026-02-26 - version 0.1.16

- replaced the iMessage thread-list protected page with a full feature showcase hub
- sticky header with site name, user info, logout, and theme toggle — replaces the old top bar
- six feature cards in a responsive 1/2/3-column grid, each with a dark mini-preview mockup and staggered entrance animations on page load (75ms cascade)
- mini-previews are static mockups of the real feature UI: NBA stats table, league standings rows, TCG card grid, Pocket expansion list, calendar month grid, and GraphQL Pokédex rows
- "Open" link per card goes to the feature; "About" link (where it exists) goes to the write-up thoughts page
- dev-notes section below the feature grid shows compact link cards for all six thoughts pages, scroll-triggered with the same reveal animation
- entrance animations reuse the `reveal()` helper and `useInView` hook from the landing page so the pattern is consistent
- `FeatureHub.tsx` is the new client component — `page.tsx` is now three lines that fetch the Auth0 session and hand off user info
- `ThreadList.tsx` and `protected.module.css` superseded; `types/protected.ts` updated with `FeatureItem` and `ThoughtItem` types

## 2026-02-26 - version 0.1.15

- `React.memo` on `CalendarGrid`, `DayView`, `WeekView`, `YearView`, and `EventChip` — these were re-rendering on every CalendarContent state change (modal open/close, etc.) even when their props hadn't changed
- `MiniMonth` inside `YearView` also wrapped in `memo` since there are 12 on screen at once
- `useCallback` on `openCreateModal`, `openEditModal`, and `handleMonthClick` in `CalendarContent` — without stable callback references, memo on the view components was effectively useless since the props changed identity on every render
- `visibleEvents` memoized in `CalendarContent` from `calendarEvents.events` so the views see a stable array reference rather than depending on the hook's object wrapper being stable
- `useMemo` on `layoutDayEvents` in `DayView` (now `timedLayout`) — the overlap computation only reruns when `dayTimedEvents` actually changes, not on every render
- `useMemo` on `layoutDayEvents` for all 7 columns in `WeekView` (now `timedLayouts`) — computed once per events/navigation change instead of inline in the render loop on every paint
- `weekStart` and `weekDays` memoized in `WeekView` so downstream useMemos have stable deps; `allDaySpanned` also memoized

## 2026-02-26 - version 0.1.14

- added `Cache-Control` headers to all API proxy routes so the CDN (and browser) know what they're allowed to hold onto
- TCG card, set, sets, and series routes: `public, s-maxage=3600, stale-while-revalidate=86400` — data is stable for hours; CDN serves the cached response and revalidates in the background so the page never blocks on a revalidation
- GraphQL proxy: `private, max-age=60` — results vary by query body so CDN sharing would be wrong; `private` keeps it browser-only, `max-age=60` lets the browser reuse the same query result for a minute before hitting the proxy again
- NBA teams/players/stats routes: `public, s-maxage=300` — data updates at most daily; 5-minute CDN window keeps NBA API rate limits comfortable
- NBA league history route: `public, s-maxage=86400` — historical season data is immutable once the season ends, so a full day of CDN cache is fine
- calendar routes left untouched — auth-scoped, user-specific, should never be shared or held by a CDN
- error responses (4xx/5xx) never receive a `Cache-Control` header so a transient failure can't poison the CDN

## 2026-02-26 - version 0.1.13

- added ISR (`export const revalidate = 86400`) to the TCG card detail, set detail, sets list, and pocket pages — each page rebuilds in the background at most once a day so visitors always hit a cached static response
- `generateStaticParams` on the set detail page pre-renders the 10 most recent sets at build time (`STATIC_PRERENDER_COUNT = 10`) — newest sets get a warm static page right after each deploy since those are the most-visited after a release; TCGdex returns sets oldest-first so we take `.slice(-10)`; gracefully returns `[]` if the SDK is down at build time

## 2026-02-25 - version 0.1.12

- streaming SSR for GraphQL Pokédex and TCG browse — page 1 is now fetched server-side so the grid renders on first paint instead of after a client-side effect
- `fetchPokemonDirect` added to `lib/graphql.ts` — calls PokeAPI directly from the server (no proxy needed) with `next: { revalidate: 3600 }` so repeated renders hit Next.js's fetch cache instead of PokeAPI every time
- `graphql/page.tsx` introduces `PokemonWithData` async server component + `GraphQLSkeleton` — Suspense boundary streams the skeleton immediately while the server fetch resolves
- `GraphQLContent` accepts an `initialData` prop; pre-seeds `pokemon`, `total`, and `loadedKey` state from it and skips the initial `useEffect` fetch via a `hasServerData` ref
- `tcg/pokemon/page.tsx` follows the same pattern: `BrowseWithData` fetches page 1 via the TCGdex SDK directly, `BrowseSkeleton` shows the filter bar + card grid placeholders during the stream
- `BrowseContent` accepts `initialCards`; skips page-1 fetch when server data exists and URL has no active filters; if `?page=N` is in the URL it still loads pages 2–N to restore scroll position
- protected page header and footer are now sticky — changed `min-height: 100dvh` to `height: 100dvh` on `main` and added `overflow-y: auto; min-height: 0` to `.threadList` so only the thread list scrolls
- both pages fall back gracefully when the upstream is unavailable at server time — the client components handle it the same way they always did

- added GraphQL Pokédex at `/graphql` — search and filter
- `/api/graphql` proxy route forwards POST bodies to the upstream endpoint, keeping the URL server-side and `connect-src` locked to same-origin
- `src/types/graphql.ts` — PokeAPI response shapes (`Pokemon`, `PokemonListResult`, `GraphQLResponse`), `POKEMON_TYPES` const, `PAGE_SIZE`
- `src/lib/graphql.ts` — query strings (`LIST_QUERY`, `LIST_BY_TYPE_QUERY`), `buildPokemonQuery`, `fetchPokemon`, sprite/name/stat helpers, `POKEMON_TYPE_COLORS`
- live "Show query" panel in the browser: collapses/expands to show the current GraphQL query + variables, updates as you search or switch type
- loading state is derived (`loadedKey !== filterKey`) same pattern as the calendar and TCG browser — no extra setState in the effect body
- `raw.githubusercontent.com` added to `img-src` CSP for PokeAPI sprites
- `/api/` paths skip the auth redirect in `proxy.ts` — API route handlers manage their own auth where needed
- added `/thoughts/graphql` write-up: why GraphQL over REST, why plain fetch over Apollo, how Hasura auto-generates the schema, the proxy pattern, query variables vs interpolation
- two new threads added to the protected page: GraphQL Pokédex and GraphQL thoughts
- GraphQL Pokédex section added to the landing page (indigo gradient, mock browser UI)
- Calendar and GraphQL cards added to FeaturesSection; grid changed to `sm:grid-cols-2 md:grid-cols-3` to accommodate 6 features

## 2026-02-24 - version 0.1.11

- updated event modal styling
- end-before-start inline warning shows under the date row when end < start
- card search results now show an explicit "Add" button per row instead of click-anywhere, and display a spinner while the fetch is in-flight instead of plain "Searching…" text
- quantity field replaced with a +/− stepper
- added placeholder for card search so user's know what to do
- added Calendar feature to landing page

## 2026-02-24 - version 0.1.10

- added `Tooltip` UI primitive — renders at a fixed screen position so it escapes `overflow:hidden` containers
- time-grid event blocks in DayView and WeekView get a `min-w-[40px]` floor so still visible if too many
- time-grid event blocks (`block` variant) go solid on hover — translucent stripe at rest so the grid stays readable, full event color + white text on mouse-over; 150ms ease transition on background and text color
- fixed overlapping timed events in day and week views, side-by-side instead
- added `layoutDayEvents` to `lib/calendar.ts`: assign each event a column index, then computes the total concurrent columns for its overlap group so each event gets exactly `1/N` of the available width
- removed now-unnecessary `parseISO` import from DayView (event geometry is fully computed in the lib)
- fixed multi-day event display across all calendar views — events now show on every day they cover, not just their start day
- added `spanningEventsForDay` and `singleDayTimedEventsForDay` helpers to `lib/calendar.ts`
- updated `eventsForDay` and `allDayEventsForDay` in the lib to use overlap checks (`startOffset <= 0 && endOffset >= 0`) fixing the year view event dots and month grid too
- multi-day timed events now go in the all-day row in both day and week view
- timed events in day and week view are now absolutely positioned blocks that span their actual duration
- month view: multi-day events appear on each day they cover; continuation days get a flat bar style (no left border stripe) so you can visually tell the event started on an earlier day
- added `EventChip` `continuation` and `block` props — `continuation` for multi-day overflow days in the month grid, `block` for height-filling time-grid use
- extracted `VISIBLE_CHIPS`, `GUTTER_WIDTH`, and `isSpanning` as named constants/helpers in CalendarGrid and DayView/WeekView
- moved `singleDayTimedEventsForDay` out of WeekView into the lib so DayView could reuse it without copy-pasting

## 2026-02-23 - version 0.1.9

- added a calendar about page at `/calendar/about` — same iMessage write-up format as the other thoughts pages, covers why date-fns over moment, the BFF auth pattern, junction table vs JSON column, timezone handling, what I'd still improve
- "About" link added to the calendar header next to Events
- persist read threads and display according to if read or not

- added an events list page at `/calendar/events` — searchable and filterable
- event detail page at `/calendar/events/[id]` — shows event info and a card grid
- "Events" link added to the calendar header next to the view switcher
- added `fetchEvent` and `searchEvents` to `lib/calendar.ts`; `EventSearchFilters` type lives in `types/calendar.ts`

## 2026-02-23 - version 0.1.8

- functionality to attach Pokémon cards to calendar events (can track what you're bringing or targeting to event?)
- new `event_cards` table in the DB, card search in the event modal with debounced input reusing the our browse endpoint
- cards are staged locally while editing and only written to the backend on save — keeps it from making a bunch of requests while you're still picking cards
- extracted `useDebounce` to its own hook and `CardResume` type to `lib/tcg.ts` since both the TCG browser and the card search needed them

## 2026-02-23

- connect calendar to backend
- created API routes (`/api/calendar/events`, `/api/calendar/events/[id]`) that proxy to the Express backend with Auth0 access tokens attached server-side — token doesn't touch browser
- added `fetchEvents`, `createEvent`, `updateEvent`, `deleteEvent` client functions in `src/lib/calendar.ts`
- new `useCalendarEvents` hook (`src/hooks/useCalendarEvents.ts`) — fetches events for the current date window, re-fetches on navigation, keeps local state in sync after mutations; `loading` is derived from whether the current range has been resolved so no setState fires synchronously in the effect body
- `CalendarContent` replaces local `useState` array with the hook; date window is computed from `currentDate + view` (month view covers the full grid including overflow days)
- `EventModal` `onSave`/`onDelete` are now async — buttons disable and show "Saving…"/"Deleting…" while in flight, inline error shown on failure
- fixed timezone offset bug — `datetime-local` inputs produce naive strings (no TZ); now wrapped with `formatISO(parseISO(...))` before sending so Postgres stores the correct UTC moment and events land in the right day box on read back
- Auth0 custom API registered so the SDK issues RS256 JWTs instead of opaque/JWE tokens that `express-oauth2-jwt-bearer` can't verify
- `AUTH0_AUDIENCE` added to frontend `.env.local` and `authorizationParameters.audience` set in `Auth0Client` so the token carries the right audience claim
- added `toCalendarEvent` row mapper in `db.js` so all calendar queries return camelCase (`startDate`, `endDate`, `allDay`) instead of raw Postgres snake_case

## 2026-02-23

- added `/calendar` page with different views, and with navigation
- installed `date-fns` for all date math replacing Moment.js which i used to use for rojects since it's lighter
- clicking cells or events (chip) opens modal to create or edit
- new `Calendar Event`
- new chip, iconButton, textArea primatives

## 2026-02-22

- added metadata across all pages — root layout title/description, static exports for TCG browse/sets/pocket pages, `generateMetadata` for set detail and card detail pages using SDK-fetched name

## 2026-02-22

- `AbortController` on fantasy NBA fetches — `LeagueContent` aborts on season switch, `StatsContent` aborts on team switch including mid-batch with loop exit guard on `signal.aborted`

## 2026-02-22

- `AbortController` on all card fetches — each new fetch aborts the previous in-flight request, preventing stale responses from overwriting newer data on rapid filter changes
- `hasMore` now uses `>= PER_PAGE` instead of `===` for defensive API compatibility
- `Number.isNaN` guard on `initialPageRef` to handle malformed `?page=` params

## 2026-02-22

- refactored infinite scroll ref pattern — replaced multiple state mirrors with a single event handler ref (`onScrollRef`) updated every render; observer always calls a fresh closure, page number is plain state

## 2026-02-22

- page number synced to URL as user scrolls (`?page=N`) on browse and set detail pages — back navigation and shared URLs restore scroll state by sequentially fetching pages 1–N on mount
- `Suspense` boundary added around `SetCardsGrid` to support `useSearchParams`
- skeleton cards while inside the grid during infinite scroll
- update the landing page with the tcg feature

## 2026-02-22

- added Pokemon TCG browser — browse/search cards with debounced search, deduplication, and filter, grouped by series, per-set card grids, and a card info page
- added specific page for PTCG Pocket
- created Next.js API route TCG proxies
- added `toPlain()` helper in `src/lib/tcg.ts` to strip circular `sdk`/`tcgdex` back-references from SDK model instances before JSON serialisation
- all card queries sort by `localId ASC` when calling API
- infinite scroll using `IntersectionObserver` — sentinel div at bottom of list triggers next page fetch when scrolled into view; `cardsLengthRef` prevents unintentonal fires during initial load
- URL filters on browse page so it's synced and doesn't reset scroll and are shareable by url
- `Suspense` boundary around `BrowseContent` in `page.tsx` as required by Next.js App Router for `useSearchParams()`
- updated CSP `img-src` in `proxy.ts` to allow `https://assets.tcgdex.net`; added `loading="lazy"` to all card and set images
- added `/thoughts/tcg` page covering the new pages

## 2026-02-18

- Created League History page for fantasy league that shows the teams, their record, players, and rank

## 2026-02-18

- Main page updated to shows previews of functionality and to use the design tokens so it respons to theme toggle
- removed some uneccessary threads since they basically do nothing
- update logout Auth0 strategy to remove confirmation before logout

## 2026-02-18

- made the search bar on the protected page functional — extracted `ThreadList` client component from the server page to keep auth server-side while enabling client-side filtering by name, href, and preview
- added `/thoughts/search-bar` page explaining the server/client split, filtering approach, trade-offs, with a live search demo
- aligned NBA stats page header to match the thoughts pages (two-line title, same chevron, 480px container)

## 2026-02-18

- added NBA Player Stats page at `/fantasy/nba/player/stats` — select a team, view player stats (PTS, REB, AST, STL, BLK), sortable columns, progressive batch loading with skeleton rows
- created Next.js API route proxies (`/api/nba/teams`, `/api/nba/players/[teamId]`, `/api/nba/stats/[playerId]`) to forward requests to the backend while keeping `connect-src 'self'` CSP intact
- updated `proxy.ts` to treat `/api/` paths as public so API routes skip the auth redirect
- added error handling per player row — failed stat fetches show an error row; clicking it opens a modal explaining NBA API rate limits and caching
- added "NBA Stats" thread to the protected page thread list
- stats page uses Tailwind utility classes (no CSS module), design tokens via `@theme` bridge, dark mode support, existing UI components (Button, Modal, ThemeToggle)

## 2026-02-17

- redirect to the protected page from the main page if logged in
- update style of protected page to match thoughts of design page (IOS messaging list)

## 2026-02-17

- added design system with design tokens (colors, spacing, typography, shadows, radii, z-index, transitions) in `src/styles/tokens.css`
- installed tailwind v4 on top of CSS — `@theme` block bridges tokens into tailwind utilities so both systems share the same values
- fixed global resets (`* { padding: 0 }`) overriding tailwind utilities by wrapping them in `@layer base`
- added ThemeProvider using `useSyncExternalStore` for localStorage + matchMedia subscriptions — defaults to OS preference, allows manual override, persists choice
- added ThemeToggle component
- created accessible UI primitives: Button (4 variants, 3 sizes, loading state), Input (label association, error/helper text, aria-describedby), Modal (portal, focus trap, escape/backdrop dismiss, scroll lock, focus restoration)
- added `/thoughts/styling` page explaining the styling decisions, trade-offs, and live component demos

## 2026-02-10

- added CSP headers in proxy.ts with per-request nonces for inline scripts, locked everything else down to same-origin
- layout.tsx reads the nonce from request headers so we can tag scripts with it
- set up postcss with autoprefixer
- styled protected page, use page.module.css as well as a specific module css for it
- created reusable components

## 2026-02-10

- added auth0 login/logout to the homepage using `@auth0/nextjs-auth0`
- created `src/lib/auth0.ts` for the auth0 client and `src/proxy.ts` to handle the auth routes
- main layout.tsx to use Auth0Provider and page.tsx and show login/logout depending on if you're signed in
- added route protection in proxy.ts so you get redirected to login if you try to hit any page besides the homepage without being logged in
- created some reusable components for main page and protected page
