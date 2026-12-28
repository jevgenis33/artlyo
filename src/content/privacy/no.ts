import { COMPANY } from "@/lib/company";
import type { PrivacyPolicy } from "./types";

const policy: PrivacyPolicy = {
  title: "Personvernerklæring",
  updated: "Sist oppdatert",
  intro:
    "Her forklarer vi hvilke personopplysninger Artlyo samler inn, hvorfor vi trenger dem, hvem som kan se dem, og hva du kan be oss om.",
  sections: [
    {
      title: "Hvem vi er",
      intro: "Artlyo drives av selskapet nedenfor. Det er ansvarlig for personopplysningene dine (behandlingsansvarlig).",
      items: [
        ["Selskap", COMPANY.name],
        ["Registreringsnummer", COMPANY.regNo],
        ["Registrert adresse", "Inženieru iela 4-53, Daugavpils, Latvia"],
        ["E-post", COMPANY.email],
        ["Telefon", COMPANY.phone],
      ],
    },
    {
      title: "Hva vi samler inn, og hvorfor",
      items: [
        [
          "Kunstnerkonto",
          "Når du fortsetter med Google, får vi navnet ditt, e-postadressen, Google-konto-ID-en og en lenke til Google-profilbildet ditt. Vi bruker dette til å opprette kontoen og logge deg inn. Rettslig grunnlag: avtalen vår med deg.",
        ],
        [
          "Kunstnerside",
          "Opplysninger og bilder du legger til selv: kunstnernavn, by, land, presentasjon, nettsted, Instagram og verk. Stedsdata som er skjult i bilder, fjernes før opplasting. Rettslig grunnlag: avtalen vår med deg.",
        ],
        [
          "Kjøpsforespørsler",
          "Navnet ditt, e-postadressen, meldingen, valgt språk og verket du spør om. Vi bruker dette for at du skal få svar. Rettslig grunnlag: tiltak du ber om før et kjøp.",
        ],
        [
          "Kunstnersøknader",
          "Hvis du søker med skjemaet i stedet for Google: navnet ditt, e-postadressen, porteføljelenken og det du forteller om arbeidet ditt. Rettslig grunnlag: tiltak du ber om før du blir med i Artlyo.",
        ],
        [
          "E-post til oss",
          "E-postadressen din og det du skriver. Rettslig grunnlag: vår berettigede interesse i å svare deg.",
        ],
        [
          "Tekniske data",
          "Driftsleverandørene våre lagrer data som IP-adresse, nettlesertype og tidspunkt for besøket. Det holder nettstedet i drift og sikkert. Rettslig grunnlag: vår berettigede interesse i et trygt nettsted.",
        ],
      ],
      outro: [
        "Vi selger ikke personopplysninger, viser ikke reklame og bruker ikke analysesporing. Artlyo tar ikke imot betaling på dette nettstedet.",
      ],
    },
    {
      title: "Data fra Google",
      intro:
        "Vi bruker opplysningene fra Google bare til å opprette kontoen din, logge deg inn og kontakte deg om kontoen. Vi ser aldri Google-passordet ditt, og vi har ikke tilgang til Gmail, kontaktene eller filene dine.",
      outro: [
        "Artlyo bruker og overfører informasjon mottatt fra Google-API-er i samsvar med Google API Services User Data Policy, inkludert kravene om begrenset bruk (Limited Use).",
      ],
    },
    {
      title: "Hvem som kan se opplysningene dine",
      items: [
        [
          "Alle",
          "Når vi har godkjent en kunstner, er kunstnersiden og de synlige verkene offentlige. E-postadressen du logger inn med, vises ikke der.",
        ],
        [
          "Kunstnere",
          "En registrert kunstner ser forespørslene om sine egne verk, inkludert kjøperens navn og e-postadresse. Kunstneren er selv ansvarlig for videre bruk av dem.",
        ],
        [
          "Leverandørene våre",
          "Supabase (database, innlogging og bildelagring), Vercel (drift av nettstedet), Hostinger (e-post) og Google (innlogging).",
        ],
        ["Myndigheter", "Bare når loven krever det."],
      ],
      outro: [
        "Databasen og bildelagringen vår ligger i Tyskland, i EU. Noen leverandører kan også behandle data utenfor EØS, for eksempel i USA. Slike overføringer bygger på garantier som er anerkjent i EU-retten, for eksempel standard personvernbestemmelser (SCC) eller EU-US Data Privacy Framework.",
      ],
    },
    {
      title: "Hvor lenge vi lagrer dem",
      items: [
        [
          "Konto og kunstnerside",
          "Til du ber oss slette kontoen. Det gjør vi innen 30 dager. Du kan når som helst endre profilen og slette verk selv.",
        ],
        [
          "Forespørsler, søknader og e-post",
          "Så lenge vi trenger dem for å svare på og følge opp henvendelsen din, eller til du ber oss slette dem.",
        ],
        [
          "Unntak",
          "Noen data lagrer vi lenger hvis loven krever det, for eksempel for regnskap, eller hvis vi trenger dem for å løse en tvist.",
        ],
      ],
    },
    {
      title: "Informasjonskapsler",
      intro: "Vi bruker bare informasjonskapsler som nettstedet trenger for å fungere. Derfor har vi ikke noe samtykkebanner.",
      items: [
        ["Språk", "Husker språket du har valgt (NEXT_LOCALE)."],
        ["Innlogging", "Holder kunstnere innlogget (navn som begynner med «sb-»)."],
        ["Sikkerhet", "Innloggingsleverandøren vår kan sette en kortvarig informasjonskapsel som stopper roboter (__cf_bm)."],
      ],
    },
    {
      title: "Rettighetene dine",
      intro: "Du kan når som helst be oss om:",
      items: [
        ["Innsyn", "å fortelle hvilke data vi har om deg, og gi deg en kopi;"],
        ["Retting", "å rette data som er feil eller ufullstendige;"],
        ["Sletting", "å slette dataene dine eller hele kontoen;"],
        ["Begrensning og innsigelse", "å begrense eller stanse en bestemt bruk av dataene dine;"],
        ["Dataportabilitet", "å gi deg dataene i et format du kan ta med deg."],
      ],
      outro: [
        `Skriv til ${COMPANY.email}. Vi svarer innen én måned, og det er gratis. Vi kan be deg bekrefte hvem du er.`,
        "Hvis du ikke er fornøyd med svaret, kan du klage til den latviske datatilsynsmyndigheten (Datu valsts inspekcija, www.dvi.gov.lv) eller til tilsynsmyndigheten i ditt eget EØS-land.",
        "Det er et menneske, ikke en datamaskin, som avgjør om en kunstner blir godkjent.",
      ],
    },
    {
      title: "Endringer",
      intro:
        "Hvis vi endrer hvordan vi bruker personopplysninger, oppdaterer vi denne siden og datoen øverst. Registrerte kunstnere får e-post om viktige endringer.",
    },
  ],
};

export default policy;
