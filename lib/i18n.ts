export type Lang = "en" | "es";

export const translations = {
  en: {
    headerTitle: "Our Story",
    questionLove: "Do you love me?",
    questionLoveWithName: "{{name}}, do you love me?",
    questionMarry: "Will you marry me?",
    questionMarryWithName: "{{name}}, will you marry me?",
    subtitleLove: "I have a small question from the bottom of my heart.",
    subtitleMarry: "Now let me ask the biggest question of my life.",
    yesLove: "Yes, I do",
    yesMarry: "Yes, I will",
    no: "No",
    noPhrases: [
      "No",
      "Are you sure?",
      "Really sure?",
      "Think again!",
      "One more thought?",
      "My heart says yes...",
      "Please reconsider",
      "Final answer?",
      "Still no?",
      "You are too cute to say no",
      "Give me one chance",
      "No is a hard word",
      "Are you absolutely sure?",
      "I can wait right here",
      "Let your heart decide",
      "Okay... last try?",
    ],
    yay: "You said yes!",
    acceptedMessage: "This is the happiest day of my life. I love you forever.",
    acceptedMessageWithName: "This is the happiest day of my life, {{name}}. I love you forever.",
    share: "Share this page",
    copied: "Copied!",
    madeWithLove: "Made with love",
    from: "From",
    askAgain: "Start over",
    storyOurStory: "The beginning",
    storyFirstDate: "The spark",
    storyToday: "Forever starts",
    storySlideSubtitle: "One moment, many feelings",
  },
  es: {
    headerTitle: "Nuestra historia",
    questionLove: "¿Me amas?",
    questionLoveWithName: "{{name}}, ¿me amas?",
    questionMarry: "¿Te casarías conmigo?",
    questionMarryWithName: "{{name}}, ¿te casarías conmigo?",
    subtitleLove: "Tengo una pequeña pregunta desde el corazón.",
    subtitleMarry: "Entonces déjame hacer la más grande de mi vida.",
    yesLove: "Sí, te amo",
    yesMarry: "Sí, me caso",
    no: "No",
    noPhrases: [
      "No",
      "¿Segura?",
      "¿Muy segura?",
      "¡Piénsalo!",
      "¿Una vez más?",
      "Mi corazón dice sí...",
      "Por favor, reconsidera",
      "¿Respuesta final?",
      "¿Todavía no?",
      "Eres muy linda para decir no",
      "Dame una oportunidad",
      "No es una palabra difícil",
      "¿Completamente segura?",
      "Puedo esperar aquí",
      "Deja que decida el corazón",
      "¿Último intento?",
    ],
    yay: "¡Dijo que sí!",
    acceptedMessage: "El mejor día de todos. Te amo para siempre.",
    acceptedMessageWithName: "El mejor día de todos, {{name}}. Te amo para siempre.",
    share: "Compartir esta página",
    copied: "¡Copiado!",
    madeWithLove: "Hecho con amor",
    from: "De",
    askAgain: "Empezar de nuevo",
    storyOurStory: "El comienzo",
    storyFirstDate: "La chispa",
    storyToday: "El para siempre",
    storySlideSubtitle: "Un momento, muchos sentimientos",
  },
} as const;

type StringKey = Exclude<keyof typeof translations.en, "noPhrases">;

export function t(lang: Lang, key: StringKey, vars?: Record<string, string>): string {
  const str = translations[lang][key];
  if (typeof str !== "string") return "";
  if (!vars) return str;
  return Object.entries(vars).reduce<string>((s, [k, v]) => s.replace(`{{${k}}}`, v), str);
}

export function getNoPhrases(lang: Lang): readonly string[] {
  return translations[lang].noPhrases;
}
