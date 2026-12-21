import type { IAttributeData } from "vscode-html-languageservice";
import { Action, type Channel } from "../Action.mts";
import { getEventAttrs } from "./getEventAttrs.mts";
import { getMutationAttrs } from "./getMutationAttrs.mts";

/**
 * Implements the "event" action namespace, mapping attribute patterns into
 * event trigger and modifier attribute definitions.
 */
export class EventAction extends Action {
  override name: string = "event";
  override otherPrefix: string[] = ["on:attr:"];
  override output: Channel[] = [[/^on:/, [/^(event|allow):/]]];
  override input: Channel[] = [
    [
      /^fetch$/,
      [
        /^h-/,
        /^(debounce|failure|if:failure|if:loading|if:timeout|once|redirect|throttle|method|abort|timeout|multiplex|cache|integrity|keepalive|mode|priority|referrer-policy|referrer)$/,
      ],
    ],
    [/^reset$/, []],
    [/^abort$/, []],
    [/^navigate$/, [/^navigate-method$/]],
    [/^cancel$/, []],
    [/^scroll$/, [/^(relative|behavior|top|left)$/]],
  ];

  override provideAttributes({ name }: IAttributeData): IAttributeData[] {
    const result = getMutationAttrs(name);

    return name.length > 2 && name.startsWith("on") ?
        result.concat(getEventAttrs(name.slice(2)))
      : result;
  }

  override testParent(parent: string, child: string): boolean {
    return child.startsWith("event:") && parent === "on:" + child.slice(6);
  }
}
