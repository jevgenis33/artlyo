import type { Locale } from "@/i18n/routing";

// {title}, {artist}, {days} and {shipDays} are filled in when an email is sent.

export type BuyerEmail = "confirmed" | "shipped" | "problem" | "withdrawal" | "refunded";
export type ArtistEmail = "sold" | "paid" | "issue" | "refunded";
type Text = { subject: string; body: string };

export interface EmailTexts {
  labels: {
    order: string;
    artwork: string;
    seller: string;
    privateSeller: string;
    price: string;
    shipping: string;
    total: string;
    commission: string;
    youReceive: string;
    address: string;
    carrier: string;
    tracking: string;
    message: string;
    sentAt: string;
    terms: string;
  };
  viewOrder: string;
  viewSales: string;
  privateNote: string;
  businessNote: string;
  buyer: Record<BuyerEmail, Text>;
  artist: Record<ArtistEmail, Text>;
}

const en: EmailTexts = {
  labels: {
    order: "Order", artwork: "Artwork", seller: "Seller", privateSeller: "private person",
    price: "Price", shipping: "Shipping", total: "Total", commission: "Artlyo commission",
    youReceive: "You receive", address: "Delivery address", carrier: "Carrier",
    tracking: "Tracking", message: "Message", sentAt: "Sent", terms: "Terms of sale",
  },
  viewOrder: "View your order",
  viewSales: "Open my sales",
  privateNote:
    "The seller is a private person, so EU consumer rights such as the 14-day right of withdrawal don't apply. You can still report a problem on your order page.",
  businessNote:
    "The seller is a business. You can withdraw from the purchase without giving a reason until 14 days after delivery, using the button on your order page.",
  buyer: {
    confirmed: {
      subject: "Your order: {title}",
      body: "Thank you! Your payment has arrived and we have told {artist}. The artwork should be shipped within {shipDays} days.\n\nKeep this email: the button below opens your order page, where you can follow the delivery, confirm it or report a problem.",
    },
    shipped: {
      subject: "On its way: {title}",
      body: "{artist} has shipped your artwork. When it arrives, please confirm this on your order page. If it has not arrived or something is wrong, report it there. The artist is paid {days} days after you confirm delivery, unless you report a problem.",
    },
    problem: {
      subject: "We received your report: {title}",
      body: "Thank you for telling us. The payment to the artist is on hold if it has not been sent yet. We will look into it and reply by email.",
    },
    withdrawal: {
      subject: "Withdrawal received: {title}",
      body: "We confirm that we received your withdrawal from this purchase. If you already have the artwork, please wait for our email with the return address. We will refund you as described in the Terms of sale.",
    },
    refunded: {
      subject: "Refund: {title}",
      body: "We have refunded the full amount. It usually reaches your account within 5 to 10 working days.",
    },
  },
  artist: {
    sold: {
      subject: "You sold {title}!",
      body: "Congratulations! The buyer has paid. Please pack the artwork carefully and ship it within {shipDays} days, then mark it as shipped on your sales page.\n\nYou are paid {days} days after the buyer confirms delivery, unless the buyer reports a problem.",
    },
    paid: {
      subject: "Your money is on its way: {title}",
      body: "We have sent your share to your Stripe account. Stripe then pays it to your bank account.",
    },
    issue: {
      subject: "Please wait: {title}",
      body: "The buyer has reported a problem or withdrawn from the purchase. If you have not shipped the artwork yet, please don't send it. We will contact you by email.",
    },
    refunded: {
      subject: "Order refunded: {title}",
      body: "The buyer has received the money back, so there is no payment for this order. If you have not shipped the artwork, please keep it. It is on sale again.",
    },
  },
};

const lv: EmailTexts = {
  labels: {
    order: "Pasūtījums", artwork: "Mākslas darbs", seller: "Pārdevējs", privateSeller: "privātpersona",
    price: "Cena", shipping: "Piegāde", total: "Kopā", commission: "Artlyo komisija",
    youReceive: "Jūs saņemsiet", address: "Piegādes adrese", carrier: "Piegādātājs",
    tracking: "Izsekošana", message: "Ziņa", sentAt: "Nosūtīts", terms: "Pārdošanas noteikumi",
  },
  viewOrder: "Skatīt pasūtījumu",
  viewSales: "Atvērt manus pārdevumus",
  privateNote:
    "Pārdevējs ir privātpersona, tāpēc ES patērētāju tiesības, piemēram, 14 dienu atteikuma tiesības, nav piemērojamas. Par problēmu joprojām varat ziņot pasūtījuma lapā.",
  businessNote:
    "Pārdevējs ir uzņēmums. Jūs varat atteikties no pirkuma bez iemesla norādīšanas līdz 14 dienām pēc piegādes, izmantojot pogu pasūtījuma lapā.",
  buyer: {
    confirmed: {
      subject: "Jūsu pasūtījums: {title}",
      body: "Paldies! Maksājums ir saņemts, un mēs esam informējuši mākslinieku ({artist}). Darbs jānosūta {shipDays} dienu laikā.\n\nSaglabājiet šo e-pastu: poga zemāk atver pasūtījuma lapu, kur varat sekot piegādei, apstiprināt to vai ziņot par problēmu.",
    },
    shipped: {
      subject: "Ceļā pie jums: {title}",
      body: "Mākslinieks ({artist}) ir nosūtījis jūsu darbu. Kad tas ir saņemts, lūdzu, apstipriniet to pasūtījuma lapā. Ja darbs nav pienācis vai kaut kas nav kārtībā, ziņojiet tur. Mākslinieks saņem samaksu {days} dienas pēc tam, kad apstiprināt piegādi, ja neziņojat par problēmu.",
    },
    problem: {
      subject: "Saņēmām jūsu ziņojumu: {title}",
      body: "Paldies, ka informējāt. Ja maksājums māksliniekam vēl nav nosūtīts, tas ir apturēts. Mēs to izskatīsim un atbildēsim pa e-pastu.",
    },
    withdrawal: {
      subject: "Atteikums saņemts: {title}",
      body: "Apstiprinām, ka saņēmām jūsu atteikumu no šī pirkuma. Ja darbs jau ir pie jums, lūdzu, gaidiet mūsu e-pastu ar atgriešanas adresi. Naudu atmaksāsim, kā aprakstīts pārdošanas noteikumos.",
    },
    refunded: {
      subject: "Atmaksa: {title}",
      body: "Mēs esam atmaksājuši visu summu. Parasti tā nonāk kontā 5 līdz 10 darba dienu laikā.",
    },
  },
  artist: {
    sold: {
      subject: "Jūs pārdevāt darbu {title}!",
      body: "Apsveicam! Pircējs ir samaksājis. Lūdzu, rūpīgi iesaiņojiet darbu un nosūtiet to {shipDays} dienu laikā, pēc tam atzīmējiet to kā nosūtītu savā pārdevumu lapā.\n\nSamaksu saņemsiet {days} dienas pēc tam, kad pircējs apstiprinās piegādi, ja pircējs neziņos par problēmu.",
    },
    paid: {
      subject: "Jūsu nauda ir ceļā: {title}",
      body: "Mēs esam nosūtījuši jūsu daļu uz jūsu Stripe kontu. Stripe to pārskaitīs uz jūsu bankas kontu.",
    },
    issue: {
      subject: "Lūdzu, uzgaidiet: {title}",
      body: "Pircējs ir ziņojis par problēmu vai atteicies no pirkuma. Ja darbs vēl nav nosūtīts, lūdzu, nesūtiet to. Mēs ar jums sazināsimies pa e-pastu.",
    },
    refunded: {
      subject: "Pasūtījums atmaksāts: {title}",
      body: "Pircējs ir saņēmis naudu atpakaļ, tāpēc samaksas par šo pasūtījumu nebūs. Ja darbs nav nosūtīts, paturiet to. Tas atkal ir pārdošanā.",
    },
  },
};

const ru: EmailTexts = {
  labels: {
    order: "Заказ", artwork: "Работа", seller: "Продавец", privateSeller: "частное лицо",
    price: "Цена", shipping: "Доставка", total: "Итого", commission: "Комиссия Artlyo",
    youReceive: "Вы получите", address: "Адрес доставки", carrier: "Служба доставки",
    tracking: "Отслеживание", message: "Сообщение", sentAt: "Отправлено", terms: "Условия продажи",
  },
  viewOrder: "Открыть заказ",
  viewSales: "Открыть мои продажи",
  privateNote:
    "Продавец — частное лицо, поэтому права потребителей ЕС, например право отказаться от покупки в течение 14 дней, не действуют. Сообщить о проблеме можно на странице заказа.",
  businessNote:
    "Продавец — предприниматель или компания. Вы можете отказаться от покупки без объяснения причин в течение 14 дней после доставки, нажав кнопку на странице заказа.",
  buyer: {
    confirmed: {
      subject: "Ваш заказ: {title}",
      body: "Спасибо! Оплата получена, мы сообщили художнику ({artist}). Работа должна быть отправлена в течение {shipDays} дней.\n\nСохраните это письмо: кнопка ниже открывает страницу заказа, где можно следить за доставкой, подтвердить её или сообщить о проблеме.",
    },
    shipped: {
      subject: "Уже в пути: {title}",
      body: "Художник ({artist}) отправил вашу работу. Когда она придёт, подтвердите это на странице заказа. Если работа не пришла или что-то не так, сообщите там же. Художник получит оплату через {days} дней после того, как вы подтвердите доставку, если вы не сообщите о проблеме.",
    },
    problem: {
      subject: "Мы получили ваше сообщение: {title}",
      body: "Спасибо, что сообщили. Если оплата художнику ещё не отправлена, она приостановлена. Мы разберёмся и ответим по электронной почте.",
    },
    withdrawal: {
      subject: "Отказ от покупки получен: {title}",
      body: "Подтверждаем, что получили ваш отказ от этой покупки. Если работа уже у вас, дождитесь нашего письма с адресом для возврата. Мы вернём деньги, как описано в условиях продажи.",
    },
    refunded: {
      subject: "Возврат денег: {title}",
      body: "Мы вернули всю сумму. Обычно она поступает на счёт в течение 5–10 рабочих дней.",
    },
  },
  artist: {
    sold: {
      subject: "Ваша работа продана: {title}!",
      body: "Поздравляем! Покупатель оплатил заказ. Пожалуйста, тщательно упакуйте работу и отправьте её в течение {shipDays} дней, затем отметьте отправку на странице продаж.\n\nВы получите оплату через {days} дней после того, как покупатель подтвердит доставку, если покупатель не сообщит о проблеме.",
    },
    paid: {
      subject: "Ваши деньги в пути: {title}",
      body: "Мы отправили вашу долю на ваш счёт Stripe. Затем Stripe переведёт её на ваш банковский счёт.",
    },
    issue: {
      subject: "Пожалуйста, подождите: {title}",
      body: "Покупатель сообщил о проблеме или отказался от покупки. Если вы ещё не отправили работу, пожалуйста, не отправляйте. Мы свяжемся с вами по электронной почте.",
    },
    refunded: {
      subject: "Деньги за заказ возвращены: {title}",
      body: "Покупатель получил деньги обратно, поэтому выплаты по этому заказу не будет. Если вы не отправили работу, оставьте её у себя. Она снова в продаже.",
    },
  },
};

const de: EmailTexts = {
  labels: {
    order: "Bestellung", artwork: "Kunstwerk", seller: "Verkauft von", privateSeller: "Privatperson",
    price: "Preis", shipping: "Versand", total: "Gesamt", commission: "Artlyo-Provision",
    youReceive: "Sie erhalten", address: "Lieferadresse", carrier: "Versanddienst",
    tracking: "Sendungsverfolgung", message: "Nachricht", sentAt: "Gesendet", terms: "Verkaufsbedingungen",
  },
  viewOrder: "Bestellung ansehen",
  viewSales: "Meine Verkäufe öffnen",
  privateNote:
    "Der Verkauf erfolgt durch eine Privatperson. Verbraucherrechte der EU wie das 14-tägige Widerrufsrecht gelten daher nicht. Ein Problem können Sie trotzdem auf der Bestellseite melden.",
  businessNote:
    "Der Verkauf erfolgt durch ein Unternehmen. Sie können den Kauf bis 14 Tage nach der Lieferung ohne Angabe von Gründen über die Schaltfläche auf der Bestellseite widerrufen.",
  buyer: {
    confirmed: {
      subject: "Ihre Bestellung: {title}",
      body: "Vielen Dank! Ihre Zahlung ist eingegangen und wir haben {artist} informiert. Das Kunstwerk soll innerhalb von {shipDays} Tagen versendet werden.\n\nBewahren Sie diese E-Mail auf: Über die Schaltfläche unten können Sie die Lieferung verfolgen, bestätigen oder ein Problem melden.",
    },
    shipped: {
      subject: "Unterwegs: {title}",
      body: "{artist} hat Ihr Kunstwerk versendet. Bitte bestätigen Sie auf der Bestellseite, wenn es angekommen ist. Wenn es nicht angekommen ist oder etwas nicht stimmt, melden Sie es dort. Die Auszahlung erfolgt {days} Tage nach Ihrer Lieferbestätigung, wenn Sie kein Problem melden.",
    },
    problem: {
      subject: "Ihre Meldung ist eingegangen: {title}",
      body: "Danke für Ihre Nachricht. Falls die Auszahlung für das Kunstwerk noch nicht erfolgt ist, ist sie angehalten. Wir prüfen den Fall und antworten per E-Mail.",
    },
    withdrawal: {
      subject: "Widerruf eingegangen: {title}",
      body: "Wir bestätigen den Eingang Ihres Widerrufs. Wenn Sie das Kunstwerk bereits haben, warten Sie bitte auf unsere E-Mail mit der Rücksendeadresse. Die Erstattung erfolgt wie in den Verkaufsbedingungen beschrieben.",
    },
    refunded: {
      subject: "Erstattung: {title}",
      body: "Wir haben den vollen Betrag erstattet. Er ist normalerweise in 5 bis 10 Werktagen auf Ihrem Konto.",
    },
  },
  artist: {
    sold: {
      subject: "{title} ist verkauft!",
      body: "Herzlichen Glückwunsch! Die Zahlung ist eingegangen. Bitte verpacken Sie das Kunstwerk sorgfältig, versenden Sie es innerhalb von {shipDays} Tagen und markieren Sie es dann auf Ihrer Verkaufsseite als versendet.\n\nSie erhalten Ihr Geld {days} Tage nach der Lieferbestätigung, wenn kein Problem gemeldet wird.",
    },
    paid: {
      subject: "Ihr Geld ist unterwegs: {title}",
      body: "Wir haben Ihren Anteil an Ihr Stripe-Konto gesendet. Stripe überweist ihn anschließend auf Ihr Bankkonto.",
    },
    issue: {
      subject: "Bitte warten: {title}",
      body: "Zu dieser Bestellung wurde ein Problem gemeldet oder der Kauf wurde widerrufen. Falls Sie das Kunstwerk noch nicht versendet haben, senden Sie es bitte nicht ab. Wir melden uns per E-Mail.",
    },
    refunded: {
      subject: "Bestellung erstattet: {title}",
      body: "Der Kaufpreis wurde erstattet, daher gibt es für diese Bestellung keine Auszahlung. Falls Sie das Kunstwerk nicht versendet haben, behalten Sie es bitte. Es steht wieder zum Verkauf.",
    },
  },
};

const no: EmailTexts = {
  labels: {
    order: "Bestilling", artwork: "Kunstverk", seller: "Selger", privateSeller: "privatperson",
    price: "Pris", shipping: "Frakt", total: "Totalt", commission: "Artlyos provisjon",
    youReceive: "Du får", address: "Leveringsadresse", carrier: "Transportør",
    tracking: "Sporing", message: "Melding", sentAt: "Sendt", terms: "Salgsvilkår",
  },
  viewOrder: "Se bestillingen",
  viewSales: "Åpne mine salg",
  privateNote:
    "Selgeren er en privatperson, så forbrukerrettigheter i EU, som 14 dagers angrerett, gjelder ikke. Du kan likevel melde fra om et problem på bestillingssiden.",
  businessNote:
    "Selgeren er en bedrift. Du kan angre kjøpet uten å oppgi grunn i inntil 14 dager etter levering, med knappen på bestillingssiden.",
  buyer: {
    confirmed: {
      subject: "Din bestilling: {title}",
      body: "Takk! Betalingen er mottatt, og vi har gitt beskjed til {artist}. Kunstverket skal sendes innen {shipDays} dager.\n\nTa vare på denne e-posten: Knappen under åpner bestillingssiden, der du kan følge leveringen, bekrefte den eller melde fra om et problem.",
    },
    shipped: {
      subject: "På vei: {title}",
      body: "{artist} har sendt kunstverket ditt. Bekreft på bestillingssiden når det har kommet frem. Hvis det ikke har kommet frem eller noe er galt, meld fra der. Kunstneren får betalt {days} dager etter at du bekrefter leveringen, hvis du ikke melder om et problem.",
    },
    problem: {
      subject: "Vi har mottatt meldingen din: {title}",
      body: "Takk for at du sa fra. Hvis betalingen til kunstneren ikke er sendt ennå, er den satt på vent. Vi ser på saken og svarer på e-post.",
    },
    withdrawal: {
      subject: "Angremelding mottatt: {title}",
      body: "Vi bekrefter at vi har mottatt angremeldingen din for dette kjøpet. Hvis du allerede har kunstverket, vent på e-post fra oss med returadresse. Vi betaler tilbake slik salgsvilkårene beskriver.",
    },
    refunded: {
      subject: "Tilbakebetaling: {title}",
      body: "Vi har betalt tilbake hele beløpet. Det er vanligvis på kontoen din innen 5 til 10 virkedager.",
    },
  },
  artist: {
    sold: {
      subject: "Du har solgt {title}!",
      body: "Gratulerer! Kjøperen har betalt. Pakk kunstverket godt, send det innen {shipDays} dager, og marker det som sendt på salgssiden din.\n\nDu får betalt {days} dager etter at kjøperen bekrefter leveringen, hvis kjøperen ikke melder om et problem.",
    },
    paid: {
      subject: "Pengene er på vei: {title}",
      body: "Vi har sendt din andel til Stripe-kontoen din. Stripe betaler den deretter ut til bankkontoen din.",
    },
    issue: {
      subject: "Vennligst vent: {title}",
      body: "Kjøperen har meldt fra om et problem eller angret kjøpet. Hvis du ikke har sendt kunstverket ennå, ikke send det. Vi kontakter deg på e-post.",
    },
    refunded: {
      subject: "Bestilling tilbakebetalt: {title}",
      body: "Kjøperen har fått pengene tilbake, så det blir ingen utbetaling for denne bestillingen. Hvis du ikke har sendt kunstverket, behold det. Det er til salgs igjen.",
    },
  },
};

const es: EmailTexts = {
  labels: {
    order: "Pedido", artwork: "Obra", seller: "Vendedor", privateSeller: "particular",
    price: "Precio", shipping: "Envío", total: "Total", commission: "Comisión de Artlyo",
    youReceive: "Recibes", address: "Dirección de entrega", carrier: "Transportista",
    tracking: "Seguimiento", message: "Mensaje", sentAt: "Enviado", terms: "Condiciones de venta",
  },
  viewOrder: "Ver tu pedido",
  viewSales: "Abrir mis ventas",
  privateNote:
    "El vendedor es un particular, por lo que no se aplican los derechos de los consumidores de la UE, como el desistimiento de 14 días. Aun así, puedes informar de un problema en la página del pedido.",
  businessNote:
    "El vendedor es una empresa o profesional. Puedes desistir de la compra sin dar motivos hasta 14 días después de la entrega, con el botón de la página del pedido.",
  buyer: {
    confirmed: {
      subject: "Tu pedido: {title}",
      body: "¡Gracias! Hemos recibido tu pago y hemos avisado a {artist}. La obra debería enviarse en un plazo de {shipDays} días.\n\nGuarda este correo: el botón de abajo abre la página de tu pedido, donde puedes seguir la entrega, confirmarla o informar de un problema.",
    },
    shipped: {
      subject: "En camino: {title}",
      body: "{artist} ha enviado tu obra. Cuando llegue, confírmalo en la página del pedido. Si no ha llegado o algo va mal, infórmanos allí. El artista cobra {days} días después de que confirmes la entrega, si no informas de un problema.",
    },
    problem: {
      subject: "Hemos recibido tu aviso: {title}",
      body: "Gracias por avisarnos. Si el pago al artista aún no se ha enviado, queda en espera. Lo revisaremos y te responderemos por correo.",
    },
    withdrawal: {
      subject: "Desistimiento recibido: {title}",
      body: "Confirmamos que hemos recibido tu desistimiento de esta compra. Si ya tienes la obra, espera nuestro correo con la dirección de devolución. Te reembolsaremos según las condiciones de venta.",
    },
    refunded: {
      subject: "Reembolso: {title}",
      body: "Hemos reembolsado el importe completo. Normalmente llega a tu cuenta en 5 a 10 días hábiles.",
    },
  },
  artist: {
    sold: {
      subject: "¡Has vendido {title}!",
      body: "¡Enhorabuena! El comprador ha pagado. Embala bien la obra, envíala en un plazo de {shipDays} días y márcala como enviada en tu página de ventas.\n\nCobrarás {days} días después de que el comprador confirme la entrega, si el comprador no informa de un problema.",
    },
    paid: {
      subject: "Tu dinero está en camino: {title}",
      body: "Hemos enviado tu parte a tu cuenta de Stripe. Después, Stripe la transfiere a tu cuenta bancaria.",
    },
    issue: {
      subject: "Espera, por favor: {title}",
      body: "El comprador ha informado de un problema o ha desistido de la compra. Si aún no has enviado la obra, no la envíes. Te escribiremos por correo.",
    },
    refunded: {
      subject: "Pedido reembolsado: {title}",
      body: "El comprador ha recuperado su dinero, así que no hay pago por este pedido. Si no has enviado la obra, consérvala. Vuelve a estar a la venta.",
    },
  },
};

const zh: EmailTexts = {
  labels: {
    order: "订单", artwork: "作品", seller: "卖家", privateSeller: "个人卖家",
    price: "价格", shipping: "运费", total: "合计", commission: "Artlyo 佣金",
    youReceive: "您将收到", address: "收货地址", carrier: "承运商",
    tracking: "物流跟踪", message: "留言", sentAt: "发送时间", terms: "销售条款",
  },
  viewOrder: "查看订单",
  viewSales: "打开我的销售",
  privateNote: "卖家是个人，因此欧盟消费者权利（例如 14 天撤回权）不适用。您仍可在订单页面报告问题。",
  businessNote: "卖家是企业。您可以在收货后 14 天内通过订单页面上的按钮无理由撤回购买。",
  buyer: {
    confirmed: {
      subject: "您的订单：{title}",
      body: "谢谢！我们已收到您的付款，并已通知 {artist}。作品应在 {shipDays} 天内寄出。\n\n请保留此邮件：点击下方按钮可打开订单页面，查看物流、确认收货或报告问题。",
    },
    shipped: {
      subject: "已寄出：{title}",
      body: "{artist} 已寄出您的作品。作品送达后，请在订单页面确认。如果作品未送达或出现问题，请在该页面报告。如未报告问题，艺术家将在您确认收货 {days} 天后收到款项。",
    },
    problem: {
      subject: "我们已收到您的报告：{title}",
      body: "感谢您告知我们。如果款项尚未支付给艺术家，则已暂停支付。我们会进行处理，并通过电子邮件回复您。",
    },
    withdrawal: {
      subject: "已收到撤回通知：{title}",
      body: "我们确认已收到您对此次购买的撤回通知。如果您已收到作品，请等待我们发送退货地址的邮件。我们将按照销售条款退款。",
    },
    refunded: {
      subject: "退款：{title}",
      body: "我们已全额退款，通常会在 5 至 10 个工作日内到账。",
    },
  },
  artist: {
    sold: {
      subject: "您的作品已售出：{title}！",
      body: "恭喜！买家已付款。请仔细包装作品，并在 {shipDays} 天内寄出，然后在销售页面标记为已寄出。\n\n买家确认收货 {days} 天后，如买家未报告问题，您将收到款项。",
    },
    paid: {
      subject: "您的款项正在途中：{title}",
      body: "我们已将您的款项发送到您的 Stripe 账户，随后 Stripe 会将其转入您的银行账户。",
    },
    issue: {
      subject: "请稍候：{title}",
      body: "买家报告了问题或撤回了购买。如果您尚未寄出作品，请不要寄出。我们会通过电子邮件与您联系。",
    },
    refunded: {
      subject: "订单已退款：{title}",
      body: "买家已收到退款，因此此订单不会付款。如果您尚未寄出作品，请自行保留。作品已重新上架。",
    },
  },
};

export const emailTexts: Record<Locale, EmailTexts> = { en, lv, ru, de, no, es, zh };

/** About the artist's Stripe account, not about one order. */
export type SellerEmail = "detailsNeeded" | "payoutFailed";

export const sellerEmailTexts: Record<Locale, Record<SellerEmail, Text> & { button: string }> = {
  en: {
    button: "Open payouts",
    detailsNeeded: {
      subject: "Stripe needs more details from you",
      body: "Stripe has paused payments to you until some details are completed or checked. Your artworks can't be bought online until then. Open your payouts page to see what is missing.",
    },
    payoutFailed: {
      subject: "Your bank rejected a payout",
      body: "Stripe could not pay out to your bank account. The money is still in your Stripe account. Please check your bank details on your payouts page.",
    },
  },
  lv: {
    button: "Atvērt izmaksas",
    detailsNeeded: {
      subject: "Stripe vajadzīga papildu informācija",
      body: "Stripe ir apturējis maksājumus jums, līdz daži dati tiks papildināti vai pārbaudīti. Līdz tam jūsu darbus nevar nopirkt tiešsaistē. Atveriet izmaksu lapu, lai redzētu, kas trūkst.",
    },
    payoutFailed: {
      subject: "Jūsu banka noraidīja izmaksu",
      body: "Stripe nevarēja pārskaitīt naudu uz jūsu bankas kontu. Nauda joprojām ir jūsu Stripe kontā. Lūdzu, pārbaudiet bankas datus izmaksu lapā.",
    },
  },
  ru: {
    button: "Открыть выплаты",
    detailsNeeded: {
      subject: "Stripe нужны дополнительные данные",
      body: "Stripe приостановил выплаты вам, пока некоторые данные не будут дополнены или проверены. До этого ваши работы нельзя купить онлайн. Откройте страницу выплат, чтобы увидеть, чего не хватает.",
    },
    payoutFailed: {
      subject: "Ваш банк отклонил выплату",
      body: "Stripe не смог перевести деньги на ваш банковский счёт. Деньги остаются на вашем счёте Stripe. Проверьте банковские данные на странице выплат.",
    },
  },
  de: {
    button: "Auszahlungen öffnen",
    detailsNeeded: {
      subject: "Stripe braucht weitere Angaben von Ihnen",
      body: "Stripe hat Zahlungen an Sie angehalten, bis einige Angaben ergänzt oder geprüft sind. Bis dahin können Ihre Kunstwerke nicht online gekauft werden. Auf Ihrer Auszahlungsseite sehen Sie, was fehlt.",
    },
    payoutFailed: {
      subject: "Ihre Bank hat eine Auszahlung abgelehnt",
      body: "Stripe konnte nicht auf Ihr Bankkonto auszahlen. Das Geld ist noch auf Ihrem Stripe-Konto. Bitte prüfen Sie Ihre Bankdaten auf der Auszahlungsseite.",
    },
  },
  no: {
    button: "Åpne utbetalinger",
    detailsNeeded: {
      subject: "Stripe trenger flere opplysninger fra deg",
      body: "Stripe har satt betalinger til deg på pause til noen opplysninger er fylt ut eller kontrollert. Kunstverkene dine kan ikke kjøpes på nett før da. Åpne utbetalingssiden for å se hva som mangler.",
    },
    payoutFailed: {
      subject: "Banken din avviste en utbetaling",
      body: "Stripe kunne ikke betale ut til bankkontoen din. Pengene er fortsatt på Stripe-kontoen din. Sjekk bankopplysningene på utbetalingssiden.",
    },
  },
  es: {
    button: "Abrir cobros",
    detailsNeeded: {
      subject: "Stripe necesita más datos tuyos",
      body: "Stripe ha pausado los pagos hacia ti hasta que se completen o revisen algunos datos. Hasta entonces, tus obras no se pueden comprar en línea. Abre tu página de cobros para ver qué falta.",
    },
    payoutFailed: {
      subject: "Tu banco rechazó un pago",
      body: "Stripe no pudo transferir el dinero a tu cuenta bancaria. El dinero sigue en tu cuenta de Stripe. Revisa tus datos bancarios en la página de cobros.",
    },
  },
  zh: {
    button: "打开收款页面",
    detailsNeeded: {
      subject: "Stripe 需要您提供更多信息",
      body: "在某些信息补充或审核完成之前，Stripe 已暂停向您付款。在此期间，您的作品无法在线购买。请打开收款页面查看缺少的内容。",
    },
    payoutFailed: {
      subject: "您的银行拒绝了付款",
      body: "Stripe 无法将款项转入您的银行账户。款项仍在您的 Stripe 账户中。请在收款页面检查您的银行信息。",
    },
  },
};
