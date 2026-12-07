"use strict";

const words = {
  sr: {
    title: "Utisci o snimku", language: "Jezik", first: "Prvo gledanje", second: "Drugo gledanje",
    intro: "Šta primećuješ?", introBody: "Pogledaj isti snimak od 20 sekundi dvaput. Posle svakog gledanja odgovori na tri kratka pitanja svojim rečima.",
    soundTitle: "Sada sa zvukom", soundBody: "Pojačaj zvuk na telefonu ili stavi slušalice. Posle snimka ponovo ćeš moći da opišeš šta si primetio ili primetila.",
    muted: "Pusti bez zvuka", audible: "Pusti sa zvukom", privacy: "Učešće je dobrovoljno. Ne tražimo ime ili e-adresu. Kada na kraju pošalješ odgovore, organizator ankete moći će da ih pročita. Izostavi lične podatke.",
    firstForm: "Posle prvog gledanja", secondForm: "Posle drugog gledanja", answerHelp: "Odgovori svojim rečima. Slobodno napiši „ne znam“ ili „ne sećam se“.",
    questions: ["Šta misliš da ovaj snimak prikazuje?", "Šta je, po tvom mišljenju, izazvalo promene na slici?", "Koje ime, ako ijedno, pamtiš?"],
    next: "Sačuvaj i pređi na drugo gledanje", send: "Pošalji odgovore", sending: "Slanje…",
    pause: "Pauza", resume: "Nastavi", videoLabel: "Snimak za gledanje", required: "Upiši odgovor ili „ne znam“.", lengthHint: "Najviše 200 znakova po odgovoru.",
    playerError: "Snimak se nije učitao.", playerHelp: "Proveri vezu i pokušaj ponovo. Ako si u aplikaciji društvene mreže, možeš otvoriti ovu stranicu u svom pregledaču.", retry: "Pokušaj ponovo",
    sendError: "Potvrda prijema još nije stigla. Pokušaj ponovo sa istim odgovorima.", busy: "Prijem odgovora je trenutno zauzet. Pokušaj ponovo za trenutak.", invalid: "Proveri da je na sva pitanja upisan kratak odgovor.",
    full: "Anketa je zatvorena", fullBody: "Svi odgovori za ovaj krug već su prikupljeni. Hvala na interesovanju.",
    done: "Hvala na utiscima", doneBody: "Tvoji odgovori sa oba gledanja su primljeni. Sada možeš da zatvoriš stranicu.",
    unavailable: "Anketa trenutno nije dostupna", unavailableBody: "Prijem odgovora još nije otvoren. Pokušaj kasnije."
  },
  en: {
    title: "Video impressions", language: "Language", first: "First viewing", second: "Second viewing",
    intro: "What do you notice?", introBody: "Watch the same 20-second clip twice. After each viewing, answer three short questions in your own words.",
    soundTitle: "Now with sound", soundBody: "Turn up the volume or put on headphones. After the clip, you’ll have another chance to describe what you noticed.",
    muted: "Play without sound", audible: "Play with sound", privacy: "Taking part is voluntary. We don’t ask for your name or email. When you submit at the end, the survey organizer can read your answers. Please leave out personal details.",
    firstForm: "After the first viewing", secondForm: "After the second viewing", answerHelp: "Answer in your own words. “I don’t know” or “I don’t remember” is fine.",
    questions: ["What do you think the clip shows?", "What do you think caused the picture to change?", "What name, if any, do you remember?"],
    next: "Save and continue to the second viewing", send: "Send answers", sending: "Sending…",
    pause: "Pause", resume: "Resume", videoLabel: "Video clip", required: "Enter an answer or write “I don’t know”.", lengthHint: "Up to 200 characters per answer.",
    playerError: "The clip didn’t load.", playerHelp: "Check your connection and try again. If you’re in a social media app, you can open this page in your browser.", retry: "Try again",
    sendError: "We haven’t received confirmation yet. Please retry with the same answers.", busy: "The survey is busy right now. Please try again in a moment.", invalid: "Check that each question has a short answer.",
    full: "The survey is closed", fullBody: "We’ve received all the responses for this round. Thanks for your interest.",
    done: "Thanks for sharing", doneBody: "We received your answers from both viewings. You can close this page now.",
    unavailable: "The survey is unavailable", unavailableBody: "We aren’t accepting responses yet. Please try again later."
  },
  es: {
    title: "Impresiones del vídeo", language: "Idioma", first: "Primera reproducción", second: "Segunda reproducción",
    intro: "¿Qué observas?", introBody: "Mira dos veces el mismo vídeo de 20 segundos. Después de cada reproducción, responde a tres preguntas breves con tus propias palabras.",
    soundTitle: "Ahora con sonido", soundBody: "Sube el volumen o ponte los auriculares. Después del vídeo, tendrás otra oportunidad para describir lo que has observado.",
    muted: "Reproducir sin sonido", audible: "Reproducir con sonido", privacy: "Participar es voluntario. No pedimos tu nombre ni tu correo electrónico. Al enviar tus respuestas al final, quien organiza la encuesta podrá leerlas. Omite los datos personales.",
    firstForm: "Tras la primera reproducción", secondForm: "Tras la segunda reproducción", answerHelp: "Responde con tus propias palabras. Puedes escribir «no lo sé» o «no lo recuerdo».",
    questions: ["¿Qué crees que muestra el vídeo?", "¿Qué crees que hizo que cambiara la imagen?", "¿Qué nombre recuerdas, si recuerdas alguno?"],
    next: "Guardar y pasar a la segunda reproducción", send: "Enviar respuestas", sending: "Enviando…",
    pause: "Pausa", resume: "Continuar", videoLabel: "Vídeo", required: "Escribe una respuesta o «no lo sé».", lengthHint: "Máximo de 200 caracteres por respuesta.",
    playerError: "No se ha podido cargar el vídeo.", playerHelp: "Comprueba la conexión y vuelve a intentarlo. Si estás en una red social, puedes abrir esta página en tu navegador.", retry: "Volver a intentarlo",
    sendError: "Aún no hemos recibido confirmación. Vuelve a intentarlo con las mismas respuestas.", busy: "Se están recibiendo otras respuestas. Vuelve a intentarlo en un momento.", invalid: "Comprueba que cada pregunta tenga una respuesta breve.",
    full: "La encuesta está cerrada", fullBody: "Ya hemos recibido todas las respuestas de esta ronda. Gracias por tu interés.",
    done: "Gracias por participar", doneBody: "Hemos recibido tus respuestas de ambas reproducciones. Ya puedes cerrar esta página.",
    unavailable: "Encuesta no disponible", unavailableBody: "La encuesta todavía no acepta respuestas. Vuelve más tarde."
  }
};

const endpoint = globalThis.VIDEO_SURVEY_CONFIG?.endpoint || "";
const page = document.getElementById("main");
const language = document.getElementById("language");
const ns = "public-video-impressions.v1.";
const draftSteps = ["first", "answers1", "second", "answers2"];
const maxAnswerLength = 200;
const idPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

// A blocked storage API should never stop somebody from using the current tab.
function readStorage(store, key) {
  try { return window[store].getItem(ns + key); } catch { return null; }
}
function writeStorage(store, key, value) {
  try {
    if (value === null) window[store].removeItem(ns + key);
    else window[store].setItem(ns + key, value);
  } catch { /* The in-memory session still works. */ }
}
function makeId() {
  if (crypto.randomUUID) return crypto.randomUUID();
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  bytes[6] = (bytes[6] & 15) | 64;
  bytes[8] = (bytes[8] & 63) | 128;
  const hex = Array.from(bytes, b => b.toString(16).padStart(2, "0")).join("");
  return [hex.slice(0,8), hex.slice(8,12), hex.slice(12,16), hex.slice(16,20), hex.slice(20)].join("-");
}
function defaultLanguage() {
  const saved = readStorage("localStorage", "language");
  if (Object.prototype.hasOwnProperty.call(words, saved)) return saved;
  for (const tag of navigator.languages || [navigator.language]) {
    const base = (tag || "").toLowerCase().split("-")[0];
    if (["sr", "bs", "hr"].includes(base)) return "sr";
    if (Object.prototype.hasOwnProperty.call(words, base)) return base;
  }
  return "en";
}
function validAnswers(a) {
  return Array.isArray(a) && a.length === 3 && a.every(v => typeof v === "string" && v.length <= maxAnswerLength);
}
function startState() {
  const existingId = readStorage("localStorage", "id");
  const id = idPattern.test(existingId || "") ? existingId : makeId();
  writeStorage("localStorage", "id", id);
  let saved;
  try { saved = JSON.parse(readStorage("sessionStorage", "draft")); } catch { /* Start with empty fields. */ }
  if (saved && draftSteps.includes(saved.step) && idPattern.test(saved.id) &&
      (!existingId || saved.id === id) && validAnswers(saved.first) && validAnswers(saved.second)) return saved;
  return { id, step: "first", first: ["","",""], second: ["","",""] };
}
let lang = defaultLanguage();
let state = startState();
let sending = false;
let sendProblem = "";
if (readStorage("localStorage", "completed") === "yes" || readStorage("sessionStorage", "completed") === "yes") state.step = "done";

function persistDraft() {
  writeStorage("sessionStorage", "draft", draftSteps.includes(state.step) ? JSON.stringify(state) : null);
}
function finish(step) {
  state.step = step;
  state.first = ["","",""];
  state.second = ["","",""];
  if (step === "done") {
    writeStorage("localStorage", "completed", "yes");
    writeStorage("sessionStorage", "completed", "yes");
  }
  persistDraft();
  render();
}
function changeStep(step) {
  state.step = step;
  persistDraft();
  render();
}
function element(tag, text, parent = page, className = "") {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  parent.append(node);
  return node;
}
function stage(second) {
  const row = element("p", "", page, "stage");
  const track = element("span", "", row, "track");
  track.setAttribute("aria-hidden", "true");
  element("i", "", track, second ? "" : "current");
  element("i", "", track, second ? "current" : "");
  element("span", second ? words[lang].second : words[lang].first, row);
}
function message(title, copy) {
  element("h1", title);
  element("p", copy, page, "lead");
}
function opening(second) {
  const t = words[lang];
  stage(second);
  message(second ? t.soundTitle : t.intro, second ? t.soundBody : t.introBody);
  const play = element("button", "", page, "screen-button");
  element("span", "", play, "play-icon").setAttribute("aria-hidden", "true");
  element("span", second ? t.audible : t.muted, play);
  play.addEventListener("click", () => screening(second));
  if (!second) element("p", t.privacy, page, "note");
}
function screening(second) {
  const t = words[lang];
  page.replaceChildren();
  document.body.classList.add("cinema");
  const box = element("div", "", page, "player");
  const video = element("video", "", box);
  video.muted = !second;
  video.playsInline = true;
  video.disablePictureInPicture = true;
  video.setAttribute("aria-label", t.videoLabel);
  const toggle = element("button", t.pause, box);
  function failure() {
    if (!video.isConnected) return;
    page.replaceChildren();
    document.body.classList.remove("cinema");
    message(t.playerError, t.playerHelp);
    element("button", t.retry, page, "primary").addEventListener("click", () => screening(second));
  }
  function start() { video.play().catch(failure); }
  toggle.addEventListener("click", () => { if (video.paused) start(); else video.pause(); });
  video.addEventListener("play", () => { toggle.textContent = t.pause; });
  video.addEventListener("pause", () => { toggle.textContent = t.resume; });
  video.addEventListener("ended", () => changeStep(second ? "answers2" : "answers1"), {once:true});
  video.addEventListener("error", failure, {once:true});
  video.src = "clip.mp4";
  toggle.focus({preventScroll:true});
  start();
}
function questionnaire(second) {
  const t = words[lang];
  const answers = second ? state.second : state.first;
  stage(second);
  message(second ? t.secondForm : t.firstForm, t.answerHelp + " " + t.lengthHint);
  const form = element("form");
  form.autocomplete = "off";
  t.questions.forEach((question, i) => {
    const label = element("label", "", form, "question");
    element("span", question, label);
    const field = element("textarea", "", label);
    field.required = true;
    field.maxLength = maxAnswerLength;
    field.value = answers[i];
    field.addEventListener("input", () => {
      answers[i] = field.value;
      field.setCustomValidity("");
      persistDraft();
    });
  });
  const submit = element("button", second ? t.send : t.next, form, "primary");
  submit.type = "submit";
  if (sendProblem) {
    const error = element("p", t[sendProblem], form, "message notice");
    error.setAttribute("role", "alert");
  }
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (sending) return;
    const fields = Array.from(form.querySelectorAll("textarea"));
    for (const [i, field] of fields.entries()) {
      answers[i] = field.value.trim();
      if (!answers[i] || field.value.length > maxAnswerLength) {
        field.setCustomValidity(answers[i] ? t.lengthHint : t.required);
        field.reportValidity();
        return;
      }
    }
    persistDraft();
    if (!second) { changeStep("second"); return; }
    fields.forEach(field => { field.readOnly = true; });
    submit.textContent = t.sending;
    submit.disabled = true;
    send();
  });
}
async function send() {
  sending = true;
  language.disabled = true;
  sendProblem = "";
  const controller = new AbortController();
  const limit = setTimeout(() => controller.abort(), 25000);
  try {
    const reply = await fetch(endpoint, {
      method:"POST", credentials:"omit", referrerPolicy:"no-referrer",
      headers:{"Content-Type":"text/plain;charset=utf-8"},
      body:JSON.stringify({id:state.id, lang, first:state.first, second:state.second}),
      signal:controller.signal
    });
    const result = await reply.json();
    if (reply.ok && result.ok === true) { finish("done"); return; }
    if (result.ok === false && result.reason === "full") { finish("full"); return; }
    sendProblem = ["busy","invalid"].includes(result.reason) ? result.reason : "sendError";
  } catch { sendProblem = "sendError"; }
  finally { clearTimeout(limit); sending = false; language.disabled = false; }
  render();
}
function render(moveFocus = true) {
  const t = words[lang];
  document.documentElement.lang = lang === "sr" ? "sr-Latn" : lang;
  document.title = "20 s · " + t.title;
  document.getElementById("site-title").textContent = t.title;
  document.getElementById("language-label").textContent = t.language;
  language.value = lang;
  page.replaceChildren();
  document.body.classList.remove("cinema");
  if (state.step === "done") message(t.done, t.doneBody);
  else if (state.step === "full") message(t.full, t.fullBody);
  else if (!endpoint) message(t.unavailable, t.unavailableBody);
  else if (state.step === "first" || state.step === "second") opening(state.step === "second");
  else questionnaire(state.step === "answers2");
  if (moveFocus) { window.scrollTo(0,0); page.focus({preventScroll:true}); }
}
language.addEventListener("change", () => {
  lang = language.value;
  writeStorage("localStorage", "language", lang);
  render(false);
});
// Check availability before a new participant spends time watching. A failed
// health check must not discard a session; POST is authoritative at submission.
async function checkAvailability() {
  if (!endpoint || state.step !== "first") return;
  const controller = new AbortController();
  const limit = setTimeout(() => controller.abort(), 12000);
  try {
    const response = await fetch(endpoint, {
      credentials:"omit", referrerPolicy:"no-referrer", cache:"no-store", signal:controller.signal
    });
    if (!response.ok) return;
    const status = await response.json();
    if (state.step === "first" && status.ok === true && status.accepting === false) finish("full");
  } catch { /* Submission can still succeed after a transient read failure. */ }
  finally { clearTimeout(limit); }
}
window.addEventListener("storage", event => {
  if (event.key === ns + "completed" && event.newValue === "yes" && state.step !== "done") finish("done");
});
render(false);
checkAvailability();
