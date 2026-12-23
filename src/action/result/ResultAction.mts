import { Action, type Channel } from "../Action.mts";

/**
 * Defines the "result" action namespace, including output, input, and option
 * rules for render lifecycle attributes.
 */
export class ResultAction extends Action {
  override name: string = "result";
  override output: Channel[] = [
    [/^result$/, []],
    [/^success$/, []],
    [/^failure$/, []],
  ];
  override input: Channel[] = [
    [/^render$/, [/^(position|transition|select)$/]],
  ];
}
