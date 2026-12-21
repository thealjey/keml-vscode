import {
  getDefaultHTMLDataProvider,
  type HTMLDataV1,
  MarkupKind,
  newHTMLDataProvider,
} from "vscode-html-languageservice";
import { CUSTOM_EVENT_DESCRIPTIONS } from "../action/event/getEventAttrs.mts";
import { mergeDefinitions } from "./mergeDefinitions.mts";

const customData: HTMLDataV1 = {
  version: 1.1,
  globalAttributes: [
    ...Object.entries(CUSTOM_EVENT_DESCRIPTIONS).map(([name, description]) => ({
      name: `on${name}`,
      description: { kind: MarkupKind.Markdown, value: description },
    })),
    ...(
      [
        ["href", "GET"],
        ["action", "GET"],
        ["src", "GET"],
        ["get", "GET"],
        ["data", "GET"],
        ["post", "POST"],
        ["put", "PUT"],
        ["delete", "DELETE"],
        ["query", "QUERY"],
        ["patch", "PATCH"],
      ] as const
    ).map(([name, method]) => ({
      name,
      description: {
        kind: MarkupKind.Markdown,
        value: `**Attribute**: \`${name}\`

* Configures the endpoint route for this element.
* Supports "about:blank" and "javascript:" endpoints.
* Relative paths are resolved and trailing slashes are enforce.
* Selects the \`${method}\` HTTP method.`,
      },
    })),
    {
      name: "method",
      valueSet: "method",
      description: {
        kind: MarkupKind.Markdown,
        value: `**Attribute**: \`method\`

💡 Example:
\`\`\`html
<input post="/foo" method="PUT">
\`\`\`
→ Sets the method to "PUT", overriding "post".`,
      },
    },
    {
      name: "fetch",
      description: {
        kind: MarkupKind.Markdown,
        value: `**Attribute**: \`fetch\`

* Consumes an event action.
* Specializes on converting an event action into result actions using a
  resolver.
`,
      },
    },
    {
      name: "timeout",
      description: {
        kind: MarkupKind.Markdown,
        value: `**Attribute**: \`timeout\`

* Specifies a timeout in milliseconds.
* Applies only to the initial handshake, not the entire request duration.
* Aborts the request if a response is not received within the specified time.

💡 Example:
\`\`\`html
<div fetch="search" timeout="300"></div>
\`\`\`
`,
      },
    },
    {
      name: "multiplex",
      valueSet: "multiplex",
      description: {
        kind: MarkupKind.Markdown,
        value: `**Attribute**: \`multiplex\`

This feature controls how requests and their responses are handled when an
element sends multiple requests before the previous ones have concluded.
`,
      },
    },
    {
      name: "debounce",
      description: {
        kind: MarkupKind.Markdown,
        value: `**Attribute**: \`debounce\`

Specifies a debounce delay in milliseconds.

💡 Example:
\`\`\`html
<div fetch="search" debounce="300"></div>
\`\`\`
`,
      },
    },
    {
      name: "throttle",
      description: {
        kind: MarkupKind.Markdown,
        value: `**Attribute**: \`throttle\`

Specifies a throttle interval in milliseconds.

💡 Example:
\`\`\`html
<div fetch="search" throttle="300"></div>
\`\`\`
`,
      },
    },
    {
      name: "sse",
      description: {
        kind: MarkupKind.Markdown,
        value: `**Attribute**: \`sse\`

Subscribes the element to a Server-Sent Event.

💡 Example:
\`\`\`html
<div sse="hello" src="/events" result="foo bar"></div>
\`\`\`
`,
      },
    },
    {
      name: "reset",
      description: {
        kind: MarkupKind.Markdown,
        value: `**Attribute**: \`reset\`

* Consumes an event action.
* Calls a \`reset(): void\` method on an element if available.

💡 Example:
\`\`\`html
<form reset="resetForm"></form>
\`\`\``,
      },
    },
    {
      name: "cancel",
      description: {
        kind: MarkupKind.Markdown,
        value: `**Attribute**: \`cancel\`

* Consumes an event action.
* Calls the global \`clearTimeout\` function with the value of the \`timeoutId\`
  property of the element instance (set by \`debounce\` and \`throttle\`).

💡 Example:
\`\`\`html
<div fetch="foo" debounce="100" cancel="bar"></div>
\`\`\`
`,
      },
    },
    {
      name: "abort",
      description: {
        kind: MarkupKind.Markdown,
        value: `**Attribute**: \`abort\`

* Consumes an event action.
* Aborts all pending resolvers.

💡 Example:
\`\`\`html
<div fetch="foo" abort="bar"></div>
\`\`\`
→ "foo" starts a request${"  "}
→ and "bar" aborts it if it is still pending
`,
      },
    },
    {
      name: "scroll",
      description: {
        kind: MarkupKind.Markdown,
        value: `**Attribute**: \`scroll\`

* Consumes an event action.
* Scrolls the element.

💡 Example:
\`\`\`html
<div scroll="scrollDiv" top="center" behavior="smooth"></div>
\`\`\`
`,
      },
    },
    {
      name: "navigate",
      description: {
        kind: MarkupKind.Markdown,
        value: `**Attribute**: \`navigate\`

* Consumes an event action.
* Handles navigation between pages.
`,
      },
    },
    {
      name: "relative",
      valueSet: "v",
      description: {
        kind: MarkupKind.Markdown,
        value: `**Attribute**: \`relative\`

Modifier for \`scroll\` that switches it to use \`scrollBy\` instead of
\`scroll\`.
`,
      },
    },
    {
      name: "behavior",
      valueSet: "behavior",
      description: {
        kind: MarkupKind.Markdown,
        value: `**Attribute**: \`behavior\`

Specifies scrolling behavior for \`scroll\`.
`,
      },
    },
    {
      name: "top",
      valueSet: "scrollPosition",
      description: {
        kind: MarkupKind.Markdown,
        value: `**Attribute**: \`top\`

Specifies vertical scroll position or offset.
`,
      },
    },
    {
      name: "left",
      valueSet: "scrollPosition",
      description: {
        kind: MarkupKind.Markdown,
        value: `**Attribute**: \`left\`

Specifies horizontal scroll position or offset.
`,
      },
    },
    {
      name: "log",
      valueSet: "v",
      description: {
        kind: MarkupKind.Markdown,
        value: `**Attribute**: \`log\`

Enables runtime logging for debugging purposes.
`,
      },
    },
    {
      name: "measure",
      valueSet: "measure",
      description: {
        kind: MarkupKind.Markdown,
        value: `**Attribute**: \`measure\`

Selects which measurement strategy is used for the referenced element size.
`,
      },
    },
    {
      name: "result",
      description: {
        kind: MarkupKind.Markdown,
        value: `**Attribute**: \`result\`

Outputs result actions.
`,
      },
    },
    {
      name: "failure",
      description: {
        kind: MarkupKind.Markdown,
        value: `**Attribute**: \`failure\`

Outputs result actions for unsuccessful responses.
`,
      },
    },
    {
      name: "success",
      description: {
        kind: MarkupKind.Markdown,
        value: `**Attribute**: \`success\`

Outputs result actions for successful responses.
`,
      },
    },
    {
      name: "render",
      description: {
        kind: MarkupKind.Markdown,
        value: `**Attribute**: \`render\`

* Consumes a result action.
* Renders server results.

💡 Example:
\`\`\`html
<div render="userCount"></div>
\`\`\``,
      },
    },
    {
      name: "select",
      description: {
        kind: MarkupKind.Markdown,
        value: `**Attribute**: \`select\`

An XPath expression that controls which part of the result \`Document\` is going
to be rendered. Defaults to selecting all child nodes of the body tag.`,
      },
    },
    {
      name: "position",
      valueSet: "position",
      description: {
        kind: MarkupKind.Markdown,
        value: `**Attribute**: \`position\`

Controls how an element renders the server result.

💡 Example:
\`\`\`html
<div render="userCount" position="prepend"></div>
\`\`\`
`,
      },
    },
    {
      name: "key",
      description: {
        kind: MarkupKind.Markdown,
        value: `**Attribute**: \`key\`

This attribute serves the same function as it does in frameworks such as
ReactJS: it is a hint to the DOM patcher that helps it distinguish between
otherwise similar-looking elements.

* Use it only for same-tag siblings that can be reordered, inserted, or removed.
* Do not use it to represent text or attribute differences.
* Treat it as stable identity, not as data.
`,
      },
    },
    {
      name: "transition",
      valueSet: "v",
      description: {
        kind: MarkupKind.Markdown,
        value: `**Attribute**: \`transition\`

* Enables View Transitions for the \`render\` attribute.

💡 Example:
\`\`\`html
<div render="foo" transition></div>
\`\`\``,
      },
    },
    {
      name: "if:intersects",
      description: {
        kind: MarkupKind.Markdown,
        value: `**Attribute**: \`if:intersects\`

* Outputs state actions.
* Represents a viewport or a parent scrolling element intersection condition.
`,
      },
    },
    {
      name: "if:loading",
      description: {
        kind: MarkupKind.Markdown,
        value: `**Attribute**: \`if:loading\`

* Outputs state actions.
* Represents a condition that is true if an element has at least one pending
  resolver.
`,
      },
    },
    {
      name: "if:failure",
      description: {
        kind: MarkupKind.Markdown,
        value: `**Attribute**: \`if:failure\`

* Outputs state actions.
* Represents a condition that is true if the last submitted resolver of an
  element has failed.
`,
      },
    },
    {
      name: "if:success",
      description: {
        kind: MarkupKind.Markdown,
        value: `**Attribute**: \`if:success\`

* Outputs state actions.
* Represents a condition that is true if the last submitted resolver of an
  element has succeeded.
`,
      },
    },
    {
      name: "if:timeout",
      description: {
        kind: MarkupKind.Markdown,
        value: `**Attribute**: \`if:timeout\`

* Outputs state actions.
* Represents a condition that is true if the last submitted resolver did not
  respond within the allowed time.
`,
      },
    },
    {
      name: "if",
      description: {
        kind: MarkupKind.Markdown,
        value: `**Attribute**: \`if\`

* Consumes a state action.
* Any attribute prefixed with \`x-\` will be applied when the state action is ON
  and reverted when the state action is OFF.
`,
      },
    },
    {
      name: "name",
      description: {
        kind: MarkupKind.Markdown,
        value: `**Attribute**: \`name\`

This is just a "name" attribute that normally only form fields have, but
applicable to any element.

💡 Example:
\`\`\`html
<div name="lastName" value="Doe"></div>
\`\`\``,
      },
    },
    {
      name: "value",
      description: {
        kind: MarkupKind.Markdown,
        value: `**Attribute**: \`value\`

This is just a "value" attribute that normally only form fields have, but
applicable to any element.

💡 Example:
\`\`\`html
<div name="lastName" value="Doe"></div>
\`\`\``,
      },
    },
    {
      name: "credentials",
      valueSet: "credentials",
      description: {
        kind: MarkupKind.Markdown,
        value: `**Attribute**: \`credentials\`

[MDN credentials](https://developer.mozilla.org/en-US/docs/Web/API/RequestInit#credentials)
`,
      },
    },
    {
      name: "cache",
      valueSet: "cache",
      description: {
        kind: MarkupKind.Markdown,
        value: `**Attribute**: \`cache\`

[MDN cache](https://developer.mozilla.org/en-US/docs/Web/API/RequestInit#cache)
`,
      },
    },
    {
      name: "integrity",
      description: {
        kind: MarkupKind.Markdown,
        value: `**Attribute**: \`integrity\`

[MDN integrity](https://developer.mozilla.org/en-US/docs/Web/API/RequestInit#integrity)
`,
      },
    },
    {
      name: "keepalive",
      valueSet: "v",
      description: {
        kind: MarkupKind.Markdown,
        value: `**Attribute**: \`keepalive\`

[MDN keepalive](https://developer.mozilla.org/en-US/docs/Web/API/RequestInit#keepalive)
`,
      },
    },
    {
      name: "mode",
      valueSet: "mode",
      description: {
        kind: MarkupKind.Markdown,
        value: `**Attribute**: \`mode\`

[MDN mode](https://developer.mozilla.org/en-US/docs/Web/API/RequestInit#mode)
`,
      },
    },
    {
      name: "priority",
      valueSet: "priority",
      description: {
        kind: MarkupKind.Markdown,
        value: `**Attribute**: \`priority\`

[MDN priority](https://developer.mozilla.org/en-US/docs/Web/API/RequestInit#priority)
`,
      },
    },
    {
      name: "redirect",
      valueSet: "redirect",
      description: {
        kind: MarkupKind.Markdown,
        value: `**Attribute**: \`redirect\`

[MDN redirect](https://developer.mozilla.org/en-US/docs/Web/API/RequestInit#redirect)
`,
      },
    },
    {
      name: "referrer-policy",
      description: {
        kind: MarkupKind.Markdown,
        value: `**Attribute**: \`referrer-policy\`

[MDN referrerPolicy](https://developer.mozilla.org/en-US/docs/Web/API/RequestInit#referrerpolicy)
`,
      },
    },
    {
      name: "referrer",
      description: {
        kind: MarkupKind.Markdown,
        value: `**Attribute**: \`referrer\`

[MDN referrer](https://developer.mozilla.org/en-US/docs/Web/API/RequestInit#referrer)
`,
      },
    },
    {
      name: "navigate-method",
      valueSet: "navigateMethod",
      description: {
        kind: MarkupKind.Markdown,
        value: `**Attribute**: \`navigate-method\`

Selects the navigation method.
`,
      },
    },
    {
      name: "once",
      valueSet: "v",
      description: {
        kind: MarkupKind.Markdown,
        value: `**Attribute**: \`once\`

A fetch starts up, awaits a rate limiting delay, validates the element value,
calls the resolver to get a response, and extracts the results.

When the renderer sees those results if \`once\` is present, it removes the
fetch attribute, effectively disabling any future requests.

If either the rate limiting delay is cancelled or the element does not validate
successfully, fetch does not proceed, and subsequently is not affected by once.

💡 Example:
\`\`\`html
<input fetch="save" once>
\`\`\`
`,
      },
    },
    {
      name: 'h-${1:headerName}="${2:headerValue}"',
      description: {
        kind: MarkupKind.Markdown,
        value: `**Attribute**: \`h-*\`

Adds arbitrary HTTP request headers to outgoing network requests.`,
      },
    },
  ],
  tags: [
    "input",
    "select",
    "textarea",
    "form",
    "button",
    "output",
    "object",
    "fieldset",
  ].map(name => ({
    name,
    attributes: [
      {
        name: "if:invalid",
        description: {
          kind: MarkupKind.Markdown,
          value: `**Attribute**: \`if:invalid\`

* Outputs state actions.
* Represents a condition that is true if an element's value is invalid.
`,
        },
      },
      ...(["input", "select", "textarea"].includes(name) ?
        [
          {
            name: "if:value",
            description: {
              kind: MarkupKind.Markdown,
              value: `**Attribute**: \`if:value\`

* Outputs state actions.
* Represents a condition that is true if an element's value is truthy.
`,
            },
          },
        ]
      : []),
    ],
  })),
  valueSets: [
    {
      name: "position",
      values: [
        {
          name: "replaceChildren",
          description: `* Replaces **all children** of the element with the server result. This is the default behavior.`,
        },
        {
          name: "replaceWith",
          description: `* Replaces the **entire element** with the server result.`,
        },
        {
          name: "before",
          description: `* Inserts the server result directly **before** the element.`,
        },
        {
          name: "after",
          description: `* Inserts the server result directly **after** the element.`,
        },
        {
          name: "prepend",
          description: `* Prepends the server result as the **first child** of the element.`,
        },
        {
          name: "append",
          description: `* Appends the server result as the **last child** of the element.`,
        },
      ].map(({ name, description }) => ({
        name,
        description: {
          kind: MarkupKind.Markdown,
          value: `**Value**: \`${name}\`

${description}

💡 Example:
\`\`\`html
<div render="userCount" position="${name}"></div>
\`\`\``,
        },
      })),
    },
    {
      name: "navigateMethod",
      values: [
        {
          name: "pushState",
          description: `* Uses the **History API** to push a new state without reloading the page.`,
        },
        {
          name: "replaceState",
          description: `* Uses the **History API** to replace the current state without reloading the page.`,
        },
        {
          name: "assign",
          description:
            "* Performs a **full page navigation** to the target URL using `location.assign()`.",
        },
        {
          name: "replace",
          description:
            "* Performs a **full page navigation** to the target URL using `location.replace()`, replacing the current history entry.",
        },
      ].map(({ name, description }) => ({
        name,
        description: {
          kind: MarkupKind.Markdown,
          value: `**Value**: \`${name}\`

${description}

💡 Example:
\`\`\`html
<div navigate="action1" navigate-method="${name}"></div>
\`\`\``,
        },
      })),
    },
    {
      name: "method",
      values: ["get", "post", "put", "delete", "patch", "query"].map(name => ({
        name,
        description: {
          kind: MarkupKind.Markdown,
          value: `**Value**: \`${name}\`

* Overrides the HTTP method.

💡 Example:
\`\`\`html
<input fetch="loadData" src="/todos" method="${name}">
\`\`\``,
        },
      })),
    },
    {
      name: "behavior",
      values: [
        {
          name: "auto",
          description: {
            kind: MarkupKind.Markdown,
            value: `**Value**: \`auto\`

Uses the browser's default scrolling behavior.

Scrolling occurs without forcing animation and typically happens instantly,
depending on the user agent.`,
          },
        },
        {
          name: "instant",
          description: {
            kind: MarkupKind.Markdown,
            value: `**Value**: \`instant\`

Forces scrolling to happen immediately, without animation.

The element jumps directly to the resolved position, bypassing any smooth
scrolling behavior.`,
          },
        },
        {
          name: "smooth",
          description: {
            kind: MarkupKind.Markdown,
            value: `**Value**: \`smooth\`

Enables animated scrolling to the target position.

The element transitions gradually toward the resolved position instead of
jumping instantly.`,
          },
        },
      ],
    },
    {
      name: "measure",
      values: [
        {
          name: "borderBoxSize",
          description: {
            kind: MarkupKind.Markdown,
            value: `**Value**: \`borderBoxSize\`

Measures the element's border box size.

Includes:
- content
- padding
- border

Excludes:
- margin

This is the default measurement mode and matches \`ResizeObserverEntry.borderBoxSize\`.`,
          },
        },
        {
          name: "contentBoxSize",
          description: {
            kind: MarkupKind.Markdown,
            value: `**Value**: \`contentBoxSize\`

Measures the element's content box size.

Includes:
- content

Excludes:
- padding
- border
- margin

Matches \`ResizeObserverEntry.contentBoxSize\`.`,
          },
        },
        {
          name: "devicePixelContentBoxSize",
          description: {
            kind: MarkupKind.Markdown,
            value: `**Value**: \`devicePixelContentBoxSize\`

Measures the element's content box size in device pixels instead of CSS pixels.

Useful for:
- high-DPI rendering
- canvas synchronization
- pixel-accurate drawing

Matches \`ResizeObserverEntry.devicePixelContentBoxSize\`.`,
          },
        },
        {
          name: "contentRect",
          description: {
            kind: MarkupKind.Markdown,
            value: `**Value**: \`contentRect\`

Measures the element using the legacy \`contentRect\` rectangle.

Returns dimensions of the content area in CSS pixels.

Matches \`ResizeObserverEntry.contentRect\`.`,
          },
        },
      ],
    },
    {
      name: "scrollPosition",
      values: [
        {
          name: "start",
          description: {
            kind: MarkupKind.Markdown,
            value: `**Value**: \`start\`

Scrolls to the start of the element.

The scroll position is set to the top (for vertical scrolling) or left
(for horizontal scrolling).`,
          },
        },
        {
          name: "center",
          description: {
            kind: MarkupKind.Markdown,
            value: `**Value**: \`center\`

Scrolls to the center of the element.

The scroll position is set so that the middle of the scrollable content
is visible.`,
          },
        },
        {
          name: "end",
          description: {
            kind: MarkupKind.Markdown,
            value: `**Value**: \`end\`

Scrolls to the end of the element.

The scroll position is set to the bottom (for vertical scrolling) or right
(for horizontal scrolling).`,
          },
        },
        {
          name: "<number>",
          description: {
            kind: MarkupKind.Markdown,
            value: `**Value**: \`<number>\`

A numeric value representing a scroll offset in pixels.

- Positive values scroll forward (down or right).
- Negative values scroll backward (up or left) when used with \`relative\`.

When used without \`relative\`, negative values have undefined behavior.`,
          },
        },
      ],
    },
    {
      name: "multiplex",
      values: [
        {
          name: "parallel",
          description: {
            kind: MarkupKind.Markdown,
            value: `**Value**: \`parallel\` (default)

Process each response as soon as it is ready.`,
          },
        },
        {
          name: "replace",
          description: {
            kind: MarkupKind.Markdown,
            value: `**Value**: \`replace\`

Cancel/discard all existing requests before proceeding.`,
          },
        },
        {
          name: "queue",
          description: {
            kind: MarkupKind.Markdown,
            value: `**Value**: \`queue\`

Process responses in the order the requests were sent.`,
          },
        },
        {
          name: "ignore",
          description: {
            kind: MarkupKind.Markdown,
            value: `**Value**: \`ignore\`

Do nothing if another request is currently active.`,
          },
        },
      ],
    },
    {
      name: "credentials",
      values: [
        {
          name: "same-origin",
          description: {
            kind: MarkupKind.Markdown,
            value: `**Value**: \`same-origin\` (default)

Only send and include credentials for same-origin requests.`,
          },
        },
        {
          name: "include",
          description: {
            kind: MarkupKind.Markdown,
            value: `**Value**: \`include\`

Always include credentials, even for cross-origin requests.`,
          },
        },
        {
          name: "omit",
          description: {
            kind: MarkupKind.Markdown,
            value: `**Value**: \`omit\`

Never send credentials in the request or include credentials in the response.`,
          },
        },
      ],
    },
    {
      name: "cache",
      values: [
        {
          name: "default",
          description: {
            kind: MarkupKind.Markdown,
            value: `**Value**: \`default\`

The browser looks in its HTTP cache for a response matching the request.

* If there is a match and it is
  [fresh](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching#fresh_and_stale_based_on_age),
  it will be returned from the cache.
* If there is a match but it is
  [stale](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching#fresh_and_stale_based_on_age),
  the browser will make a
  [conditional request](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Conditional_requests)
  to the remote server. If the server indicates that the resource has not
  changed, it will be returned from the cache. Otherwise the resource will be
  downloaded from the server and the cache will be updated.
* If there is no match, the browser will make a normal request, and will update
  the cache with the downloaded resource.`,
          },
        },
        {
          name: "no-store",
          description: {
            kind: MarkupKind.Markdown,
            value: `**Value**: \`no-store\`

The browser fetches the resource from the remote server without first looking in
the cache, and will not update the cache with the downloaded resource.`,
          },
        },
        {
          name: "reload",
          description: {
            kind: MarkupKind.Markdown,
            value: `**Value**: \`reload\`

The browser fetches the resource from the remote server without first looking in
the cache, but then will update the cache with the downloaded resource.`,
          },
        },
        {
          name: "no-cache",
          description: {
            kind: MarkupKind.Markdown,
            value: `**Value**: \`no-cache\`

The browser looks in its HTTP cache for a response matching the request.

* If there is a match, fresh or stale, the browser will make a
  [conditional request](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Conditional_requests)
  to the remote server. If the server indicates that the resource has not
  changed, it will be returned from the cache. Otherwise the resource will be
  downloaded from the server and the cache will be updated.
* If there is no match, the browser will make a normal request, and will update
  the cache with the downloaded resource.`,
          },
        },
        {
          name: "force-cache",
          description: {
            kind: MarkupKind.Markdown,
            value: `**Value**: \`force-cache\`

The browser looks in its HTTP cache for a response matching the request.

* If there is a match, fresh or stale, it will be returned from the cache.
* If there is no match, the browser will make a normal request, and will update
  the cache with the downloaded resource.`,
          },
        },
        {
          name: "only-if-cached",
          description: {
            kind: MarkupKind.Markdown,
            value: `**Value**: \`only-if-cached\`

The browser looks in its HTTP cache for a response matching the request.

* If there is a match, fresh or stale, it will be returned from the cache.
* If there is no match, a network error is returned.`,
          },
        },
      ],
    },
    {
      name: "mode",
      values: [
        {
          name: "cors",
          description: {
            kind: MarkupKind.Markdown,
            value: `**Value**: \`cors\` (default)

If the request is cross-origin then it will use the
[Cross-Origin Resource Sharing (CORS)](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS)
mechanism. Only
[CORS-safelisted response headers](https://developer.mozilla.org/en-US/docs/Glossary/CORS-safelisted_response_header)
are exposed in the response.`,
          },
        },
        {
          name: "same-origin",
          description: {
            kind: MarkupKind.Markdown,
            value: `**Value**: \`same-origin\`

Disallows cross-origin requests. If a \`same-origin\` request is sent to a
different origin, the result is a network error.`,
          },
        },
        {
          name: "no-cors",
          description: {
            kind: MarkupKind.Markdown,
            value: `**Value**: \`no-cors\`

Disables CORS for cross-origin requests. This option comes with the following
restrictions:

* The method may only be one of \`HEAD\`, \`GET\` or \`POST\`.
* The headers may only be
  [CORS-safelisted request headers](https://developer.mozilla.org/en-US/docs/Glossary/CORS-safelisted_request_header),
  with the additional restriction that the
  [Range](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Range)
  header is also not allowed. This also applies to any headers added by service
  workers.
* The response is _opaque_, meaning that its headers and body are not available
  to JavaScript, and its
  [status code](https://developer.mozilla.org/en-US/docs/Web/API/Response/status)
  is always \`0\`.

The main application for \`no-cors\` is for a service worker: although the
response to a \`no-cors\` request can't be read by JavaScript, it can be cached
by a service worker and then used as a response to an intercepted fetch request.
Note that in this situation you don't know whether the request succeeded or not,
so you should adopt a caching strategy which enables the cached response to be
updated from the network (such as
[cache first with cache refresh](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Caching#cache_first_with_cache_refresh)).`,
          },
        },
      ],
    },
    {
      name: "priority",
      values: [
        {
          name: "auto",
          description: {
            kind: MarkupKind.Markdown,
            value: `**Value**: \`auto\` (default)

No user preference for the fetch priority. It is used if no value is set or if
an invalid value is set.`,
          },
        },
        {
          name: "high",
          description: {
            kind: MarkupKind.Markdown,
            value: `**Value**: \`high\`

A high priority fetch request relative to other requests of the same type.`,
          },
        },
        {
          name: "low",
          description: {
            kind: MarkupKind.Markdown,
            value: `**Value**: \`low\`

A low priority fetch request relative to other requests of the same type.`,
          },
        },
      ],
    },
    {
      name: "redirect",
      values: [
        {
          name: "follow",
          description: {
            kind: MarkupKind.Markdown,
            value: `**Value**: \`follow\` (default)

Automatically follow redirects.`,
          },
        },
        {
          name: "error",
          description: {
            kind: MarkupKind.Markdown,
            value: `**Value**: \`error\`

Reject with a network error when a redirect status is returned.`,
          },
        },
        {
          name: "manual",
          description: {
            kind: MarkupKind.Markdown,
            value: `**Value**: \`manual\`

Return a response with almost all fields filtered out, to enable a service
worker to store the response and later replay it.`,
          },
        },
      ],
    },
  ],
};

export const staticProvider = newHTMLDataProvider("keml", customData);

export const defaultProvider = getDefaultHTMLDataProvider();

export const getId = staticProvider.getId.bind(staticProvider);

export const providedTags = mergeDefinitions(
  staticProvider.provideTags(),
  defaultProvider.provideTags(),
);

export const provideTags = () => providedTags;
