document.addEventListener("DOMContentLoaded", async () => {
  // Récupère l’onglet actif
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  const currentUrl = tab.url;

  // Détecte la langue du navigateur
  const lang = (chrome.i18n.getUILanguage() || navigator.language || "en").toLowerCase();

  // Traductions du titre ("Résumer avec")
  const titles = {
    fr: "Résumer avec",
    en: "Summarize with",
    es: "Resumir con",
    pt: "Resumir com",
    de: "Zusammenfassen mit",
    it: "Riassumi con",
    ja: "次で要約",
    ko: "요약 도구",
    zh: "使用以下工具总结",
    ar: "تلخيص باستخدام",
    hi: "सारांश बनाएँ",
    ru: "Резюмировать с помощью"
  };

  // Traductions du prompt envoyé à l'IA
  const prompts = {
    fr: `Fais un résumé de cette page : ${currentUrl}`,
    en: `Summarize this page: ${currentUrl}`,
    es: `Haz un resumen de esta página: ${currentUrl}`,
    pt: `Faça um resumo desta página: ${currentUrl}`,
    de: `Fasse eine Zusammenfassung dieser Seite: ${currentUrl}`,
    it: `Fai un riassunto di questa pagina: ${currentUrl}`,
    ja: `このページの要約を作成してください: ${currentUrl}`,
    ko: `이 페이지를 요약해 주세요: ${currentUrl}`,
    zh: `请总结此页面: ${currentUrl}`,
    ar: `قم بتلخيص هذه الصفحة: ${currentUrl}`,
    hi: `कृपया इस पृष्ठ का सारांश दें: ${currentUrl}`,
    ru: `Сделай краткое изложение этой страницы: ${currentUrl}`
  };

  // Détermine la langue principale
  const langKey = Object.keys(prompts).find(k => lang.startsWith(k)) || "en";

  // Met à jour le texte du titre dans la popup
  const titleElement = document.querySelector(".title");
  if (titleElement) titleElement.textContent = titles[langKey] || titles.en;

  // Crée le prompt encodé
  const promptText = prompts[langKey];
  const encodedPrompt = encodeURIComponent(promptText);

  // URLs selon les services
  const services = {
    gpt: `https://chat.openai.com/?q=${encodedPrompt}`,
    claude: `https://claude.ai/new`,
    perplexity: `https://www.perplexity.ai/search?q=${encodedPrompt}`,
    grok: `https://grok.com/?q=${encodedPrompt}`,
    gemini: `https://gemini.google.com/app?q=${encodedPrompt}`,
    copilot: `https://copilot.microsoft.com/?q=${encodedPrompt}`,
    mistral: `https://chat.mistral.ai/chat?q=${encodedPrompt}`,
  };

    // Appliquer les clics automatiquement
  Object.keys(services).forEach(name => {
    const btn = document.querySelector(`.${name}`);
    if (btn) btn.addEventListener("click", () => chrome.tabs.create({ url: services[name] }));
  });

});
