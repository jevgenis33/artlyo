import { COMPANY } from "@/lib/company";
import type { PrivacyPolicy } from "./types";

const policy: PrivacyPolicy = {
  title: "Política de privacidad",
  updated: "Última actualización",
  intro:
    "Aquí explicamos qué datos personales recoge Artlyo, para qué los necesitamos, quién puede verlos y qué puedes pedirnos que hagamos con ellos.",
  sections: [
    {
      title: "Quiénes somos",
      intro: "Artlyo está gestionado por la empresa indicada abajo, que es la responsable del tratamiento de tus datos personales.",
      items: [
        ["Empresa", COMPANY.name],
        ["Número de registro", COMPANY.regNo],
        ["Domicilio social", "Inženieru iela 4-53, Daugavpils, Letonia"],
        ["Correo electrónico", COMPANY.email],
        ["Teléfono", COMPANY.phone],
      ],
    },
    {
      title: "Qué recogemos y por qué",
      items: [
        [
          "Cuenta de artista",
          "Cuando continúas con Google, recibimos tu nombre, correo electrónico, identificador de cuenta de Google y un enlace a tu foto de perfil de Google. Los usamos para crear tu cuenta e iniciar tu sesión. Base jurídica: nuestro contrato contigo.",
        ],
        [
          "Página de artista",
          "Los datos y fotos que añades tú: nombre artístico, ciudad, país, biografía, sitio web, Instagram y obras. Los datos de ubicación ocultos en las fotos se eliminan antes de subirlas. Base jurídica: nuestro contrato contigo.",
        ],
        [
          "Consultas de compra",
          "Tu nombre, correo electrónico, mensaje, idioma elegido y la obra por la que preguntas. Los usamos para que recibas una respuesta. Base jurídica: medidas que solicitas antes de una compra.",
        ],
        [
          "Solicitudes de artistas",
          "Si te inscribes con el formulario en lugar de Google: tu nombre, correo electrónico, enlace a tu portafolio y lo que nos cuentas sobre tu obra. Base jurídica: medidas que solicitas antes de unirte a Artlyo.",
        ],
        [
          "Correos que nos envías",
          "Tu dirección de correo y lo que escribes. Base jurídica: nuestro interés legítimo en responderte.",
        ],
        [
          "Datos técnicos",
          "Nuestros proveedores de alojamiento registran datos como la dirección IP, el tipo de navegador y la hora de la visita. Así el sitio funciona y es seguro. Base jurídica: nuestro interés legítimo en un sitio web seguro.",
        ],
      ],
      outro: [
        "No vendemos datos personales, no mostramos publicidad ni usamos rastreadores de analítica. Artlyo no acepta pagos en este sitio web.",
      ],
    },
    {
      title: "Datos de Google",
      intro:
        "Usamos la información que recibimos de Google solo para crear tu cuenta, iniciar tu sesión y contactarte sobre tu cuenta. Nunca vemos tu contraseña de Google ni tenemos acceso a tu Gmail, contactos o archivos.",
      outro: [
        "Artlyo usa y transfiere la información recibida de las API de Google conforme a la Google API Services User Data Policy, incluidos los requisitos de uso limitado (Limited Use).",
      ],
    },
    {
      title: "Quién puede ver tus datos",
      items: [
        [
          "Todo el mundo",
          "Cuando aprobamos a un artista, su página y sus obras visibles son públicas. El correo con el que inicias sesión no se muestra allí.",
        ],
        [
          "Artistas",
          "Un artista registrado ve las consultas sobre sus propias obras, incluidos el nombre y el correo del comprador. A partir de ahí, el artista es responsable de cómo los usa.",
        ],
        [
          "Nuestros proveedores",
          "Supabase (base de datos, inicio de sesión y almacenamiento de fotos), Vercel (alojamiento web), Hostinger (correo electrónico) y Google (inicio de sesión).",
        ],
        ["Autoridades", "Solo cuando la ley lo exige."],
      ],
      outro: [
        "Nuestra base de datos y el almacenamiento de fotos están en Alemania, en la UE. Algunos proveedores también pueden tratar datos fuera del Espacio Económico Europeo, por ejemplo en EE. UU. Esas transferencias se basan en garantías reconocidas por el derecho de la UE, como las cláusulas contractuales tipo o el Marco de Privacidad de Datos UE-EE. UU.",
      ],
    },
    {
      title: "Cuánto tiempo los conservamos",
      items: [
        [
          "Cuenta y página de artista",
          "Hasta que nos pidas eliminar tu cuenta. Lo hacemos en un plazo de 30 días. Puedes cambiar tu perfil y eliminar obras en cualquier momento.",
        ],
        [
          "Consultas, solicitudes y correos",
          "Mientras los necesitemos para responder y dar seguimiento a tu petición, o hasta que nos pidas eliminarlos.",
        ],
        [
          "Excepciones",
          "Conservamos algunos datos más tiempo si la ley lo exige, por ejemplo para la contabilidad, o si los necesitamos para resolver una disputa.",
        ],
      ],
    },
    {
      title: "Cookies",
      intro: "Solo usamos las cookies necesarias para que el sitio funcione, por eso no hay un aviso de cookies.",
      items: [
        ["Idioma", "Recuerda el idioma que elegiste (NEXT_LOCALE)."],
        ["Inicio de sesión", "Mantiene abierta la sesión de los artistas (nombres que empiezan por «sb-»)."],
        ["Seguridad", "Nuestro proveedor de inicio de sesión puede instalar una cookie de corta duración que bloquea bots (__cf_bm)."],
      ],
    },
    {
      title: "Tus derechos",
      intro: "En cualquier momento puedes pedirnos:",
      items: [
        ["Acceso", "que te digamos qué datos tenemos sobre ti y te demos una copia;"],
        ["Rectificación", "que corrijamos datos erróneos o incompletos;"],
        ["Supresión", "que eliminemos tus datos o toda tu cuenta;"],
        ["Limitación y oposición", "que limitemos o detengamos un uso concreto de tus datos;"],
        ["Portabilidad", "que te entreguemos tus datos en un formato que puedas usar en otro sitio."],
      ],
      outro: [
        `Escribe a ${COMPANY.email}. Respondemos en el plazo de un mes, sin coste. Es posible que te pidamos confirmar tu identidad.`,
        "Si no te satisface nuestra respuesta, puedes reclamar ante la autoridad de protección de datos de Letonia (Datu valsts inspekcija, www.dvi.gov.lv) o ante la de tu país de la UE.",
        "La aprobación de un artista la decide una persona, no un ordenador.",
      ],
    },
    {
      title: "Cambios",
      intro:
        "Si cambiamos la forma en que usamos los datos personales, actualizaremos esta página y la fecha del principio. Avisaremos por correo a los artistas registrados de los cambios importantes.",
    },
  ],
};

export default policy;
