import type { Locale } from "@/i18n/routing";
import type { PolicySection } from "./types";

/** Used once payments are on: replaces the "no payments" sentence and explains purchase data. */
export const purchasePrivacy: Record<Locale, { outro: string; section: PolicySection }> = {
  en: {
    outro: "We do not sell personal data, show advertising or use analytics trackers.",
    section: {
      title: "When you buy or sell",
      items: [
        ["Buyers", "Your name, email address, phone number, delivery address, what you bought and what you write about the order. We use this to deliver the artwork and handle payments and problems. Legal basis: the purchase contract and our legal duties."],
        ["Artists who sell", "Whether you sell privately or as a business, your business details (shown to buyers), your Stripe account number and your sales. Legal basis: our agreement with you and our legal duties, for example reporting sales to the tax authority."],
        ["Stripe", "Stripe processes payments and checks artists' identity under its own privacy policy. We never see card numbers, bank logins or identity documents."],
        ["Who sees it", "The artist sees the buyer's name, phone number and delivery address in order to ship the artwork. Hostinger delivers our order emails."],
        ["How long", "We keep orders for as long as accounting and tax law requires, even if an account is deleted."],
        ["Cookie", "A cookie remembers a started purchase for one hour (artlyo_checkout)."],
      ],
    },
  },
  lv: {
    outro: "Mēs nepārdodam personas datus, nerādām reklāmas un neizmantojam analītikas izsekotājus.",
    section: {
      title: "Kad pērkat vai pārdodat",
      items: [
        ["Pircēji", "Jūsu vārds, e-pasta adrese, tālruņa numurs, piegādes adrese, pirkums un tas, ko rakstāt par pasūtījumu. To izmantojam, lai piegādātu darbu, apstrādātu maksājumus un risinātu problēmas. Juridiskais pamats: pirkuma līgums un mūsu juridiskie pienākumi."],
        ["Mākslinieki, kas pārdod", "Vai pārdodat kā privātpersona vai uzņēmums, uzņēmuma dati (redzami pircējiem), Stripe konta numurs un pārdevumi. Juridiskais pamats: mūsu līgums ar jums un juridiskie pienākumi, piemēram, ziņošana nodokļu administrācijai."],
        ["Stripe", "Stripe apstrādā maksājumus un pārbauda mākslinieku identitāti saskaņā ar savu privātuma politiku. Mēs neredzam karšu numurus, bankas piekļuves datus vai personas dokumentus."],
        ["Kas to redz", "Mākslinieks redz pircēja vārdu, tālruņa numuru un piegādes adresi, lai nosūtītu darbu. Pasūtījumu e-pastus piegādā Hostinger."],
        ["Cik ilgi", "Pasūtījumus glabājam tik ilgi, cik prasa grāmatvedības un nodokļu likumi, arī ja konts ir dzēsts."],
        ["Sīkdatne", "Sīkdatne vienu stundu atceras iesāktu pirkumu (artlyo_checkout)."],
      ],
    },
  },
  ru: {
    outro: "Мы не продаём персональные данные, не показываем рекламу и не используем аналитические трекеры.",
    section: {
      title: "Когда вы покупаете или продаёте",
      items: [
        ["Покупатели", "Ваше имя, адрес электронной почты, телефон, адрес доставки, покупка и то, что вы пишете о заказе. Это нужно, чтобы доставить работу, обработать оплату и решить проблемы. Правовое основание: договор купли-продажи и наши юридические обязанности."],
        ["Художники, которые продают", "Продаёте ли вы как частное лицо или как предприниматель, ваши данные предпринимателя (их видят покупатели), номер счёта Stripe и ваши продажи. Правовое основание: наше соглашение с вами и юридические обязанности, например отчётность перед налоговой службой."],
        ["Stripe", "Stripe обрабатывает платежи и проверяет личность художников по собственной политике конфиденциальности. Мы не видим номера карт, доступ к банку и документы."],
        ["Кто видит", "Художник видит имя, телефон и адрес доставки покупателя, чтобы отправить работу. Письма о заказах доставляет Hostinger."],
        ["Как долго", "Мы храним заказы столько, сколько требует закон о бухгалтерии и налогах, даже если аккаунт удалён."],
        ["Файл cookie", "Файл cookie в течение часа помнит начатую покупку (artlyo_checkout)."],
      ],
    },
  },
  de: {
    outro: "Wir verkaufen keine personenbezogenen Daten, zeigen keine Werbung und verwenden keine Analyse-Tracker.",
    section: {
      title: "Wenn du kaufst oder verkaufst",
      items: [
        ["Beim Kauf", "Dein Name, deine E-Mail-Adresse, Telefonnummer, Lieferadresse, dein Kauf und was du uns zur Bestellung schreibst. Damit liefern wir das Kunstwerk, wickeln Zahlungen ab und lösen Probleme. Rechtsgrundlage: der Kaufvertrag und unsere gesetzlichen Pflichten."],
        ["Beim Verkauf", "Ob du privat oder als Unternehmen verkaufst, deine Unternehmensdaten (öffentlich sichtbar), deine Stripe-Kontonummer und deine Verkäufe. Rechtsgrundlage: unsere Vereinbarung mit dir und gesetzliche Pflichten, zum Beispiel Meldungen an die Steuerbehörde."],
        ["Stripe", "Stripe verarbeitet Zahlungen und prüft die Identität von Künstlern nach eigener Datenschutzerklärung. Wir sehen keine Kartennummern, Bankzugänge oder Ausweisdokumente."],
        ["Wer es sieht", "Für den Versand sieht der Künstler Name, Telefonnummer und Lieferadresse. Hostinger stellt unsere Bestell-E-Mails zu."],
        ["Wie lange", "Wir bewahren Bestellungen so lange auf, wie es das Buchhaltungs- und Steuerrecht verlangt, auch wenn ein Konto gelöscht wird."],
        ["Cookie", "Ein Cookie merkt sich einen begonnenen Kauf eine Stunde lang (artlyo_checkout)."],
      ],
    },
  },
  no: {
    outro: "Vi selger ikke personopplysninger, viser ikke reklame og bruker ikke analysesporing.",
    section: {
      title: "Når du kjøper eller selger",
      items: [
        ["Kjøpere", "Navn, e-postadresse, telefonnummer, leveringsadresse, hva du kjøpte og det du skriver om bestillingen. Vi bruker dette til å levere kunstverket og håndtere betaling og problemer. Rettslig grunnlag: kjøpsavtalen og våre lovpålagte plikter."],
        ["Kunstnere som selger", "Om du selger privat eller som bedrift, bedriftsopplysninger (vises til kjøpere), Stripe-kontonummeret ditt og salgene dine. Rettslig grunnlag: avtalen vår med deg og lovpålagte plikter, for eksempel rapportering til skattemyndighetene."],
        ["Stripe", "Stripe behandler betalinger og kontrollerer kunstneres identitet etter sin egen personvernerklæring. Vi ser aldri kortnumre, bankinnlogging eller ID-dokumenter."],
        ["Hvem som ser det", "Kunstneren ser kjøperens navn, telefonnummer og leveringsadresse for å kunne sende kunstverket. Hostinger leverer e-postene om bestillinger."],
        ["Hvor lenge", "Vi lagrer bestillinger så lenge regnskaps- og skattereglene krever det, også om en konto slettes."],
        ["Informasjonskapsel", "En informasjonskapsel husker et påbegynt kjøp i én time (artlyo_checkout)."],
      ],
    },
  },
  es: {
    outro: "No vendemos datos personales, no mostramos publicidad ni usamos rastreadores de analítica.",
    section: {
      title: "Cuando compras o vendes",
      items: [
        ["Compradores", "Tu nombre, correo, teléfono, dirección de entrega, lo que has comprado y lo que escribes sobre el pedido. Lo usamos para entregar la obra y gestionar pagos y problemas. Base jurídica: el contrato de compraventa y nuestras obligaciones legales."],
        ["Artistas que venden", "Si vendes como particular o como empresa, los datos de tu empresa (visibles para los compradores), tu número de cuenta de Stripe y tus ventas. Base jurídica: nuestro acuerdo contigo y obligaciones legales, por ejemplo comunicar ventas a la autoridad fiscal."],
        ["Stripe", "Stripe procesa los pagos y verifica la identidad de los artistas según su propia política de privacidad. Nunca vemos números de tarjeta, claves bancarias ni documentos de identidad."],
        ["Quién lo ve", "El artista ve el nombre, el teléfono y la dirección de entrega del comprador para enviar la obra. Hostinger entrega nuestros correos sobre pedidos."],
        ["Cuánto tiempo", "Conservamos los pedidos el tiempo que exige la ley contable y fiscal, aunque se elimine una cuenta."],
        ["Cookie", "Una cookie recuerda durante una hora una compra iniciada (artlyo_checkout)."],
      ],
    },
  },
  zh: {
    outro: "我们不出售个人数据，不展示广告，也不使用分析跟踪工具。",
    section: {
      title: "当您购买或销售时",
      items: [
        ["买家", "您的姓名、电子邮件、电话号码、收货地址、购买内容以及您就订单所写的内容。我们用这些信息配送作品、处理付款和解决问题。法律依据：购买合同和我们的法定义务。"],
        ["销售作品的艺术家", "您以个人还是企业身份销售、企业信息（向买家展示）、您的 Stripe 账户编号和销售记录。法律依据：我们与您的协议以及法定义务，例如向税务机关报告销售情况。"],
        ["Stripe", "Stripe 根据其自身的隐私政策处理付款并核实艺术家身份。我们不会看到银行卡号、银行登录信息或身份证件。"],
        ["谁可以看到", "艺术家可以看到买家的姓名、电话号码和收货地址，以便寄送作品。订单邮件由 Hostinger 发送。"],
        ["保存多久", "我们会按照会计和税法要求的期限保存订单，即使账户已删除。"],
        ["Cookie", "一个 Cookie 会在一小时内记住已开始的购买（artlyo_checkout）。"],
      ],
    },
  },
};
