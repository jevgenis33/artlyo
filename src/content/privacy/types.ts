export interface PolicySection {
  title: string;
  intro?: string;
  /** [term, explanation] */
  items?: [string, string][];
  outro?: string[];
}

export interface PrivacyPolicy {
  title: string;
  updated: string;
  intro: string;
  sections: PolicySection[];
}
