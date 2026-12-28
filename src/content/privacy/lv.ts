import { COMPANY } from "@/lib/company";
import type { PrivacyPolicy } from "./types";

const policy: PrivacyPolicy = {
  title: "Privātuma politika",
  updated: "Pēdējoreiz atjaunota",
  intro:
    "Šeit ir paskaidrots, kādus personas datus Artlyo vāc, kāpēc tie ir vajadzīgi, kas tos var redzēt un ko jūs varat lūgt mums ar tiem darīt.",
  sections: [
    {
      title: "Kas mēs esam",
      intro: "Artlyo uztur tālāk norādītais uzņēmums. Tas ir atbildīgs par jūsu personas datiem (ir to pārzinis).",
      items: [
        ["Uzņēmums", COMPANY.name],
        ["Reģistrācijas numurs", COMPANY.regNo],
        ["Juridiskā adrese", "Inženieru iela 4-53, Daugavpils, Latvija"],
        ["E-pasts", COMPANY.email],
        ["Tālrunis", COMPANY.phone],
      ],
    },
    {
      title: "Kādus datus vācam un kāpēc",
      items: [
        [
          "Mākslinieka konts",
          "Kad turpināt ar Google, mēs saņemam jūsu vārdu, e-pasta adresi, Google konta ID un saiti uz jūsu Google profila fotoattēlu. Tos izmantojam, lai izveidotu kontu un ļautu jums pierakstīties. Juridiskais pamats: mūsu līgums ar jums.",
        ],
        [
          "Mākslinieka lapa",
          "Informācija un fotoattēli, ko pievienojat pats: mākslinieka vārds, pilsēta, valsts, apraksts, tīmekļa vietne, Instagram un darbi. Fotoattēlos paslēptie atrašanās vietas dati tiek noņemti pirms augšupielādes. Juridiskais pamats: mūsu līgums ar jums.",
        ],
        [
          "Pirkuma pieprasījumi",
          "Jūsu vārds, e-pasta adrese, ziņojums, izvēlētā valoda un darbs, par kuru jautājat. Tos izmantojam, lai jūs varētu saņemt atbildi. Juridiskais pamats: darbības pirms pirkuma pēc jūsu pieprasījuma.",
        ],
        [
          "Mākslinieku pieteikumi",
          "Ja piesakāties ar veidlapu, nevis Google: jūsu vārds, e-pasta adrese, portfolio saite un jūsu stāstījums par saviem darbiem. Juridiskais pamats: darbības pirms pievienošanās Artlyo pēc jūsu pieprasījuma.",
        ],
        [
          "E-pasta vēstules mums",
          "Jūsu e-pasta adrese un vēstules saturs. Juridiskais pamats: mūsu leģitīmā interese jums atbildēt.",
        ],
        [
          "Tehniskie dati",
          "Mūsu mitināšanas pakalpojumu sniedzēji reģistrē tādus datus kā IP adrese, pārlūka veids un apmeklējuma laiks. Tas palīdz vietnei darboties droši. Juridiskais pamats: mūsu leģitīmā interese uzturēt drošu vietni.",
        ],
      ],
      outro: [
        "Mēs nepārdodam personas datus, nerādām reklāmas un neizmantojam analītikas izsekotājus. Artlyo šajā vietnē nepieņem maksājumus.",
      ],
    },
    {
      title: "Dati no Google",
      intro:
        "No Google saņemto informāciju izmantojam tikai, lai izveidotu jūsu kontu, ļautu jums pierakstīties un sazinātos ar jums par kontu. Mēs nekad neredzam jūsu Google paroli, un mums nav piekļuves jūsu Gmail, kontaktiem vai failiem.",
      outro: [
        "Artlyo izmanto un nodod no Google API saņemto informāciju saskaņā ar Google API pakalpojumu lietotāju datu politiku (Google API Services User Data Policy), tostarp ierobežotas izmantošanas (Limited Use) prasībām.",
      ],
    },
    {
      title: "Kas var redzēt jūsu datus",
      items: [
        [
          "Ikviens",
          "Kad esam apstiprinājuši mākslinieku, viņa lapa un redzamie darbi ir publiski. E-pasta adrese, ar kuru pierakstāties, tur netiek rādīta.",
        ],
        [
          "Mākslinieki",
          "Reģistrēts mākslinieks redz pieprasījumus par saviem darbiem, tostarp pircēja vārdu un e-pasta adresi. Par to turpmāko izmantošanu atbild mākslinieks.",
        ],
        [
          "Mūsu pakalpojumu sniedzēji",
          "Supabase (datubāze, pierakstīšanās un fotoattēlu glabāšana), Vercel (vietnes mitināšana), Hostinger (e-pasts) un Google (pierakstīšanās).",
        ],
        ["Iestādes", "Tikai tad, ja to prasa likums."],
      ],
      outro: [
        "Mūsu datubāze un fotoattēlu krātuve atrodas Vācijā, Eiropas Savienībā. Daži pakalpojumu sniedzēji var apstrādāt datus arī ārpus Eiropas Ekonomikas zonas, piemēram, ASV. Šāda nosūtīšana balstās uz ES tiesībās atzītām garantijām, piemēram, līguma standartklauzulām vai ES un ASV datu privātuma regulējumu.",
      ],
    },
    {
      title: "Cik ilgi datus glabājam",
      items: [
        [
          "Konts un mākslinieka lapa",
          "Līdz brīdim, kad lūdzat dzēst kontu. To izdarām 30 dienu laikā. Profilu mainīt un darbus dzēst varat pats jebkurā laikā.",
        ],
        [
          "Pieprasījumi, pieteikumi un e-pasta vēstules",
          "Tik ilgi, cik nepieciešams, lai atbildētu un pabeigtu jūsu jautājuma izskatīšanu, vai līdz lūdzat tos dzēst.",
        ],
        [
          "Izņēmumi",
          "Dažus datus glabājam ilgāk, ja to prasa likums, piemēram, grāmatvedībai, vai ja tie vajadzīgi strīda atrisināšanai.",
        ],
      ],
    },
    {
      title: "Sīkdatnes",
      intro: "Izmantojam tikai vietnes darbībai nepieciešamās sīkdatnes, tāpēc sīkdatņu paziņojuma nav.",
      items: [
        ["Valoda", "Atceras jūsu izvēlēto valodu (NEXT_LOCALE)."],
        ["Pierakstīšanās", "Ļauj māksliniekam palikt pierakstītam (nosaukumi, kas sākas ar “sb-”)."],
        ["Drošība", "Mūsu pierakstīšanās pakalpojuma sniedzējs var iestatīt īslaicīgu sīkdatni, kas bloķē robotus (__cf_bm)."],
      ],
    },
    {
      title: "Jūsu tiesības",
      intro: "Jebkurā laikā varat mums lūgt:",
      items: [
        ["Piekļuve", "pastāstīt, kādi dati par jums mums ir, un izsniegt to kopiju;"],
        ["Labošana", "izlabot nepareizus vai papildināt nepilnīgus datus;"],
        ["Dzēšana", "dzēst jūsu datus vai visu kontu;"],
        ["Ierobežošana un iebildumi", "ierobežot vai pārtraukt noteiktu datu izmantošanu;"],
        ["Pārnesamība", "izsniegt jūsu datus formātā, ko varat izmantot citur."],
      ],
      outro: [
        `Rakstiet uz ${COMPANY.email}. Atbildēsim mēneša laikā bez maksas. Mēs varam lūgt apliecināt jūsu identitāti.`,
        "Ja mūsu atbilde jūs neapmierina, varat iesniegt sūdzību Datu valsts inspekcijā (www.dvi.gov.lv) vai savas ES valsts uzraudzības iestādē.",
        "Par mākslinieka apstiprināšanu lemj cilvēks, nevis dators.",
      ],
    },
    {
      title: "Izmaiņas",
      intro:
        "Ja mainīsim personas datu izmantošanas kārtību, atjaunosim šo lapu un datumu tās sākumā. Par būtiskām izmaiņām reģistrētos māksliniekus informēsim pa e-pastu.",
    },
  ],
};

export default policy;
