import "server-only";
import type { Locale } from "@/i18n/routing";
import { COMPANY } from "@/lib/company";
import { AUTO_RELEASE_DAYS, COMMISSION_PERCENT, SHIP_WITHIN_DAYS } from "@/lib/payments/config";
import type { PrivacyPolicy } from "./privacy/types";

/** Change this date whenever the terms change. */
export const TERMS_UPDATED = new Date("2026-12-28T14:30:00Z");

const { name, regNo, address, email, phone } = COMPANY;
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
        ["Artlyo", `${name}, reg. no. ${regNo}, ${address}, ${email}, ${phone}. We run the marketplace, collect the payment, hold it, and pass the artist's share on. Write to us about an order. The artist ships the artwork and is the seller.`],
        ["Seller", "The artist named on the artwork page. The purchase contract is between the buyer and this artist, not Artlyo. Before you pay, the page shows whether the artist sells as a private person or as a business. A business seller's name, address and contact details are shown there too."],
        ["Buyer", "The person who pays for the artwork."],
      ] },
      { title: "Price and payment", items: [
        ["Price", "Prices are in euros. The artwork price is the price set by the artist. Shipping is added separately. The total is shown before you pay."],
        ["Payment", "You pay Artlyo through Stripe. The contract with the artist is concluded when the payment succeeds. Artlyo confirms the payment by email."],
        ["Delivery area", "Artworks bought online are delivered to addresses in the European Union only."],
      ] },
      { title: "Shipping and payment to the artist", items: [
        ["Shipping", `The artist ships the artwork within ${ship} days of payment, properly packed, and is responsible for it until it reaches the buyer.`],
        ["Delivery", "Delivery is confirmed when the buyer confirms it on the order page, or when Artlyo confirms it from the tracking information."],
        ["Payment to the artist", `We pay the artist ${days} days after delivery is confirmed, unless the buyer has reported a problem, asked for a refund, or withdrawn from the purchase. If the buyer never confirms delivery, we do not pay the artist automatically.`],
        ["Holds", "If a problem, refund request, withdrawal or bank dispute is open, we hold the payment to the artist while we look into it."],
      ] },
      { title: "If something goes wrong", items: [
        ["Report", "Use the button on your order page if the artwork has not arrived, arrives damaged, or something else is wrong. We then hold the payment to the artist and look into the case. This reporting step does not replace your legal rights."],
        ["Refund", "If the artwork does not arrive, arrives damaged or clearly differs from its description, you get your money back, including shipping. We may ask for photos. If the artwork must be returned, the seller pays the return shipping."],
        ["Your legal rights", "These terms do not limit rights you have by law. When the seller is a business, that includes the legal guarantee for goods that do not match the contract."],
      ] },
      { title: "Right of withdrawal", intro: "If the seller is a business and you buy as a consumer, you can withdraw from the purchase within 14 days of receiving the artwork, without giving a reason.", items: [
        ["How", `Use “Withdraw from contract here” on your order page, or write to ${email} with your name and order number.`],
        ["Return", "Send the artwork back within 14 days of your withdrawal, carefully packed. For this withdrawal you pay the return shipping. You may be liable if the artwork lost value because of handling beyond what is needed to inspect it."],
        ["Refund", "You get back the price and the standard shipping cost within 14 days of your withdrawal, by the same payment method, unless you agree to another method. We may wait until the artwork is back or you prove that you sent it."],
        ["Exception", "There is no right of withdrawal only for an artwork made to your specifications or clearly personalised for you. An existing artwork is not exempt just because it is shipped after you order it."],
      ], outro: ["If the seller is a private person, this statutory right does not apply. Our own rules for a missing, damaged or wrongly described artwork still apply, and you can report a problem as described above."] },
      { title: "For artists", items: [
        ["Commission", `Artlyo keeps ${percent}% of the artwork price. You receive the rest and the full shipping price. Artlyo pays the card payment fees. If the order is fully refunded, the commission is refunded too.`],
        ["Your artworks", "You may only sell original works that you made and are allowed to sell. Descriptions and photos must be accurate."],
        ["Business or private", "You must state truthfully whether you sell as a business or as a private person. A business must give the name, address and contact details that buyers must see."],
        ["Refunds", "If a buyer is refunded after you were paid, we take back the amount already sent to you. If that is not possible, you must return it."],
        ["Taxes", "You are responsible for your own taxes. Artlyo may also have to collect seller details and report sales to the tax authority."],
      ] },
      { title: "Complaints and law", intro: `Write to ${email} or call ${phone} first. If you are a consumer and we can't agree, you can contact the Consumer Rights Protection Centre of Latvia (www.ptac.gov.lv) or the competent consumer body in your country.`, outro: ["Latvian law applies. This does not remove the mandatory consumer protection of the country where you live."] },
    ],
  },
  lv: {
    title: "Pārdošanas noteikumi",
    updated: "Pēdējoreiz atjaunots",
    intro: "Šie noteikumi attiecas uz mākslas darbiem, kas Artlyo nopirkti tiešsaistē ar pogu “Pirkt tagad”.",
    sections: [
      { title: "Darījuma puses", items: [
        ["Artlyo", `${name}, reģ. nr. ${regNo}, ${address}, ${email}, ${phone}. Mēs uzturam platformu, saņemam maksājumu, to turam un nododam mākslinieka daļu. Par pasūtījumu rakstiet mums. Darbu nosūta mākslinieks, un viņš ir pārdevējs.`],
        ["Pārdevējs", "Mākslinieks, kas norādīts darba lapā. Pirkuma līgums ir starp pircēju un šo mākslinieku, nevis Artlyo. Pirms maksājuma lapā redzams, vai mākslinieks pārdod kā privātpersona vai kā uzņēmums. Uzņēmuma nosaukums, adrese un kontaktinformācija arī ir redzama."],
        ["Pircējs", "Persona, kas samaksā par darbu."],
      ] },
      { title: "Cena un maksājums", items: [
        ["Cena", "Cenas ir eiro. Darba cena ir mākslinieka noteiktā cena. Piegāde tiek pieskaitīta atsevišķi. Kopsumma ir redzama pirms maksājuma."],
        ["Maksājums", "Jūs maksājat Artlyo ar Stripe. Līgums ar mākslinieku ir noslēgts, kad maksājums ir izdevies. Artlyo to apstiprina pa e-pastu."],
        ["Piegādes teritorija", "Tiešsaistē nopirktus darbus piegādā tikai uz adresēm Eiropas Savienībā."],
      ] },
      { title: "Nosūtīšana un samaksa māksliniekam", items: [
        ["Nosūtīšana", `Mākslinieks nosūta darbu ${ship} dienu laikā pēc apmaksas, rūpīgi iesaiņotu, un atbild par to, līdz pircējs to saņem.`],
        ["Piegāde", "Piegāde ir apstiprināta, kad pircējs to apstiprina pasūtījuma lapā vai kad Artlyo to apstiprina pēc izsekošanas informācijas."],
        ["Samaksa māksliniekam", `Mēs samaksājam māksliniekam ${days} dienas pēc piegādes apstiprināšanas, ja pircējs nav ziņojis par problēmu, nav lūdzis atmaksu un nav atteicies no pirkuma. Ja pircējs piegādi neapstiprina, mēs māksliniekam automātiski nemaksājam.`],
        ["Apturēšana", "Ja ir atvērta problēma, atmaksas lūgums, atteikums vai bankas strīds, mēs apturam samaksu māksliniekam, kamēr izskatām gadījumu."],
      ] },
      { title: "Ja kaut kas nav kārtībā", items: [
        ["Ziņošana", "Izmantojiet pogu pasūtījuma lapā, ja darbs nepienāk, ir bojāts vai kaut kas cits nav kārtībā. Mēs apturēsim samaksu māksliniekam un izskatīsim gadījumu. Šī ziņošana neaizstāj jūsu likumiskās tiesības."],
        ["Atmaksa", "Ja darbs nepienāk, ir bojāts vai skaidri atšķiras no apraksta, jūs saņemat naudu atpakaļ, ieskaitot piegādi. Mēs varam lūgt fotogrāfijas. Ja darbs jāatgriež, atgriešanas izmaksas sedz pārdevējs."],
        ["Likumā noteiktās tiesības", "Šie noteikumi neierobežo jūsu likumiskās tiesības. Ja pārdevējs ir uzņēmums, tas ietver arī tiesības, ja prece neatbilst līgumam."],
      ] },
      { title: "Atteikuma tiesības", intro: "Ja pārdevējs ir uzņēmums un jūs pērkat kā patērētājs, no pirkuma varat atteikties 14 dienu laikā pēc darba saņemšanas, nenorādot iemeslu.", items: [
        ["Kā to izdarīt", `Pasūtījuma lapā izmantojiet pogu “Atteikties no līguma šeit” vai rakstiet uz ${email}, norādot vārdu un pasūtījuma numuru.`],
        ["Atgriešana", "Nosūtiet darbu atpakaļ 14 dienu laikā pēc atteikuma, rūpīgi iesaiņotu. Šajā atteikumā atgriešanas izmaksas sedzat jūs. Jūs varat būt atbildīgs par vērtības samazināšanos, ja ar darbu rīkojāties vairāk, nekā nepieciešams tā apskatei."],
        ["Atmaksa", "Cenu un standarta piegādes maksu saņemsiet atpakaļ 14 dienu laikā pēc atteikuma ar to pašu maksājuma veidu, ja vien nepiekrītat citam veidam. Mēs varam pagaidīt, līdz darbs ir atgriezts vai esat pierādījis tā nosūtīšanu."],
        ["Izņēmums", "Atteikuma tiesību nav tikai darbam, kas izgatavots pēc jūsu norādēm vai skaidri personalizēts jums. Jau esošs darbs nav izņēmums tikai tāpēc, ka to nosūta pēc jūsu pasūtījuma."],
      ], outro: ["Ja pārdevējs ir privātpersona, šīs likumā noteiktās tiesības nav piemērojamas. Mūsu noteikumi par nepienākušu, bojātu vai aprakstam neatbilstošu darbu joprojām ir spēkā, un par problēmu varat ziņot, kā aprakstīts iepriekš."] },
      { title: "Māksliniekiem", items: [
        ["Komisija", `Artlyo patur ${percent}% no darba cenas. Jūs saņemat pārējo un visu piegādes cenu. Karšu maksājumu izmaksas sedz Artlyo. Ja pasūtījums tiek pilnībā atmaksāts, tiek atmaksāta arī komisija.`],
        ["Jūsu darbi", "Drīkst pārdot tikai oriģināldarbus, kurus esat radījis un drīkstat pārdot. Aprakstiem un fotogrāfijām jābūt patiesiem."],
        ["Uzņēmums vai privātpersona", "Jums patiesi jānorāda, vai pārdodat kā uzņēmums vai kā privātpersona. Uzņēmumam jānorāda nosaukums, adrese un kontaktinformācija, kas pircējiem jāredz."],
        ["Atmaksas", "Ja pircējs saņem atmaksu pēc tam, kad jums jau samaksāts, mēs atgūstam jums jau nosūtīto summu. Ja tas nav iespējams, jums tā jāatdod."],
        ["Nodokļi", "Par saviem nodokļiem atbildat jūs. Artlyo var būt arī jāievāc pārdevēja dati un jāziņo par pārdevumiem nodokļu administrācijai."],
      ] },
      { title: "Sūdzības un likums", intro: `Vispirms rakstiet uz ${email} vai zvaniet ${phone}. Ja esat patērētājs un nevaram vienoties, varat vērsties Patērētāju tiesību aizsardzības centrā (www.ptac.gov.lv) vai savas valsts kompetentajā patērētāju iestādē.`, outro: ["Piemērojami Latvijas tiesību akti. Tas neatņem jūsu dzīvesvietas valsts obligāto patērētāju aizsardzību."] },
    ],
  },
  ru: {
    title: "Условия продажи",
    updated: "Последнее обновление",
    intro: "Эти условия действуют, когда работу покупают онлайн на Artlyo с помощью кнопки «Купить».",
    sections: [
      { title: "Стороны", items: [
        ["Artlyo", `${name}, рег. № ${regNo}, ${address}, ${email}, ${phone}. Мы управляем площадкой, принимаем оплату, храним её и передаём долю художника. По вопросам заказа пишите нам. Работу отправляет художник, и он является продавцом.`],
        ["Продавец", "Художник, указанный на странице работы. Договор купли-продажи заключается между покупателем и этим художником, а не с Artlyo. До оплаты на странице видно, продаёт ли художник как частное лицо или как предприниматель (компания). Название, адрес и контакты компании тоже указаны."],
        ["Покупатель", "Тот, кто оплачивает работу."],
      ] },
      { title: "Цена и оплата", items: [
        ["Цена", "Цены указаны в евро. Цена работы — это цена, которую установил художник. Доставка добавляется отдельно. Итог виден до оплаты."],
        ["Оплата", "Вы платите Artlyo через Stripe. Договор с художником заключён, когда оплата прошла. Artlyo подтверждает оплату по электронной почте."],
        ["Куда доставляем", "Работы, купленные онлайн, доставляются только по адресам в Европейском союзе."],
      ] },
      { title: "Отправка и оплата художнику", items: [
        ["Отправка", `Художник отправляет работу в течение ${ship} дней после оплаты, тщательно упаковав её, и отвечает за неё, пока она не придёт к покупателю.`],
        ["Доставка", "Доставка подтверждена, когда покупатель подтверждает её на странице заказа или когда Artlyo подтверждает её по данным отслеживания."],
        ["Оплата художнику", `Мы платим художнику через ${days} дней после подтверждения доставки, если покупатель не сообщил о проблеме, не попросил возврат и не отказался от покупки. Если покупатель так и не подтвердил доставку, мы не платим художнику автоматически.`],
        ["Приостановка", "Если открыта проблема, просьба о возврате, отказ от покупки или спор с банком, мы приостанавливаем оплату художнику, пока разбираемся."],
      ] },
      { title: "Если что-то пошло не так", items: [
        ["Как сообщить", "Нажмите кнопку на странице заказа, если работа не пришла, повреждена или что-то ещё не так. Мы приостановим оплату художнику и разберёмся. Это сообщение не заменяет ваши права по закону."],
        ["Возврат денег", "Если работа не пришла, повреждена или явно отличается от описания, вы получите деньги обратно вместе с доставкой. Мы можем попросить фотографии. Если работу нужно вернуть, обратную доставку оплачивает продавец."],
        ["Ваши законные права", "Эти условия не ограничивают ваши права по закону. Если продавец — предприниматель или компания, это включает права, если товар не соответствует договору."],
      ] },
      { title: "Право отказаться от покупки", intro: "Если продавец — предприниматель или компания, а вы покупаете как потребитель, вы можете отказаться от покупки в течение 14 дней после получения работы без объяснения причин.", items: [
        ["Как", `Нажмите «Отказаться от договора здесь» на странице заказа или напишите на ${email}, указав имя и номер заказа.`],
        ["Возврат работы", "Отправьте работу обратно в течение 14 дней после отказа, тщательно упаковав её. При таком отказе обратную доставку оплачиваете вы. Вы можете отвечать за потерю стоимости, если обращались с работой больше, чем нужно для осмотра."],
        ["Возврат денег", "Вы получите цену и стоимость стандартной доставки в течение 14 дней после отказа тем же способом оплаты, если не согласитесь на другой способ. Мы можем подождать, пока работа вернётся или вы подтвердите её отправку."],
        ["Исключение", "Право отказа не действует только для работы, созданной по вашим указаниям или явно персонализированной для вас. Уже существующая работа не становится исключением только потому, что её отправляют после вашего заказа."],
      ], outro: ["Если продавец — частное лицо, это право по закону не действует. Наши правила о работе, которая не пришла, повреждена или не соответствует описанию, всё равно действуют, и вы можете сообщить о проблеме, как описано выше."] },
      { title: "Для художников", items: [
        ["Комиссия", `Artlyo оставляет себе ${percent}% от цены работы. Вы получаете остальное и всю цену доставки. Комиссию за оплату картой платит Artlyo. Если заказ полностью возвращают, комиссия тоже возвращается.`],
        ["Ваши работы", "Продавать можно только оригинальные работы, которые вы создали и вправе продавать. Описания и фотографии должны быть точными."],
        ["Предприниматель или частное лицо", "Вы должны честно указать, продаёте ли вы как предприниматель (компания) или как частное лицо. Компания должна указать название, адрес и контакты, которые должны видеть покупатели."],
        ["Возвраты", "Если покупателю вернули деньги после выплаты вам, мы забираем уже отправленную вам сумму. Если это невозможно, вы должны её вернуть."],
        ["Налоги", "За свои налоги отвечаете вы. Artlyo также может быть обязана собирать данные продавца и сообщать налоговой службе о продажах."],
      ] },
      { title: "Жалобы и закон", intro: `Сначала напишите на ${email} или позвоните по номеру ${phone}. Если вы потребитель и мы не смогли договориться, обратитесь в Центр защиты прав потребителей Латвии (www.ptac.gov.lv) или в компетентный орган защиты потребителей своей страны.`, outro: ["Применяется право Латвии. Это не отменяет обязательную защиту потребителей страны, где вы живёте."] },
    ],
  },
  de: {
    title: "Verkaufsbedingungen",
    updated: "Zuletzt aktualisiert",
    intro: "Diese Bedingungen gelten, wenn ein Kunstwerk auf Artlyo online über „Jetzt kaufen“ gekauft wird.",
    sections: [
      { title: "Die Beteiligten", items: [
        ["Artlyo", `${name}, Reg.-Nr. ${regNo}, ${address}, ${email}, ${phone}. Wir betreiben den Marktplatz, nehmen die Zahlung entgegen, verwahren sie und leiten den Anteil der verkaufenden Person weiter. Zu einer Bestellung schreiben Sie uns. Das Kunstwerk versendet die verkaufende Person, und sie ist die Verkäuferin oder der Verkäufer.`],
        ["Verkaufende Person", "Die auf der Seite des Kunstwerks genannte Künstlerin oder der genannte Künstler. Der Kaufvertrag besteht mit dieser Person, nicht mit Artlyo. Vor der Zahlung zeigt die Seite, ob der Verkauf privat oder als Unternehmen erfolgt. Name, Adresse und Kontakt eines Unternehmens stehen ebenfalls dort."],
        ["Käuferin oder Käufer", "Die Person, die das Kunstwerk bezahlt."],
      ] },
      { title: "Preis und Zahlung", items: [
        ["Preis", "Preise sind in Euro. Der Kunstwerkpreis ist der von der verkaufenden Person festgelegte Preis. Der Versand kommt hinzu. Den Gesamtbetrag sehen Sie vor der Zahlung."],
        ["Zahlung", "Sie zahlen an Artlyo über Stripe. Der Vertrag mit der verkaufenden Person kommt mit erfolgreicher Zahlung zustande. Artlyo bestätigt die Zahlung per E-Mail."],
        ["Liefergebiet", "Online gekaufte Kunstwerke werden nur an Adressen in der Europäischen Union geliefert."],
      ] },
      { title: "Versand und Auszahlung", items: [
        ["Versand", `Das Kunstwerk wird innerhalb von ${ship} Tagen nach der Zahlung sorgfältig verpackt versendet. Bis zur Ankunft trägt die verkaufende Person das Risiko.`],
        ["Lieferung", "Die Lieferung ist bestätigt, wenn die kaufende Person sie auf der Bestellseite bestätigt oder Artlyo sie anhand der Sendungsverfolgung bestätigt."],
        ["Auszahlung", `Wir zahlen ${days} Tage nach der Lieferbestätigung aus, wenn kein Problem gemeldet, keine Erstattung verlangt und der Kauf nicht widerrufen wurde. Bestätigt die kaufende Person die Lieferung nicht, zahlen wir nicht automatisch aus.`],
        ["Anhalten", "Ist ein Problem, ein Erstattungswunsch, ein Widerruf oder ein Streit mit der Bank offen, halten wir die Auszahlung an, bis der Fall geklärt ist."],
      ] },
      { title: "Wenn etwas schiefgeht", items: [
        ["Melden", "Nutzen Sie die Schaltfläche auf Ihrer Bestellseite, wenn das Kunstwerk nicht ankommt, beschädigt ist oder etwas anderes nicht stimmt. Wir halten dann die Auszahlung an und prüfen den Fall. Diese Meldung ersetzt Ihre gesetzlichen Rechte nicht."],
        ["Erstattung", "Kommt das Kunstwerk nicht an, ist es beschädigt oder weicht es deutlich von der Beschreibung ab, erhalten Sie Ihr Geld einschließlich Versandkosten zurück. Wir können Fotos verlangen. Muss das Kunstwerk zurückgeschickt werden, trägt die verkaufende Person die Rücksendekosten."],
        ["Gesetzliche Rechte", "Diese Bedingungen schränken Ihre gesetzlichen Rechte nicht ein. Beim Kauf von einem Unternehmen gehört dazu die Gewährleistung, wenn die Ware nicht dem Vertrag entspricht."],
      ] },
      { title: "Widerrufsrecht", intro: "Erfolgt der Verkauf durch ein Unternehmen und kaufen Sie als Verbraucher, können Sie den Kauf innerhalb von 14 Tagen nach Erhalt des Kunstwerks ohne Angabe von Gründen widerrufen.", items: [
        ["So geht es", `Nutzen Sie „Vertrag hier widerrufen“ auf Ihrer Bestellseite oder schreiben Sie mit Name und Bestellnummer an ${email}.`],
        ["Rücksendung", "Senden Sie das Kunstwerk innerhalb von 14 Tagen nach dem Widerruf sorgfältig verpackt zurück. Bei diesem Widerruf tragen Sie die Rücksendekosten. Für einen Wertverlust haften Sie nur, wenn Sie mit dem Kunstwerk mehr getan haben, als zur Prüfung nötig ist."],
        ["Erstattung", "Sie erhalten den Preis und die Standardversandkosten innerhalb von 14 Tagen nach dem Widerruf über dasselbe Zahlungsmittel zurück, sofern Sie keinem anderen zustimmen. Wir können warten, bis das Kunstwerk zurück ist oder Sie die Absendung nachweisen."],
        ["Ausnahme", "Kein Widerrufsrecht gibt es nur für ein Kunstwerk, das nach Ihren Vorgaben gefertigt oder klar für Sie personalisiert wurde. Ein bereits vorhandenes Kunstwerk ist nicht ausgenommen, nur weil es nach Ihrer Bestellung versendet wird."],
      ], outro: ["Bei einem Verkauf durch eine Privatperson gilt dieses gesetzliche Recht nicht. Unsere Regeln für ein fehlendes, beschädigtes oder falsch beschriebenes Kunstwerk gelten trotzdem, und Sie können ein Problem wie oben beschrieben melden."] },
      { title: "Für Künstlerinnen und Künstler", items: [
        ["Provision", `Artlyo behält ${percent} % des Kunstwerkpreises. Sie erhalten den Rest und den vollen Versandpreis. Die Gebühren für Kartenzahlungen trägt Artlyo. Wird die Bestellung vollständig erstattet, wird auch die Provision erstattet.`],
        ["Ihre Kunstwerke", "Sie dürfen nur Originale verkaufen, die Sie selbst geschaffen haben und verkaufen dürfen. Beschreibungen und Fotos müssen stimmen."],
        ["Unternehmen oder privat", "Sie müssen wahrheitsgemäß angeben, ob Sie als Unternehmen oder als Privatperson verkaufen. Ein Unternehmen muss Name, Adresse und Kontakt angeben, die Käufer sehen müssen."],
        ["Erstattungen", "Wird ein Kauf nach Ihrer Auszahlung erstattet, holen wir den bereits an Sie gesendeten Betrag zurück. Ist das nicht möglich, müssen Sie ihn zurückzahlen."],
        ["Steuern", "Für Ihre Steuern sind Sie selbst verantwortlich. Artlyo kann außerdem verpflichtet sein, Angaben zu Verkäufern zu erheben und Verkäufe der Steuerbehörde zu melden."],
      ] },
      { title: "Beschwerden und Recht", intro: `Schreiben Sie zuerst an ${email} oder rufen Sie ${phone} an. Wenn wir uns nicht einigen, können Sie sich als Verbraucher an das lettische Zentrum für Verbraucherschutz (www.ptac.gov.lv) oder die zuständige Verbraucherstelle Ihres Landes wenden.`, outro: ["Es gilt lettisches Recht. Das nimmt Ihnen nicht den zwingenden Verbraucherschutz des Landes, in dem Sie leben."] },
    ],
  },
  no: {
    title: "Salgsvilkår",
    updated: "Sist oppdatert",
    intro: "Disse vilkårene gjelder når et kunstverk kjøpes på nett hos Artlyo med knappen Kjøp nå.",
    sections: [
      { title: "Partene", items: [
        ["Artlyo", `${name}, reg.nr. ${regNo}, ${address}, ${email}, ${phone}. Vi driver markedsplassen, tar imot betalingen, holder den og sender kunstnerens del videre. Skriv til oss om en bestilling. Kunstneren sender kunstverket og er selgeren.`],
        ["Selger", "Kunstneren som er oppgitt på siden til kunstverket. Kjøpsavtalen er mellom kjøperen og kunstneren, ikke med Artlyo. Før du betaler, viser siden om kunstneren selger som privatperson eller bedrift. Navn, adresse og kontakt for en bedrift vises også der."],
        ["Kjøper", "Personen som betaler for kunstverket."],
      ] },
      { title: "Pris og betaling", items: [
        ["Pris", "Prisene er i euro. Prisen på kunstverket er prisen kunstneren har satt. Frakt kommer i tillegg. Totalbeløpet vises før du betaler."],
        ["Betaling", "Du betaler til Artlyo med Stripe. Avtalen med kunstneren er inngått når betalingen er gjennomført. Artlyo bekrefter betalingen på e-post."],
        ["Leveringsområde", "Kunstverk kjøpt på nett leveres bare til adresser i EU."],
      ] },
      { title: "Sending og betaling til kunstneren", items: [
        ["Sending", `Kunstneren sender kunstverket innen ${ship} dager etter betaling, godt pakket, og har ansvaret for det til det når kjøperen.`],
        ["Levering", "Leveringen er bekreftet når kjøperen bekrefter den på bestillingssiden, eller når Artlyo bekrefter den ut fra sporingsinformasjonen."],
        ["Betaling til kunstneren", `Vi betaler kunstneren ${days} dager etter at leveringen er bekreftet, hvis kjøperen ikke har meldt fra om et problem, bedt om tilbakebetaling eller angret kjøpet. Hvis kjøperen aldri bekrefter leveringen, betaler vi ikke kunstneren automatisk.`],
        ["Stans", "Hvis et problem, et krav om tilbakebetaling, et angre eller en tvist med banken er åpen, holder vi igjen betalingen til kunstneren mens vi ser på saken."],
      ] },
      { title: "Hvis noe går galt", items: [
        ["Meld fra", "Bruk knappen på bestillingssiden hvis kunstverket ikke kommer frem, er skadet eller noe annet er galt. Da holder vi igjen betalingen til kunstneren og ser på saken. Denne meldingen erstatter ikke rettighetene dine etter loven."],
        ["Tilbakebetaling", "Hvis kunstverket ikke kommer frem, er skadet eller tydelig avviker fra beskrivelsen, får du pengene tilbake, inkludert frakt. Vi kan be om bilder. Hvis kunstverket må sendes tilbake, betaler selgeren returfrakten."],
        ["Lovfestede rettigheter", "Vilkårene begrenser ikke rettighetene du har etter loven. Når selgeren er en bedrift, gjelder dette også hvis varen ikke stemmer med avtalen."],
      ] },
      { title: "Angrerett", intro: "Hvis selgeren er en bedrift og du kjøper som forbruker, kan du angre kjøpet innen 14 dager etter at du mottok kunstverket, uten å oppgi grunn.", items: [
        ["Slik gjør du", `Bruk «Gå fra avtalen her» på bestillingssiden, eller skriv til ${email} med navn og bestillingsnummer.`],
        ["Retur", "Send kunstverket godt pakket tilbake innen 14 dager etter at du angret. Ved dette angret betaler du returfrakten. Du kan bli ansvarlig for verdifall hvis du har håndtert kunstverket mer enn nødvendig for å undersøke det."],
        ["Tilbakebetaling", "Du får tilbake prisen og standard frakt innen 14 dager etter at du angret, med samme betalingsmåte, med mindre du godtar en annen. Vi kan vente til kunstverket er tilbake eller du dokumenterer at det er sendt."],
        ["Unntak", "Angreretten gjelder ikke bare for et kunstverk som er laget etter dine spesifikasjoner eller tydelig tilpasset deg. Et eksisterende kunstverk er ikke unntatt bare fordi det sendes etter at du bestiller det."],
      ], outro: ["Hvis selgeren er en privatperson, gjelder ikke denne lovfestede retten. Våre regler for et kunstverk som mangler, er skadet eller er feil beskrevet, gjelder likevel, og du kan melde fra om et problem som beskrevet over."] },
      { title: "For kunstnere", items: [
        ["Provisjon", `Artlyo beholder ${percent} % av prisen på kunstverket. Du får resten og hele fraktprisen. Artlyo betaler kortgebyrene. Hvis bestillingen blir helt tilbakebetalt, blir også provisjonen tilbakebetalt.`],
        ["Kunstverkene dine", "Du kan bare selge originale verk som du har laget og har rett til å selge. Beskrivelser og bilder må være riktige."],
        ["Bedrift eller privat", "Du må oppgi sannferdig om du selger som bedrift eller privatperson. En bedrift må oppgi navn, adresse og kontakt som kjøpere skal se."],
        ["Tilbakebetalinger", "Hvis en kjøper får pengene tilbake etter at du har fått betalt, tar vi tilbake beløpet som allerede er sendt til deg. Hvis det ikke er mulig, må du betale det tilbake."],
        ["Skatt", "Du har selv ansvar for skatten din. Artlyo kan også måtte hente inn opplysninger om selgere og rapportere salg til skattemyndighetene."],
      ] },
      { title: "Klager og lov", intro: `Skriv til ${email} eller ring ${phone} først. Hvis du er forbruker og vi ikke blir enige, kan du kontakte det latviske forbrukervernet (www.ptac.gov.lv) eller den kompetente forbrukermyndigheten i landet ditt.`, outro: ["Latvisk lov gjelder. Dette fjerner ikke den ufravikelige forbrukerbeskyttelsen i landet der du bor."] },
    ],
  },
  es: {
    title: "Condiciones de venta",
    updated: "Última actualización",
    intro: "Estas condiciones se aplican cuando se compra una obra en línea en Artlyo con el botón Comprar ahora.",
    sections: [
      { title: "Quién es quién", items: [
        ["Artlyo", `${name}, n.º de registro ${regNo}, ${address}, ${email}, ${phone}. Gestionamos el mercado, cobramos el pago, lo retenemos y transferimos la parte del artista. Escríbenos sobre un pedido. El artista envía la obra y es el vendedor.`],
        ["Vendedor", "El artista indicado en la página de la obra. El contrato de compraventa es entre el comprador y ese artista, no con Artlyo. Antes de pagar, la página muestra si el artista vende como particular o como empresa o profesional. El nombre, la dirección y el contacto de una empresa también aparecen ahí."],
        ["Comprador", "La persona que paga la obra."],
      ] },
      { title: "Precio y pago", items: [
        ["Precio", "Los precios están en euros. El precio de la obra es el que fija el artista. El envío se añade aparte. El total se muestra antes de pagar."],
        ["Pago", "Pagas a Artlyo con Stripe. El contrato con el artista se celebra cuando el pago se completa. Artlyo confirma el pago por correo."],
        ["Zona de entrega", "Las obras compradas en línea solo se entregan en direcciones de la Unión Europea."],
      ] },
      { title: "Envío y pago al artista", items: [
        ["Envío", `El artista envía la obra en los ${ship} días siguientes al pago, bien embalada, y responde de ella hasta que llega al comprador.`],
        ["Entrega", "La entrega queda confirmada cuando el comprador la confirma en la página del pedido, o cuando Artlyo la confirma con la información de seguimiento."],
        ["Pago al artista", `Pagamos al artista ${days} días después de confirmar la entrega, si el comprador no ha informado de un problema, no ha pedido un reembolso y no ha desistido de la compra. Si el comprador nunca confirma la entrega, no pagamos al artista automáticamente.`],
        ["Retención", "Si hay un problema, una solicitud de reembolso, un desistimiento o una disputa con el banco, retenemos el pago al artista mientras revisamos el caso."],
      ] },
      { title: "Si algo va mal", items: [
        ["Avisar", "Usa el botón de la página del pedido si la obra no llega, llega dañada o algo más va mal. Retendremos el pago al artista y revisaremos el caso. Este aviso no sustituye tus derechos legales."],
        ["Reembolso", "Si la obra no llega, llega dañada o es claramente distinta de su descripción, recuperas tu dinero, incluido el envío. Podemos pedirte fotos. Si la obra debe devolverse, el vendedor paga el envío de vuelta."],
        ["Tus derechos legales", "Estas condiciones no limitan los derechos que te da la ley. Cuando el vendedor es una empresa o profesional, eso incluye la garantía si el bien no se ajusta al contrato."],
      ] },
      { title: "Derecho de desistimiento", intro: "Si el vendedor es una empresa o profesional y compras como consumidor, puedes desistir de la compra en los 14 días siguientes a la recepción de la obra, sin dar motivos.", items: [
        ["Cómo", `Usa «Desistir del contrato aquí» en la página del pedido o escribe a ${email} con tu nombre y número de pedido.`],
        ["Devolución", "Devuelve la obra bien embalada en los 14 días siguientes a tu desistimiento. En este desistimiento tú pagas el envío de vuelta. Puedes responder de la pérdida de valor si la manipulaste más de lo necesario para examinarla."],
        ["Reembolso", "Recuperas el precio y el coste del envío estándar en los 14 días siguientes a tu desistimiento, por el mismo medio de pago, salvo que aceptes otro. Podemos esperar a recibir la obra o a que demuestres su envío."],
        ["Excepción", "No hay derecho de desistimiento solo para una obra hecha según tus indicaciones o claramente personalizada para ti. Una obra ya existente no queda excluida solo porque se envíe después de tu pedido."],
      ], outro: ["Si el vendedor es un particular, este derecho legal no se aplica. Nuestras reglas para una obra que no llega, llega dañada o no coincide con la descripción siguen vigentes, y puedes informar de un problema como se describe arriba."] },
      { title: "Para artistas", items: [
        ["Comisión", `Artlyo se queda con el ${percent} % del precio de la obra. Recibes el resto y todo el precio de envío. Artlyo paga las comisiones de tarjeta. Si el pedido se reembolsa por completo, también se reembolsa la comisión.`],
        ["Tus obras", "Solo puedes vender obras originales que hayas creado y tengas derecho a vender. Las descripciones y fotos deben ser exactas."],
        ["Empresa o particular", "Debes indicar con veracidad si vendes como empresa o profesional, o como particular. Una empresa debe dar el nombre, la dirección y el contacto que los compradores deben ver."],
        ["Reembolsos", "Si se reembolsa a un comprador después de que hayas cobrado, recuperamos el importe que ya se te envió. Si eso no es posible, debes devolverlo."],
        ["Impuestos", "Eres responsable de tus impuestos. Artlyo también puede tener que recoger datos del vendedor y comunicar las ventas a la autoridad fiscal."],
      ] },
      { title: "Reclamaciones y ley aplicable", intro: `Escribe primero a ${email} o llama al ${phone}. Si eres consumidor y no llegamos a un acuerdo, puedes acudir al Centro de Protección de los Derechos de los Consumidores de Letonia (www.ptac.gov.lv) o al organismo de consumo competente de tu país.`, outro: ["Se aplica la ley de Letonia. Esto no elimina la protección obligatoria de los consumidores del país donde vives."] },
    ],
  },
  zh: {
    title: "销售条款",
    updated: "最后更新",
    intro: "本条款适用于在 Artlyo 上通过“立即购买”按钮在线购买的作品。",
    sections: [
      { title: "各方", items: [
        ["Artlyo", `${name}，注册号 ${regNo}，${address}，${email}，${phone}。我们运营平台、收取并保管款项，再把艺术家的份额转出。有关订单的问题请写信给我们。作品由艺术家寄出，艺术家是卖家。`],
        ["卖家", "作品页面上注明的艺术家。购买合同由买家与该艺术家订立，而非与 Artlyo 订立。付款前，页面会显示艺术家是以个人还是企业身份销售。企业的名称、地址和联系方式也会显示。"],
        ["买家", "为作品付款的人。"],
      ] },
      { title: "价格与付款", items: [
        ["价格", "价格以欧元计。作品价格由艺术家设定。运费另行计算。付款前会显示总额。"],
        ["付款", "您通过 Stripe 向 Artlyo 付款。付款成功时，您与艺术家的合同成立。Artlyo 会通过电子邮件确认付款。"],
        ["配送范围", "在线购买的作品仅配送至欧盟境内地址。"],
      ] },
      { title: "寄送与向艺术家付款", items: [
        ["寄送", `艺术家在付款后 ${ship} 天内妥善包装并寄出作品，并在作品送达买家之前对其负责。`],
        ["送达", "买家在订单页面确认收货，或 Artlyo 根据物流信息确认后，即视为送达。"],
        ["向艺术家付款", `确认收货 ${days} 天后，如买家未报告问题、未要求退款且未撤回购买，我们向艺术家付款。如果买家一直不确认收货，我们不会自动向艺术家付款。`],
        ["暂停", "如果问题、退款请求、撤回购买或银行争议尚未处理完毕，我们会在处理期间暂停向艺术家付款。"],
      ] },
      { title: "如果出现问题", items: [
        ["报告", "如果作品未送达、损坏或出现其他问题，请使用订单页面上的按钮。我们会暂停向艺术家付款并处理此事。这一报告步骤不取代您的法定权利。"],
        ["退款", "如果作品未送达、损坏或与描述明显不符，您将获得包括运费在内的退款。我们可能会要求提供照片。如果作品需要退回，退货运费由卖家承担。"],
        ["您的法定权利", "本条款不限制您依法享有的权利。卖家为企业时，这包括商品不符合合同的法定保障。"],
      ] },
      { title: "撤回权", intro: "如果卖家是企业且您以消费者身份购买，您可以在收到作品后 14 天内无理由撤回购买。", items: [
        ["方式", `使用订单页面上的“在此撤回合同”，或写信至 ${email} 并注明姓名和订单号。`],
        ["退货", "请在撤回后 14 天内妥善包装并寄回作品。因此撤回时，退货运费由您承担。如果您对作品的处理超出检查所需并导致贬值，您可能需要承担责任。"],
        ["退款", "您将在撤回后 14 天内通过原付款方式收到作品价格和标准运费的退款，除非您同意使用其他方式。我们可以等到收到作品或您证明已寄出后再退款。"],
        ["例外", "只有按您的具体要求制作或明确为您个性化的作品，才不适用撤回权。已有作品不会仅因为在您下单后寄出就不适用撤回权。"],
      ], outro: ["如果卖家是个人，则不适用此项法定权利。我们关于作品未送达、损坏或与描述不符的规则仍然适用，您仍可按上述方式报告问题。"] },
      { title: "致艺术家", items: [
        ["佣金", `Artlyo 收取作品价格的 ${percent}%。您将收到其余款项和全部运费。银行卡支付手续费由 Artlyo 承担。如果订单全额退款，佣金也会退还。`],
        ["您的作品", "您只能出售由您创作且有权出售的原创作品。描述和照片必须准确。"],
        ["企业或个人", "您必须如实说明您是以企业还是个人身份销售。企业必须提供买家应当看到的名称、地址和联系方式。"],
        ["退款", "如果在您收款后买家获得退款，我们会收回已转给您的款项。如果无法收回，您必须退还。"],
        ["税务", "您自行负责纳税。Artlyo 也可能需要收集卖家信息并向税务机关报告销售情况。"],
      ] },
      { title: "投诉与法律", intro: `请先写信至 ${email} 或拨打 ${phone}。如果您是消费者且我们无法达成一致，您可以联系拉脱维亚消费者权益保护中心（www.ptac.gov.lv）或您所在国家的主管消费者机构。`, outro: ["适用拉脱维亚法律。这不会取消您居住国的强制性消费者保护。"] },
    ],
  },
};
