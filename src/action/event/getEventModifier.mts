import { type IAttributeData, MarkupKind } from "vscode-html-languageservice";

/**
 * Creates metadata for an event modifier attribute used to conditionally gate
 * execution of corresponding event-driven actions.
 */
export const getEventModifier = (name: string): IAttributeData => ({
  name: `event:${name}`,
  description: {
    kind: MarkupKind.Markdown,
    value: `**Attribute**: \`event:${name}\`

A JavaScript expression that runs in the context of the current event object
and must evaluate to a truthy value for the actions to be produced.
`,
  },
});
