let currentLang = "en";
let activeCategory = "all";
let searchQuery = "";
let authMode = "signin";
let pendingUser = null;
let currentUser = null;

const I18N = {
  en: {
    searchPlaceholder: "Search movies, series, anime...",
    heroTitle: "Unlimited Movies, Series & Anime",
    heroSubtitle: "Stream trending picks, filter by category, and jump straight into playback.",
    sectionHeading: "Trending Now",
    titlesWord: "titles",
    drawerTitle: "Navigation",
    navAll: "All Titles",
    navMovie: "🎬 Movies",
    navSeries: "📺 Series",
    navAnime: "⛩️ Anime",
    signInBtn: "Sign In",
    signUpBtn: "Sign Up",
    signInTitle: "Sign In",
    signUpTitle: "Create Account",
    firstNameLabel: "First Name",
    lastNameLabel: "Last Name",
    emailLabel: "Email",
    passwordLabel: "Password",
    confirmPasswordLabel: "Confirm Password",
    continueBtn: "Continue",
    otpInfo: "Enter the verification code sent to:",
    verifyBtn: "Verify",
    backBtn: "Back",
    shortPassword: "Password must be at least 6 characters.",
    passwordMismatch: "Passwords do not match.",
    invalidCode: "Please enter a 4 to 6 digit code.",
    noVideo: "No direct video link added yet for this title."
  },
  fr: {
    searchPlaceholder: "Rechercher films, séries, animés...",
    heroTitle: "Films, Séries & Animés en illimité",
    heroSubtitle: "Découvrez les tendances, filtrez par catégorie et lancez la lecture.",
    sectionHeading: "Tendances",
    titlesWord: "titres",
    drawerTitle: "Navigation",
    navAll: "Tous les titres",
    navMovie: "🎬 Films",
    navSeries: "📺 Séries",
    navAnime: "⛩️ Animés",
    signInBtn: "Connexion",
    signUpBtn: "Inscription",
    signInTitle: "Connexion",
    signUpTitle: "Créer un compte",
    firstNameLabel: "Prénom",
    lastNameLabel: "Nom de famille",
    emailLabel: "E-mail",
    passwordLabel: "Mot de passe",
    confirmPasswordLabel: "Confirmer le mot de passe",
    continueBtn: "Continuer",
    otpInfo: "Entrez le code de vérification envoyé à :",
    verifyBtn: "Vérifier",
    backBtn: "Retour",
    shortPassword: "Le mot de passe doit contenir au moins 6 caractères.",
    passwordMismatch: "Les mots de passe ne correspondent pas.",
    invalidCode: "Veuillez saisir un code de 4 à 6 chiffres.",
    noVideo: "Aucun lien vidéo direct n'a encore été ajouté pour ce titre."
  },
  es: {
    searchPlaceholder: "Buscar películas, series, anime...",
    heroTitle: "Películas, Series y Anime ilimitados",
    heroSubtitle: "Explora lo más visto, filtra por categoría y reproduce al instante.",
    sectionHeading: "Tendencias",
    titlesWord: "títulos",
    drawerTitle: "Navegación",
    navAll: "Todos los títulos",
    navMovie: "🎬 Películas",
    navSeries: "📺 Series",
    navAnime: "⛩️ Anime",
    signInBtn: "Iniciar sesión",
    signUpBtn: "Registrarse",
    signInTitle: "Iniciar sesión",
    signUpTitle: "Crear cuenta",
    firstNameLabel: "Nombre",
    lastNameLabel: "Apellido",
    emailLabel: "Correo electrónico",
    passwordLabel: "Contraseña",
    confirmPasswordLabel: "Confirmar contraseña",
    continueBtn: "Continuar",
    otpInfo: "Introduce el código de verificación enviado a:",
    verifyBtn: "Verificar",
    backBtn: "Volver",
    shortPassword: "La contraseña debe tener al menos 6 caracteres.",
    passwordMismatch: "Las contraseñas no coinciden.",
    invalidCode: "Introduce un código de 4 a 6 dígitos.",
    noVideo: "Aún no se ha añadido un enlace de video directo para este título."
  },
  ar: {
    searchPlaceholder: "ابحث عن أفلام، مسلسلات، أنمي...",
    heroTitle: "أفلام ومسلسلات وأنمي بلا حدود",
    heroSubtitle: "تصفح الأحدث، فلتر حسب التصنيف، وابدأ المشاهدة مباشرة.",
    sectionHeading: "الأكثر رواجا",
    titlesWord: "عناوين",
    drawerTitle: "التنقل",
    navAll: "كل العناوين",
    navMovie: "🎬 أفلام",
    navSeries: "📺 مسلسلات",
    navAnime: "⛩️ أنمي",
    signInBtn: "تسجيل الدخول",
    signUpBtn: "إنشاء حساب",
    signInTitle: "تسجيل الدخول",
    signUpTitle: "إنشاء حساب",
    firstNameLabel: "الاسم",
    lastNameLabel: "الاسم العائلي",
    emailLabel: "البريد الإلكتروني",
    passwordLabel: "كلمة السر",
    confirmPasswordLabel: "تأكيد كلمة السر",
    continueBtn: "متابعة",
    otpInfo: "أدخل رمز التحقق المرسل إلى:",
    verifyBtn: "تحقق",
    backBtn: "رجوع",
    shortPassword: "يجب أن تتكون كلمة السر من 6 أحرف على الأقل.",
    passwordMismatch: "كلمتا السر غير متطابقتين.",
    invalidCode: "المرجو إدخال رمز من 4 إلى 6 أرقام.",
    noVideo: "لم تتم إضافة رابط فيديو مباشر لهذا العنوان بعد."
  }
};

const CATEGORY_LABELS = {
  all: { en: "All", fr: "Tout", es: "Todo", ar: "الكل" },
  movie: { en: "Movie", fr: "Film", es: "Película", ar: "فيلم" },
  series: { en: "Series", fr: "Série", es: "Serie", ar: "مسلسل" },
  anime: { en: "Anime", fr: "Anime", es: "Anime", ar: "أنمي" },
  "Sci-Fi": { en: "Sci-Fi", fr: "Sci-Fi", es: "Ciencia ficción", ar: "خيال علمي" },
  Action: { en: "Action", fr: "Action", es: "Acción", ar: "أكشن" },
  Thriller: { en: "Thriller", fr: "Thriller", es: "Suspense", ar: "إثارة" }
};

const TYPE_LABELS = {
  movie: { en: "MOVIE", fr: "FILM", es: "PELÍCULA", ar: "فيلم" },
  series: { en: "SERIES", fr: "SÉRIE", es: "SERIE", ar: "مسلسل" },
  anime: { en: "ANIME", fr: "ANIME", es: "ANIME", ar: "أنمي" }
};

const MEDIA_ITEMS = [
  {
    id: 1,
    title: {
      en: "Demon Slayer: Infinity Castle",
      fr: "Demon Slayer : La Forteresse Infinie",
      es: "Demon Slayer: Castillo Infinito",
      ar: "قاتل الشياطين: قلعة اللانهاية"
    },
    types: ["anime", "movie"],
    badgeType: {
      en: "ANIME • MOVIE",
      fr: "ANIME • FILM",
      es: "ANIME • PELÍCULA",
      ar: "أنمي • فيلم"
    },
    genre: "Action",
    rating: "9.2",
    year: "2025",
    image: "https://i.postimg.cc/c4GfGnpx/IMG-7264.jpg",
    videoUrl: "https://youtu.be/wPFeBxt7VXI?si=DNnIiwRqsUmjlEQM",
    bg: "linear-gradient(135deg,#991b1b,#090d16)",
    desc: {
      en: "The first chapter of the Infinity Castle trilogy plunges Tanjiro and the Hashira into Muzan's labyrinthine stronghold for decisive clashes against the Upper Ranks.",
      fr: "Le premier chapitre de la trilogie de la Forteresse Infinie plonge Tanjirô et les Piliers dans la forteresse de Muzan pour des combats décisifs contre les Lunes Supérieures.",
      es: "El primer capítulo de la trilogía del Castillo Infinito sumerge a Tanjiro y a los Pilares en la fortaleza de Muzan para librar batallas decisivas contra las Lunas Superiores.",
      ar: "يأخذ الجزء الأول من ثلاثية قلعة اللانهاية تانجيرو والهاشيرا إلى معقل موزان لخوض مواجهات حاسمة ضد الأقمار العليا."
    }
  },
    {
    id: 2,
    title: {
      en: "Jujutsu Kaisen",
      fr: "Jujutsu Kaisen",
      es: "Jujutsu Kaisen",
      ar: "جوجوتسو كايسن"
    },
    types: ["anime", "series"],
    genre: "Action",
    rating: "8.6",
    year: "2020",
    image: "https://i.postimg.cc/J4hHL5p6/IMG-7271.jpg",
    videoUrl: "https://youtu.be/pkKu9hLT-t8?si=gLVKJ9W0rwRPsd0I",
    bg: "linear-gradient(135deg,#0f172a,#1e3a8a)",
    desc: {
      en: "Yuji Itadori is an unassuming high schooler with extraordinary physical strength who gets pulled into the secret world of Jujutsu sorcery after consuming a cursed finger belonging to the legendary demon Ryomen Sukuna.",
      fr: "Yuji Itadori, un lycéen doté d'une force physique hors du commun, est entraîné dans l'univers secret de l'exorcisme après avoir avalé le doigt maudit du démon Ryomen Sukuna.",
      es: "Yuji Itadori, un estudiante de secundaria con una fuerza física extraordinaria, se ve arrastrado al mundo secreto de la hechicería jujutsu tras consumir un dedo maldito del legendario demonio Ryomen Sukuna.",
      ar: "يوجي إيتادوري طالب ثانوي يتمتع بقوة بدنية استثنائية ينجذب إلى عالم السحر والجوجوتسو الخفي بعد ابتلاعه إصبعاً ملعوناً يعود للشيطان الأسطوري ريومين سوكونا."
    }
  },
    {
    id: 3,
    title: {
      en: "Solo Leveling",
      fr: "Solo Leveling",
      es: "Solo Leveling",
      ar: "سولو ليفلينغ"
    },
    types: ["anime", "series"],
    genre: "Action",
    rating: "8.3",
    year: "2024",
    image: "https://i.postimg.cc/4xPH5D0z/IMG-7279.jpg",
    videoUrl: "https://youtu.be/I6JIwjWOhnQ?si=SSPcGpwi8kkFD7L4",
    bg: "linear-gradient(135deg,#090d16,#1d4ed8)",
    desc: {
      en: "In a world where awakened hunters battle deadly monsters emerging from gates, Sung Jinwoo—notoriously labeled the weakest hunter of all mankind—survives a brutal double dungeon and gains a mysterious system that lets him level up alone.",
      fr: "Dans un monde où des chasseurs éveillés affrontent des monstres sortis de portails, Sung Jinwoo, réputé pour être le chasseur le plus faible de l'humanité, survit à un double donjon et obtient un système mystérieux lui permettant de gagner des niveaux en solitaire.",
      es: "En un mundo donde cazadores despertados enfrentan monstruos que salen de portales, Sung Jinwoo, conocido como el cazador más débil de la humanidad, sobrevive a una doble mazmorra y obtiene un misterioso sistema para subir de nivel en solitario.",
      ar: "في عالم يقاتل فيه الصيادون وحوشاً خطيرة تخرج من البوابات، ينجو سونغ جينوو المعروف بأضعف صياد لدى البشرية من زنزانة مزدوجة قاتلة، ويحصل على نظام غامض يمنحه القدرة على رفع مستواه بمفرده."
    }
  },
];

function getLocalizedText(obj) {
  if (!obj) return "";
  if (typeof obj === "string") return obj;
  return obj[currentLang] || obj.en || Object.values(obj)[0] || "";
}

function getItemTypes(item) {
  if (Array.isArray(item.types) && item.types.length) return item.types;
  return item.type ? [item.type] : [];
}

function getItemBadgeLabel(item) {
  if (item.badgeType) return getLocalizedText(item.badgeType);
  const firstType = getItemTypes(item)[0] || "movie";
  return TYPE_LABELS[firstType]?.[currentLang] || firstType.toUpperCase();
}

function setLanguage(lang) {
  if (!I18N[lang]) return;
  currentLang = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });

  applyTranslations();
  renderFilterBar();
  renderCatalog();
}

function applyTranslations() {
  const dict = I18N[currentLang];
  const searchEl = document.getElementById("searchInput");
  if (searchEl) searchEl.placeholder = dict.searchPlaceholder;

  document.getElementById("heroTitle").textContent = dict.heroTitle;
  document.getElementById("heroSubtitle").textContent = dict.heroSubtitle;
  document.getElementById("sectionHeading").textContent = dict.sectionHeading;
  document.getElementById("drawerTitle").textContent = dict.drawerTitle;
  document.getElementById("firstNameLabel").textContent = dict.firstNameLabel;
  document.getElementById("lastNameLabel").textContent = dict.lastNameLabel;
  document.getElementById("emailLabel").textContent = dict.emailLabel;
  document.getElementById("passwordLabel").textContent = dict.passwordLabel;
  document.getElementById("confirmPasswordLabel").textContent = dict.confirmPasswordLabel;
  document.getElementById("authSubmitBtn").textContent = dict.continueBtn;
  document.getElementById("otpInfo").textContent = dict.otpInfo;
  document.getElementById("verifyOtpBtn").textContent = dict.verifyBtn;
  document.getElementById("backToFormBtn").textContent = dict.backBtn;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });

  switchAuthMode(authMode);

  const authBtn = document.getElementById("authTriggerBtn");
  const labelEl = document.getElementById("userLabel");
  const emailEl = document.getElementById("userEmailLabel");
  const avatarEl = document.getElementById("userAvatar");

  if (currentUser) {
    authBtn?.classList.remove("hidden");
    labelEl.textContent = currentUser.name;
    emailEl.textContent = currentUser.email;
    avatarEl.textContent = getInitials(currentUser.name);
  } else {
    authBtn?.classList.add("hidden");
    labelEl.textContent = "";
    emailEl.textContent = "";
    avatarEl.textContent = "";
  }
}

function getInitials(name) {
  const parts = (name || "").trim().split(/\s+/);
  if (!parts[0]) return "GU";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function renderFilterBar() {
  const bar = document.getElementById("filterBar");
  if (!bar) return;
  const keys = Object.keys(CATEGORY_LABELS);
  bar.innerHTML = keys
    .map((key) => {
      const label = CATEGORY_LABELS[key]?.[currentLang] || key;
      const activeClass = activeCategory === key ? "active" : "";
      return `<button class="filter-chip ${activeClass}" type="button" onclick="selectCategory('${key}')">${label}</button>`;
    })
    .join("");
}

function selectCategory(cat) {
  activeCategory = cat;
  renderFilterBar();
  renderCatalog();
}

function handleSearch(val) {
  searchQuery = val || "";
  renderCatalog();
}
function submitSearch() {
  const inputEl = document.getElementById("searchInput");
  handleSearch(inputEl ? inputEl.value : "");

  const gridEl = document.querySelector(".media-grid");
  if (gridEl) {
    gridEl.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function resetHome() {
  activeCategory = "all";
  searchQuery = "";
  const searchEl = document.getElementById("searchInput");
  if (searchEl) searchEl.value = "";
  renderFilterBar();
  renderCatalog();
}

function renderCatalog() {
  const grid = document.getElementById("mediaGrid");
  const countEl = document.getElementById("catalogCount");
  const dict = I18N[currentLang];
  if (!grid) return;

  const q = searchQuery.trim().toLowerCase();

  const filtered = MEDIA_ITEMS.filter((item) => {
    const itemTypes = getItemTypes(item);
    const localizedTitle = getLocalizedText(item.title).toLowerCase();
    const englishTitle = (item.title?.en || "").toLowerCase();
    const genreName = (item.genre || "").toLowerCase();
    const localizedGenre = (CATEGORY_LABELS[item.genre]?.[currentLang] || item.genre || "").toLowerCase();
    const badgeText = getItemBadgeLabel(item).toLowerCase();

    const matchesCategory =
      activeCategory === "all" ||
      itemTypes.includes(activeCategory) ||
      genreName === activeCategory.toLowerCase();

    const matchesSearch =
      !q ||
      localizedTitle.includes(q) ||
      englishTitle.includes(q) ||
      genreName.includes(q) ||
      localizedGenre.includes(q) ||
      badgeText.includes(q);

    return matchesCategory && matchesSearch;
  });

  if (countEl) {
    countEl.textContent = `${filtered.length} ${dict.titlesWord}`;
  }

  grid.innerHTML = filtered
    .map((item) => {
      const titleText = getLocalizedText(item.title);
      const genreText = CATEGORY_LABELS[item.genre]?.[currentLang] || item.genre;
      const badgeText = getItemBadgeLabel(item);
      const posterStyle = item.image
        ? `background-image:linear-gradient(to top,rgba(7,11,20,0.82),rgba(7,11,20,0.12)),url('${item.image}');background-size:cover;background-position:center;`
        : `background:${item.bg};`;

      return `
        <article class="media-card" onclick="openPlayer(${item.id})">
          <div class="media-poster" style="${posterStyle}">
            <span class="media-type-tag">${badgeText}</span>
            <span class="media-rating">★ ${item.rating}</span>
          </div>
          <div class="media-body">
            <div class="media-title">${titleText}</div>
            <div class="media-genre">${genreText} • ${item.year}</div>
          </div>
        </article>
      `;
    })
    .join("");
}

function toggleMenu() {
  const drawer = document.getElementById("sideDrawer");
  const backdrop = document.getElementById("drawerBackdrop");
  const isOpen = !drawer.classList.contains("hidden");
  if (isOpen) {
    closeMenu();
  } else {
    drawer.classList.remove("hidden");
    backdrop.classList.remove("hidden");
  }
}

function closeMenu() {
  document.getElementById("sideDrawer")?.classList.add("hidden");
  document.getElementById("drawerBackdrop")?.classList.add("hidden");
}

function openAuthModal(mode = "signin") {
  switchAuthMode(mode);
  backToAuthForm();
  document.getElementById("authModal").classList.remove("hidden");
}

function switchAuthMode(mode) {
  authMode = mode === "signup" ? "signup" : "signin";
  const dict = I18N[currentLang];

  document.getElementById("drawerSignInBtn")?.classList.toggle("is-active", authMode === "signin");
  document.getElementById("drawerSignUpBtn")?.classList.toggle("is-active", authMode === "signup");

  document.getElementById("tabSignIn").classList.toggle("active", authMode === "signin");
  document.getElementById("tabSignUp").classList.toggle("active", authMode === "signup");
  document.getElementById("tabSignIn").textContent = dict.signInBtn;
  document.getElementById("tabSignUp").textContent = dict.signUpBtn;
  document.getElementById("authModalTitle").textContent =
    authMode === "signup" ? dict.signUpTitle : dict.signInTitle;

  const isSignup = authMode === "signup";
  const signupFields = document.getElementById("signupFields");
  const passwordFields = document.getElementById("passwordFields");
  const confirmPasswordField = document.getElementById("confirmPasswordField");

  const firstNameInput = document.getElementById("authFirstName");
  const lastNameInput = document.getElementById("authLastName");
  const passwordInput = document.getElementById("authPassword");
  const confirmPasswordInput = document.getElementById("authConfirmPassword");

  signupFields.classList.toggle("hidden", !isSignup);
  passwordFields.classList.remove("hidden");
  confirmPasswordField.classList.toggle("hidden", !isSignup);

  firstNameInput.required = isSignup;
  lastNameInput.required = isSignup;
  passwordInput.required = true;
  confirmPasswordInput.required = isSignup;
  document.getElementById("authError").textContent = "";
}

function closeAuthModal() {
  document.getElementById("authModal").classList.add("hidden");
}

function closeAuthOnBackdrop(e) {
  if (e.target.id === "authModal") closeAuthModal();
}

function handleAuthSubmit(e) {
  e.preventDefault();
  const dict = I18N[currentLang];
  const errorEl = document.getElementById("authError");
  errorEl.textContent = "";

  const firstName = document.getElementById("authFirstName").value.trim();
  const lastName = document.getElementById("authLastName").value.trim();
  const email = document.getElementById("authEmail").value.trim();
  const password = document.getElementById("authPassword").value;
  const confirmPassword = document.getElementById("authConfirmPassword").value;

  if (!email || !password) return;

  if (password.length < 6) {
    errorEl.textContent = dict.shortPassword;
    return;
  }

  if (authMode === "signup" && password !== confirmPassword) {
    errorEl.textContent = dict.passwordMismatch;
    return;
  }

  const fallbackName = email.split("@")[0] || "User";
  const fullName = `${firstName} ${lastName}`.trim() || fallbackName;

  pendingUser = { name: fullName, email, mode: authMode };
  document.getElementById("otpEmailDisplay").textContent = email;
  document.getElementById("otpInput").value = "";
  document.getElementById("otpError").textContent = "";
  document.getElementById("authForm").classList.add("hidden");
      document.getElementById("otpStep").classList.remove("hidden");
  }

  function backToAuthForm() {
    document.getElementById("otpStep").classList.add("hidden");

    document.getElementById("authForm").classList.remove("hidden");
  document.getElementById("otpError").textContent = "";
  document.getElementById("authError").textContent = "";
}

function verifyOtpCode() {
  const code = document.getElementById("otpInput").value.trim();
  const dict = I18N[currentLang];
  if (!/^\d{4,6}$/.test(code)) {
    document.getElementById("otpError").textContent = dict.invalidCode;
    return;
  }
    if (window.currentDemoOtp && code !== window.currentDemoOtp) {
      document.getElementById("otpError").textContent =
        dict.invalidCode || "Invalid verification code";
      return;
    }
  if (pendingUser) {
    currentUser = { name: pendingUser.name, email: pendingUser.email };
    pendingUser = null;
    applyTranslations();
  }
  closeAuthModal();
}

function getYouTubeEmbedUrl(url) {
  if (!url) return "";
  try {
    const parsed = new URL(url.trim());
    let videoId = "";

    if (parsed.hostname.includes("youtu.be")) {
      videoId = parsed.pathname.replace("/", "").trim();
    } else if (parsed.hostname.includes("youtube.com")) {
      if (parsed.pathname.startsWith("/embed/")) {
        videoId = parsed.pathname.replace("/embed/", "").trim();
      } else {
        videoId = parsed.searchParams.get("v") || "";
      }
    }

    return videoId ? `https://www.youtube.com/embed/${videoId}` : "";
  } catch {
    return "";
  }
}

function openPlayer(id) {
  const item = MEDIA_ITEMS.find((m) => m.id === id);
  if (!item) return;

  const dict = I18N[currentLang];
  const titleText = getLocalizedText(item.title);
  const genreText = CATEGORY_LABELS[item.genre]?.[currentLang] || item.genre;
  const badgeText = getItemBadgeLabel(item);
  const descText = getLocalizedText(item.desc);

  document.getElementById("playerTitle").textContent = titleText;
  document.getElementById("playerBadge").textContent = badgeText;
  document.getElementById("playerMeta").textContent = `${genreText} • ${item.year} • ★ ${item.rating}`;
  document.getElementById("playerDesc").textContent = descText;

  const videoEl = document.getElementById("videoPlayer");
  const iframeEl = document.getElementById("youtubePlayer");
  const fallbackEl = document.getElementById("videoFallback");

  const rawUrl = (item.videoUrl || "").trim();
  const ytEmbedUrl = getYouTubeEmbedUrl(rawUrl);

  videoEl.pause();
  videoEl.removeAttribute("src");
  videoEl.classList.add("hidden");
  iframeEl.removeAttribute("src");
  iframeEl.classList.add("hidden");
  fallbackEl.classList.add("hidden");

  if (ytEmbedUrl) {
    iframeEl.src = ytEmbedUrl;
    iframeEl.classList.remove("hidden");
  } else if (rawUrl) {
    videoEl.src = rawUrl;
    videoEl.classList.remove("hidden");
  } else {
    fallbackEl.textContent = dict.noVideo;
    fallbackEl.classList.remove("hidden");
  }

  document.getElementById("playerModal").classList.remove("hidden");
  if (typeof syncBodyScrollLock === "function") syncBodyScrollLock();
}

function closePlayer() {
  const videoEl = document.getElementById("videoPlayer");
  const iframeEl = document.getElementById("youtubePlayer");

  if (videoEl) {
    videoEl.pause();
    videoEl.removeAttribute("src");
  }
  if (iframeEl) {
    iframeEl.removeAttribute("src");
  }

  document.getElementById("playerModal")?.classList.add("hidden");
  if (typeof syncBodyScrollLock === "function") syncBodyScrollLock();
}

function closePlayerOnBackdrop(e) {
  if (e.target.id === "playerModal") closePlayer();
}

document.addEventListener("DOMContentLoaded", () => {
  setLanguage("en");
});
let savedScrollY = 0;

function syncBodyScrollLock() {
  const drawerOpen = !document.getElementById("sideDrawer")?.classList.contains("hidden");
  const authOpen = !document.getElementById("authModal")?.classList.contains("hidden");
  const playerOpen = !document.getElementById("playerModal")?.classList.contains("hidden");
  const shouldLock = drawerOpen || authOpen || playerOpen;

  if (shouldLock && !document.body.classList.contains("modal-open")) {
    savedScrollY = window.scrollY || window.pageYOffset || 0;
    document.body.style.top = `-${savedScrollY}px`;
    document.body.classList.add("modal-open");
  } else if (!shouldLock && document.body.classList.contains("modal-open")) {
    document.body.classList.remove("modal-open");
    document.body.style.top = "";
    window.scrollTo(0, savedScrollY);
  }
}
let resendSecondsLeft = 120;
let resendIntervalId = null;

function formatSecondsMMSS(totalSec) {
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}
function updateResendUI() {
  const timerEl = document.getElementById("resendTimerText");
  const boxEl = document.getElementById("resendBox");

  if (timerEl) {
    timerEl.textContent =
      resendSecondsLeft > 0
        ? `Resend code in ${formatSecondsMMSS(resendSecondsLeft)}`
        : "Resend code now";
  }

  if (boxEl) {
    const isReady = resendSecondsLeft <= 0;
    boxEl.classList.toggle("is-ready", isReady);
    boxEl.setAttribute("aria-disabled", String(!isReady));
  }
}
(function () {
  let left = 120;
  let timer = null;
  let readyToResend = false;

  function fmt(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  window.generateDemoOtp = function () {
    const code = String(Math.floor(100000 + Math.random() * 900000));
    window.currentDemoOtp = code;
    console.log("FLEXY Demo OTP:", code);

    const errEl = document.getElementById("otpError");
    if (errEl) {
      errEl.textContent = `Demo code: ${code}`;
    }
    return code;
  };

  function startOtpTimer() {
    clearInterval(timer);
    left = 120;
    readyToResend = false;

    const el = document.getElementById("resendTimerText");
    const box = document.getElementById("resendBox");

    if (el) el.textContent = `Resend code in ${fmt(left)}`;
    if (box) {
      box.classList.remove("is-ready");
      box.setAttribute("aria-disabled", "true");
    }

    timer = setInterval(() => {
      left -= 1;
      const target = document.getElementById("resendTimerText");
      const targetBox = document.getElementById("resendBox");

      if (left > 0) {
        if (target) target.textContent = `Resend code in ${fmt(left)}`;
      } else {
        clearInterval(timer);
        readyToResend = true;
        if (target) target.textContent = "Resend code now";
        if (targetBox) {
          targetBox.classList.add("is-ready");
          targetBox.setAttribute("aria-disabled", "false");
        }
      }
    }, 1000);
  }

  window.handleResendCode = function () {
    if (!readyToResend) return;
    window.generateDemoOtp();
    startOtpTimer();
  };

  let wasShown = false;
  setInterval(() => {
    const step = document.getElementById("otpStep");
    const shown = Boolean(
      step && !step.classList.contains("hidden") && step.offsetParent !== null
    );
    if (shown && !wasShown) {
      window.generateDemoOtp();
      startOtpTimer();
    }
    wasShown = shown;
  }, 300);
})();
(function syncAuthDisplay() {
  function getActiveUser() {
    if (window.currentUser && (window.currentUser.name || window.currentUser.email)) {
      return window.currentUser;
    }
    const emailEl = document.querySelector(".user-email, #userEmail, [data-user-email]");
    const nameEl = document.querySelector(".user-name, #userName, [data-user-name]");
    const nameText = nameEl ? nameEl.textContent.trim() : "";
    const emailText = emailEl ? emailEl.textContent.trim() : "";
    if (nameText || emailText) {
      return { name: nameText || emailText, email: emailText };
    }
    return null;
  }

  function updateHeaderCard(user) {
    // 1. في البطاقة الرئيسية حدا الدائرة (مثلا RE): نخلي غير الاسم ونخبي الإيميل
    const mainCard = document.querySelector(".profile-card, .user-card, .account-box");
    if (mainCard && user) {
      const emailNodes = mainCard.querySelectorAll("small, span, p, div");
      emailNodes.forEach((node) => {
        if (node.children.length === 0 && node.textContent.includes("@")) {
          node.style.display = "none";
        }
      });
    }

    // احتياط: أي عنصر فيه إيميل تحت الاسم في الهيدر
    document.querySelectorAll("*").forEach((el) => {
      if (
        el.children.length === 0 &&
        !el.closest(".drawer, .sidebar, nav, aside") &&
        user &&
        user.email &&
        el.textContent.trim() === user.email
      ) {
        el.style.display = "none";
      }
    });
  }

  function updateSidebarAuth(user) {
    // 2. في قائمة Navigation: نخبي أزرار Sign In / Sign Up ونبين الاسم والإيميل
    const navContainer =
      document.querySelector(".drawer, .sidebar, .nav-drawer, aside") || document.body;
    const buttons = Array.from(navContainer.querySelectorAll("button, a"));

    const signInBtn = buttons.find((b) =>
      /sign\s*in/i.test(b.textContent || "")
    );
    const signUpBtn = buttons.find((b) =>
      /sign\s*up/i.test(b.textContent || "")
    );

    let drawerProfile = document.getElementById("drawerUserProfile");

    if (user) {
      if (signInBtn) signInBtn.style.display = "none";
      if (signUpBtn) signUpBtn.style.display = "none";

      // نخبي أي خط فاصل فارغ كان فوق الأزرار إلا كان بوحدو
      if (!drawerProfile) {
        drawerProfile = document.createElement("div");
        drawerProfile.id = "drawerUserProfile";
        drawerProfile.style.cssText =
          "display:flex;align-items:center;gap:12px;padding:12px;margin-top:auto;border-top:1px solid rgba(255,255,255,0.1);";

        const initials = (user.name || user.email || "U")
          .split(" ")
          .map((part) => part[0])
          .join("")
          .slice(0, 2)
          .toUpperCase();

        drawerProfile.innerHTML = `
          <div style="width:38px;height:38px;border-radius:50%;background:#0ea5e9;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;flex-shrink:0;">
            ${initials}
          </div>
          <div style="min-width:0;line-height:1.25;">
            <div style="font-weight:700;color:#f8fafc;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
              ${user.name || "User"}
            </div>
            <div style="font-size:0.85rem;color:#94a3b8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
              ${user.email || ""}
            </div>
          </div>
        `;

        const anchor = signInBtn ? signInBtn.parentElement : navContainer;
        if (anchor) {
          anchor.appendChild(drawerProfile);
        }
      } else {
        drawerProfile.style.display = "flex";
      }
    } else {
      if (signInBtn) signInBtn.style.display = "";
      if (signUpBtn) signUpBtn.style.display = "";
      if (drawerProfile) drawerProfile.style.display = "none";
    }
  }

  setInterval(() => {
    const user = getActiveUser();
    updateHeaderCard(user);
    updateSidebarAuth(user);
  }, 400);
})();

(function forceFlexyNavHeader() {
  function getLogoMarkup() {
    const brandIcon = document.querySelector(
      ".brand-logo svg, .brand-logo img, .logo svg, .logo img, header svg, header img"
    );
    if (brandIcon) {
      const clone = brandIcon.cloneNode(true);
      clone.style.width = "26px";
      clone.style.height = "26px";
      clone.style.borderRadius = "6px";
      clone.style.objectFit = "contain";
      clone.style.flexShrink = "0";
      return clone.outerHTML;
    }

    return `
      <span style="display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;border-radius:8px;background:linear-gradient(135deg,#0284c7,#2563eb);color:#fff;font-weight:800;font-size:0.9rem;flex-shrink:0;">
        F
      </span>
    `;
  }

  function replaceNavigationText() {
    const allElements = Array.from(
      document.querySelectorAll("h1, h2, h3, h4, h5, h6, span, p, div, a, strong")
    );

    const target = allElements.find((el) => {
      if (el.dataset.flexyReplaced === "true") return false;
      if (el.closest("#flexyNavBrand")) return false;
      const text = (el.textContent || "").trim();
      return /^navigation$/i.test(text) && el.children.length <= 1;
    });

    if (!target) return;

    const logoHtml = getLogoMarkup();
    target.dataset.flexyReplaced = "true";
    target.innerHTML = `
      <span id="flexyNavBrand" style="display:inline-flex;align-items:center;gap:10px;vertical-align:middle;">
        ${logoHtml}
        <span style="font-weight:800;letter-spacing:0.04em;font-size:1.15rem;color:#f8fafc;">FLEXY</span>
      </span>
    `;
  }

  replaceNavigationText();
  setInterval(replaceNavigationText, 300);
})();
(function patchNavigationTitle() {
  const LOGO_URL = "https://i.postimg.cc/fLxWRXm5/IMG-7274.jpg";

  function apply() {
    document.querySelectorAll("*").forEach((el) => {
      if (
        el.children.length === 0 &&
        el.textContent &&
        el.textContent.trim() === "Navigation" &&
        !el.dataset.done
      ) {
        el.dataset.done = "true";
        el.innerHTML = `
          <span style="display:inline-flex;align-items:center;gap:8px;">
            <img src="${LOGO_URL}" alt="FLEXY" style="width:24px;height:24px;border-radius:6px;object-fit:contain;" />
            <span style="font-weight:800;">FLEXY</span>
          </span>
        `;
      }
    });
  }

  document.addEventListener("click", () => setTimeout(apply, 50));
  setInterval(apply, 250);
})();

(function lockFlexyNavBrandAcrossLanguages() {
  const BRAND_ID = "flexyLockedBrand";

  function buildBrandHtml(sourceEl) {
    // كنحافظو على اللوغو إلا كان موجود ديجا في العنصر
    const existingImg = sourceEl.querySelector("img");
    const existingSvg = sourceEl.querySelector("svg");
    const headerImg =
      existingImg ||
      existingSvg ||
      document.querySelector("header img, header svg, .logo img, .logo svg");

    let logoMarkup = "";
    if (headerImg) {
      const clone = headerImg.cloneNode(true);
      clone.style.width = "26px";
      clone.style.height = "26px";
      clone.style.borderRadius = "6px";
      clone.style.objectFit = "contain";
      clone.style.flexShrink = "0";
      logoMarkup = clone.outerHTML;
    } else {
      logoMarkup = `<span style="display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;border-radius:7px;background:#0ea5e9;color:#fff;font-weight:800;font-size:0.85rem;flex-shrink:0;">F</span>`;
    }

    return `
      <span id="${BRAND_ID}" style="display:inline-flex;align-items:center;gap:10px;vertical-align:middle;">
        ${logoMarkup}
        <span style="font-weight:800;letter-spacing:0.04em;font-size:1.15rem;color:#f8fafc;">FLEXY</span>
      </span>
    `;
  }

  function findNavHeading() {
    const locked = document.getElementById(BRAND_ID);
    if (locked && locked.parentElement) {
      return locked.parentElement;
    }

    const candidates = Array.from(
      document.querySelectorAll("aside *, nav *, [class*='drawer'] *, [class*='sidebar'] *")
    );

    return candidates.find((el) => {
      if (el.children.length > 0) return false;
      const txt = (el.textContent || "").trim().toLowerCase();
      return ["navigation", "التنقل", "القائمة", "navegación"].includes(txt);
    });
  }

  function enforceBrand() {
    const target = findNavHeading();
    if (!target) return;
    if (target.querySelector(`#${BRAND_ID}`)) return;

    target.innerHTML = buildBrandHtml(target);
  }

  enforceBrand();

  // كيراقب أي تغيير كيوقع في الصفحة (بحال تبديل اللغة) ويرجع اللوغو + FLEXY فوراً
  const observer = new MutationObserver(() => {
    enforceBrand();
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true,
    characterData: true
  });
})();