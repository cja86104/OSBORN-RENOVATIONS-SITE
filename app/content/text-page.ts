/** Wording for a plain reading page (Privacy, Accessibility): sections of paragraphs plus a contact line. */
export interface TextSection {
  readonly heading: string;
  readonly body: readonly string[];
}

export interface TextPageCopy {
  readonly title: string;
  readonly description: string;
  readonly updated: { readonly iso: string; readonly display: string };
  readonly sections: readonly TextSection[];
  readonly contact: { readonly heading: string; readonly intro: string };
}
