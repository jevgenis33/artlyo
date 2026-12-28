import { COMPANY } from "@/lib/company";
import type { PrivacyPolicy } from "./types";

const policy: PrivacyPolicy = {
  title: "Datenschutzerklärung",
  updated: "Zuletzt aktualisiert",
  intro:
    "Hier erklären wir, welche personenbezogenen Daten Artlyo erhebt, wofür wir sie brauchen, wer sie sehen kann und worum du uns bitten kannst.",
  sections: [
    {
      title: "Wer wir sind",
      intro: "Artlyo wird vom unten genannten Unternehmen betrieben. Es ist für deine personenbezogenen Daten verantwortlich.",
      items: [
        ["Unternehmen", COMPANY.name],
        ["Registernummer", COMPANY.regNo],
        ["Eingetragene Adresse", "Inženieru iela 4-53, Daugavpils, Lettland"],
        ["E-Mail", COMPANY.email],
        ["Telefon", COMPANY.phone],
      ],
    },
    {
      title: "Was wir erheben und warum",
      items: [
        [
          "Künstlerkonto",
          "Wenn du mit Google fortfährst, erhalten wir deinen Namen, deine E-Mail-Adresse, deine Google-Konto-ID und einen Link zu deinem Google-Profilfoto. Damit erstellen wir dein Konto und melden dich an. Rechtsgrundlage: unser Vertrag mit dir.",
        ],
        [
          "Künstlerseite",
          "Die Angaben und Fotos, die du selbst hinzufügst: Künstlername, Stadt, Land, Vorstellungstext, Website, Instagram und Werke. In Fotos versteckte Standortdaten werden vor dem Hochladen entfernt. Rechtsgrundlage: unser Vertrag mit dir.",
        ],
        [
          "Kaufanfragen",
          "Dein Name, deine E-Mail-Adresse, deine Nachricht, die gewählte Sprache und das Werk, um das es geht. Wir brauchen sie, damit du eine Antwort bekommst. Rechtsgrundlage: vorvertragliche Maßnahmen auf deine Anfrage.",
        ],
        [
          "Künstlerbewerbungen",
          "Wenn du dich über das Formular statt über Google bewirbst: dein Name, deine E-Mail-Adresse, dein Portfolio-Link und deine Angaben zu deiner Arbeit. Rechtsgrundlage: vorvertragliche Maßnahmen auf deine Anfrage.",
        ],
        [
          "E-Mails an uns",
          "Deine E-Mail-Adresse und der Inhalt deiner Nachricht. Rechtsgrundlage: unser berechtigtes Interesse, dir zu antworten.",
        ],
        [
          "Technische Daten",
          "Unsere Hosting-Anbieter speichern Daten wie IP-Adresse, Browsertyp und Zeitpunkt des Besuchs. So bleibt die Website funktionsfähig und sicher. Rechtsgrundlage: unser berechtigtes Interesse an einer sicheren Website.",
        ],
      ],
      outro: [
        "Wir verkaufen keine personenbezogenen Daten, zeigen keine Werbung und verwenden keine Analyse-Tracker. Artlyo nimmt auf dieser Website keine Zahlungen entgegen.",
      ],
    },
    {
      title: "Daten von Google",
      intro:
        "Die Informationen von Google verwenden wir nur, um dein Konto zu erstellen, dich anzumelden und dich wegen deines Kontos zu kontaktieren. Dein Google-Passwort sehen wir nie, und wir haben keinen Zugriff auf dein Gmail, deine Kontakte oder Dateien.",
      outro: [
        "Artlyo verwendet und überträgt Informationen, die wir über Google-APIs erhalten, gemäß der Google API Services User Data Policy, einschließlich der Anforderungen zur eingeschränkten Nutzung (Limited Use).",
      ],
    },
    {
      title: "Wer deine Daten sehen kann",
      items: [
        [
          "Alle",
          "Sobald wir einen Künstler freigeben, sind seine Seite und seine sichtbaren Werke öffentlich. Die E-Mail-Adresse, mit der du dich anmeldest, wird dort nicht angezeigt.",
        ],
        [
          "Künstler",
          "Registrierte Künstler sehen die Anfragen zu ihren eigenen Werken, einschließlich Name und E-Mail-Adresse der Interessenten. Für die weitere Nutzung sind sie selbst verantwortlich.",
        ],
        [
          "Unsere Dienstleister",
          "Supabase (Datenbank, Anmeldung und Fotospeicher), Vercel (Website-Hosting), Hostinger (E-Mail) und Google (Anmeldung).",
        ],
        ["Behörden", "Nur, wenn das Gesetz es verlangt."],
      ],
      outro: [
        "Unsere Datenbank und unser Fotospeicher befinden sich in Deutschland, also in der EU. Einige Anbieter können Daten auch außerhalb des Europäischen Wirtschaftsraums verarbeiten, zum Beispiel in den USA. Solche Übermittlungen stützen sich auf nach EU-Recht anerkannte Garantien wie die Standardvertragsklauseln oder das EU-US Data Privacy Framework.",
      ],
    },
    {
      title: "Wie lange wir Daten speichern",
      items: [
        [
          "Konto und Künstlerseite",
          "Bis du uns bittest, dein Konto zu löschen. Das erledigen wir innerhalb von 30 Tagen. Dein Profil ändern und Werke löschen kannst du jederzeit selbst.",
        ],
        [
          "Anfragen, Bewerbungen und E-Mails",
          "So lange, wie wir sie brauchen, um dein Anliegen zu beantworten und abzuschließen, oder bis du uns um Löschung bittest.",
        ],
        [
          "Ausnahmen",
          "Manche Daten bewahren wir länger auf, wenn das Gesetz es verlangt, zum Beispiel für die Buchhaltung, oder wenn wir sie zur Klärung eines Streitfalls brauchen.",
        ],
      ],
    },
    {
      title: "Cookies",
      intro: "Wir verwenden nur Cookies, die für den Betrieb der Website nötig sind. Deshalb gibt es kein Cookie-Banner.",
      items: [
        ["Sprache", "Merkt sich die gewählte Sprache (NEXT_LOCALE)."],
        ["Anmeldung", "Hält Künstler angemeldet (Namen beginnen mit „sb-“)."],
        ["Sicherheit", "Unser Anmeldedienst kann ein kurzlebiges Cookie zum Schutz vor Bots setzen (__cf_bm)."],
      ],
    },
    {
      title: "Deine Rechte",
      intro: "Du kannst uns jederzeit um Folgendes bitten:",
      items: [
        ["Auskunft", "dir mitzuteilen, welche Daten wir über dich haben, und dir eine Kopie zu geben;"],
        ["Berichtigung", "falsche oder unvollständige Daten zu korrigieren;"],
        ["Löschung", "deine Daten oder dein ganzes Konto zu löschen;"],
        ["Einschränkung und Widerspruch", "eine bestimmte Nutzung deiner Daten einzuschränken oder zu beenden;"],
        ["Übertragbarkeit", "dir deine Daten in einem Format zu geben, das du anderswo nutzen kannst."],
      ],
      outro: [
        `Schreib an ${COMPANY.email}. Wir antworten innerhalb eines Monats und kostenlos. Eventuell bitten wir dich, deine Identität zu bestätigen.`,
        "Wenn du mit unserer Antwort nicht zufrieden bist, kannst du dich bei der lettischen Datenschutzbehörde (Datu valsts inspekcija, www.dvi.gov.lv) oder bei der Behörde in deinem EU-Land beschweren.",
        "Über die Freigabe von Künstlern entscheidet ein Mensch, kein Computer.",
      ],
    },
    {
      title: "Änderungen",
      intro:
        "Wenn wir die Nutzung personenbezogener Daten ändern, aktualisieren wir diese Seite und das Datum oben. Über wichtige Änderungen informieren wir registrierte Künstler per E-Mail.",
    },
  ],
};

export default policy;
