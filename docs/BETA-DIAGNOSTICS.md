# Beta 2 — touch diagnostics

Isolated application ID com.almekhlafi.beta. No stable/main release or merge.

Capture once normally and once BEFORE refreshing a stuck page using تقرير Beta. The panel contains a selectable local JSON report; no automatic transmission. Closing the panel does not reset counters.

Schema 2 includes window/document capture and body/document/window propagation counts, a capped 96-record timeline of event suppression and propagation, at most 16 script error locations (no messages/stacks/URLs), script initialization checkpoints, enabled native gesture settings, home guard and internal gesture/engine states. No continuous scans, movement-event recording, observers, network requests, synthetic input or recovery timers. Pending pointer IDs capped at 32.

Event methods are wrapped only in Beta to record preventDefault/stopPropagation/stopImmediatePropagation on discrete touch/pointer/click events. Original method, receiver, arguments, return and exception behavior retained. Instrumentation adds overhead, especially stack classification on suppressed events, and can affect timing; not proof of production equivalence. Source classification is best-effort and unknown is expected for bundled anonymous scripts. Same-document SPA navigation retains counters; reload clears them. Flags/settings/checkpoints distinguish disabled, not-entered, partially initialized and ready gesture scripts. gesture=null alone is not a diagnosis.

Limitations: no Android-native input trace, no access to closed handler-local state beyond provided accessors, no listener-by-listener attribution, no report if page JS cannot run. Equal capture counters do not prove downstream delivery. Cancellations during scrolling are normal. Temporary quiet=true after report button is expected. This is expanded coverage, not a guarantee of complete root-cause detection.

## Beta 3
Adds weakly held per-event IDs, trusted/touch counts, capture start/end timeline, and listener registration attribution via bundled-script checkpoints. EventTarget add/remove are wrapped for discrete diagnostic event types only, preserving callback identity, capture, once and signal through native registration. Listener IDs are session-local; unattributed is expected for site handlers and asynchronous registrations. Only numeric stack line/column pairs are exported, not filenames, messages or raw stacks. Timeline remains capped at 96 entries; exported listener metadata exists only on retained suppression records. Additional wrapping/stack capture can affect timing. Automated tests cover duplicate registration, removal, object callbacks, once and attribution, not every third-party framework. No claim of root cause yet.
