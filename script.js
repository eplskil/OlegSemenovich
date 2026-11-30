/* ============================================================
   Сайт об учителе истории и обществознания
   Логика: навигация, анимации, лента времени, тест, цитаты
   ============================================================ */

/* ---------- Видео и упоминания ----------
   Видео лежат в assets/videos. Чтобы добавить новое, добавь объект:
   { platform, title, author, duration, url, video, poster, ratio, description }
   Пустой video = карточка-ссылка без плеера. */

const MEDIA = [
  {
    platform: "TikTok",
    title: "#ммш",
    author: "@isnfalwnfx",
    duration: "0:17",
    url: "https://www.tiktok.com/@isnfalwnfx/video/7692568748435279111",
    video: "assets/videos/mmsh-1.mp4",
    poster: "assets/videos/mmsh-1-poster.jpg",
    ratio: "1 / 1",
    description: "Коллаж-эдит про школьные будни и Олега Семёновича. 17 секунд."
  },
  {
    platform: "TikTok",
    title: "#олегсеменович #ммш",
    author: "@isnfalwnfx",
    duration: "0:08",
    url: "https://www.tiktok.com/@isnfalwnfx/video/7692542931193924871",
    video: "assets/videos/mmsh-2.mp4",
    poster: "assets/videos/mmsh-2-poster.jpg",
    ratio: "4 / 3",
    description: "Короткий ролик «Олег Семёнович». 8 секунд."
  },
  {
    platform: "Наш класс",
    title: "С нашим классом",
    author: "6 класс",
    duration: "0:15",
    url: "",
    video: "assets/videos/class.mp4",
    poster: "assets/videos/class-poster.jpg",
    ratio: "4 / 3",
    wide: true,
    description: "Ролик с нашим классом и Олегом Семёновичем. 15 секунд."
  }
];

/* ---------- Лента времени ---------- */

const ERAS = [
  {
    index: "I",
    years: "IV тыс. до н. э. — V в. н. э.",
    title: "Древний мир",
    text: "Первые цивилизации, письменность, законы Хаммурапи, пирамиды и рождение государств."
  },
  {
    index: "II",
    years: "VIII в. до н. э. — V в. н. э.",
    title: "Античность",
    text: "Греческие полисы, демократия Афин, Римская республика и империя, право и философия."
  },
  {
    index: "III",
    years: "V–XV вв.",
    title: "Средние века",
    text: "Феодализм, Крещение Руси, Крестовые походы, Великий шёлковый путь и первые университеты."
  },
  {
    index: "IV",
    years: "XVI–XIX вв.",
    title: "Новое время",
    text: "Великие географические открытия, Реформация, революции и промышленный переворот."
  },
  {
    index: "V",
    years: "XX–XXI вв.",
    title: "Новейшее время",
    text: "Мировые войны, холодная война, освоение космоса, цифровая революция и глобализация."
  }
];

/* ---------- Вопросы теста по классам ---------- */

const QUIZ = {
  5: [
    {
      q: "Какая река была главной в жизни Древнего Египта?",
      options: ["Нил", "Тигр", "Инд", "Хуанхэ"],
      correct: 0,
      hint: "Египет называли «даром Нила»: разливы реки давали плодородную землю."
    },
    {
      q: "Где возникла письменность клинописью?",
      options: ["В Египте", "В Двуречье", "В Китае", "В Греции"],
      correct: 1,
      hint: "Клинопись появилась в Месопотамии (Двуречье) около IV тыс. до н. э."
    },
    {
      q: "Как звали вавилонского царя, при котором был создан свод законов?",
      options: ["Хаммурапи", "Тутанхамон", "Солон", "Перикл"],
      correct: 0,
      hint: "Законы Хаммурапи — один из древнейших сохранившихся сводов законов."
    },
    {
      q: "В каком городе проходили древнегреческие Олимпийские игры?",
      options: ["Афины", "Спарта", "Олимпия", "Дельфы"],
      correct: 2,
      hint: "Игры устраивали в Олимпии в честь бога Зевса."
    },
    {
      q: "Кто возглавил восстание рабов в Древнем Риме?",
      options: ["Спартак", "Юлий Цезарь", "Помпей", "Нерон"],
      correct: 0,
      hint: "Восстание Спартака произошло в 74–71 гг. до н. э."
    }
  ],
  6: [
    {
      q: "В каком году произошло Крещение Руси?",
      options: ["862 год", "988 год", "1147 год", "1380 год"],
      correct: 1,
      hint: "Крещение Руси при князе Владимире Святославиче традиционно относят к 988 году."
    },
    {
      q: "Кто объединил Новгород и Киев в 882 году?",
      options: ["Рюрик", "Олег", "Игорь", "Святослав"],
      correct: 1,
      hint: "Вещий Олег захватил Киев и сделал его столицей Древнерусского государства."
    },
    {
      q: "В каком году состоялась Куликовская битва?",
      options: ["1240 год", "1380 год", "1480 год", "1552 год"],
      correct: 1,
      hint: "Куликовская битва произошла в 1380 году, русскими войсками командовал Дмитрий Донской."
    },
    {
      q: "Кто традиционно считается автором «Повести временных лет»?",
      options: ["Нестор", "Иларион", "Даниил Заточник", "Кирилл Туровский"],
      correct: 0,
      hint: "Летопись начала XII века традиционно приписывают монаху Нестору."
    },
    {
      q: "Что из перечисленного изобрели в Китае?",
      options: ["Компас", "Паровую машину", "Телескоп", "Печатный станок"],
      correct: 0,
      hint: "В Китае появились компас, бумага, порох и книгопечатание."
    }
  ],
  7: [
    {
      q: "В каком году Мартин Лютер выступил с 95 тезисами?",
      options: ["1492 год", "1517 год", "1648 год", "1789 год"],
      correct: 1,
      hint: "С 1517 года принято отсчитывать начало Реформации в Европе."
    },
    {
      q: "Кто стал первым русским царём в 1547 году?",
      options: ["Иван III", "Иван IV Грозный", "Борис Годунов", "Михаил Романов"],
      correct: 1,
      hint: "Иван IV принял царский титул в 1547 году."
    },
    {
      q: "Кто возглавил Второе народное ополчение, освободившее Москву в 1612 году?",
      options: ["Кузьма Минин и Дмитрий Пожарский", "Иван Болотников", "Степан Разин", "Емельян Пугачёв"],
      correct: 0,
      hint: "Ополчение Минина и Пожарского освободило Москву от поляков в 1612 году."
    },
    {
      q: "Какой документ 1649 года окончательно закрепил крепостное право?",
      options: ["Соборное уложение", "Судебник", "Русская правда", "Жалованная грамота"],
      correct: 0,
      hint: "Соборное уложение царя Алексея Михайловича установило бессрочный сыск беглых крестьян."
    },
    {
      q: "Кто возглавил экспедицию, совершившую первое кругосветное плавание?",
      options: ["Христофор Колумб", "Фернан Магеллан", "Васко да Гама", "Америго Веспуччи"],
      correct: 1,
      hint: "Экспедиция Магеллана отправилась в путь в 1519 году и завершилась в 1522-м."
    }
  ],
  8: [
    {
      q: "В каком году Россия была провозглашена империей?",
      options: ["1703 год", "1721 год", "1762 год", "1812 год"],
      correct: 1,
      hint: "Пётр I принял титул императора после победы в Северной войне, в 1721 году."
    },
    {
      q: "Кто был первым президентом США?",
      options: ["Джордж Вашингтон", "Томас Джефферсон", "Авраам Линкольн", "Бенджамин Франклин"],
      correct: 0,
      hint: "Джордж Вашингтон занимал пост президента в 1789–1797 годах."
    },
    {
      q: "В каком году началась Великая французская революция?",
      options: ["1776 год", "1789 год", "1812 год", "1848 год"],
      correct: 1,
      hint: "Революция началась в 1789 году со взятия Бастилии."
    },
    {
      q: "Кто командовал русской армией в Бородинском сражении?",
      options: ["М. И. Кутузов", "А. В. Суворов", "П. И. Багратион", "М. Б. Барклай-де-Толли"],
      correct: 0,
      hint: "Бородинское сражение 1812 года принял на себя Михаил Илларионович Кутузов."
    },
    {
      q: "В каком году в России отменили крепостное право?",
      options: ["1825 год", "1861 год", "1881 год", "1905 год"],
      correct: 1,
      hint: "Манифест об отмене крепостного права подписал Александр II в 1861 году."
    }
  ],
  9: [
    {
      q: "В каком году началась Первая мировая война?",
      options: ["1905 год", "1914 год", "1917 год", "1939 год"],
      correct: 1,
      hint: "Первая мировая война началась в 1914 году после убийства эрцгерцога Франца Фердинанда."
    },
    {
      q: "В каком году произошла Октябрьская революция в России?",
      options: ["1905 год", "1914 год", "1917 год", "1922 год"],
      correct: 2,
      hint: "Октябрьское восстание в Петрограде произошло в 1917 году."
    },
    {
      q: "В каком году началась Вторая мировая война?",
      options: ["1914 год", "1939 год", "1941 год", "1945 год"],
      correct: 1,
      hint: "Вторая мировая война началась 1 сентября 1939 года."
    },
    {
      q: "В каком году закончилась Великая Отечественная война?",
      options: ["1941 год", "1943 год", "1945 год", "1953 год"],
      correct: 2,
      hint: "Великая Отечественная война завершилась в 1945 году."
    },
    {
      q: "Кто первым полетел в космос?",
      options: ["Юрий Гагарин", "Валентина Терешкова", "Алексей Леонов", "Герман Титов"],
      correct: 0,
      hint: "Юрий Гагарин совершил полёт 12 апреля 1961 года."
    }
  ],
  10: [
    {
      q: "Что является обязательным признаком государства?",
      options: ["Суверенитет", "Наличие партий", "Рыночная экономика", "Разделение властей"],
      correct: 0,
      hint: "Суверенитет — верховенство государства внутри страны и независимость вовне."
    },
    {
      q: "Какой тип экономической системы основан на частной собственности и свободном ценообразовании?",
      options: ["Традиционная", "Командная", "Рыночная", "Натуральная"],
      correct: 2,
      hint: "В рыночной экономике цены складываются под влиянием спроса и предложения."
    },
    {
      q: "В каком году была принята Конституция Российской Федерации?",
      options: ["1991 год", "1993 год", "1996 год", "2000 год"],
      correct: 1,
      hint: "Конституция РФ была принята на всенародном голосовании 12 декабря 1993 года."
    },
    {
      q: "Кто автор теории общественно-экономических формаций?",
      options: ["Карл Маркс", "Макс Вебер", "Огюст Конт", "Эмиль Дюркгейм"],
      correct: 0,
      hint: "Карл Маркс выделял первобытную, рабовладельческую, феодальную, капиталистическую и коммунистическую формации."
    },
    {
      q: "Как называется всенародное голосование по важнейшим вопросам государственной жизни?",
      options: ["Референдум", "Митинг", "Перепись", "Инаугурация"],
      correct: 0,
      hint: "Референдум — высшая форма непосредственного участия граждан в управлении государством."
    }
  ],
  11: [
    {
      q: "В каком году был официально распущен СССР?",
      options: ["1985 год", "1991 год", "1993 год", "1999 год"],
      correct: 1,
      hint: "Беловежские соглашения были подписаны в декабре 1991 года."
    },
    {
      q: "Какой орган в России принимает федеральные законы?",
      options: ["Правительство", "Государственная Дума", "Верховный суд", "Совет Федерации"],
      correct: 1,
      hint: "Федеральные законы принимает Государственная Дума, затем их одобряет Совет Федерации."
    },
    {
      q: "Что из перечисленного относится к духовной сфере жизни общества?",
      options: ["Производство товаров", "Наука", "Торговля", "Банковские операции"],
      correct: 1,
      hint: "К духовной сфере относят науку, образование, искусство, религию и мораль."
    },
    {
      q: "Кто является главой государства в Российской Федерации?",
      options: ["Президент", "Премьер-министр", "Председатель Государственной Думы", "Генеральный прокурор"],
      correct: 0,
      hint: "По Конституции РФ Президент является главой государства."
    },
    {
      q: "Что такое глобализация?",
      options: ["Процесс всемирной интеграции", "Рост числа государств", "Отказ от международной торговли", "Возврат к натуральному хозяйству"],
      correct: 0,
      hint: "Глобализация — усиление взаимосвязей стран в экономике, политике и культуре."
    }
  ]
};

/* ---------- Цитаты ---------- */

const QUOTES = [
  {
    text: "История — свидетельница веков, светоч истины, жизнь памяти, учительница жизни.",
    author: "Марк Туллий Цицерон"
  },
  {
    text: "История учит даже тех, кто у неё не учится: она проучивает их за невежество и пренебрежение.",
    author: "Василий Осипович Ключевский"
  },
  {
    text: "Народ, не знающий своего прошлого, не имеет будущего.",
    author: "Приписывается М. В. Ломоносову"
  }
];

/* ============================================================
   Вспомогательное
   ============================================================ */

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Год в подвале ---------- */

const yearEl = $("#year");
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

/* ---------- Шапка, прогресс, кнопка «наверх» ---------- */

const header = $("#header");
const progress = $("#progress");
const toTop = $("#toTop");

function onScroll() {
  const y = window.scrollY || document.documentElement.scrollTop;

  if (header) header.classList.toggle("is-scrolled", y > 20);

  const doc = document.documentElement;
  const max = doc.scrollHeight - window.innerHeight;
  if (progress) progress.style.width = max > 0 ? `${Math.min(100, (y / max) * 100)}%` : "0%";

  if (toTop) toTop.classList.toggle("is-visible", y > 700);
}

window.addEventListener("scroll", onScroll, { passive: true });
window.addEventListener("resize", onScroll);
onScroll();

if (toTop) {
  toTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  });
}

/* ---------- Мобильное меню ---------- */

const burger = $("#burger");
const nav = $("#nav");

function closeNav() {
  if (!burger || !nav) return;
  burger.classList.remove("is-open");
  nav.classList.remove("is-open");
  document.body.classList.remove("nav-open");
  burger.setAttribute("aria-expanded", "false");
  burger.setAttribute("aria-label", "Открыть меню");
  onScroll();
}

function toggleNav() {
  if (!burger || !nav) return;
  const open = !nav.classList.contains("is-open");
  burger.classList.toggle("is-open", open);
  nav.classList.toggle("is-open", open);
  document.body.classList.toggle("nav-open", open);
  burger.setAttribute("aria-expanded", String(open));
  burger.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
  if (header) header.classList.toggle("is-scrolled", open || window.scrollY > 20);
}

if (burger) burger.addEventListener("click", toggleNav);

$$("#nav a").forEach((link) => link.addEventListener("click", closeNav));

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeNav();
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 860) closeNav();
});

/* ---------- Появление блоков ---------- */

const revealEls = $$(".reveal");

if (prefersReducedMotion || !("IntersectionObserver" in window)) {
  revealEls.forEach((el) => el.classList.add("is-in"));
} else {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  revealEls.forEach((el) => revealObserver.observe(el));
}

/* ---------- Подсветка активного пункта меню ---------- */

const navLinks = $$("#nav a");
const sections = navLinks
  .map((link) => {
    const id = link.getAttribute("href");
    return id && id.startsWith("#") ? document.querySelector(id) : null;
  })
  .filter(Boolean);

if ("IntersectionObserver" in window && sections.length) {
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = `#${entry.target.id}`;
        navLinks.forEach((link) => {
          link.classList.toggle("is-active", link.getAttribute("href") === id);
        });
      });
    },
    { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
  );

  sections.forEach((section) => navObserver.observe(section));
}

/* ============================================================
   Лента времени
   ============================================================ */

const eraTabs = $$(".era-tab");
const eraPanel = $("#era-panel");
const eraDots = $$(".era-dots span");

function setEra(index) {
  const era = ERAS[index];
  if (!era || !eraPanel) return;

  eraTabs.forEach((tab, i) => {
    const active = i === index;
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-selected", String(active));
    tab.tabIndex = active ? 0 : -1;
  });

  eraDots.forEach((dot, i) => dot.classList.toggle("is-active", i === index));

  eraPanel.classList.remove("is-changing");
  // перезапуск CSS-анимации
  void eraPanel.offsetWidth;
  eraPanel.classList.add("is-changing");

  eraPanel.innerHTML = `
    <div class="era-years">
      <span class="era-index">${era.index}</span>
      <strong>${era.years}</strong>
    </div>
    <div class="era-body">
      <h3>${era.title}</h3>
      <p>${era.text}</p>
    </div>
  `;
}

eraTabs.forEach((tab, index) => {
  tab.addEventListener("click", () => setEra(index));
  tab.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const dir = event.key === "ArrowRight" ? 1 : -1;
    const next = (index + dir + eraTabs.length) % eraTabs.length;
    eraTabs[next].focus();
    setEra(next);
  });
});

/* ============================================================
   Мини-тест
   ============================================================ */

const quizBody = $("#quizBody");
const quizResult = $("#quizResult");
const quizQuestion = $("#quizQuestion");
const quizOptions = $("#quizOptions");
const quizFeedback = $("#quizFeedback");
const quizNext = $("#quizNext");
const quizCounter = $("#quizCounter");
const quizScoreEl = $("#quizScore");
const quizBar = $("#quizBar");
const quizResultScore = $("#quizResultScore");
const quizResultText = $("#quizResultText");
const quizRestart = $("#quizRestart");

let qIndex = 0;
let qScore = 0;
let qAnswered = false;
let currentGrade = 5;

const LETTERS = ["A", "B", "C", "D", "E"];
const gradeButtons = $$(".grade-btn");

function questionsForGrade() {
  return QUIZ[currentGrade] || QUIZ[5];
}

function renderQuestion() {
  if (!quizQuestion || !quizOptions) return;

  const questions = questionsForGrade();
  const item = questions[qIndex];
  qAnswered = false;

  quizCounter.textContent = `${currentGrade} класс · Вопрос ${qIndex + 1} из ${questions.length}`;
  quizScoreEl.textContent = `Правильно: ${qScore}`;
  quizBar.style.width = `${((qIndex + 1) / questions.length) * 100}%`;

  quizQuestion.textContent = item.q;
  quizOptions.innerHTML = "";
  quizFeedback.hidden = true;
  quizFeedback.textContent = "";
  quizNext.hidden = true;
  quizNext.textContent = qIndex === questions.length - 1 ? "Показать результат" : "Дальше";

  item.options.forEach((option, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "quiz-option";
    btn.innerHTML = `<span class="letter">${LETTERS[i]}</span><span>${option}</span>`;
    btn.addEventListener("click", () => answerQuestion(i, btn));
    quizOptions.appendChild(btn);
  });
}

function answerQuestion(choice, chosenBtn) {
  if (qAnswered) return;
  qAnswered = true;

  const item = questionsForGrade()[qIndex];
  const buttons = $$(".quiz-option", quizOptions);

  buttons.forEach((btn, i) => {
    btn.disabled = true;
    if (i === item.correct) btn.classList.add("is-correct");
  });

  if (choice !== item.correct) {
    chosenBtn.classList.add("is-wrong");
  } else {
    qScore += 1;
    quizScoreEl.textContent = `Правильно: ${qScore}`;
  }

  quizFeedback.textContent = item.hint;
  quizFeedback.hidden = false;
  quizNext.hidden = false;
  quizNext.focus({ preventScroll: true });
}

function nextQuestion() {
  const questions = questionsForGrade();
  if (qIndex < questions.length - 1) {
    qIndex += 1;
    renderQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  const total = questionsForGrade().length;
  quizBody.hidden = true;
  quizResult.hidden = false;
  quizResultScore.textContent = `${qScore} / ${total}`;

  let text;
  if (qScore === total) {
    text = `Отлично! Все ответы для ${currentGrade} класса верные — похоже, уроки не проходят даром.`;
  } else if (qScore >= Math.ceil(total / 2)) {
    text = "Хороший результат. Есть над чем поработать — и это отличный повод заглянуть в учебник.";
  } else {
    text = "Есть куда расти. История любит внимательных — попробуй ещё раз или выбери другой класс.";
  }

  quizResultText.textContent = text;
}

function restartQuiz() {
  qIndex = 0;
  qScore = 0;
  quizResult.hidden = true;
  quizBody.hidden = false;
  renderQuestion();
}

function setGrade(grade) {
  if (!QUIZ[grade]) return;
  currentGrade = grade;

  gradeButtons.forEach((btn) => {
    const active = Number(btn.dataset.grade) === grade;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-selected", String(active));
    btn.tabIndex = active ? 0 : -1;
  });

  restartQuiz();
}

gradeButtons.forEach((btn, index) => {
  btn.addEventListener("click", () => setGrade(Number(btn.dataset.grade)));
  btn.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const dir = event.key === "ArrowRight" ? 1 : -1;
    const next = (index + dir + gradeButtons.length) % gradeButtons.length;
    gradeButtons[next].focus();
    setGrade(Number(gradeButtons[next].dataset.grade));
  });
});

if (quizNext) quizNext.addEventListener("click", nextQuestion);
if (quizRestart) quizRestart.addEventListener("click", restartQuiz);
if (quizQuestion) renderQuestion();

/* ============================================================
   Цитаты
   ============================================================ */

const quoteText = $("#quoteText");
const quoteAuthor = $("#quoteAuthor");
const quoteDots = $("#quoteDots");

let quoteIndex = 0;
let quoteTimer = null;

function renderQuote(index, animate = true) {
  const item = QUOTES[index];
  if (!item || !quoteText || !quoteAuthor) return;

  const apply = () => {
    quoteText.textContent = item.text;
    quoteAuthor.textContent = item.author;
    quoteText.classList.remove("is-fading");
    $$("button", quoteDots).forEach((dot, i) => {
      dot.classList.toggle("is-active", i === index);
      dot.setAttribute("aria-label", `Цитата ${i + 1}`);
    });
  };

  if (animate && !prefersReducedMotion) {
    quoteText.classList.add("is-fading");
    window.setTimeout(apply, 300);
  } else {
    apply();
  }
}

function startQuotes() {
  if (!quoteText || !quoteDots) return;

  quoteDots.innerHTML = "";
  QUOTES.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", `Цитата ${i + 1}`);
    dot.addEventListener("click", () => {
      quoteIndex = i;
      renderQuote(quoteIndex);
      restartQuoteTimer();
    });
    quoteDots.appendChild(dot);
  });

  renderQuote(0, false);

  if (!prefersReducedMotion) {
    quoteTimer = window.setInterval(() => {
      quoteIndex = (quoteIndex + 1) % QUOTES.length;
      renderQuote(quoteIndex);
    }, 8000);
  }
}

function restartQuoteTimer() {
  if (quoteTimer) window.clearInterval(quoteTimer);
  if (prefersReducedMotion) return;
  quoteTimer = window.setInterval(() => {
    quoteIndex = (quoteIndex + 1) % QUOTES.length;
    renderQuote(quoteIndex);
  }, 8000);
}

startQuotes();

/* ============================================================
   Карточки видео
   ============================================================ */

const mediaGrid = $("#mediaGrid");

function renderMedia() {
  if (!mediaGrid) return;

  mediaGrid.innerHTML = "";

  MEDIA.forEach((item) => {
    const card = document.createElement("article");
    card.className = "video-card" + (item.wide ? " video-card-wide" : "");

    const frame = document.createElement("div");
    frame.className = "video-frame";
    if (item.ratio && !item.wide) frame.style.aspectRatio = item.ratio;

    if (item.video) {
      const video = document.createElement("video");
      video.controls = true;
      video.playsInline = true;
      video.preload = "metadata";
      if (item.poster) video.poster = item.poster;

      const source = document.createElement("source");
      source.src = item.video;
      source.type = "video/mp4";
      video.appendChild(source);
      video.appendChild(document.createTextNode("Ваш браузер не поддерживает видео."));
      frame.appendChild(video);
    }

    const badge = document.createElement("span");
    badge.className = "video-badge";
    badge.innerHTML = `<i></i>${item.platform}${item.duration ? ` · ${item.duration}` : ""}`;
    frame.appendChild(badge);

    const body = document.createElement("div");
    body.className = "video-body";

    const meta = document.createElement("div");
    meta.className = "video-meta";
    meta.innerHTML = `<span>${item.author || "Видео"}</span><span>${item.duration || ""}</span>`;

    const title = document.createElement("h3");
    title.textContent = item.title;

    const description = document.createElement("p");
    description.textContent = item.description;

    body.append(meta, title, description);

    if (item.url) {
      const link = document.createElement("a");
      link.className = "video-link";
      link.href = item.url;
      link.target = "_blank";
      link.rel = "noopener";
      link.textContent = "Открыть в TikTok →";
      body.appendChild(link);
    }

    card.append(frame, body);
    mediaGrid.appendChild(card);
  });
}

renderMedia();
