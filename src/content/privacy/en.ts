import { COMPANY } from "@/lib/company";
import type { PrivacyPolicy } from "./types";

const policy: PrivacyPolicy = {
  title: "Privacy policy",
  updated: "Last updated",
  intro:
    "This page explains what personal data Artlyo collects, why we need it, who can see it and what you can ask us to do with it.",
  sections: [
    {
      title: "Who we are",
      intro: "Artlyo is run by the company below. It is responsible for your personal data (the “controller”).",
      items: [
        ["Company", COMPANY.name],
        ["Registration number", COMPANY.regNo],
        ["Registered address", COMPANY.address],
        ["Email", COMPANY.email],
        ["Phone", COMPANY.phone],
      ],
    },
    {
      title: "What we collect and why",
      items: [
        [
          "Artist account",
          "When you continue with Google, we receive your name, email address, Google account ID and a link to your Google profile photo. We use this to create your account and sign you in. Legal basis: our agreement with you.",
        ],
        [
          "Artist page",
          "The details and photos you add yourself: artist name, city, country, bio, website, Instagram and artworks. Location data hidden in photos is removed before upload. Legal basis: our agreement with you.",
        ],
        [
          "Purchase inquiries",
          "Your name, email address, message, chosen language and the artwork you ask about. We use this so that you can get an answer. Legal basis: steps you ask for before a purchase.",
        ],
        [
          "Artist applications",
          "If you apply with the form instead of Google: your name, email address, portfolio link and what you tell us about your work. Legal basis: steps you ask for before joining Artlyo.",
        ],
        [
          "Emails to us",
          "Your email address and what you write. Legal basis: our legitimate interest in answering you.",
        ],
        [
          "Technical data",
          "Our hosting providers record data such as IP address, browser type and time of visit. This keeps the site working and secure. Legal basis: our legitimate interest in a safe website.",
        ],
      ],
      outro: [
        "We do not sell personal data, show advertising or use analytics trackers. Artlyo does not take payments on this website.",
      ],
    },
    {
      title: "Data from Google",
      intro:
        "We use the information we receive from Google only to create your account, sign you in and contact you about your account. We never see your Google password, and we have no access to your Gmail, contacts or files.",
      outro: [
        "Artlyo's use and transfer of information received from Google APIs adheres to the Google API Services User Data Policy, including the Limited Use requirements.",
      ],
    },
    {
      title: "Who can see your data",
      items: [
        [
          "Everyone",
          "Once we approve an artist, their page and visible artworks are public. The email address you sign in with is not shown there.",
        ],
        [
          "Artists",
          "A registered artist sees the inquiries about their own artworks, including the buyer's name and email address. The artist is then responsible for how they use them.",
        ],
        [
          "Our service providers",
          "Supabase (database, sign-in and photo storage), Vercel (website hosting), Hostinger (email) and Google (sign-in).",
        ],
        ["Authorities", "Only when the law requires it."],
      ],
      outro: [
        "Our database and photo storage are in Germany, in the EU. Some providers may also process data outside the European Economic Area, for example in the USA. Such transfers rely on safeguards recognised under EU law, such as the Standard Contractual Clauses or the EU-US Data Privacy Framework.",
      ],
    },
    {
      title: "How long we keep it",
      items: [
        [
          "Account and artist page",
          "Until you ask us to delete your account. We do this within 30 days. You can change your profile and delete artworks yourself at any time.",
        ],
        [
          "Inquiries, applications and emails",
          "For as long as we need them to answer and follow up on your request, or until you ask us to delete them.",
        ],
        [
          "Exceptions",
          "We keep some data longer if the law requires it, for example for accounting, or if we need it to settle a dispute.",
        ],
      ],
    },
    {
      title: "Cookies",
      intro: "We only use cookies the site needs to work, so there is no cookie banner.",
      items: [
        ["Language", "Remembers the language you chose (NEXT_LOCALE)."],
        ["Sign-in", "Keeps artists signed in (names starting with “sb-”)."],
        ["Security", "Our sign-in provider may set a short-lived cookie that blocks bots (__cf_bm)."],
      ],
    },
    {
      title: "Your rights",
      intro: "You can ask us at any time to:",
      items: [
        ["Access", "tell you what data we have about you and give you a copy;"],
        ["Correction", "fix data that is wrong or incomplete;"],
        ["Deletion", "delete your data or your whole account;"],
        ["Restriction and objection", "limit or stop a certain use of your data;"],
        ["Portability", "give you your data in a format you can take elsewhere."],
      ],
      outro: [
        `Write to ${COMPANY.email}. We reply within one month, free of charge. We may ask you to confirm who you are.`,
        "If you are unhappy with our answer, you can complain to the Data State Inspectorate of Latvia (Datu valsts inspekcija, www.dvi.gov.lv) or to the authority in your own EU country.",
        "A person, not a computer, decides whether an artist is approved.",
      ],
    },
    {
      title: "Changes",
      intro:
        "If we change how we use personal data, we update this page and the date at the top. We tell registered artists about important changes by email.",
    },
  ],
};

export default policy;
