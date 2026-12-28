import "server-only";
import type { Locale } from "@/i18n/routing";
import { COMPANY } from "@/lib/company";
import { AUTO_RELEASE_DAYS, COMMISSION_PERCENT, SHIP_WITHIN_DAYS } from "@/lib/payments/config";
import type { PrivacyPolicy } from "./privacy/types";

/** Change this date whenever the terms change. */
export const TERMS_UPDATED = new Date("2026-12-28T00:00:00Z");

const { name, regNo, address, email } = COMPANY;
const days = AUTO_RELEASE_DAYS;
const ship = SHIP_WITHIN_DAYS;
const percent = COMMISSION_PERCENT;

export const termsOfSale: Record<Locale, PrivacyPolicy> = {
  en: {
    title: "Terms of sale",
    updated: "Last updated",
    intro: "These terms apply when an artwork is bought online on Artlyo with the Buy now button.",
    sections: [
      { title: "Who is who", items: [
        ["Artlyo", `${name}, reg. no. ${regNo}, ${address}, ${email}. We run the marketplace, collect the payment and pass it on to the artist.`],
        ["Seller", "The artist named on the artwork page. The purchase contract is between the buyer and this artist, not Artlyo. The page shows whether the artist sells as a private person or as a business."],
        ["Buyer", "The person who pays for the artwork."],
      ] },
      { title: "Price and payment", items: [
        ["Price", "Prices are in euros. Shipping and the total are shown before you pay."],
        ["Payment", "You pay through Stripe. The contract is concluded when the payment succeeds, and we confirm it by email."],
        ["Delivery area", "Artworks bought online are delivered to addresses in the European Union only."],
      ] },
      { title: "Shipping and payment to the artist", items: [
        ["Shipping", `The artist ships the artwork within ${ship} days of payment and is responsible for it until it reaches the buyer.`],
        ["Payment to the artist", `We pay the artist when the buyer confirms delivery, or automatically ${days} days after shipping if the buyer has not reported a problem.`],
      ] },
      { title: "If something goes wrong", items: [
        ["Report", `Use the button on your order page within ${days} days of shipping. We then hold the payment to the artist and look into the case.`],
        ["Refund", "If the artwork does not arrive, arrives damaged or clearly differs from its description, you get your money back, including shipping. We may ask for photos and for the artwork to be returned."],
        ["Your legal rights", "These terms do not limit rights you have by law, including the legal guarantee when the seller is a business."],
      ] },
      { title: "Right of withdrawal", intro: "If the seller is a business and you buy as a consumer, you can withdraw from the purchase within 14 days of receiving the artwork, without giving a reason.", items: [
        ["How", `Use “Withdraw from contract here” on your order page, or write to ${email} with your name and order number.`],
        ["Return", "Send the artwork back within 14 days of your withdrawal, carefully packed. You pay the return shipping. You may be liable if the artwork lost value because of handling beyond what is needed to inspect it."],
        ["Refund", "You get back the price and the standard shipping cost within 14 days of your withdrawal, by the same payment method. We may wait until the artwork is back or you prove that you sent it."],
        ["Exception", "There is no right of withdrawal for artworks made to your personal order."],
      ], outro: ["If the seller is a private person, this right does not apply. You can still report a problem as described above."] },
      { title: "For artists", items: [
        ["Commission", `Artlyo keeps ${percent}% of the artwork price. You receive the rest and the full shipping price. Artlyo pays the card payment fees.`],
        ["Your artworks", "You may only sell original works that you made and are allowed to sell. Descriptions and photos must be accurate."],
        ["Business or private", "You must state truthfully whether you sell as a business or as a private person."],
        ["Refunds", "If a buyer is refunded after you were paid, you must return the amount you received for that order."],
        ["Taxes", "You are responsible for your own taxes. EU law may require us to report your sales to the tax authority."],
      ] },
      { title: "Complaints and law", intro: `Write to ${email} first. If you are a consumer and we can't agree, you can contact the Consumer Rights Protection Centre of Latvia (www.ptac.gov.lv) or the consumer body in your country.`, outro: ["Latvian law applies. Consumers also keep the mandatory protection of the country where they live."] },
    ],
  },
  lv: {
    title: "Pārdošanas noteikumi",
    updated: "Pēdējoreiz atjaunots",
    intro: "Šie noteikumi attiecas uz mākslas darbiem, kas Artlyo nopirkti tiešsaistē ar pogu “Pirkt tagad”.",
    sections: [
      { title: "Darījuma puses", items: [
        ["Artlyo", `${name}, reģ. nr. ${regNo}, ${address}, ${email}. Mēs uzturam platformu, saņemam maksājumu un nododam to māksliniekam.`],
        ["Pārdevējs", "Mākslinieks, kas norādīts darba lapā. Pirkuma līgums ir starp pircēju un šo mākslinieku, nevis Artlyo. Lapā redzams, vai mākslinieks pārdod kā privātpersona vai kā uzņēmums."],
        ["Pircējs", "Persona, kas samaksā par darbu."],
      ] },
      { title: "Cena un maksājums", items: [
        ["Cena", "Cenas ir eiro. Piegādes cena un kopsumma ir redzama pirms maksājuma."],
        ["Maksājums", "Jūs maksājat ar Stripe. Līgums ir noslēgts, kad maksājums ir izdevies, un mēs to apstiprinām pa e-pastu."],
        ["Piegādes teritorija", "Tiešsaistē nopirktus darbus piegādā tikai uz adresēm Eiropas Savienībā."],
      ] },
      { title: "Nosūtīšana un samaksa māksliniekam", items: [
        ["Nosūtīšana", `Mākslinieks nosūta darbu ${ship} dienu laikā pēc apmaksas un atbild par to, līdz pircējs to saņem.`],
        ["Samaksa māksliniekam", `Mēs samaksājam māksliniekam, kad pircējs apstiprina piegādi, vai automātiski ${days} dienas pēc nosūtīšanas, ja pircējs nav ziņojis par problēmu.`],
      ] },
      { title: "Ja kaut kas nav kārtībā", items: [
        ["Ziņošana", `Izmantojiet pogu pasūtījuma lapā ${days} dienu laikā pēc nosūtīšanas. Mēs apturēsim samaksu māksliniekam un izskatīsim gadījumu.`],
        ["Atmaksa", "Ja darbs nepienāk, ir bojāts vai skaidri atšķiras no apraksta, jūs saņemat naudu atpakaļ, ieskaitot piegādi. Mēs varam lūgt fotogrāfijas un darba atgriešanu."],
        ["Likumā noteiktās tiesības", "Šie noteikumi neierobežo jūsu likumiskās tiesības, tostarp tiesības attiecībā uz preces atbilstību, ja pārdevējs ir uzņēmums."],
      ] },
      { title: "Atteikuma tiesības", intro: "Ja pārdevējs ir uzņēmums un jūs pērkat kā patērētājs, no pirkuma varat atteikties 14 dienu laikā pēc darba saņemšanas, nenorādot iemeslu.", items: [
        ["Kā to izdarīt", `Pasūtījuma lapā izmantojiet pogu “Atteikties no līguma šeit” vai rakstiet uz ${email}, norādot vārdu un pasūtījuma numuru.`],
        ["Atgriešana", "Nosūtiet darbu atpakaļ 14 dienu laikā pēc atteikuma, rūpīgi iesaiņotu. Atgriešanas izmaksas sedzat jūs. Jūs varat būt atbildīgs par vērtības samazināšanos, ja ar darbu rīkojāties vairāk, nekā nepieciešams tā apskatei."],
        ["Atmaksa", "Cenu un standarta piegādes maksu saņemsiet atpakaļ 14 dienu laikā pēc atteikuma ar to pašu maksājuma veidu. Mēs varam pagaidīt, līdz darbs ir atgriezts vai esat pierādījis tā nosūtīšanu."],
        ["Izņēmums", "Atteikuma tiesību nav darbiem, kas izgatavoti pēc jūsu individuāla pasūtījuma."],
      ], outro: ["Ja pārdevējs ir privātpersona, šīs tiesības nav piemērojamas. Par problēmu joprojām varat ziņot, kā aprakstīts iepriekš."] },
      { title: "Māksliniekiem", items: [
        ["Komisija", `Artlyo patur ${percent}% no darba cenas. Jūs saņemat pārējo un visu piegādes cenu. Karšu maksājumu izmaksas sedz Artlyo.`],
        ["Jūsu darbi", "Drīkst pārdot tikai oriģināldarbus, kurus esat radījis un drīkstat pārdot. Aprakstiem un fotogrāfijām jābūt patiesiem."],
        ["Uzņēmums vai privātpersona", "Jums patiesi jānorāda, vai pārdodat kā uzņēmums vai kā privātpersona."],
        ["Atmaksas", "Ja pircējs saņem atmaksu pēc tam, kad jums jau samaksāts, jums jāatdod par šo pasūtījumu saņemtā summa."],
        ["Nodokļi", "Par saviem nodokļiem atbildat jūs. ES tiesību akti var prasīt, lai mēs ziņojam nodokļu administrācijai par jūsu pārdevumiem."],
      ] },
      { title: "Sūdzības un likums", intro: `Vispirms rakstiet uz ${email}. Ja esat patērētājs un nevaram vienoties, varat vērsties Patērētāju tiesību aizsardzības centrā (www.ptac.gov.lv) vai savas valsts patērētāju iestādē.`, outro: ["Piemērojami Latvijas tiesību akti. Patērētāji saglabā arī savas dzīvesvietas valsts obligāto aizsardzību."] },
    ],
  },
  ru: {
    title: "Условия продажи",
    updated: "Последнее обновление",
    intro: "Эти условия действуют, когда работу покупают онлайн на Artlyo с помощью кнопки «Купить».",
    sections: [
      { title: "Стороны", items: [
        ["Artlyo", `${name}, рег. № ${regNo}, ${address}, ${email}. Мы управляем площадкой, принимаем оплату и передаём её художнику.`],
        ["Продавец", "Художник, указанный на странице работы. Договор купли-продажи заключается между покупателем и этим художником, а не с Artlyo. На странице видно, продаёт ли художник как частное лицо или как предприниматель (компания)."],
        ["Покупатель", "Тот, кто оплачивает работу."],
      ] },
      { title: "Цена и оплата", items: [
        ["Цена", "Цены указаны в евро. Стоимость доставки и итог видны до оплаты."],
        ["Оплата", "Вы платите через Stripe. Договор заключён, когда оплата прошла; мы подтверждаем это по электронной почте."],
        ["Куда доставляем", "Работы, купленные онлайн, доставляются только по адресам в Европейском союзе."],
      ] },
      { title: "Отправка и оплата художнику", items: [
        ["Отправка", `Художник отправляет работу в течение ${ship} дней после оплаты и отвечает за неё, пока она не придёт к покупателю.`],
        ["Оплата художнику", `Мы платим художнику, когда покупатель подтвердит доставку, или автоматически через ${days} дней после отправки, если покупатель не сообщил о проблеме.`],
      ] },
      { title: "Если что-то пошло не так", items: [
        ["Как сообщить", `Нажмите кнопку на странице заказа в течение ${days} дней после отправки. Мы приостановим оплату художнику и разберёмся.`],
        ["Возврат денег", "Если работа не пришла, повреждена или явно отличается от описания, вы получите деньги обратно вместе с доставкой. Мы можем попросить фотографии и возврат работы."],
        ["Ваши законные права", "Эти условия не ограничивают ваши права по закону, включая законную гарантию, если продавец — предприниматель или компания."],
      ] },
      { title: "Право отказаться от покупки", intro: "Если продавец — предприниматель или компания, а вы покупаете как потребитель, вы можете отказаться от покупки в течение 14 дней после получения работы без объяснения причин.", items: [
        ["Как", `Нажмите «Отказаться от договора здесь» на странице заказа или напишите на ${email}, указав имя и номер заказа.`],
        ["Возврат работы", "Отправьте работу обратно в течение 14 дней после отказа, тщательно упаковав её. Обратную доставку оплачиваете вы. Вы можете отвечать за потерю стоимости, если обращались с работой больше, чем нужно для осмотра."],
        ["Возврат денег", "Вы получите цену и стоимость стандартной доставки в течение 14 дней после отказа тем же способом оплаты. Мы можем подождать, пока работа вернётся или вы подтвердите её отправку."],
        ["Исключение", "Право отказа не действует для работ, созданных по вашему личному заказу."],
      ], outro: ["Если продавец — частное лицо, это право не действует. Вы всё равно можете сообщить о проблеме, как описано выше."] },
      { title: "Для художников", items: [
        ["Комиссия", `Artlyo оставляет себе ${percent}% от цены работы. Вы получаете остальное и всю цену доставки. Комиссию за оплату картой платит Artlyo.`],
        ["Ваши работы", "Продавать можно только оригинальные работы, которые вы создали и вправе продавать. Описания и фотографии должны быть точными."],
        ["Предприниматель или частное лицо", "Вы должны честно указать, продаёте ли вы как предприниматель (компания) или как частное лицо."],
        ["Возвраты", "Если покупателю вернули деньги после выплаты вам, вы должны вернуть сумму, полученную за этот заказ."],
        ["Налоги", "За свои налоги отвечаете вы. Законодательство ЕС может требовать, чтобы мы сообщали налоговой службе о ваших продажах."],
      ] },
      { title: "Жалобы и закон", intro: `Сначала напишите на ${email}. Если вы потребитель и мы не смогли договориться, обратитесь в Центр защиты прав потребителей Латвии (www.ptac.gov.lv) или в организацию по защите потребителей своей страны.`, outro: ["Применяется право Латвии. Потребители также сохраняют обязательную защиту страны, где живут."] },
    ],
  },
  de: {
    title: "Verkaufsbedingungen",
    updated: "Zuletzt aktualisiert",
    intro: "Diese Bedingungen gelten, wenn ein Kunstwerk auf Artlyo online über „Jetzt kaufen“ gekauft wird.",
    sections: [
      { title: "Die Beteiligten", items: [
        ["Artlyo", `${name}, Reg.-Nr. ${regNo}, ${address}, ${email}. Wir betreiben den Marktplatz, nehmen die Zahlung entgegen und leiten sie weiter.`],
        ["Verkaufende Person", "Die auf der Seite des Kunstwerks genannte Künstlerin oder der genannte Künstler. Der Kaufvertrag besteht mit dieser Person, nicht mit Artlyo. Die Seite zeigt, ob der Verkauf privat oder als Unternehmen erfolgt."],
        ["Käuferin oder Käufer", "Die Person, die das Kunstwerk bezahlt."],
      ] },
      { title: "Preis und Zahlung", items: [
        ["Preis", "Preise sind in Euro. Versandkosten und Gesamtbetrag sehen Sie vor der Zahlung."],
        ["Zahlung", "Sie zahlen über Stripe. Der Vertrag kommt mit erfolgreicher Zahlung zustande. Wir bestätigen ihn per E-Mail."],
        ["Liefergebiet", "Online gekaufte Kunstwerke werden nur an Adressen in der Europäischen Union geliefert."],
      ] },
      { title: "Versand und Auszahlung", items: [
        ["Versand", `Das Kunstwerk wird innerhalb von ${ship} Tagen nach der Zahlung versendet. Bis zur Ankunft trägt die verkaufende Person das Risiko.`],
        ["Auszahlung", `Wir zahlen aus, wenn die Lieferung bestätigt wird, oder automatisch ${days} Tage nach dem Versand, wenn kein Problem gemeldet wurde.`],
      ] },
      { title: "Wenn etwas schiefgeht", items: [
        ["Melden", `Nutzen Sie innerhalb von ${days} Tagen nach dem Versand die Schaltfläche auf Ihrer Bestellseite. Wir halten dann die Auszahlung an und prüfen den Fall.`],
        ["Erstattung", "Kommt das Kunstwerk nicht an, ist es beschädigt oder weicht es deutlich von der Beschreibung ab, erhalten Sie Ihr Geld einschließlich Versandkosten zurück. Wir können Fotos und die Rücksendung verlangen."],
        ["Gesetzliche Rechte", "Diese Bedingungen schränken Ihre gesetzlichen Rechte nicht ein, einschließlich der Gewährleistung beim Kauf von einem Unternehmen."],
      ] },
      { title: "Widerrufsrecht", intro: "Erfolgt der Verkauf durch ein Unternehmen und kaufen Sie als Verbraucher, können Sie den Kauf innerhalb von 14 Tagen nach Erhalt des Kunstwerks ohne Angabe von Gründen widerrufen.", items: [
        ["So geht es", `Nutzen Sie „Vertrag hier widerrufen“ auf Ihrer Bestellseite oder schreiben Sie mit Name und Bestellnummer an ${email}.`],
        ["Rücksendung", "Senden Sie das Kunstwerk innerhalb von 14 Tagen nach dem Widerruf sorgfältig verpackt zurück. Die Kosten der Rücksendung tragen Sie. Für einen Wertverlust haften Sie nur, wenn Sie mit dem Kunstwerk mehr getan haben, als zur Prüfung nötig ist."],
        ["Erstattung", "Sie erhalten den Preis und die Standardversandkosten innerhalb von 14 Tagen nach dem Widerruf über dasselbe Zahlungsmittel zurück. Wir können warten, bis das Kunstwerk zurück ist oder Sie die Absendung nachweisen."],
        ["Ausnahme", "Für Kunstwerke, die nach Ihrem persönlichen Auftrag gefertigt wurden, gibt es kein Widerrufsrecht."],
      ], outro: ["Bei einem Verkauf durch eine Privatperson gilt dieses Recht nicht. Ein Problem können Sie trotzdem wie oben beschrieben melden."] },
      { title: "Für Künstlerinnen und Künstler", items: [
        ["Provision", `Artlyo behält ${percent} % des Kunstwerkpreises. Sie erhalten den Rest und den vollen Versandpreis. Die Gebühren für Kartenzahlungen trägt Artlyo.`],
        ["Ihre Kunstwerke", "Sie dürfen nur Originale verkaufen, die Sie selbst geschaffen haben und verkaufen dürfen. Beschreibungen und Fotos müssen stimmen."],
        ["Unternehmen oder privat", "Sie müssen wahrheitsgemäß angeben, ob Sie als Unternehmen oder als Privatperson verkaufen."],
        ["Erstattungen", "Wird ein Kauf nach Ihrer Auszahlung erstattet, müssen Sie den für diese Bestellung erhaltenen Betrag zurückzahlen."],
        ["Steuern", "Für Ihre Steuern sind Sie selbst verantwortlich. EU-Recht kann uns verpflichten, Ihre Verkäufe der Steuerbehörde zu melden."],
      ] },
      { title: "Beschwerden und Recht", intro: `Schreiben Sie zuerst an ${email}. Wenn wir uns nicht einigen, können Sie sich als Verbraucher an das lettische Zentrum für Verbraucherschutz (www.ptac.gov.lv) oder die Verbraucherstelle Ihres Landes wenden.`, outro: ["Es gilt lettisches Recht. Verbraucher behalten außerdem den zwingenden Schutz des Landes, in dem sie leben."] },
    ],
  },
  no: {
    title: "Salgsvilkår",
    updated: "Sist oppdatert",
    intro: "Disse vilkårene gjelder når et kunstverk kjøpes på nett hos Artlyo med knappen Kjøp nå.",
    sections: [
      { title: "Partene", items: [
        ["Artlyo", `${name}, reg.nr. ${regNo}, ${address}, ${email}. Vi driver markedsplassen, tar imot betalingen og sender den videre til kunstneren.`],
        ["Selger", "Kunstneren som er oppgitt på siden til kunstverket. Kjøpsavtalen er mellom kjøperen og kunstneren, ikke med Artlyo. Siden viser om kunstneren selger som privatperson eller bedrift."],
        ["Kjøper", "Personen som betaler for kunstverket."],
      ] },
      { title: "Pris og betaling", items: [
        ["Pris", "Prisene er i euro. Frakt og totalbeløp vises før du betaler."],
        ["Betaling", "Du betaler med Stripe. Avtalen er inngått når betalingen er gjennomført, og vi bekrefter den på e-post."],
        ["Leveringsområde", "Kunstverk kjøpt på nett leveres bare til adresser i EU."],
      ] },
      { title: "Sending og betaling til kunstneren", items: [
        ["Sending", `Kunstneren sender kunstverket innen ${ship} dager etter betaling og har ansvaret for det til det når kjøperen.`],
        ["Betaling til kunstneren", `Vi betaler kunstneren når kjøperen bekrefter leveringen, eller automatisk ${days} dager etter sending hvis kjøperen ikke har meldt fra om et problem.`],
      ] },
      { title: "Hvis noe går galt", items: [
        ["Meld fra", `Bruk knappen på bestillingssiden innen ${days} dager etter sending. Da holder vi igjen betalingen til kunstneren og ser på saken.`],
        ["Tilbakebetaling", "Hvis kunstverket ikke kommer frem, er skadet eller tydelig avviker fra beskrivelsen, får du pengene tilbake, inkludert frakt. Vi kan be om bilder og om at kunstverket sendes tilbake."],
        ["Lovfestede rettigheter", "Vilkårene begrenser ikke rettighetene du har etter loven, inkludert reklamasjonsretten når selgeren er en bedrift."],
      ] },
      { title: "Angrerett", intro: "Hvis selgeren er en bedrift og du kjøper som forbruker, kan du angre kjøpet innen 14 dager etter at du mottok kunstverket, uten å oppgi grunn.", items: [
        ["Slik gjør du", `Bruk «Gå fra avtalen her» på bestillingssiden, eller skriv til ${email} med navn og bestillingsnummer.`],
        ["Retur", "Send kunstverket godt pakket tilbake innen 14 dager etter at du angret. Du betaler returfrakten. Du kan bli ansvarlig for verdifall hvis du har håndtert kunstverket mer enn nødvendig for å undersøke det."],
        ["Tilbakebetaling", "Du får tilbake prisen og standard frakt innen 14 dager etter at du angret, med samme betalingsmåte. Vi kan vente til kunstverket er tilbake eller du dokumenterer at det er sendt."],
        ["Unntak", "Angreretten gjelder ikke kunstverk som er laget på personlig bestilling fra deg."],
      ], outro: ["Hvis selgeren er en privatperson, gjelder ikke denne retten. Du kan likevel melde fra om et problem som beskrevet over."] },
      { title: "For kunstnere", items: [
        ["Provisjon", `Artlyo beholder ${percent} % av prisen på kunstverket. Du får resten og hele fraktprisen. Artlyo betaler kortgebyrene.`],
        ["Kunstverkene dine", "Du kan bare selge originale verk som du har laget og har rett til å selge. Beskrivelser og bilder må være riktige."],
        ["Bedrift eller privat", "Du må oppgi sannferdig om du selger som bedrift eller privatperson."],
        ["Tilbakebetalinger", "Hvis en kjøper får pengene tilbake etter at du har fått betalt, må du betale tilbake beløpet du fikk for bestillingen."],
        ["Skatt", "Du har selv ansvar for skatten din. EU-regler kan kreve at vi rapporterer salgene dine til skattemyndighetene."],
      ] },
      { title: "Klager og lov", intro: `Skriv til ${email} først. Hvis du er forbruker og vi ikke blir enige, kan du kontakte det latviske forbrukervernet (www.ptac.gov.lv) eller forbrukermyndigheten i landet ditt.`, outro: ["Latvisk lov gjelder. Forbrukere beholder også den ufravikelige beskyttelsen i landet der de bor."] },
    ],
  },
  es: {
    title: "Condiciones de venta",
    updated: "Última actualización",
    intro: "Estas condiciones se aplican cuando se compra una obra en línea en Artlyo con el botón Comprar ahora.",
    sections: [
      { title: "Quién es quién", items: [
        ["Artlyo", `${name}, n.º de registro ${regNo}, ${address}, ${email}. Gestionamos el mercado, cobramos el pago y lo transferimos al artista.`],
        ["Vendedor", "El artista indicado en la página de la obra. El contrato de compraventa es entre el comprador y ese artista, no con Artlyo. La página muestra si el artista vende como particular o como empresa o profesional."],
        ["Comprador", "La persona que paga la obra."],
      ] },
      { title: "Precio y pago", items: [
        ["Precio", "Los precios están en euros. El envío y el total se muestran antes de pagar."],
        ["Pago", "Pagas con Stripe. El contrato se celebra cuando el pago se completa, y lo confirmamos por correo."],
        ["Zona de entrega", "Las obras compradas en línea solo se entregan en direcciones de la Unión Europea."],
      ] },
      { title: "Envío y pago al artista", items: [
        ["Envío", `El artista envía la obra en los ${ship} días siguientes al pago y responde de ella hasta que llega al comprador.`],
        ["Pago al artista", `Pagamos al artista cuando el comprador confirma la entrega, o automáticamente ${days} días después del envío si el comprador no ha informado de un problema.`],
      ] },
      { title: "Si algo va mal", items: [
        ["Avisar", `Usa el botón de la página del pedido en los ${days} días siguientes al envío. Retendremos el pago al artista y revisaremos el caso.`],
        ["Reembolso", "Si la obra no llega, llega dañada o es claramente distinta de su descripción, recuperas tu dinero, incluido el envío. Podemos pedirte fotos y la devolución de la obra."],
        ["Tus derechos legales", "Estas condiciones no limitan los derechos que te da la ley, incluida la garantía legal cuando el vendedor es una empresa o profesional."],
      ] },
      { title: "Derecho de desistimiento", intro: "Si el vendedor es una empresa o profesional y compras como consumidor, puedes desistir de la compra en los 14 días siguientes a la recepción de la obra, sin dar motivos.", items: [
        ["Cómo", `Usa «Desistir del contrato aquí» en la página del pedido o escribe a ${email} con tu nombre y número de pedido.`],
        ["Devolución", "Devuelve la obra bien embalada en los 14 días siguientes a tu desistimiento. Tú pagas el envío de vuelta. Puedes responder de la pérdida de valor si la manipulaste más de lo necesario para examinarla."],
        ["Reembolso", "Recuperas el precio y el coste del envío estándar en los 14 días siguientes a tu desistimiento, por el mismo medio de pago. Podemos esperar a recibir la obra o a que demuestres su envío."],
        ["Excepción", "No hay derecho de desistimiento para obras hechas por encargo personal tuyo."],
      ], outro: ["Si el vendedor es un particular, este derecho no se aplica. Aun así, puedes informar de un problema como se describe arriba."] },
      { title: "Para artistas", items: [
        ["Comisión", `Artlyo se queda con el ${percent} % del precio de la obra. Recibes el resto y todo el precio de envío. Artlyo paga las comisiones de tarjeta.`],
        ["Tus obras", "Solo puedes vender obras originales que hayas creado y tengas derecho a vender. Las descripciones y fotos deben ser exactas."],
        ["Empresa o particular", "Debes indicar con veracidad si vendes como empresa o profesional, o como particular."],
        ["Reembolsos", "Si se reembolsa a un comprador después de que hayas cobrado, debes devolver el importe recibido por ese pedido."],
        ["Impuestos", "Eres responsable de tus impuestos. La normativa de la UE puede obligarnos a comunicar tus ventas a la autoridad fiscal."],
      ] },
      { title: "Reclamaciones y ley aplicable", intro: `Escribe primero a ${email}. Si eres consumidor y no llegamos a un acuerdo, puedes acudir al Centro de Protección de los Derechos de los Consumidores de Letonia (www.ptac.gov.lv) o al organismo de consumo de tu país.`, outro: ["Se aplica la ley de Letonia. Los consumidores conservan además la protección obligatoria del país donde viven."] },
    ],
  },
  zh: {
    title: "销售条款",
    updated: "最后更新",
    intro: "本条款适用于在 Artlyo 上通过“立即购买”按钮在线购买的作品。",
    sections: [
      { title: "各方", items: [
        ["Artlyo", `${name}，注册号 ${regNo}，${address}，${email}。我们运营平台、收取款项并转给艺术家。`],
        ["卖家", "作品页面上注明的艺术家。购买合同由买家与该艺术家订立，而非与 Artlyo 订立。页面会显示艺术家是以个人还是企业身份销售。"],
        ["买家", "为作品付款的人。"],
      ] },
      { title: "价格与付款", items: [
        ["价格", "价格以欧元计。付款前会显示运费和总额。"],
        ["付款", "您通过 Stripe 付款。付款成功时合同成立，我们会通过电子邮件确认。"],
        ["配送范围", "在线购买的作品仅配送至欧盟境内地址。"],
      ] },
      { title: "寄送与向艺术家付款", items: [
        ["寄送", `艺术家在付款后 ${ship} 天内寄出作品，并在作品送达买家之前对其负责。`],
        ["向艺术家付款", `买家确认收货后，我们向艺术家付款；如买家未报告问题，则在寄出 ${days} 天后自动付款。`],
      ] },
      { title: "如果出现问题", items: [
        ["报告", `请在寄出后 ${days} 天内使用订单页面上的按钮。我们会暂停向艺术家付款并处理此事。`],
        ["退款", "如果作品未送达、损坏或与描述明显不符，您将获得包括运费在内的退款。我们可能会要求提供照片并退回作品。"],
        ["您的法定权利", "本条款不限制您依法享有的权利，包括卖家为企业时的法定保障。"],
      ] },
      { title: "撤回权", intro: "如果卖家是企业且您以消费者身份购买，您可以在收到作品后 14 天内无理由撤回购买。", items: [
        ["方式", `使用订单页面上的“在此撤回合同”，或写信至 ${email} 并注明姓名和订单号。`],
        ["退货", "请在撤回后 14 天内妥善包装并寄回作品。退货运费由您承担。如果您对作品的处理超出检查所需并导致贬值，您可能需要承担责任。"],
        ["退款", "您将在撤回后 14 天内通过原付款方式收到作品价格和标准运费的退款。我们可以等到收到作品或您证明已寄出后再退款。"],
        ["例外", "按您个人要求定制的作品不享有撤回权。"],
      ], outro: ["如果卖家是个人，则不适用此权利。您仍可按上述方式报告问题。"] },
      { title: "致艺术家", items: [
        ["佣金", `Artlyo 收取作品价格的 ${percent}%。您将收到其余款项和全部运费。银行卡支付手续费由 Artlyo 承担。`],
        ["您的作品", "您只能出售由您创作且有权出售的原创作品。描述和照片必须准确。"],
        ["企业或个人", "您必须如实说明您是以企业还是个人身份销售。"],
        ["退款", "如果在您收款后买家获得退款，您必须退还就该订单收到的款项。"],
        ["税务", "您自行负责纳税。欧盟法律可能要求我们向税务机关报告您的销售情况。"],
      ] },
      { title: "投诉与法律", intro: `请先写信至 ${email}。如果您是消费者且我们无法达成一致，您可以联系拉脱维亚消费者权益保护中心（www.ptac.gov.lv）或您所在国家的消费者机构。`, outro: ["适用拉脱维亚法律。消费者同时享有其居住国的强制性保护。"] },
    ],
  },
};
