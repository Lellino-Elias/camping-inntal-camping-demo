import type { CampsiteConfig } from "../types";

const IMG = "/campsites/camping-inntal";

const campingInntal: CampsiteConfig = {
  name: "Camping Inntal",
  shortName: "Inntal",
  slug: "camping-inntal",
  ort: "Wiesing",
  region: "Tirol",
  brandKind: "Camping",
  regionLong: "Ferienregion Achensee · Zillertal · Tirol · Österreich",

  heroVariant: "center",

  claim: "Camping am Fuße des Rofangebirges",
  claimEmphasis: "Rofangebirges",
  emailDetail: "euer Outdoor-Pool mit Blick in die Berge",
  intro:
    "Am Fuße des Rofangebirges, zwischen Achensee und Zillertal: nach Süden terrassierte Stellplätze mit Bergblick, ein Outdoor-Pool und ein kleiner Wellnessbereich — seit über 50 Jahren familiär geführt.",

  statement: {
    text: "Bei uns campst du nach Süden terrassiert — den Blick auf das Rofangebirge gibt es gratis dazu.",
    emphasis: "Blick auf das Rofangebirge",
  },

  pillars: [
    {
      title: "Terrassen mit Bergblick",
      text: "Nach Süden ausgerichtete Plätze von 70 bis 100 m² auf gepflegtem Naturrasen, mit Strom und Gas.",
      image: { src: `${IMG}/pillar-stellplaetze.webp`, alt: "Sonnige Stellplätze auf Camping Inntal mit Blick auf die Berge" },
    },
    {
      title: "Pool & Wellnesszeit",
      text: "Der Outdoor-Pool sorgt von Juni bis September für Abkühlung, der Wellnessbereich für ruhige Abende.",
      image: { src: `${IMG}/pillar-pool.webp`, alt: "Outdoor-Pool von Camping Inntal mit Bergpanorama" },
    },
    {
      title: "Seit über 50 Jahren",
      text: "Familie Brugger führt den Platz persönlich — hier wird aus Gästen über die Jahre Stammpublikum.",
      image: { src: `${IMG}/pillar-haus.webp`, alt: "Haupthaus von Camping Inntal mit Bergpanorama im Sommer" },
    },
  ],

  usps: [
    "Terrassen mit Bergblick",
    "Outdoor-Pool Juni–September",
    "Wellness mit Sauna",
    "Restaurant & Shop am Platz",
    "WLAN 5G & Glasfaser gratis",
    "E-Bike-Verleih",
  ],

  trust: {
    heading: "Darauf ist am Inntal Verlass",
    headingEmphasis: "Verlass",
    intro:
      "Seit über 50 Jahren in Familienhand: terrassierte Plätze von 70 bis 100 m², komfortable Sanitäranlagen und barrierefreie Wege — dazu ein Supermarkt gleich nebenan und die zentrale Lage zwischen Achensee und Zillertal.",
  },

  awards: [],

  hero: {
    aerial: { src: `${IMG}/hero-luftaufnahme.webp`, alt: "Drohnenaufnahme von Camping Inntal mit Blick auf das Rofangebirge und die Tiroler Bergwelt" },
  },

  breather: {
    image: { src: `${IMG}/breather-sommer.webp`, alt: "Sonniger Weg zwischen den Stellplätzen auf Camping Inntal" },
    line: "Sonnige Tage zwischen Rofan und Zillertal.",
  },

  camping: {
    heading: "Alles, was den Campingtag rund macht",
    intro:
      "Vom terrassierten Stellplatz bis zum Outdoor-Pool: Camping Inntal verbindet Tiroler Gastlichkeit mit allem, was ein entspannter Urlaubstag braucht.",
    features: [
      {
        title: "Terrassierte Stellplätze",
        text: "Nach Süden angelegt, mit Naturrasen, Strom- und Gasanschluss — viele Plätze auch mit TV- und LAN-Anschluss.",
        image: { src: `${IMG}/feature-stellplatz.webp`, alt: "Terrassierte Stellplätze auf Camping Inntal" },
      },
      {
        title: "Outdoor-Pool",
        text: "Ein 14 mal 6 Meter großer Pool mit Sonnenterrasse, von Juni bis September täglich von 9 bis 20 Uhr geöffnet.",
        image: { src: `${IMG}/feature-pool.webp`, alt: "Outdoor-Pool mit Sonnenterrasse auf Camping Inntal" },
      },
      {
        title: "Wellness & Sauna",
        text: "Finnische Sauna, Infrarotkabine, Solarium und ein Ruhebereich laden nach aktiven Tagen zum Entspannen ein.",
        image: { src: `${IMG}/feature-sauna.webp`, alt: "Finnische Sauna im Wellnessbereich von Camping Inntal" },
      },
      {
        title: "Restaurant Inntal Stadl",
        text: "Im rustikalen Stadl gibt es ofenfrische Pizza und Tiroler Küche — auf Wunsch alle Gerichte auch zum Mitnehmen.",
        image: { src: `${IMG}/feature-restaurant.webp`, alt: "Rustikale Stube im Restaurant Inntal Stadl" },
      },
      {
        title: "Shop mit Brötchenservice",
        text: "Der Camping-Shop bietet Grundversorgung, Zeitungen, Coffee-to-go und täglich frisches Brot und Gebäck.",
        image: { src: `${IMG}/feature-shop.webp`, alt: "Brotecke im Camping-Shop von Camping Inntal" },
      },
      {
        title: "Rezeption & Infopoint",
        text: "An der Rezeption gibt es die Achensee-Card, Ausflugstipps und den E-Bike-Verleih — WLAN 5G ist gratis am Platz.",
        image: { src: `${IMG}/feature-rezeption.webp`, alt: "Moderne Rezeption von Camping Inntal mit rustikaler Holzverkleidung" },
      },
    ],
  },

  mobilheime: {
    heading: "Wohnen in der Natur",
    intro:
      "Mehr Komfort als im Zelt: vom kuscheligen Schlaffass über das moderne Mobilheim bis zum geräumigen Apartment mit Zillertalblick.",
    items: [
      {
        name: "Apartment Zillertalblick",
        kind: "Apartment für bis zu 5 Personen",
        text: "80 m² in rustikaler Bauweise, voll ausgestattete Küche, Infrarotkabine und Südbalkon mit Blick ins Zillertal.",
        image: { src: `${IMG}/unit-apartment.webp`, alt: "Wohnraum im Apartment Zillertalblick auf Camping Inntal" },
        priceFrom: 140,
        features: ["80 m² Wohnfläche", "Infrarotkabine", "Südbalkon", "SAT-TV & WLAN 5G"],
      },
      {
        name: "Mobilheim Family de luxe",
        kind: "Mobilheim für bis zu 5 Personen",
        text: "45 m² mit voll ausgestatteter Küche, Klimaanlage, Fußbodenheizung und großer überdachter Terrasse.",
        image: { src: `${IMG}/unit-mobilheim.webp`, alt: "Wohnbereich im Mobilheim Family de luxe auf Camping Inntal" },
        priceFrom: 150,
        features: ["45 m² Wohnfläche", "Klimaanlage", "Überdachte Terrasse", "SMART-TV & WLAN 5G"],
      },
      {
        name: "Campingfass",
        kind: "Schlaffass für 2 Personen",
        text: "Ein Schlaferlebnis aus Kiefer-Vollholz mit Doppelbett, Infrarotheizung und überdachter Südterrasse.",
        image: { src: `${IMG}/unit-campingfass.webp`, alt: "Gemütliches Innere des Campingfasses auf Camping Inntal" },
        priceFrom: 70,
        features: ["ca. 8 m²", "Kiefer-Vollholz", "Überdachte Terrasse", "Komfort-Sanitär am Platz"],
      },
    ],
  },

  kinder: {
    heading: "Für kleine Gäste",
    intro:
      "Spielplatz, Indoor-Spielraum und Pool — bei Camping Inntal wird Kindern bei jedem Wetter nicht langweilig.",
    features: [
      {
        title: "Outdoor-Spielplatz",
        text: "Klettergerüst, Rutsche, Schaukeln und Tischtennis sorgen direkt am Platz für Bewegung an der frischen Luft.",
        image: { src: `${IMG}/kids-spielplatz.webp`, alt: "Outdoor-Spielplatz auf Camping Inntal mit Bergblick" },
      },
      {
        title: "Indoor-Spielraum",
        text: "Bei Regen geht es in den Kinderraum mit Softplayanlage, Spielen und vielen Überraschungen.",
        image: { src: `${IMG}/kids-spielraum.webp`, alt: "Indoor-Spielraum mit Softplayanlage auf Camping Inntal" },
      },
    ],
  },

  anreise: {
    heading: "Direkt bei der Ausfahrt Wiesing",
    modes: [
      {
        title: "Mit dem Auto",
        text: "Über die A12 Inntalautobahn bis zur Ausfahrt Wiesing, dann wenige Minuten ins Dorf — eine Tankstelle liegt direkt an der Ausfahrt.",
      },
      {
        title: "Mit der Bahn",
        text: "Der Bahnhof Jenbach liegt nur wenige Kilometer entfernt und ist Halt für Railjet und IC — weiter geht es per Bus oder Taxi.",
      },
      {
        title: "Mit dem Flugzeug",
        text: "Der Flughafen Innsbruck ist rund 45 Fahrminuten entfernt, München etwa eineinhalb Stunden.",
      },
    ],
  },

  galerie: {
    heading: "Sommertage am Fuße des Rofan",
    headingEmphasis: "Rofan",
    intro:
      "Ein paar Eindrücke vom Platz, vom Pool und vom Wellnessbereich — und von der Bergkulisse rundherum.",
    tag: "ganzjährig geöffnet",
    moreCount: 30,
    images: [
      { src: `${IMG}/gallery-1.webp`, alt: "Wohnwagen auf der Wiese von Camping Inntal mit Bergblick" },
      { src: `${IMG}/gallery-2.webp`, alt: "Terrasse und Pool von Camping Inntal mit Blick auf das Rofangebirge" },
      { src: `${IMG}/gallery-3.webp`, alt: "Hauptgebäude von Camping Inntal in der Abenddämmerung" },
      { src: `${IMG}/gallery-4.webp`, alt: "Ruhebereich im Wellnessbereich von Camping Inntal" },
    ],
  },

  booking: {
    heading: "Sichere dir deinen Platz im Inntal",
    headingEmphasis: "im Inntal",
    intro:
      "Wähle Zeitraum und Personen — Familie Brugger meldet sich persönlich mit deiner Verfügbarkeit.",
    pricesArePlaceholder: false,
    priceNote: "ab-Preise Vorsaison (1.4.–1.7.) · Stellplatz inkl. 2 Personen und Strom · zzgl. Kurtaxe € 3 pro Person/Tag ab 15 Jahre",
    highlight: {
      title: "Pool & Skiraum inklusive",
      text: "Freibad von Mai bis September und der Skiraum von Dezember bis April sind im Platzpreis enthalten.",
    },
    categories: [
      { id: "stellplatz", label: "Komfort-Stellplatz", perNight: 38, perExtraGuest: 9 },
      { id: "zelt", label: "Zeltplatz", perNight: 28, perExtraGuest: 9 },
      { id: "campingfass", label: "Campingfass", perNight: 70 },
      { id: "mobilheim", label: "Mobilheim Family de luxe", perNight: 150 },
      { id: "apartment", label: "Apartment Zillertalblick", perNight: 140 },
    ],
  },

  kontakt: {
    coords: { lat: 47.406058, lng: 11.806491 },
    tel: "+43 5244 626 93",
    telHref: "tel:+43524462693",
    mail: "info@camping-inntal.at",
    adresse: "Dorf 100 · 6210 Wiesing · Tirol",
  },

  languages: ["DE", "EN", "NL"],

  nav: [
    { label: "Camping", href: "#camping", children: [
      { label: "Stellplätze", href: "#camping" },
      { label: "Pool & Wellness", href: "#camping" },
    ]},
    { label: "Unterkünfte", href: "#mobilheime" },
    { label: "Familie", href: "#kinder" },
    { label: "Preise & Lage", href: "#booking", children: [
      { label: "Preise", href: "#booking" },
      { label: "Anreise", href: "#anreise" },
    ]},
  ],
};

export default campingInntal;
