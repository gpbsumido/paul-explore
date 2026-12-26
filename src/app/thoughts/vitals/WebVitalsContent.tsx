import ThoughtLayout from "@/app/thoughts/ThoughtLayout";
import {
  Update,
  UpdateTimeline,
  WhatsNext,
} from "@/app/thoughts/_shared/ThoughtUpdates";
import styles from "@/app/thoughts/_shared/chat.module.css";
import { ChatThread, Timestamp, Sent, Received } from "@/lib/threads";

const code =
  "rounded bg-surface px-1 py-0.5 font-mono text-[13px] text-foreground";

export default function WebVitalsContent() {
  return (
    <ThoughtLayout
      breadcrumb="Web Vitals"
      title="Web Vitals"
      intro={
        <>
          A self-hosted vitals pipeline that collects real-user data from every
          page and aggregates it into P75 scores — built because owning the data
          matters more than reading a third-party dashboard.
        </>
      }
      chat={
        <ChatThread>
          <Timestamp>Today 9:00 AM</Timestamp>

          <Received pos="first">what&apos;s the web vitals dashboard</Received>
          <Received pos="last">is that like Lighthouse?</Received>

          <Sent pos="first">
            sort of, but opposite — Lighthouse runs in a controlled lab
            environment on a simulated device. the dashboard shows data from
            real users on real connections
          </Sent>
          <Sent pos="middle">
            there&apos;s a collector running on every page that reports the five
            Core Web Vitals back to my Postgres DB whenever someone visits. the
            dashboard at <code>/vitals</code> aggregates that into P75 scores
            per metric and per page
          </Sent>
          <Sent pos="last">
            so if somebody loads the calendar on a slow 4G connection in another
            country, that shows up in the numbers. Lighthouse wouldn&apos;t
            catch that
          </Sent>

          <Timestamp>9:03 AM</Timestamp>

          <Received>what are the five metrics</Received>

          <Sent pos="first">
            LCP — Largest Contentful Paint. how long until the biggest element
            on the page is visible. good is under 2.5s. this is the main
            perceived load speed metric
          </Sent>
          <Sent pos="middle">
            FCP — First Contentful Paint. time until any content shows up at
            all. good is under 1.8s
          </Sent>
          <Sent pos="middle">
            INP — Interaction to Next Paint. measures how quickly the page
            responds to clicks, taps, and key presses. replaced FID in 2024 as
            the official interactivity metric. good is under 200ms
          </Sent>
          <Sent pos="middle">
            CLS — Cumulative Layout Shift. a score for how much content jumps
            around while the page loads. score of 0 is perfect, under 0.1 is
            good. the one that makes you click the wrong button because the page
            shifted
          </Sent>
          <Sent pos="last">
            TTFB — Time to First Byte. how long the browser waits for the server
            to start sending a response. good is under 800ms. a high TTFB
            usually means something slow is happening server-side before any
            HTML arrives
          </Sent>

          <Timestamp>9:11 AM</Timestamp>

          <Received pos="first">
            wait, Vercel already has Speed Insights
          </Received>
          <Received pos="last">why build your own?</Received>

          <Sent pos="first">
            a few reasons. Vercel Speed Insights is still in the app — it feeds
            into their dashboard and that&apos;s useful. but the data lives
            there, in their UI, not mine
          </Sent>
          <Sent pos="middle">
            if I want to display vitals inside the app itself — like on the
            protected hub — I need to own the data. self-hosted means I can
            query it any way I want
          </Sent>
          <Sent pos="last">
            and honestly, building the pipeline is the more interesting part.
            knowing what sendBeacon does and why, how to store and aggregate
            percentile data in Postgres, how to wire a collection client to a
            backend — that&apos;s the stuff that&apos;s worth knowing as a
            developer
          </Sent>

          <Received>how does the pipeline actually work</Received>

          <Sent pos="first">
            the <code>web-vitals</code> npm package is the same one Vercel uses
            under the hood. it hooks into browser APIs to detect each metric at
            the right time and fires a callback with the name, value, and a
            rating
          </Sent>
          <Sent pos="middle">
            <code>WebVitalsReporter</code> is a client component in the root
            layout. it registers all five collectors once on mount and sends
            each metric to <code>/api/vitals</code> when it fires. that&apos;s a
            Next.js route that validates the shape and forwards it to the
            Express backend
          </Sent>
          <Sent pos="last">
            the backend inserts one row per metric event into a{" "}
            <code>web_vitals</code> Postgres table. no fancy streaming or queues
            — at portfolio traffic levels a straight insert is fine
          </Sent>

          <div className={styles.codeBubble}>
            {`web-vitals
  → WebVitalsReporter (root layout)
  → POST /api/vitals (Next.js proxy)
  → POST /api/vitals (Express)
  → INSERT INTO web_vitals`}
          </div>

          <Timestamp>9:19 AM</Timestamp>

          <Received>why sendBeacon instead of a regular fetch</Received>

          <Sent pos="first">
            reliability. a regular fetch can get cancelled mid-flight when the
            browser tears down the page — navigation, tab close, reload. the
            request just disappears
          </Sent>
          <Sent pos="middle">
            <code>navigator.sendBeacon</code> queues the request at the browser
            level and guarantees it goes out even after the page is gone. it was
            designed specifically for analytics and metrics use cases
          </Sent>
          <Sent pos="last">
            the one catch: sendBeacon sends as <code>text/plain</code> by
            default, which the Express JSON parser won&apos;t read. you need to
            wrap the body in a <code>Blob</code> with an explicit{" "}
            <code>application/json</code> content type — otherwise the payload
            arrives as an unparsed string
          </Sent>

          <div className={styles.codeBubble}>
            {`// Blob forces application/json content-type
// so Express's json() middleware can parse it
navigator.sendBeacon(
  "/api/vitals",
  new Blob([JSON.stringify(payload)], {
    type: "application/json",
  })
);`}
          </div>

          <Timestamp>9:27 AM</Timestamp>

          <Received>when do the individual metrics actually fire</Received>

          <Sent pos="first">
            LCP and FCP fire shortly after the page loads — once the browser has
            painted the relevant content. LCP waits until the element is stable
            (no more candidates) or the user interacts, whichever comes first
          </Sent>
          <Sent pos="middle">
            TTFB fires almost immediately — as soon as the first byte of the
            response arrives
          </Sent>
          <Sent pos="middle">
            INP and CLS are different — they accumulate over the whole page
            session and fire when the page is hidden (tab switch, navigation,
            close). INP reports the worst single interaction, CLS reports the
            total shift score
          </Sent>
          <Sent pos="last">
            this is why sendBeacon matters. if a user clicks a link and
            immediately navigates away, INP and CLS haven&apos;t fired yet —
            they fire on the page hide event, which is exactly when a regular
            fetch would get killed
          </Sent>

          <Timestamp>9:35 AM</Timestamp>

          <Received>why P75 and not the average</Received>

          <Sent pos="first">
            averages hide the tail. if 90% of page loads take 1.2s and 10% take
            8s, the average might look fine at 1.9s. but that 10% of users had a
            bad time
          </Sent>
          <Sent pos="middle">
            P75 means 75% of your users had a load time at or below that number.
            it&apos;s sensitive enough to catch real problems without being
            dominated by a single extreme outlier
          </Sent>
          <Sent pos="last">
            Google uses P75 for the official CWV thresholds in search ranking —
            so it&apos;s also the right metric to optimize against if you care
            about SEO
          </Sent>

          <Received>
            what&apos;s the 5-sample minimum in the by-page table
          </Received>

          <Sent pos="first">
            noise control. if I visit the calendar once, that&apos;s one LCP
            sample. it gets shown as the P75 for the calendar, which is
            technically accurate but completely meaningless — one data point
            isn&apos;t a distribution
          </Sent>
          <Sent pos="last">
            5 samples is a low bar but it&apos;s enough to filter out
            single-visit artifacts. with real traffic you&apos;d want more —
            50+, 100+ — but for a portfolio site 5 is a reasonable start
          </Sent>

          <Timestamp>9:43 AM</Timestamp>

          <Received>how does the dashboard read the data</Received>

          <Sent pos="first">
            same BFF pattern as the calendar. <code>page.tsx</code> is a server
            component — it calls <code>auth0.getAccessToken()</code> to get a
            JWT, then fetches <code>/api/vitals/summary</code> and{" "}
            <code>/api/vitals/by-page</code> from the Express backend in
            parallel with <code>Promise.all</code>
          </Sent>
          <Sent pos="middle">
            the token never touches the browser. the backend verifies it with
            the same <code>checkJwt</code> middleware as every other protected
            route
          </Sent>
          <Sent pos="last">
            the summary and by-page fetches use{" "}
            <code>next: {`{ revalidate: 60 }`}</code> instead of{" "}
            <code>no-store</code>. aggregate vitals data doesn&apos;t change on
            every request, it changes when new rows come in. 60 seconds is fresh
            enough and saves a backend round trip for anyone who refreshes
            within the same minute. versions and by-version stay as{" "}
            <code>no-store</code> since those need to reflect a freshly deployed
            version immediately
          </Sent>

          <div className={styles.codeBubble}>
            {`// summary and by-page cached for 60s each
const [summaryRes, byPageRes] = await Promise.all([
  fetch(\`\${API_URL}/api/vitals/summary\`, {
    headers,
    next: { revalidate: 60 },
  }),
  fetch(\`\${API_URL}/api/vitals/by-page\`, {
    headers,
    next: { revalidate: 60 },
  }),
]);`}
          </div>

          <Timestamp>9:51 AM</Timestamp>

          <Received>what would you improve</Received>

          <Sent pos="first">
            version filtering is in now — each beacon includes the{" "}
            <code>app_version</code> from <code>package.json</code>, baked into
            the bundle at build time. the dashboard nav has a dropdown that
            filters all aggregates to &quot;from version X onwards&quot; so you
            can see whether a specific deploy actually moved the numbers
          </Sent>
          <Sent pos="middle">
            there&apos;s also a trend chart now using unovis — one sparkline per
            metric showing P75 across the last 5 versions. line color follows
            the Good/Poor thresholds so you can tell at a glance if things are
            going the right direction
          </Sent>
          <Sent pos="last">
            still want: device and connection breakdown (the{" "}
            <code>web-vitals</code> package gives <code>navigationType</code>{" "}
            but not device category or effective connection type — you&apos;d
            need the Network Information API for that), and alert thresholds so
            a bad P75 actually notifies you instead of waiting for someone to
            open the dashboard
          </Sent>

          <Received>what does building this show as a dev</Received>

          <Sent pos="first">
            that I think about how code performs in the field, not just in a dev
            environment. Lighthouse scores are a starting point, not the answer.
            real users on real devices with real network conditions are the
            answer
          </Sent>
          <Sent pos="middle">
            and that I can instrument a full observability pipeline —
            collection, transport, storage, aggregation, display — without
            reaching for a third-party service for every piece. each part of
            this is standard browser and backend technology wired together
          </Sent>
          <Sent pos="last">
            the data pipeline here is the same shape as any event analytics
            system. knowing how to build it for web vitals means you can adapt
            it for custom business events, error tracking, or feature usage
            metrics with minimal changes
          </Sent>

          <Received>that tracks</Received>

          <Sent>
            yeah — and selfishly it&apos;s useful for the site itself. I can
            actually see whether the ISR caching, streaming SSR, and
            next/dynamic lazy loading are making a measurable difference to real
            users, not just green numbers on a report. the version filter makes
            that concrete: pick the version where streaming SSR shipped and see
            if LCP dropped
          </Sent>

          <Timestamp>10:05 AM</Timestamp>

          <Received>
            you mentioned INP is under 200ms. how do you keep that low
          </Received>

          <Sent pos="first">
            two things. the obvious one: don&apos;t do expensive work on
            interaction. but the subtler one is CSS —{" "}
            <code>transition-all</code> tells the browser to watch every CSS
            property for changes on every animation frame. even if only opacity
            changes, the browser still has to check border, padding, font-size,
            everything, every frame
          </Sent>
          <Sent pos="middle">
            I replaced all <code>transition-all</code> with explicit property
            lists. entrance animations use{" "}
            <code>transition-[opacity,transform]</code>, hover effects use{" "}
            <code>transition-[border-color,box-shadow]</code>. the browser only
            watches what actually changes, which cuts the work per frame
            significantly on a page with 15+ animated cards
          </Sent>
          <Sent pos="last">
            the other fix is <code>startTransition</code>. when the hub page
            mounts, setting the &quot;loaded&quot; flag kicks off staggered
            animations across 7 feature cards. wrapping that state update in{" "}
            <code>startTransition</code> marks it as non-urgent — React
            processes any pending input events first before repainting all those
            cards. same pattern in the version selector:{" "}
            <code>router.push()</code> in a transition so selecting a different
            version doesn&apos;t block whatever the user was doing
          </Sent>

          <Timestamp>10:17 AM</Timestamp>

          <Received>what about TTFB for the landing page</Received>

          <Sent pos="first">
            the root page now calls <code>auth0.getSession()</code> to branch on
            auth state — logged-in users see the hub, everyone else sees the
            landing page. that makes it dynamic, so it can&apos;t be statically
            pre-rendered anymore
          </Sent>
          <Sent pos="middle">
            the trade-off is acceptable because <code>auth0.getSession()</code>
            is a local cookie decrypt — no network call, just CPU work. the cost
            is microseconds. for a personal portfolio, clean URLs are worth more
            than static generation on the root route
          </Sent>
          <Sent pos="last">
            previously the fix was to move the session check to middleware and
            keep the page static. that worked well when the landing page and hub
            were at separate URLs. once they share the same route, the page has
            to decide which to render — so it has to read the session directly
          </Sent>

          <Timestamp>10:25 AM</Timestamp>

          <Received>
            what about /protected — that page had bad TTFB too
          </Received>

          <Sent pos="first">
            same root cause. the page component was calling{" "}
            <code>auth0.getSession()</code> to get the user&apos;s name and
            email to pass down to <code>FeatureHub</code>. that one call makes
            Next.js treat the route as dynamic, so every visit hit a cold
            serverless function with a 1.5–3s startup penalty
          </Sent>
          <Sent pos="middle">
            the fix: make <code>page.tsx</code> a plain sync component with no
            auth calls. Next.js can now statically pre-render it at build time
            and Vercel serves the HTML from CDN edge — TTFB drops from around
            2.1s to roughly 50ms
          </Sent>
          <Sent pos="last">
            user info (name, email) moves to a small <code>GET /api/me</code>{" "}
            BFF route. <code>FeatureHub</code> fetches it on mount and shows
            skeleton bones in the header while in-flight. the cookie decrypt
            server-side is fast — even with network round-trip the user details
            fill in well after first paint, so FCP and LCP are unaffected
          </Sent>

          <div className={styles.codeBubble}>
            {`// page.tsx — plain sync component, no auth, statically pre-rendered
export default function Protected() {
  return <FeatureHub />;
}

// FeatureHub.tsx — fetches user info after the page is already painted
useEffect(() => {
  fetch("/api/me")
    .then((r) => r.json())
    .then(({ name, email }) => {
      setUserName(name ?? "there");
      setUserEmail(email ?? undefined);
    });
}, []);`}
          </div>

          <Timestamp>10:29 AM</Timestamp>

          <Received>what about LCP on /protected, that was bad too</Received>

          <Sent pos="first">
            the entrance animations. the hub page uses a <code>reveal()</code>{" "}
            helper that starts elements at <code>opacity-0 translate-y-8</code>{" "}
            and fades them in after hydration. the H1 heading was wrapped in it,
            same as the cards
          </Sent>
          <Sent pos="middle">
            the problem: browsers exclude <code>opacity: 0</code> elements from
            LCP consideration entirely. the H1 is the biggest text element on
            the page, but it doesn&apos;t count until it becomes visible. so LCP
            was measured after hydration, plus a 700ms CSS transition, plus
            whatever bundle parse time took. easily 2.5s+
          </Sent>
          <Sent pos="last">
            fix was simple: remove the <code>reveal()</code> wrapper from the
            heading div so the H1 is visible in the SSR HTML on first paint.
            cards still animate because they&apos;re below the heading and
            aren&apos;t the LCP element. also swapped the inline skeleton span
            for the loading name state to just say &quot;there&quot; — the
            skeleton span was a minor CLS source when the real name arrived and
            changed the H1&apos;s layout
          </Sent>

          <Timestamp>10:33 AM</Timestamp>

          <Received>
            what about TTFB on the vitals dashboard itself, that page was slow
            too
          </Received>

          <Sent pos="first">
            yeah, that one was a fetch waterfall I introduced. the page needed
            to default to the latest version, so it fetched versions and
            byVersion first, then started the main vitals fetch once those
            resolved. two sequential backend round trips before any HTML could
            go out
          </Sent>
          <Sent pos="middle">
            the fix was to decouple the data from the version default. pass the
            URL param directly to <code>fetchVitals</code>, undefined if
            there&apos;s no param in the URL. that gives all-time aggregates.
            then all three fetches go into one <code>Promise.all</code> and{" "}
            <code>selectedVersion</code> is derived from the versions result
            after everything resolves
          </Sent>
          <Sent pos="last">
            small trade-off: on first load with no URL param the data is
            technically all-time aggregates, not filtered to the latest version.
            but the dropdown shows the latest version selected so the next pick
            filters correctly. one backend round trip saved on every page load
            is worth that
          </Sent>

          <div className={styles.codeBubble}>
            {`// before: two round trips
const [versions, byVersion] = await Promise.all([...]);
const { summary, byPage } = await fetchVitals(token, versions[0]);

// after: one parallel round trip
const [versions, byVersion, { summary, byPage }] = await Promise.all([
  fetchVersions(token),
  fetchByVersion(token),
  fetchVitals(token, urlVersion), // undefined = all-time aggregates
]);
const selectedVersion = urlVersion ?? versions[0];`}
          </div>

          <Timestamp>10:38 AM</Timestamp>

          <Received>
            the version selector is getting long, how do you handle that
          </Received>

          <Sent pos="first">
            it was a flat dropdown of every patch version. fine with 10 entries,
            unusable once you have 30+. so I grouped them into tiers
          </Sent>
          <Sent pos="middle">
            the top two options are &quot;Current Major&quot; (all data in the
            major version, the default) and &quot;Current Minor&quot; (all
            patches in the latest minor). below that, the last 3 minor versions
            show every individual patch in optgroups. anything older collapses
            into one entry per minor with aggregated data
          </Sent>
          <Sent pos="middle">
            the URL encodes the filter mode via prefix — <code>major:0</code>{" "}
            for all 0.x.y, <code>minor:0.12</code> for all 0.12.x, or just{" "}
            <code>0.11.3</code> for an exact match. the backend has a{" "}
            <code>buildVersionConditions</code> helper that translates the mode
            param into the right SQL WHERE clause
          </Sent>
          <Sent pos="last">
            the trend chart adapts too. minor mode returns up to 30 patch
            versions so you see the full progression within a minor release.
            major mode caps at 10 for the broader view
          </Sent>

          <Timestamp>10:38 AM</Timestamp>

          <Received>
            what about CLS on the vitals page, that was bad too
          </Received>

          <Sent pos="first">
            the chart skeleton. unovis can&apos;t render server-side so the page
            shows a skeleton grid while hydrating, then swaps in the real
            charts. the skeleton used <code>h-20</code> (80px) for each chart
            area
          </Sent>
          <Sent pos="middle">
            the real chart uses{" "}
            <code>VisXYContainer height=&#123;80&#125;</code>
            for the plot area, but also includes{" "}
            <code>VisAxis type=&quot;x&quot;</code> which renders version tick
            labels below that 80px boundary. actual rendered height is around
            100px. all five metric charts swapping simultaneously added about
            20px of shift each
          </Sent>
          <Sent pos="last">
            fix: extract <code>CHART_AREA_HEIGHT = 80</code> and{" "}
            <code>CHART_CONTAINER_HEIGHT = CHART_AREA_HEIGHT + 20</code> at the
            top of the file. both the skeleton div and the real chart wrapper
            use <code>CHART_CONTAINER_HEIGHT</code> so they reserve the same
            space. future height changes only need to happen in one place
          </Sent>

          {/* Typing indicator */}
          <div className={styles.typingDots}>
            <span />
            <span />
            <span />
          </div>
        </ChatThread>
      }
    >
      <UpdateTimeline
        entries={[
          {
            id: "update-2026-12-26-partial-read",
            date: "Dec 26, 2026",
            title: "A night it couldn't see closed the issue",
          },
          {
            id: "update-2026-09-15-bundle-fcp",
            date: "Sep 15, 2026",
            title: "Chasing FCP by shipping less JavaScript, not by measuring more",
          },
          {
            id: "update-2026-08-24-noise",
            date: "Aug 24, 2026",
            title: "The dashboard was crying wolf",
          },
          {
            id: "update-2026-08-18-coverage",
            date: "Aug 18, 2026",
            title: "The alert widens to pages and releases",
          },
          {
            id: "update-2026-08-18-alerts",
            date: "Aug 18, 2026",
            title: "It alerts now",
          },
          {
            id: "update-2026-08-15-outage",
            date: "Aug 15, 2026",
            title: "The dashboard was lying about being empty",
          },
          {
            id: "update-2026-08-10-public",
            date: "Aug 10, 2026",
            title:
              "Making the numbers public, and the default that disagreed with itself",
          },
        ]}
      />

      <section>
        <h2 className="mb-3 text-lg font-bold">
          Why custom over Vercel Speed Insights
        </h2>
        <p className="text-muted">
          Vercel Speed Insights is still in the app — it feeds into their
          dashboard and that&apos;s useful. But the data lives there, in their
          UI, not mine. Self-hosted means the data can be queried any way
          needed, displayed inside the app itself on the protected hub, and
          extended with version filtering or custom aggregations. Building the
          pipeline is also the more interesting part: knowing what{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            sendBeacon
          </code>{" "}
          does and why, how to store and aggregate percentile data in Postgres,
          how to wire a collection client to a backend — that&apos;s the stuff
          worth knowing as a developer.
        </p>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-bold">The collection pipeline</h2>
        <p className="text-muted">
          The{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            web-vitals
          </code>{" "}
          npm package hooks into browser APIs to detect each metric at the right
          time and fires a callback with the name, value, and a rating. A{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            WebVitalsReporter
          </code>{" "}
          client component in the root layout registers all five collectors once
          on mount and sends each metric to{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            /api/vitals
          </code>
          . That Next.js route validates the shape and forwards it to the
          Express backend, which inserts one row per metric event into a{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            web_vitals
          </code>{" "}
          Postgres table.
        </p>
        <p className="mt-3 text-muted">
          Each beacon uses{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            navigator.sendBeacon
          </code>{" "}
          wrapped in a{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            Blob
          </code>{" "}
          with explicit{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            application/json
          </code>{" "}
          content type. Regular fetch gets killed when the browser tears down
          the page — INP and CLS fire on page hide, which is exactly when a
          regular fetch would be cancelled. The Blob wrapper forces the content
          type that Express&apos;s JSON parser expects; sendBeacon defaults to{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            text/plain
          </code>{" "}
          otherwise.
        </p>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-bold">The five metrics</h2>
        <ul className="mt-2 space-y-2 text-muted">
          <li className="flex gap-2">
            <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/30" />
            <span>
              <strong className="text-foreground">LCP</strong> — Largest
              Contentful Paint. How long until the biggest element is visible.
              Good under 2.5s. The main perceived load speed metric.
            </span>
          </li>
          <li className="flex gap-2">
            <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/30" />
            <span>
              <strong className="text-foreground">FCP</strong> — First
              Contentful Paint. Time until any content shows up at all. Good
              under 1.8s.
            </span>
          </li>
          <li className="flex gap-2">
            <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/30" />
            <span>
              <strong className="text-foreground">INP</strong> — Interaction to
              Next Paint. How quickly the page responds to clicks, taps, and key
              presses. Replaced FID in 2024. Good under 200ms.
            </span>
          </li>
          <li className="flex gap-2">
            <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/30" />
            <span>
              <strong className="text-foreground">CLS</strong> — Cumulative
              Layout Shift. A score for how much content jumps around while the
              page loads. Under 0.1 is good.
            </span>
          </li>
          <li className="flex gap-2">
            <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/30" />
            <span>
              <strong className="text-foreground">TTFB</strong> — Time to First
              Byte. How long the browser waits for the server to start sending a
              response. Good under 800ms.
            </span>
          </li>
        </ul>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-bold">P75 over average</h2>
        <p className="text-muted">
          Averages hide the tail. If 90% of page loads take 1.2s and 10% take
          8s, the average might look fine at 1.9s. P75 means 75% of users had a
          load time at or below that number — sensitive enough to catch real
          problems without being dominated by a single extreme outlier. Google
          uses P75 for the official Core Web Vitals thresholds in search
          ranking. The by-page table filters to pages with at least 5 samples —
          one data point isn&apos;t a distribution.
        </p>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-bold">
          Speedometer model on the landing section
        </h2>
        <p className="text-muted">
          The Vitals landing section now has an interactive speedometer GLB. The
          needle animates from a resting &ldquo;slow&rdquo; position to the
          &ldquo;good&rdquo; zone when the section enters the viewport, using a
          frame-by-frame lerp in{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            useFrame
          </code>
          . The three primary metrics — LCP, INP, and CLS — are displayed as
          animated stat cards below the speedometer with spring-driven value
          counters and score bars. The raw GLB had bounding-box coordinates
          spanning tens of thousands of units, so a{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            Box3
          </code>{" "}
          auto-fit runs in{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            useEffect
          </code>{" "}
          after load to scale and center the model dynamically — a
          general-purpose pattern for any GLB with unknown native units.
        </p>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-bold">Version selector grouping</h2>
        <p className="text-muted">
          The original version selector was a flat dropdown of every patch
          version — fine with 10 versions, unusable with 50. The new selector
          groups versions into tiers: &ldquo;Current Major&rdquo; (all data in
          the major version, the default), &ldquo;Current Minor&rdquo; (all
          patches in the latest minor), the last 3 minor versions with each
          patch shown individually in optgroups, and everything older collapsed
          into one entry per minor version with aggregated data.
        </p>
        <p className="mt-3 text-muted">
          The URL encodes the filter mode via prefix:{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            major:0
          </code>{" "}
          for all 0.x.y versions,{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            minor:0.12
          </code>{" "}
          for all 0.12.x patches, or a bare{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            0.11.3
          </code>{" "}
          for an exact match. The backend&apos;s{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            buildVersionConditions
          </code>{" "}
          helper translates the mode into the right SQL — major uses{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            split_part
          </code>{" "}
          on the first segment, minor matches both first and second, and exact
          does a straight equality check. The trend chart adapts too: minor mode
          returns up to 30 patch versions so you see the full progression within
          a minor, while major mode caps at 10.
        </p>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-bold">What improved each metric</h2>
        <p className="text-muted">
          <strong>INP</strong> improved by replacing{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            transition-all
          </code>{" "}
          with explicit property lists across the codebase and wrapping the
          hub&apos;s mount animation update in{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            startTransition
          </code>
          . <strong>LCP</strong> on the hub improved by removing the{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            reveal()
          </code>{" "}
          wrapper from the H1 heading — browsers exclude{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            opacity: 0
          </code>{" "}
          elements from LCP consideration entirely. <strong>TTFB</strong> on the
          hub improved by making{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            page.tsx
          </code>{" "}
          a plain sync component with no auth calls, so Next.js can statically
          pre-render it — TTFB drops from ~2.1s to ~50ms. <strong>CLS</strong>{" "}
          on the vitals page improved by extracting a{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            CHART_CONTAINER_HEIGHT
          </code>{" "}
          constant shared by both the skeleton div and the real chart wrapper so
          they reserve the same space.
        </p>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-bold">
          Update, Aug 2026: it&rsquo;s public now
        </h2>
        <p className="text-muted">
          For a long time this dashboard sat behind a login, and this write-up
          above describes it that way — the page redirected signed-out visitors,
          and the BFF routes forwarded a JWT that the backend&rsquo;s{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            checkJwt
          </code>{" "}
          verified like any protected route. That never sat right with me,
          because the data here isn&rsquo;t personal: it&rsquo;s the site-wide
          P75 for every visitor&rsquo;s page loads, aggregated. There&rsquo;s
          nothing in it that belongs to any one account, so gating it only made
          it harder to look at and easy to describe inconsistently — the menu
          link showed only when you were logged in, half the copy called it
          &ldquo;protected,&rdquo; and the other half called it
          &ldquo;site-wide.&rdquo;
        </p>
        <p className="mt-3 text-muted">
          So Web Vitals is public now, and it is not auth-gated anywhere. The
          proxy no longer redirects{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            /vitals
          </code>{" "}
          — that gate lives in a small{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            isSessionProtectedPath
          </code>{" "}
          helper that lists only{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            /settings
          </code>{" "}
          and{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            /calendar
          </code>
          . The page and the BFF routes still forward a token when the visitor
          has one, but they no longer require it — a signed-out request just
          goes through unauthenticated, and the menu shows the link to everyone.
          The one thing that has to follow is the backend:{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            /api/vitals/summary
          </code>{" "}
          and its siblings still verify the JWT, so until that side opens up
          too, a signed-out visitor sees the dashboard shell with the numbers
          empty rather than the full picture. Graceful, but the real fix is both
          halves.
        </p>
      </section>
      <Update
        id="update-2026-08-24-noise"
        date="August 24, 2026"
        title="The dashboard was crying wolf"
      >
        <p>
          The nightly alert kept opening an issue: a dozen pages in the Poor
          band, LCP of ten, fifteen, twenty-one seconds. I nearly went and
          &ldquo;optimised&rdquo; them &mdash; and that would have been the
          mistake. Nine of the twelve were static pages whose largest element is
          a line of server-rendered heading text. There is no world where that
          paints in twenty-one seconds for a real visitor on a CDN. The numbers
          were wrong, not the pages.
        </p>
        <p>
          <strong>The aggregation had no memory and no floor.</strong> The P75
          was computed over the entire{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            web_vitals
          </code>{" "}
          table, all of history, with no bound on the value. So one impossible
          sample &mdash; a tab opened in the background, which renders whenever
          the browser gets around to it and reports a load timing of minutes
          &mdash; became a permanent member of the percentile and never aged
          out. A{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            PERCENTILE_CONT
          </code>{" "}
          pulled toward that tail stays elevated forever. The fix was two
          honest constraints: the current-health views read a rolling 28-day
          window instead of all time, and every value is bounded to a
          physically-plausible range (a timing past a minute, a layout-shift
          score past ten, is not a real user) at both ingest and read.
        </p>
        <p>
          <strong>And I stopped recording the garbage at the source.</strong> A
          page that loaded hidden produces load timings nobody waited through, so
          the reporter now checks{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            document.visibilityState
          </code>{" "}
          at load and simply doesn&rsquo;t send LCP/FCP/TTFB from a background
          load; CLS and INP, which are scoped to the interaction, still go. Then
          the three pages that were <em>actually</em> guilty: the GraphQL
          Pokédex skeleton reserved the search bar and grid but not the filter
          row between them, so the grid jumped when it streamed in &mdash; the
          skeleton renders the real filter row now; the Pocket loading cards were
          a uniform height that didn&rsquo;t match the real ones; and an operator
          store detail was painting its header only after a client round-trip, so
          I seeded it with the store the page already loaded on the server. The
          lesson I keep relearning: before optimising the thing the metric points
          at, check that the metric is pointing at a real thing.
        </p>
        <p>
          One more, and it came from the CI for this very change. The Pocket
          page is <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">force-dynamic</code>{" "}
          and reads its sets live from tcgdex; when that upstream didn&rsquo;t
          answer from the runner, the SDK <em>threw</em>, the page rendered
          nothing, and the accessibility scan timed out waiting for a{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            main
          </code>{" "}
          landmark that never arrived. A null-check was there but the failure was
          a throw, not a null, so it sailed past. It catches now and degrades to a
          readable, accessible &ldquo;unavailable&rdquo; state with its real page
          shell &mdash; a third party being down should cost a page its data, not
          its structure.
        </p>
      </Update>
      <Update
        id="update-2026-08-10-public"
        date="August 10, 2026"
        title="Making the numbers public, and the default that disagreed with itself"
      >
        <p>
          The page and its BFF routes used to require a login. That was the
          wrong call and I reversed it: these are real-user Core Web Vitals for
          a public site, collected from public page loads. There is nothing
          private in a P75 LCP, and putting it behind auth mostly meant nobody
          ever looked at it &mdash; including me. It is public now, and the
          wording says so everywhere it is mentioned, because a page that says
          &quot;sign in&quot; anywhere teaches people not to try.
        </p>
        <p>
          <strong>The first paint disagreed with its own selector.</strong> The
          version selector defaulted to the current major while the initial
          fetch asked for something else, so the numbers on screen were not the
          numbers the control claimed to be showing. Nobody would notice unless
          they were checking a specific release &mdash; exactly when it matters
          most. Two sources of truth for &quot;which version am I looking
          at&quot; was the real defect; making them one fixed it.
        </p>
      </Update>
      <Update
        id="update-2026-08-15-outage"
        date="August 15, 2026"
        title="The dashboard was lying about being empty"
      >
        <p>
          I lost an afternoon to this one, chasing a data bug in an API that
          was simply down. The versions call swallowed every failure and
          returned an empty list, the default scope resolved to version
          &quot;0&quot; &mdash; which has never existed &mdash; and the
          summary, by-page and by-version calls all went out behind it.
          Nothing answered those either, so the page drew five metric cards
          reading &quot;No data yet&quot;. An outage rendered as good news.
        </p>
        <p>
          The versions call is the health probe now, since it already ran
          first and alone. A transport failure or a 5xx says so on the page
          and skips the other three requests, so there is no invented scope
          left to leak. Everything the backend actually said is unchanged: a
          404 still means the endpoint is not deployed in that environment and
          the selector just hides, and a genuinely empty dataset still gets
          &quot;No data yet&quot;, because that one is true.
        </p>
        <p>
          <strong>The premise I started with was wrong</strong>, and finding
          that out was the useful part. A refused connection was never the
          silent case &mdash; the fetch throws and the error boundary catches
          it. The case that lied was a backend answering <em>with errors</em>,
          where every fetch fell back to empty on a non-ok response. I only
          learned that by pointing the app at a dead port and getting the
          error boundary instead of the fake-empty dashboard I expected.
        </p>
        <p>
          A second, quieter version of the same bug survived that fix: a
          healthy backend with an empty history is a fresh database, and the
          scope still resolved to major &quot;0&quot;. The local logs read
          like an error while every response was a correct 200. An empty
          history now means all-time queries with no version filter at all.
        </p>
        <p>
          <strong>The API had its own half of it.</strong> Chasing the 500s
          led into the service, where the major and minor filters cast{" "}
          <code className={code}>
            split_part(app_version, &apos;.&apos;, 1)
          </code>{" "}
          to an integer guarded only by a check for the literal string
          &quot;unknown&quot;, and the version sorts cast the whole string to
          an int array with no guard at all. One row with a non-numeric
          version &mdash; a &quot;dev&quot; build is enough &mdash; turns
          those endpoints into 500s for every caller. Both paths share a regex
          gate now, and a junk version filter matches nothing and returns an
          empty 200, which is what that module already did for a junk version
          without a mode.
        </p>
      </Update>
      <Update
        id="update-2026-08-18-alerts"
        date="August 18, 2026"
        title="It alerts now"
      >
        <p>
          The list of things this could do better opened, for months, with a
          line I kept leaving in: it reports and does not alert, so a regression
          is visible only if someone opens the page. That is the wrong way round
          for a number whose whole job is to catch things getting worse. This
          closes it.
        </p>
        <p>
          A Vercel Cron runs once a day and hits a new endpoint,{" "}
          <code className={code}>GET /api/vitals/alert</code>. It reads the same
          site-wide P75 summary the dashboard reads, and checks each metric
          against Google&apos;s Poor threshold &mdash; the same thresholds the
          cards already colour by, so there was nothing new to define. The line
          for &quot;bad&quot; was already on the page; it just needed something
          watching it.
        </p>
        <p>
          <strong>The channel is a single GitHub issue.</strong> When a metric
          is in the Poor band the cron opens one, labelled{" "}
          <code className={code}>vitals-alert</code>. While it stays bad the
          same issue is updated rather than a fresh one filed every noon, and
          when every metric comes back under threshold the issue is closed with
          a comment. So an open <code className={code}>vitals-alert</code> issue
          means a vital is bad <em>right now</em>, not that one was bad once in
          April.
        </p>
        <p>
          The decision of what counts as bad is a pure function with no network
          in it &mdash; the only part worth testing hard &mdash; and the route
          and the GitHub client are the thin shell around it. It also fails
          quiet on purpose: a missing token or a GitHub hiccup reports the
          breach but skips filing rather than failing the cron, and a backend
          that will not answer dispatches nothing, so a flaky API can never open
          a phantom alert.
        </p>
        <p>
          Deliberately narrow for a first cut: absolute Poor-band breaches on
          the site-wide number only. Per-route budgets, and catching a
          regression against the last release rather than an absolute floor, are
          the obvious next steps &mdash; each wants its own change, because each
          needs a second source of data.
        </p>
      </Update>
      <Update
        id="update-2026-08-18-coverage"
        date="August 18, 2026"
        title="The alert widens to pages and releases"
      >
        <p>
          The first cut watched one number, the site-wide P75. Two paragraphs up
          I listed what that misses; this closes both, on the same cron and the
          same issue.
        </p>
        <p>
          <strong>Per page.</strong> The same Poor-threshold check runs over
          every page&apos;s P75 now, not just the roll-up. A page at LCP 4.3s
          while the average sits at a healthy 2.1s used to stay silent, because
          the mean smoothed it out. It opens the issue now &mdash; the check is
          the same function, handed one page&apos;s metrics instead of the
          site&apos;s.
        </p>
        <p>
          <strong>Per release.</strong> The <code className={code}>by-version</code>{" "}
          data already drives the trend chart, oldest to newest. The alert reads
          the last two and flags any metric that dropped a rating band &mdash;
          Good to Needs-improvement, or worse &mdash; between them. Band-crossing
          rather than a percentage, on purpose: a twenty-percent swing that
          stays inside one band is mostly noise, while a band drop is the thing a
          visitor would actually feel. A thirty-sample floor on the newest
          version keeps a release that shipped an hour ago from firing on three
          data points.
        </p>
        <p>
          All three share the one issue. The body grew three sections, each
          omitted when it has nothing, and the route reads summary, by-page and
          by-version together. The summary is still the only one that can 502 the
          run; the other two degrade to an empty section rather than taking the
          alert down, because a missing trend is no reason to stop reporting a
          Poor page.
        </p>
      </Update>

      <Update
        id="update-2026-09-15-bundle-fcp"
        date="September 15, 2026"
        title="Chasing FCP by shipping less JavaScript, not by measuring more"
      >
        <p>
          The vitals board tells me when a page is slow; it doesn&apos;t make it fast. So I went
          after First Contentful Paint the way that actually moves it — getting heavy JavaScript out
          of the code that has to parse before a page can paint — on the pages carrying the most of
          it.
        </p>

        <h3 className="mt-5 mb-2 text-[15px] font-semibold text-foreground">
          The rule: split what&apos;s heavy AND not the first screen
        </h3>
        <p className="text-muted">
          Code-splitting everything is its own tax — a loading waterfall, a flash of skeleton where
          content used to be. So the bar was two things at once: genuinely heavy, and genuinely not
          needed for first paint. Charts cleared it again and again; small components didn&apos;t,
          and I left those alone.
        </p>

        <h3 className="mt-5 mb-2 text-[15px] font-semibold text-foreground">
          The design-system gallery imported every chart eagerly
        </h3>
        <p className="text-muted">
          The worst offender was <code className={code}>/design-system</code>, which previews the
          whole component set — including the entire chart family (bar, donut, radar, heatmap, the
          lot), all backed by one heavy geometry core, imported at the top and rendered in previews
          below the fold. Each is lazy now, so that core loads only when you scroll to the charts:
        </p>
        <pre className="mt-3 overflow-x-auto rounded-lg bg-surface p-3 text-[13px] font-mono text-foreground">
          {`// before: the whole chart family in the initial bundle
import { BarChart, RadarChart, HeatmapChart, /* ... */ } from "@paul-portfolio/react";

// after: each previews lazily, the geometry core out of first paint
const BarChart = dynamic(
  () => import("@paul-portfolio/react").then((m) => ({ default: m.BarChart })),
  { ssr: false, loading: skeleton },
);`}
        </pre>

        <h3 className="mt-5 mb-2 text-[15px] font-semibold text-foreground">
          The same move twice more — and the ones I refused to touch
        </h3>
        <p className="text-muted">
          ZeroProof&apos;s bankroll chart (its own tab) and the NBA stats compare panel (recharts,
          behind a toggle) got the same treatment — the compare panel mounts only when opened, so
          recharts never loads for someone who never compares. What I left alone matters as much:
          the Three.js world and particles canvases were already lazy, so I didn&apos;t redo them,
          and the vitals chart on this very page sits in a server component where an ssr-false split
          is the wrong tool — a note for later, not a forced change. The discipline is the point:
          every split has to earn itself.
        </p>
      </Update>

      <Update
        id="update-2026-12-26-partial-read"
        date="December 26, 2026"
        title="A night it couldn't see closed the issue"
      >
        <p>
          The alert could close an open issue as &ldquo;All vitals are back
          within thresholds&rdquo; on a run that hadn&apos;t looked. By-page
          and by-version are read as secondary, and a failed read became an
          empty list. When the site-wide summary was clean, an empty list looked
          the same as a clean one, so an issue opened for a single Poor page was
          closed whenever <code className={code}>/by-page</code> happened to be
          down, with the page possibly still Poor.
        </p>
        <p className="text-muted">
          A failed section stays a failure now instead of becoming an empty
          list. The run can still open or update the issue from what it did
          read, so a site-wide breach still gets through on a bad night. It only
          closes an issue after reading every section, and otherwise answers{" "}
          <code className={code}>
            &#123; dispatched: false, incomplete: true &#125;
          </code>{" "}
          and leaves it for the next run.
        </p>
      </Update>

      <WhatsNext
        nowShipped={[
          "Heavy, below-the-fold JavaScript is code-split out of the initial bundle on the pages that carried the most — the design-system chart gallery, the ZeroProof bankroll chart, and the NBA stats compare panel — so First Contentful Paint isn't waiting on chart code it can't yet show.",
          "Real user measurements rather than lab numbers, aggregated to P75 by metric and by page, which is the only version of this worth having.",
          "Public, with no login — the data is not sensitive and gating it meant nobody looked.",
          "One source of truth for the selected version, so the first paint shows what the control says it shows.",
          "It alerts. A daily cron opens a GitHub issue when a vital goes bad, updates it while it stays bad, and closes it on recovery, only once a run has read every section — so a regression reaches me instead of waiting to be found.",
          "The alert watches three lenses, not just the average: a site-wide metric in the Poor band, a single page in the Poor band, and a metric that dropped a rating band across the last release.",
        ]}
        couldImprove={[
          "The regression check is band-crossing, so a metric that got a lot worse but stayed inside its band still does not alert. Deliberate for noise, but a real slide within 'needs improvement' passes quietly.",
          "Per-page is absolute-threshold only. There is still no per-route budget, so a page that got slower without crossing into Poor is a number to read rather than a breach.",
        ]}
        upcoming={[
          "Per-route budgets, so a within-band slide or a page getting slower becomes a breach rather than a chart someone has to read.",
          "Annotate the timeline with releases, which the changelog already has the dates for.",
        ]}
      />
    </ThoughtLayout>
  );
}
