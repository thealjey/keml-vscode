import { type IAttributeData, MarkupKind } from "vscode-html-languageservice";

/**
 * Creates metadata for an allow modifier attribute used to allow the native
 * handling of an event.
 */
export const getAllowModifier = (name: string): IAttributeData => ({
  name: `allow:${name}`,
  valueSet: "v",
  description: {
    kind: MarkupKind.Markdown,
    value: `**Attribute**: \`allow:${name}\`

Allows the browser's default handling of the \`${name}\` event to take place
alongside the KEML event action.

By default, KEML calls \`preventDefault()\` on the event before outputting its
action, preventing the browser's default behavior.`,
  },
});
