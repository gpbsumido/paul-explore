import ThoughtLayout from "@/app/thoughts/ThoughtLayout";
import { Update, WhatsNext } from "@/app/thoughts/_shared/ThoughtUpdates";
import styles from "@/app/thoughts/_shared/chat.module.css";
import { ChatThread, Timestamp, Sent, Received } from "@/lib/threads";

export default function AgentPatternsContent() {
  return (
    <ThoughtLayout
      breadcrumb="AI Agent Patterns"
      title="AI Agent Patterns"
      intro={
        <>
          Building streaming AI agent UIs from scratch — SSE wire format
          parsing, state machines for run lifecycle, streaming markdown
          rendering, tool call displays, human-in-the-loop approval gates, and
          the performance tricks that keep it smooth at 50+ tokens per second.
        </>
      }
      chat={
        <ChatThread>
          <Timestamp>Today 4:00 PM</Timestamp>

          <Received pos="first">
            I want to build a streaming AI agent UI
          </Received>
          <Received pos="last">
            like the Claude or ChatGPT interface where tokens stream in and you
            see tool calls happening
          </Received>

          <Sent pos="first">
            first decision is the transport layer. SSE, WebSockets, or polling.
            for most AI agent UIs, SSE is the right choice — it&apos;s
            unidirectional, works over standard HTTP, and the browser handles
            reconnection
          </Sent>
          <Sent pos="last">
            the catch is that the browser&apos;s EventSource API only does GET
            with no custom headers. if you need POST or auth headers, use fetch
            with a ReadableStream and parse the SSE format yourself
          </Sent>

          <Timestamp>4:04 PM</Timestamp>

          <Received>what does the SSE format actually look like</Received>

          <Sent pos="first">
            it&apos;s a text protocol. each event is field lines separated by a
            blank line. the fields are event:, data:, id:, and retry:. lines
            starting with a colon are comments
          </Sent>
          <Sent pos="middle">
            the tricky part is that network chunks don&apos;t respect event
            boundaries. a single reader.read() might return half an event, or
            three events and part of a fourth. your parser needs a buffer to
            carry incomplete data across chunks
          </Sent>
          <Sent pos="last">
            multi-line data fields (multiple data: lines in one event) get
            joined with newlines. most people miss that when hand-rolling a
            parser
          </Sent>

          <Timestamp>4:08 PM</Timestamp>

          <Received>
            how do you actually read the stream in the browser
          </Received>

          <Sent pos="first">
            fetch the endpoint, get the response body as a reader with
            response.body.getReader(). loop on reader.read(), decode each
            Uint8Array chunk with TextDecoder using the stream: true option
          </Sent>
          <Sent pos="middle">
            stream: true is important — it handles multi-byte characters that
            split across chunk boundaries. without it you get garbled UTF-8 on
            non-ASCII text
          </Sent>
          <Sent pos="last">
            for cancellation, use AbortController. abort the fetch signal and
            the stream terminates cleanly. no dangling connections
          </Sent>

          <Timestamp>4:12 PM</Timestamp>

          <Received pos="first">
            how do you manage the state for all of this
          </Received>
          <Received pos="last">
            an agent run has like five different phases right
          </Received>

          <Sent pos="first">
            exactly. idle, running, awaiting approval, completed, errored,
            cancelled. modeling this with boolean flags like isLoading and
            isError creates impossible states — what does isLoading && isError
            even mean
          </Sent>
          <Sent pos="middle">
            use a discriminated union on status. each variant carries only the
            data relevant to that state. TypeScript narrows the type when you
            check the status field, so you get compile-time safety
          </Sent>
          <Sent pos="last">
            useReducer with a pure agentReducer function. every transition is
            explicit, testable without React, and invalid transitions return the
            state unchanged instead of corrupting it. 10 action types, 140
            lines, fully tested
          </Sent>

          <Timestamp>4:16 PM</Timestamp>

          <Received>
            what about rendering markdown while it&apos;s still streaming
          </Received>

          <Sent pos="first">
            the main challenge is unclosed syntax. the model sends three
            backticks and starts streaming code, but the closing fence
            hasn&apos;t arrived yet. if you render raw text, the user sees
            backticks instead of a code block
          </Sent>
          <Sent pos="middle">
            the fix: count open code fences. if the count is odd and isStreaming
            is true, auto-close the fence for display without mutating the
            source. once the real closing fence arrives, the auto-close is
            unnecessary
          </Sent>
          <Sent pos="last">
            wrap completed messages in React.memo so they don&apos;t re-render
            when new tokens arrive for the current message. without this, every
            token re-renders every old message in the conversation
          </Sent>

          <Timestamp>4:20 PM</Timestamp>

          <Received>what about auto-scrolling</Received>

          <Sent pos="first">
            critical rule: don&apos;t force-scroll when the user has scrolled
            up. if they&apos;re reviewing earlier content, yanking them to the
            bottom on every token is hostile UX
          </Sent>
          <Sent pos="middle">
            track whether the scroll position is within a threshold of the
            bottom. 100px works well. if they&apos;re within it, auto-scroll. if
            not, let them read. show a &quot;scroll to bottom&quot; button so
            they can jump back when ready
          </Sent>
          <Sent pos="last">
            use a passive scroll listener to avoid blocking the main thread.
            smooth scrolling for polish. it&apos;s the same pattern as every
            chat app but the threshold tuning matters more than people think
          </Sent>

          <Timestamp>4:24 PM</Timestamp>

          <Received>how do you handle errors mid-stream</Received>

          <Sent pos="first">
            not all errors are equal. network errors and timeouts are retryable.
            rate limits need exponential backoff. auth errors need
            re-authentication. stream interruptions might be recoverable if the
            backend supports resumption
          </Sent>
          <Sent pos="middle">
            the key insight: preserve partial content on error. if the stream
            dies at 80%, keep the 80%. don&apos;t replace it with
            &quot;Something went wrong&quot;
          </Sent>
          <Sent pos="last">
            the state machine handles this naturally. the ERROR action
            transitions to error status while preserving the steps array. the UI
            renders the error as an inline banner in the timeline, not a
            full-page replacement
          </Sent>

          <Timestamp>4:28 PM</Timestamp>

          <Received>what about performance at high token rates</Received>

          <Sent pos="first">
            a fast model does 50-100 tokens per second. each token is a separate
            SSE event. if you setState on every token, that&apos;s 50-100 React
            renders per second. the browser can handle it but you&apos;ll see
            jank on mobile
          </Sent>
          <Sent pos="last">
            batch with requestAnimationFrame. accumulate tokens in a useRef
            buffer, flush to state on the next animation frame. you go from 50
            renders/sec to ~16, aligned with the browser&apos;s 60fps paint
            cycle. each render has more content to show so it looks smoother too
          </Sent>

          <Timestamp>4:32 PM</Timestamp>

          <Received>what are the big anti-patterns to avoid</Received>

          <Sent pos="first">
            polling instead of streaming. no cancel button — user is trapped.
            swallowing partial output on error. dangerouslySetInnerHTML for
            markdown — that&apos;s an XSS vector
          </Sent>
          <Sent pos="middle">
            infinite reconnect without backoff — if the server is down,
            hammering it 10x/second makes things worse. boolean flag soup
            instead of a state machine. re-rendering on every single token
          </Sent>
          <Sent pos="last">
            monolithic message components where the entire conversation is one
            component. every new token re-renders every old message. split into
            memoized components so only the active message re-renders
          </Sent>

          <Timestamp>4:36 PM</Timestamp>

          <Received pos="first">how do you test all of this</Received>
          <Received pos="last">
            streaming seems hard to test deterministically
          </Received>

          <Sent pos="first">
            vi.useFakeTimers() and controllable ReadableStream instances. create
            a stream with a controller, enqueue SSE-formatted chunks on demand,
            advance timers with vi.advanceTimersByTimeAsync(). fully
            deterministic
          </Sent>
          <Sent pos="middle">
            for the mock scenarios, build scripted streams that produce
            realistic event sequences on timers. gives you repeatable demos and
            tests without a backend
          </Sent>
          <Sent pos="last">
            for E2E, Playwright&apos;s route.fulfill() can intercept API calls
            and respond with chunked SSE data. tests the full pipeline including
            network decoding. but start with unit tests — they catch 90% of the
            issues in milliseconds
          </Sent>

          <Timestamp>4:40 PM</Timestamp>

          <Received>what about the tool call UI pattern</Received>

          <Sent pos="first">
            tool calls follow a start/result lifecycle. tool_use_start arrives
            with the tool name and input, then tool_result comes later with the
            output. render each as an expandable card showing name, status
            indicator, and collapsible input/output JSON
          </Sent>
          <Sent pos="last">
            the spinner while running, checkmark when done, X on error. make it
            expandable so the user can inspect what the agent did without
            cluttering the timeline. transparency builds trust — users need to
            see the agent&apos;s reasoning
          </Sent>

          <Timestamp>4:44 PM</Timestamp>

          <Received>and the approval gate pattern</Received>

          <Sent pos="first">
            some actions are too dangerous for autonomous execution. the stream
            pauses when the agent requests approval, renders the proposed action
            with Approve/Deny buttons, and only resumes after explicit human
            confirmation
          </Sent>
          <Sent pos="middle">
            the stream itself pauses — the ReadableStream stops yielding chunks.
            not buffering events client-side, which would create a race
            condition between approval and execution
          </Sent>
          <Sent pos="last">
            use role=&quot;alertdialog&quot; with aria-labelledby and
            aria-describedby. this is a high-stakes action so the a11y needs to
            be right. keyboard users must be able to approve or deny without a
            mouse
          </Sent>

          <div className={styles.typingDots}>
            <span />
            <span />
            <span />
          </div>
        </ChatThread>
      }
    >
      <section>
        <h2 className="mb-3 text-lg font-bold">SSE vs WebSockets vs polling</h2>
        <p className="text-muted">
          Three options for getting data from a streaming AI backend to the
          browser. Polling is the simplest — hit an endpoint every N seconds —
          but it wastes bandwidth and adds latency equal to half your polling
          interval on average. WebSockets give you bidirectional communication
          with low overhead, but they require a persistent connection, custom
          reconnection logic, and they don&apos;t work through some corporate
          proxies.
        </p>
        <p className="mt-3 text-muted">
          SSE (Server-Sent Events) is the sweet spot for most AI agent UIs.
          It&apos;s unidirectional (server to client), works over standard HTTP,
          and the browser&apos;s{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            EventSource
          </code>{" "}
          API handles reconnection automatically. The only catch is EventSource
          only supports GET requests with no custom headers — if you need POST
          (to send a prompt) or auth headers, you use{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            fetch
          </code>{" "}
          with a{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            ReadableStream
          </code>{" "}
          and parse the SSE format yourself.
        </p>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-bold">The SSE wire format</h2>
        <p className="text-muted">
          SSE is a text protocol. Each event is a block of field lines separated
          by a blank line. The fields are{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            event:
          </code>
          ,{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            data:
          </code>
          ,{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            id:
          </code>
          , and{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            retry:
          </code>
          . Lines starting with a colon are comments. A blank line terminates
          the event and triggers dispatch.
        </p>
        <p className="mt-3 text-muted">
          The tricky part is that network chunks don&apos;t respect event
          boundaries. A single{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            reader.read()
          </code>{" "}
          call might return half an event, or three events and part of a fourth.
          The parser needs an internal buffer to carry incomplete data across
          chunk boundaries. Multi-line data fields (multiple{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            data:
          </code>{" "}
          lines in one event) are joined with newlines in the final value.
        </p>
        <pre className="mt-3 overflow-x-auto rounded bg-surface px-4 py-3 text-[13px] font-mono text-foreground">
          {`event: text_delta
data: {"content":"Hello "}

event: text_delta
data: {"content":"world"}

event: done
data: {}`}
        </pre>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-bold">fetch + ReadableStream</h2>
        <p className="text-muted">
          When you need POST or custom headers, you can&apos;t use{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            EventSource
          </code>
          . Instead, fetch the endpoint and read the response body as a stream.
          The pattern is:{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            response.body.getReader()
          </code>{" "}
          returns a{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            ReadableStreamDefaultReader
          </code>
          . Loop on{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            reader.read()
          </code>
          , decode each{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            Uint8Array
          </code>{" "}
          chunk with{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            TextDecoder
          </code>{" "}
          (using{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            {"{ stream: true }"}
          </code>{" "}
          so multi-byte characters that split across chunks decode correctly),
          feed the text into your SSE parser, and process the events.
        </p>
        <p className="mt-3 text-muted">
          Cancellation is clean: call{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            reader.cancel()
          </code>{" "}
          or abort the fetch via{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            AbortController
          </code>
          . The stream terminates, the loop exits, and cleanup runs. No dangling
          connections.
        </p>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-bold">State machines over booleans</h2>
        <p className="text-muted">
          An AI agent run has a lifecycle: idle, running, awaiting approval,
          completed, errored, or cancelled. Modeling this with boolean flags
          like{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            isLoading
          </code>
          ,{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            isError
          </code>
          ,{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            isWaiting
          </code>{" "}
          creates impossible states — what does{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            isLoading && isError
          </code>{" "}
          mean? A discriminated union on{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            status
          </code>{" "}
          makes impossible states unrepresentable. Each variant carries only the
          data relevant to that state.
        </p>
        <p className="mt-3 text-muted">
          The reducer pattern fits naturally here:{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            useReducer
          </code>{" "}
          with a pure{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            agentReducer
          </code>{" "}
          function. Every state transition is explicit, testable without React,
          and invalid transitions return the state unchanged rather than
          corrupting it. The reducer is 140 lines and handles 10 action types —
          START, APPEND_TEXT, APPEND_THINKING, ADD_TOOL_CALL,
          COMPLETE_TOOL_CALL, REQUEST_APPROVAL, RESOLVE_APPROVAL, COMPLETE,
          ERROR, CANCEL.
        </p>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-bold">Streaming markdown</h2>
        <p className="text-muted">
          The AI is streaming markdown tokens one word at a time. You need to
          render it as HTML in real time. The main challenge is unclosed syntax:
          the model sends{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            ```js
          </code>{" "}
          and starts streaming code, but the closing{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            ```
          </code>{" "}
          hasn&apos;t arrived yet. If you render the raw text, the user sees
          backticks instead of a code block.
        </p>
        <p className="mt-3 text-muted">
          The fix: count open code fences. If the count is odd and{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            isStreaming
          </code>{" "}
          is true, auto-close the fence for display purposes without mutating
          the source. Once streaming completes, the real closing fence arrives
          and the auto-close is no longer needed. Wrap the component in{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            React.memo
          </code>{" "}
          so completed messages don&apos;t re-render when new tokens arrive for
          the current message.
        </p>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-bold">Auto-scroll UX</h2>
        <p className="text-muted">
          The critical rule: don&apos;t force-scroll when the user has scrolled
          up. If they&apos;re reviewing earlier content, yanking them back to
          the bottom on every new token is hostile UX. Track whether the scroll
          position is within a threshold (100px works well) of the bottom. If
          yes, auto-scroll. If no, let them read.
        </p>
        <p className="mt-3 text-muted">
          Use a passive scroll event listener to avoid blocking the main thread.
          Scroll with{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            {"scrollTo({ behavior: 'smooth' })"}
          </code>{" "}
          for a polished feel. Show a &quot;scroll to bottom&quot; affordance
          when the user is scrolled up so they can jump back when they&apos;re
          ready. This is the same pattern every chat app uses, but getting the
          threshold right matters — too small and it flickers when content size
          changes, too large and it grabs the user too aggressively.
        </p>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-bold">Error taxonomy</h2>
        <p className="text-muted">
          Not all errors are equal. Network errors and timeouts are retryable.
          Rate limit errors need exponential backoff. Auth errors need
          re-authentication. Stream interruptions (connection reset
          mid-response) might be recoverable — the backend can resume from where
          it left off. The key insight: preserve partial content on error. The
          user has already read the first half of the response; destroying it
          and showing a generic error page is the worst possible UX.
        </p>
        <p className="mt-3 text-muted">
          The state machine handles this naturally: the ERROR action transitions
          to error status while preserving the existing steps array. The UI
          renders the error as an inline banner in the timeline, not a full-page
          replacement. If the stream recovers (some backends do), the recovery
          text appears after the error banner and the user sees exactly what
          happened.
        </p>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-bold">Performance at 50 tokens/sec</h2>
        <p className="text-muted">
          A fast model produces 50-100 tokens per second. Each token is a
          separate SSE event. If you call{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            setState
          </code>{" "}
          on every token, that&apos;s 50-100 React renders per second. The
          browser can handle it, but barely — you&apos;ll see jank, especially
          on mobile.
        </p>
        <p className="mt-3 text-muted">
          The fix is batching. Accumulate tokens in a{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            useRef
          </code>{" "}
          buffer and flush to state via{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            requestAnimationFrame
          </code>
          . This collapses multiple tokens into a single render that aligns with
          the browser&apos;s paint cycle. You go from 50 renders/sec to ~16
          (matching 60fps), and each render has more content to show. For long
          conversations, consider virtualizing older messages so only visible
          content is in the DOM.
        </p>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-bold">Anti-patterns</h2>
        <p className="text-muted">
          Common mistakes in agent UIs, collected from production codebases:
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted">
          <li>
            <strong>Polling instead of streaming</strong> — wastes bandwidth,
            adds latency, and the UI stutters instead of flowing.
          </li>
          <li>
            <strong>No cancel button</strong> — user is trapped waiting for a
            response they no longer want. Always provide an abort mechanism.
          </li>
          <li>
            <strong>Swallowing partial output on error</strong> — if the stream
            dies at 80%, keep the 80%. Don&apos;t replace it with
            &quot;Something went wrong.&quot;
          </li>
          <li>
            <strong>
              <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
                dangerouslySetInnerHTML
              </code>{" "}
              for markdown
            </strong>{" "}
            — XSS vector. Parse and render safely, or use a sanitizer.
          </li>
          <li>
            <strong>Infinite reconnect without backoff</strong> — if the server
            is down, hammering it 10x/second makes things worse. Use exponential
            backoff with jitter.
          </li>
          <li>
            <strong>Boolean flag soup</strong> — isLoading && isError &&
            isWaiting is three booleans with eight possible states, most of
            which are meaningless. Use a discriminated union.
          </li>
          <li>
            <strong>Re-rendering on every token</strong> — at 50+ tokens/sec,
            per-token setState causes visible jank. Batch with
            requestAnimationFrame.
          </li>
          <li>
            <strong>Monolithic message components</strong> — rendering the
            entire conversation as one component means every new token
            re-renders every old message. Split messages into memoized
            components.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-bold">Testing streaming UI</h2>
        <p className="text-muted">
          Streaming is inherently async and timing-dependent, which makes
          testing tricky. The solution is{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            vi.useFakeTimers()
          </code>{" "}
          with controllable{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            ReadableStream
          </code>{" "}
          instances. Create a stream with a controller, enqueue SSE-formatted
          chunks on demand, and advance timers with{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            vi.advanceTimersByTimeAsync()
          </code>
          . Tests become fully deterministic.
        </p>
        <p className="mt-3 text-muted">
          For mock scenarios, build scripted streams that produce realistic
          event sequences on timers. This gives you repeatable demos and tests
          without a backend. For E2E, Playwright&apos;s{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            route.fulfill()
          </code>{" "}
          can intercept API calls and respond with chunked SSE data, letting you
          test the full streaming pipeline including network decoding.
        </p>
        <pre className="mt-3 overflow-x-auto rounded bg-surface px-4 py-3 text-[13px] font-mono text-foreground">
          {`// controllable mock stream for unit tests
function createTestStream() {
  let controller;
  const stream = new ReadableStream({
    start(c) { controller = c; },
  });
  return {
    stream,
    sendEvent(event, data) {
      controller.enqueue(
        \`event: \${event}\\ndata: \${JSON.stringify(data)}\\n\\n\`
      );
    },
    close() { controller.close(); },
  };
}`}
        </pre>
      </section>

      <Update
        id="update-2026-11-24-xstate-machine"
        date="November 24, 2026"
        title="The reducer was a state machine already, so I let XState be one"
      >
        <p>
          Everything above says &ldquo;state machine&rdquo; and then builds it
          out of a reducer. I wanted to see how much of that reducer was really
          the library&apos;s job, so the run lifecycle now lives in an XState
          machine and the page above it did not change.
        </p>

        <h3 className="mt-5 mb-2 text-[15px] font-semibold text-foreground">
          Every case in the reducer opened with the same guard.
        </h3>
        <p className="text-muted">
          Nine of the ten cases started by checking the current status and
          handing the state back untouched if it was wrong. That check is a
          transition table written as code. In the machine a state only lists
          the events it accepts, so a late chunk after a cancel is dropped
          without a line saying so.
        </p>
        <pre className="mt-3 overflow-x-auto rounded-lg bg-surface p-3 text-[13px] font-mono text-foreground">
          {`running: {
  on: {
    APPEND_TEXT: { actions: "appendText" },
    REQUEST_APPROVAL: { target: "awaiting_approval", actions: "requestApproval" },
    COMPLETE: { target: "completed", actions: "stopStreamingText" },
    ERROR: { target: "error", actions: "recordError" },
    CANCEL: "cancelled",
  },
},`}
        </pre>

        <h3 className="mt-5 mb-2 text-[15px] font-semibold text-foreground">
          I kept the old spec as the proof, and one assertion had to change.
        </h3>
        <p className="text-muted">
          The 35 reducer cases run against the machine through{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            getNextSnapshot
          </code>
          . The reducer returned the same object for an ignored event, so those
          tests used{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            toBe
          </code>
          . A machine hands back a fresh snapshot, so identity can&apos;t hold
          and they became{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            toEqual
          </code>
          . What the tests care about, that nothing changed, still holds.
        </p>
        <pre className="mt-3 overflow-x-auto rounded-lg bg-surface p-3 text-[13px] font-mono text-foreground">
          {`- expect(reduce(cancelled, action)).toBe(cancelled);
+ expect(reduce(cancelled, action)).toEqual(cancelled);`}
        </pre>

        <h3 className="mt-5 mb-2 text-[15px] font-semibold text-foreground">
          The hook swap looked finished before lint saw it.
        </h3>
        <p className="text-muted">
          I replaced{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            dispatch
          </code>{" "}
          with{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            send
          </code>{" "}
          and left the empty dependency arrays alone, because dispatch is stable
          and I assumed send was too. The tests and the typecheck were green
          either way. The lint rule disagreed, and I added{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            send
          </code>{" "}
          to each list rather than argue with it.
        </p>
        <pre className="mt-3 overflow-x-auto rounded-lg bg-surface p-3 text-[13px] font-mono text-foreground">
          {`129:6  warning  React Hook useCallback has a missing dependency: 'send'.
Either include it or remove the dependency array  react-hooks/exhaustive-deps`}
        </pre>
      </Update>

      <Update
        id="update-2026-12-26-autoscroll"
        date="December 26, 2026"
        title="The auto-scroll this page describes wasn't wired up"
      >
        <p>
          The auto-scroll answer above says to follow new content while the
          reader is within 100px of the bottom. The demo never did.{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            useAutoScroll
          </code>{" "}
          listened for scroll events and offered a{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">
            scrollToBottom
          </code>
          , and the only caller was the Scroll to bottom button. Content growing
          doesn&apos;t fire a scroll event, so once the 500px box filled, the
          streamed text, tool cards and approval gate landed below the fold, and
          the button didn&apos;t show either.
        </p>
        <p className="text-muted">
          The hook takes a value that changes as the content grows, and the
          page passes the agent&apos;s state, which is a new snapshot on every
          event. When it changes and the reader is near the bottom, the hook
          sets <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">scrollTop</code> to{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">scrollHeight</code>. It
          doesn&apos;t call <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">scrollTo</code>,
          because jsdom doesn&apos;t implement it and the page&apos;s render
          test would throw. Scroll up and it leaves you alone. I haven&apos;t
          watched it in a real browser yet.
        </p>
      </Update>

      <Update
        id="update-2026-12-26-cancel-stream"
        date="December 26, 2026"
        title="Stop didn't stop the stream"
      >
        <p>
          The chat above says to cancel with an AbortController, and the demo
          had one, but aborting it never reached the stream. Stop, Reset and
          Deny only changed the state, so the mock script&apos;s timers kept
          firing into a buffer nobody read, and a run denied or stopped at the
          approval pause waited forever. Leaving the page mid-run left all of
          that running behind it.
        </p>
        <pre className="mt-3 overflow-x-auto rounded-lg bg-surface p-3 text-[13px] font-mono text-foreground">
          {`controller.signal.addEventListener(
  "abort",
  () => void reader.cancel().catch(() => {}),
  { once: true },
);`}
        </pre>
        <p className="text-muted">
          With that, every <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">abort()</code> the
          hook already made reaches the reader. Deny aborts the run too, and an
          unmount aborts anything still going. The mock stream already had a{" "}
          <code className="rounded bg-surface px-1 py-0.5 text-[13px] font-mono text-foreground">cancel()</code> that unblocks its
          pause; nothing had called it. Nothing changes on screen.
        </p>
      </Update>

      <WhatsNext
        nowShipped={[
          "Server-sent events rather than WebSockets, because the traffic is one-directional and a full duplex channel would be machinery with nothing to carry.",
          "fetch with a ReadableStream instead of EventSource, which is what makes POST bodies and headers possible.",
          "State machines over booleans, so impossible combinations cannot be represented rather than merely avoided.",
          "The run lifecycle is an XState machine rather than a hand-guarded reducer, with the same hook API and the same spec.",
          "Stopping, resetting, denying or leaving the page cancels the stream itself, not just the state.",
        ]}
        couldImprove={[
          "The stream read loop still lives in the hook. Moving it into an invoked XState actor would put the whole run in one place, at the price of a much bigger diff than this change was worth.",
          "Reconnection is naive. A dropped stream restarts rather than resuming from the last event id, which the SSE protocol already supports.",
          "There is no backpressure story — a fast producer and a slow consumer have not been tested against each other.",
          "The patterns are demonstrated but not extracted, so using one elsewhere means reading this page and reimplementing.",
        ]}
        upcoming={[
          "Nothing scheduled. This documents patterns rather than a feature that accrues work, and inventing a roadmap for it would be dishonest.",
        ]}
      />
    </ThoughtLayout>
  );
}
