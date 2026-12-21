import { type IAttributeData, MarkupKind } from "vscode-html-languageservice";
import { getAllowModifier } from "./getAllowModifier.mts";
import { getEventModifier } from "./getEventModifier.mts";

export const CUSTOM_EVENT_DESCRIPTIONS: Record<string, string> = {
  reveal: `* Triggered when an element becomes visible in the viewport.`,
  conceal: `* Triggered when an element leaves the viewport after scrolling.`,
  navigate: `* Triggered on browser history changes via the History API.`,
  success: `* Triggered after rendering a successful result.`,
  failure: `* Triggered after rendering an unsuccessful result.`,
  result: `* Triggered after rendering a result regardless of success or failure.`,
  timeout: `* Triggered when a server request times out.`,
  discover: `* Triggered when the element is first discovered.`,
};

/**
 * Creates event-driven attribute metadata for a synthetic event system,
 * including a companion condition modifier attribute.
 */
export const getEventAttrs = (name: string): IAttributeData[] => [
  {
    name: `on:${name}`,
    description: {
      kind: MarkupKind.Markdown,
      value: `**Attribute**: \`on:${name}\`

${
  CUSTOM_EVENT_DESCRIPTIONS[name] ??
  `* Behaves like the native \`${name}\` event.`
}
* Outputs a list of event actions.

Example:
\`\`\`html
<button on:${name}="action1 action2"></button>
\`\`\`
`,
    },
  },
  getEventModifier(name),
  getAllowModifier(name),
];
