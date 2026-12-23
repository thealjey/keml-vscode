import { minimatch, type MinimatchOptions } from "minimatch";
import { languages, type DiagnosticSeverity, type Uri } from "vscode";

const options: MinimatchOptions = { dot: true };

function glob(this: string, pattern: string) {
  return (
    minimatch(this, pattern, options) ||
    minimatch(this, `**/${pattern}`, options) ||
    minimatch(this, `${pattern}/**`, options) ||
    minimatch(this, `**/${pattern}/**`, options)
  );
}

let languageIds: Set<string>;
let matcher: (value: string) => boolean;

export const config = {} as {
  UNRESOLVED: DiagnosticSeverity | undefined;
  UNUSED: DiagnosticSeverity | undefined;
  WARN_LOG: boolean;
  EXT_GLOB: string | null;
};

export const documents = new Map<string, Document>();

export const diagnosticCollection =
  languages.createDiagnosticCollection("KEML");

/**
 * Defines the set of supported language IDs for indexing.
 */
export const setLanguageIds = (value: Set<string>) => (languageIds = value);

/**
 * Retrieves the currently configured set of supported language IDs.
 */
export const getLanguageIds = () => languageIds;

/**
 * Configures file inclusion and exclusion rules for workspace matching.
 */
export const setGlobs = (exclude: string[], include: string[]) =>
  (matcher = (value: string) =>
    !exclude.some(glob, value) || include.some(glob, value));

/**
 * Checks whether a language ID is supported by the current configuration.
 */
export const matchLanguageId = (languageId: string) =>
  languageIds.has(languageId);

/**
 * Determines whether a file URI matches the configured include/exclude rules.
 */
export const matchUri = ({ path }: Uri) => matcher(path);
