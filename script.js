/* College login webpage — JavaScript */
document.documentElement.classList.remove("no-js");

/* Tailwind CSS configuration */
if (window.tailwind) {
  tailwind.config = {
    darkMode: "class",
    theme: {
      extend: {
        colors: {
          pine: { 950: "#08231a", 800: "#0e3d2a", 600: "#145c3a" },
          gold: { DEFAULT: "#c9a24b", soft: "#e8d9ae" },
          brick: "#b5442c"
        },
        fontFamily: {
          sans: ['"Hind Siliguri"', '"Noto Sans Bengali"', "system-ui", "sans-serif"],
          serif: ['"Tiro Bangla"', "serif"]
        }
      }
    }
  };
}

/* Page interactions */
document.addEventListener("DOMContentLoaded", function () {
  (function () {
    "use strict";

    var STRINGS = {
      bn: {
        collegeName: "গ্রিনউড কলেজ",
        collegeSub: "Greenwood College · Dhaka",
        motto: "“জ্ঞানই শক্তি, চরিত্রই সম্পদ।”",
        visualMeta: "ঢাকা, বাংলাদেশ · প্রতিষ্ঠিত ১৯৯৮",
        linkNotice: "নোটিশ বোর্ড",
        linkResult: "ফলাফল",
        linkAdmission: "ভর্তি তথ্য",
        linkLibrary: "লাইব্রেরি",
        linkContact: "যোগাযোগ",
        tickerLabel: "নোটিশ",
        tick1: "২০২৬–২৭ শিক্ষাবর্ষে একাদশ শ্রেণিতে ভর্তি আবেদন চলছে",
        tick2: "মিডটার্ম পরীক্ষার রুটিন প্রকাশিত হয়েছে",
        tick3: "মেধাবী শিক্ষার্থীদের জন্য বৃত্তির আবেদন শুরু",
        tick4: "আন্তঃকলেজ বিজ্ঞান মেলায় অংশগ্রহণের আহ্বান",
        portal: "স্টুডেন্ট পোর্টাল",
        welcome: "স্বাগতম!",
        welcomeSub: "আপনার অ্যাকাউন্টে লগইন করে ক্লাস, ফলাফল ও নোটিশ দেখুন।",
        roleStudent: "শিক্ষার্থী",
        roleTeacher: "শিক্ষক",
        roleGuardian: "অভিভাবক",
        password: "পাসওয়ার্ড",
        caps: "Caps Lock চালু আছে",
        remember: "মনে রাখুন",
        forgot: "পাসওয়ার্ড ভুলে গেছেন?",
        login: "লগইন করুন",
        checking: "যাচাই করা হচ্ছে…",
        loginSuccess: "সফল হয়েছে!",
        or: "অথবা",
        apply: "নতুন শিক্ষার্থী? ভর্তির আবেদন করুন",
        footHelp: "সাহায্য প্রয়োজন হলে কলেজ অফিসে যোগাযোগ করুন",
        footPreview: "ডিজাইন প্রিভিউ",
        forgotTitle: "পাসওয়ার্ড রিসেট",
        forgotBody: "আপনার আইডি দিন — রিসেট লিংকটি আপনার নিবন্ধিত মোবাইল নম্বরে পাঠানো হবে।",
        cancel: "বাতিল",
        sendReset: "রিসেট লিংক পাঠান",
        showPass: "পাসওয়ার্ড দেখান",
        hidePass: "পাসওয়ার্ড লুকান",
        idRequired: "আইডি দেওয়া বাধ্যতামূলক।",
        passRequired: "পাসওয়ার্ড দেওয়া বাধ্যতামূলক।",
        passShort: "পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।",
        previewBanner: "এটি শুধু ডিজাইন প্রিভিউ — ব্যাকএন্ড যুক্ত করলে এখান থেকে সরাসরি ড্যাশবোর্ডে যাওয়া যাবে।",
        previewToast: "ডিজাইন প্রিভিউতে এই পেজটি এখনো যুক্ত নেই।",
        resetPreview: "ডিজাইন প্রিভিউ — আসল সিস্টেমে এখান থেকে রিসেট লিংক পাঠানো হবে।",
        darkOn: "ডার্ক মোড চালু করুন",
        darkOff: "লাইট মোড চালু করুন",
        scrollDown: "নিচে দেখুন",
        toTop: "উপরে যান",
        greetMorning: "শুভ সকাল",
        greetNoon: "শুভ দুপুর",
        greetAfternoon: "শুভ বিকাল",
        greetEvening: "শুভ সন্ধ্যা",
        greetNight: "শুভ রাত্রি",
        strength: ["দুর্বল", "মোটামুটি", "ভালো", "শক্তিশালী"],
        statStudents: "শিক্ষার্থী",
        statTeachers: "অভিজ্ঞ শিক্ষক",
        statClubs: "ক্লাব ও সংগঠন",
        statYears: "বছরের ঐতিহ্য",
        deptEyebrow: "শিক্ষা কার্যক্রম",
        deptTitle: "আমাদের বিভাগসমূহ",
        deptSub: "আধুনিক ল্যাব, সমৃদ্ধ লাইব্রেরি আর অভিজ্ঞ শিক্ষকমণ্ডলী নিয়ে প্রতিটি বিভাগেই মানসম্মত শিক্ষা।",
        deptScience: "বিজ্ঞান বিভাগ",
        deptScienceDesc: "আধুনিক ল্যাবরেটরিতে হাতে-কলমে পরীক্ষা-নিরীক্ষার মাধ্যমে বিজ্ঞান শিক্ষা।",
        tagPhysics: "পদার্থবিজ্ঞান", tagChemistry: "রসায়ন", tagBiology: "জীববিজ্ঞান", tagMath: "উচ্চতর গণিত",
        deptHumanities: "মানবিক বিভাগ",
        deptHumanitiesDesc: "সাহিত্য, ইতিহাস ও সমাজবিজ্ঞানের গভীর অধ্যয়নে মানবিক মূল্যবোধের বিকাশ।",
        tagBangla: "বাংলা", tagHistory: "ইতিহাস", tagCivics: "পৌরনীতি", tagLogic: "যুক্তিবিদ্যা",
        deptBusiness: "ব্যবসায় শিক্ষা বিভাগ",
        deptBusinessDesc: "হিসাববিজ্ঞান ও ব্যবস্থাপনার বাস্তবভিত্তিক শিক্ষায় ভবিষ্যৎ উদ্যোক্তা গড়ে তোলা।",
        tagAccounting: "হিসাববিজ্ঞান", tagFinance: "ফিন্যান্স", tagMarketing: "মার্কেটিং", tagManagement: "ব্যবস্থাপনা",
        deptIct: "তথ্য ও যোগাযোগ প্রযুক্তি",
        deptIctDesc: "প্রোগ্রামিং, ওয়েব ডিজাইন ও ডাটাবেসের হাতে-কলমে প্রশিক্ষণ কম্পিউটার ল্যাবে।",
        tagProgramming: "প্রোগ্রামিং", tagWeb: "ওয়েব ডিজাইন", tagDatabase: "ডাটাবেস", tagNetwork: "নেটওয়ার্কিং",
        noticeEyebrow: "নোটিশ ও অনুষ্ঠান",
        noticeTitle: "আসন্ন কার্যক্রম",
        n1Day: "১৮", n1Mon: "ডিসেম্বর",
        n1Title: "একাদশ শ্রেণিতে ভর্তি আবেদনের শেষ তারিখ",
        n1Desc: "অনলাইনে আবেদন ও প্রয়োজনীয় কাগজপত্র জমা দেওয়ার শেষ দিন।",
        n2Day: "২১", n2Mon: "ডিসেম্বর",
        n2Title: "মিডটার্ম পরীক্ষা শুরু",
        n2Desc: "সব বিভাগের মিডটার্ম পরীক্ষা কলেজ অডিটোরিয়াম ও শ্রেণিকক্ষে অনুষ্ঠিত হবে।",
        n3Day: "০৫", n3Mon: "জানুয়ারি",
        n3Title: "মেধাবৃত্তির আবেদন",
        n3Desc: "বোর্ড পরীক্ষায় কৃতিত্বের ভিত্তিতে বৃত্তির জন্য আবেদন আহ্বান করা হচ্ছে।",
        n4Day: "১২", n4Mon: "জানুয়ারি",
        n4Title: "বার্ষিক বিজ্ঞান ও প্রযুক্তি মেলা",
        n4Desc: "শিক্ষার্থীদের উদ্ভাবনী প্রজেক্ট প্রদর্শনী — সবার জন্য উন্মুক্ত।",
        roles: {
          student: { label: "শিক্ষার্থী আইডি", placeholder: "যেমন: 2026-1042" },
          teacher: { label: "শিক্ষক আইডি", placeholder: "যেমন: TCH-0217" },
          guardian: { label: "অভিভাবকের মোবাইল নম্বর", placeholder: "যেমন: 01XXXXXXXXX" }
        }
      },
      en: {
        collegeName: "Greenwood College",
        collegeSub: "গ্রিনউড কলেজ · Dhaka",
        motto: "“Knowledge is strength, character is wealth.”",
        visualMeta: "Dhaka, Bangladesh · Est. 1998",
        linkNotice: "Notice Board",
        linkResult: "Results",
        linkAdmission: "Admission Info",
        linkLibrary: "Library",
        linkContact: "Contact",
        tickerLabel: "Notices",
        tick1: "Admission applications open for Class XI, session 2026–27",
        tick2: "Midterm examination routine has been published",
        tick3: "Scholarship applications open for meritorious students",
        tick4: "Call for entries: inter-college science fair",
        portal: "Student Portal",
        welcome: "Welcome back!",
        welcomeSub: "Log in to view your classes, results and notices.",
        roleStudent: "Student",
        roleTeacher: "Teacher",
        roleGuardian: "Guardian",
        password: "Password",
        caps: "Caps Lock is on",
        remember: "Remember me",
        forgot: "Forgot password?",
        login: "Log In",
        checking: "Verifying…",
        loginSuccess: "Success!",
        or: "or",
        apply: "New student? Apply for admission",
        footHelp: "Need help? Contact the college office",
        footPreview: "Design preview",
        forgotTitle: "Reset password",
        forgotBody: "Enter your ID — a reset link will be sent to your registered mobile number.",
        cancel: "Cancel",
        sendReset: "Send reset link",
        showPass: "Show password",
        hidePass: "Hide password",
        idRequired: "ID is required.",
        passRequired: "Password is required.",
        passShort: "Password must be at least 6 characters.",
        previewBanner: "This is a design preview only — once the backend is connected, this will take you straight to the dashboard.",
        previewToast: "This page isn't connected in the design preview yet.",
        resetPreview: "Design preview — in the real system, the reset link would be sent from here.",
        darkOn: "Turn on dark mode",
        darkOff: "Turn on light mode",
        scrollDown: "Scroll down",
        toTop: "Back to top",
        greetMorning: "Good morning",
        greetNoon: "Good noon",
        greetAfternoon: "Good afternoon",
        greetEvening: "Good evening",
        greetNight: "Good night",
        strength: ["Weak", "Fair", "Good", "Strong"],
        statStudents: "Students",
        statTeachers: "Experienced Teachers",
        statClubs: "Clubs & Societies",
        statYears: "Years of Heritage",
        deptEyebrow: "Academics",
        deptTitle: "Our Departments",
        deptSub: "Modern labs, a rich library and experienced faculty in every department.",
        deptScience: "Science",
        deptScienceDesc: "Hands-on experiments in modern laboratories make science come alive.",
        tagPhysics: "Physics", tagChemistry: "Chemistry", tagBiology: "Biology", tagMath: "Higher Math",
        deptHumanities: "Humanities",
        deptHumanitiesDesc: "Deep study of literature, history and social science builds human values.",
        tagBangla: "Bangla", tagHistory: "History", tagCivics: "Civics", tagLogic: "Logic",
        deptBusiness: "Business Studies",
        deptBusinessDesc: "Practical accounting and management education for future entrepreneurs.",
        tagAccounting: "Accounting", tagFinance: "Finance", tagMarketing: "Marketing", tagManagement: "Management",
        deptIct: "ICT",
        deptIctDesc: "Hands-on training in programming, web design and databases in the computer lab.",
        tagProgramming: "Programming", tagWeb: "Web Design", tagDatabase: "Database", tagNetwork: "Networking",
        noticeEyebrow: "Notices & Events",
        noticeTitle: "Upcoming Activities",
        n1Day: "18", n1Mon: "December",
        n1Title: "Last date for Class XI admission applications",
        n1Desc: "Final day to apply online and submit the required documents.",
        n2Day: "21", n2Mon: "December",
        n2Title: "Midterm examinations begin",
        n2Desc: "Midterms for all departments in the auditorium and classrooms.",
        n3Day: "05", n3Mon: "January",
        n3Title: "Merit scholarship applications",
        n3Desc: "Applications invited based on board examination results.",
        n4Day: "12", n4Mon: "January",
        n4Title: "Annual Science & Technology Fair",
        n4Desc: "Student innovation project showcase — open to everyone.",
        roles: {
          student: { label: "Student ID", placeholder: "e.g. 2026-1042" },
          teacher: { label: "Teacher ID", placeholder: "e.g. TCH-0217" },
          guardian: { label: "Guardian mobile number", placeholder: "e.g. 01XXXXXXXXX" }
        }
      }
    };

    var lang = "bn";
    var role = "student";
    var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var BN_DIGITS = "০১২৩৪৫৬৭৮৯";

    var $ = function (id) { return document.getElementById(id); };
    var form = $("loginForm");
    var userId = $("userId");
    var password = $("password");
    var idField = $("idField");
    var passField = $("passField");
    var idError = $("idError");
    var passError = $("passError");
    var banner = $("banner");
    var loginBtn = $("loginBtn");
    var loginBtnText = $("loginBtnText");
    var toast = $("toast");
    var toastTimer = null;

    function t() { return STRINGS[lang]; }
    function localizeDigits(value) {
      var s = String(value);
      if (lang !== "bn") return s;
      return s.replace(/[0-9]/g, function (d) { return BN_DIGITS[Number(d)]; });
    }
    function formatNumber(n) {
      var s = Math.round(n).toLocaleString("en-US");
      return localizeDigits(s);
    }

    /* ---------- Toast ---------- */
    function showToast(msg) {
      toast.textContent = msg;
      toast.classList.remove("show");
      void toast.offsetWidth;
      toast.classList.add("show");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(function () { toast.classList.remove("show"); }, 3200);
    }

    /* ---------- Role tabs + sliding pill ---------- */
    var roleBtns = Array.prototype.slice.call(document.querySelectorAll("[data-role]"));
    var rolePill = $("rolePill");
    function movePill() {
      var active = document.querySelector('[data-role="' + role + '"]');
      if (!active || !rolePill) return;
      rolePill.style.width = active.offsetWidth + "px";
      rolePill.style.transform = "translateX(" + (active.offsetLeft - 4) + "px)";
    }
    function applyRole() {
      var r = t().roles[role];
      $("idLabel").textContent = r.label;
      $("resetLabel").textContent = r.label;
      userId.placeholder = r.placeholder;
      $("resetId").placeholder = r.placeholder;
      userId.setAttribute("inputmode", role === "guardian" ? "tel" : "text");
    }
    roleBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        role = btn.getAttribute("data-role");
        roleBtns.forEach(function (b) {
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        movePill();
        banner.classList.remove("show");
        clearErrors();
        applyRole();
        userId.focus();
      });
    });
    window.addEventListener("resize", movePill);
    window.addEventListener("load", movePill);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(movePill);
    requestAnimationFrame(movePill);

    /* ---------- Language ---------- */
    function applyLang(next) {
      lang = next;
      document.documentElement.lang = lang;
      document.title = lang === "bn" ? "গ্রিনউড কলেজ — লগইন" : "Greenwood College — Login";
      $("langBn").setAttribute("aria-pressed", lang === "bn" ? "true" : "false");
      $("langEn").setAttribute("aria-pressed", lang === "en" ? "true" : "false");
      document.querySelectorAll("[data-i18n]").forEach(function (node) {
        var key = node.getAttribute("data-i18n");
        if (typeof t()[key] === "string") node.textContent = t()[key];
      });
      $("eyeBtn").setAttribute("aria-label",
        password.type === "password" ? t().showPass : t().hidePass);
      $("scrollCue").setAttribute("aria-label", t().scrollDown);
      $("toTopBtn").setAttribute("aria-label", t().toTop);
      updateThemeButton();
      if (banner.classList.contains("show")) banner.textContent = t().previewBanner;
      var rb = $("resetBanner");
      if (rb.classList.contains("show")) rb.textContent = t().resetPreview;
      clearErrors();
      applyRole();
      updateClock();
      updateStrength();
      refreshCounters();
      requestAnimationFrame(movePill);
    }
    function switchLang(next) {
      if (next === lang) return;
      if (reducedMotion) { applyLang(next); return; }
      document.body.classList.add("lang-fading");
      setTimeout(function () {
        applyLang(next);
        document.body.classList.remove("lang-fading");
      }, 180);
    }
    $("langBn").addEventListener("click", function () { switchLang("bn"); });
    $("langEn").addEventListener("click", function () { switchLang("en"); });

    function clearErrors() {
      idField.classList.remove("invalid");
      passField.classList.remove("invalid");
      $("resetField").classList.remove("invalid");
    }

    /* ---------- Theme toggle (in-memory only) ---------- */
    var themeBtn = $("themeBtn");
    function isDark() {
      var attr = document.documentElement.getAttribute("data-theme");
      if (attr) return attr === "dark";
      return window.matchMedia("(prefers-color-scheme: dark)").matches;
    }
    function updateThemeButton() {
      var dark = isDark();
      $("iconMoon").style.display = dark ? "none" : "";
      $("iconSun").style.display = dark ? "" : "none";
      themeBtn.setAttribute("aria-pressed", dark ? "true" : "false");
      themeBtn.setAttribute("aria-label", dark ? t().darkOff : t().darkOn);
    }
    themeBtn.addEventListener("click", function () {
      var next = isDark() ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      document.documentElement.classList.toggle("dark", next === "dark");
      updateThemeButton();
    });
    updateThemeButton();

    /* ---------- Live clock, date & greeting ---------- */
    function greetingFor(hour) {
      if (hour >= 5 && hour < 12) return t().greetMorning;
      if (hour >= 12 && hour < 15) return t().greetNoon;
      if (hour >= 15 && hour < 18) return t().greetAfternoon;
      if (hour >= 18 && hour < 21) return t().greetEvening;
      return t().greetNight;
    }
    function updateClock() {
      var now = new Date();
      var locale = lang === "bn" ? "bn-BD" : "en-GB";
      try {
        $("tickerClock").textContent = now.toLocaleTimeString(locale, {
          hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true
        });
        $("dateChip").textContent = now.toLocaleDateString(locale, {
          weekday: "long", day: "numeric", month: "long", year: "numeric"
        });
      } catch (e) {
        $("tickerClock").textContent = localizeDigits(now.toLocaleTimeString());
        $("dateChip").textContent = localizeDigits(now.toLocaleDateString());
      }
      $("greetingText").textContent = greetingFor(now.getHours());
      $("yearNow").textContent = localizeDigits(now.getFullYear());
    }
    updateClock();
    setInterval(updateClock, 1000);

    /* ---------- Password visibility / caps / strength ---------- */
    $("eyeBtn").addEventListener("click", function () {
      var showing = password.type === "text";
      password.type = showing ? "password" : "text";
      $("eyeOpen").style.display = showing ? "" : "none";
      $("eyeClosed").style.display = showing ? "none" : "";
      this.setAttribute("aria-pressed", showing ? "false" : "true");
      this.setAttribute("aria-label", showing ? t().showPass : t().hidePass);
      password.focus();
    });
    password.addEventListener("keyup", function (e) {
      var caps = e.getModifierState && e.getModifierState("CapsLock");
      $("capsHint").classList.toggle("show", !!caps);
    });
    password.addEventListener("blur", function () {
      $("capsHint").classList.remove("show");
    });

    var strengthBox = $("strengthBox");
    var strengthBars = strengthBox.querySelectorAll(".strength-bars span");
    var strengthLabel = $("strengthLabel");
    var STRENGTH_COLORS = ["#b5442c", "#c9a24b", "#7ba23f", "#145c3a"];
    function passwordScore(v) {
      var score = 0;
      if (v.length >= 6) score++;
      if (v.length >= 10) score++;
      if (/[a-z]/.test(v) && /[A-Z]/.test(v)) score++;
      if (/\d/.test(v) && /[^A-Za-z0-9]/.test(v)) score++;
      if (score === 0 && v.length > 0) score = 1;
      return Math.min(score, 4);
    }
    function updateStrength() {
      var v = password.value;
      if (!v) { strengthBox.classList.remove("show"); return; }
      var score = passwordScore(v);
      strengthBox.classList.add("show");
      strengthBars.forEach(function (bar, i) {
        var on = i < score;
        bar.classList.toggle("on", on);
        bar.style.background = on ? STRENGTH_COLORS[score - 1] : "";
      });
      strengthLabel.textContent = t().strength[score - 1];
      strengthLabel.style.color = STRENGTH_COLORS[score - 1];
    }
    password.addEventListener("input", function () {
      passField.classList.remove("invalid");
      updateStrength();
    });
    userId.addEventListener("input", function () { idField.classList.remove("invalid"); });

    $("rememberBtn").addEventListener("click", function () {
      var on = this.getAttribute("aria-checked") === "true";
      this.setAttribute("aria-checked", on ? "false" : "true");
    });

    /* ---------- Ripple effect ---------- */
    document.querySelectorAll(".login-btn, .apply-btn, .btn-solid, .quick-links button")
      .forEach(function (btn) {
        btn.addEventListener("pointerdown", function (e) {
          if (reducedMotion) return;
          var rect = btn.getBoundingClientRect();
          var size = Math.max(rect.width, rect.height) * 1.1;
          var ripple = document.createElement("span");
          ripple.className = "ripple";
          ripple.style.width = ripple.style.height = size + "px";
          ripple.style.left = (e.clientX - rect.left - size / 2) + "px";
          ripple.style.top = (e.clientY - rect.top - size / 2) + "px";
          btn.appendChild(ripple);
          var anim = ripple.animate(
            [{ transform: "scale(0)", opacity: 0.55 }, { transform: "scale(1.6)", opacity: 0 }],
            { duration: 620, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
          );
          anim.onfinish = function () { ripple.remove(); };
        });
      });

    /* ---------- Confetti burst (login success) ---------- */
    function confettiBurst(originEl) {
      if (reducedMotion) return;
      var layer = $("confettiLayer");
      var rect = originEl.getBoundingClientRect();
      var cx = rect.left + rect.width / 2;
      var cy = rect.top + rect.height / 2;
      var colors = ["#c9a24b", "#145c3a", "#b5442c", "#e8d9ae", "#1f6f8b"];
      for (var i = 0; i < 42; i++) {
        var piece = document.createElement("span");
        piece.className = "confetti-piece";
        piece.style.background = colors[i % colors.length];
        piece.style.left = cx + "px";
        piece.style.top = cy + "px";
        if (i % 3 === 0) piece.style.borderRadius = "50%";
        layer.appendChild(piece);
        var angle = Math.random() * Math.PI * 2;
        var dist = 90 + Math.random() * 190;
        var dx = Math.cos(angle) * dist;
        var dy = Math.sin(angle) * dist - 90;
        var rot = (Math.random() * 720 - 360) + "deg";
        var anim = piece.animate([
          { transform: "translate(-50%, -50%) rotate(0deg)", opacity: 1 },
          { transform: "translate(calc(-50% + " + dx + "px), calc(-50% + " + (dy + 170) + "px)) rotate(" + rot + ")", opacity: 0 }
        ], { duration: 1050 + Math.random() * 550, easing: "cubic-bezier(0.17, 0.67, 0.35, 1)" });
        (function (p) { anim.onfinish = function () { p.remove(); }; })(piece);
      }
    }

    /* ---------- Login submit (design preview) ---------- */
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      banner.classList.remove("show");
      var ok = true;

      if (!userId.value.trim()) {
        idError.textContent = t().idRequired;
        idField.classList.add("invalid");
        ok = false;
      }
      if (!password.value) {
        passError.textContent = t().passRequired;
        passField.classList.add("invalid");
        ok = false;
      } else if (password.value.length < 6) {
        passError.textContent = t().passShort;
        passField.classList.add("invalid");
        ok = false;
      }

      if (!ok) {
        form.classList.remove("shake");
        void form.offsetWidth;
        form.classList.add("shake");
        (idField.classList.contains("invalid") ? userId : password).focus();
        return;
      }

      loginBtn.disabled = true;
      loginBtn.classList.add("loading");
      loginBtnText.textContent = t().checking;

      setTimeout(function () {
        loginBtn.classList.remove("loading");
        loginBtn.classList.add("success");
        loginBtnText.textContent = t().loginSuccess;
        confettiBurst(loginBtn);
        banner.textContent = t().previewBanner;
        banner.classList.add("show");
        setTimeout(function () {
          loginBtn.disabled = false;
          loginBtn.classList.remove("success");
          loginBtnText.textContent = t().login;
        }, 1700);
      }, 950);
    });

    /* Preview-only links */
    document.querySelectorAll("[data-preview-link]").forEach(function (btn) {
      btn.addEventListener("click", function () { showToast(t().previewToast); });
    });
    $("applyBtn").addEventListener("click", function () { showToast(t().previewToast); });

    /* ---------- Forgot-password modal ---------- */
    var backdrop = $("modalBackdrop");
    var resetId = $("resetId");
    var lastFocus = null;

    function openModal() {
      lastFocus = document.activeElement;
      $("resetBanner").classList.remove("show");
      $("resetField").classList.remove("invalid");
      resetId.value = userId.value;
      backdrop.classList.add("open");
      setTimeout(function () { resetId.focus(); }, reducedMotion ? 0 : 120);
    }
    function closeModal() {
      backdrop.classList.remove("open");
      if (lastFocus) lastFocus.focus();
    }
    $("forgotBtn").addEventListener("click", openModal);
    $("modalCancel").addEventListener("click", closeModal);
    backdrop.addEventListener("click", function (e) {
      if (e.target === backdrop) closeModal();
    });
    document.addEventListener("keydown", function (e) {
      if (!backdrop.classList.contains("open")) return;
      if (e.key === "Escape") { closeModal(); return; }
      if (e.key === "Tab") {
        var focusable = backdrop.querySelectorAll("input, button");
        var first = focusable[0];
        var last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault(); last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault(); first.focus();
        }
      }
    });
    resetId.addEventListener("input", function () {
      $("resetField").classList.remove("invalid");
    });
    $("modalSend").addEventListener("click", function () {
      if (!resetId.value.trim()) {
        $("resetError").textContent = t().idRequired;
        $("resetField").classList.add("invalid");
        resetId.focus();
        return;
      }
      var rb = $("resetBanner");
      rb.textContent = t().resetPreview;
      rb.classList.add("show");
    });

    /* ---------- Scroll reveal + animated counters ---------- */
    var counters = Array.prototype.slice.call(document.querySelectorAll(".counter"));
    var countersDone = false;
    function animateCounter(el) {
      var target = Number(el.getAttribute("data-target")) || 0;
      if (reducedMotion) { el.textContent = formatNumber(target); return; }
      var start = null;
      var duration = 1700;
      function step(ts) {
        if (!start) start = ts;
        var p = Math.min((ts - start) / duration, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = formatNumber(target * eased);
        if (p < 1) requestAnimationFrame(step);
        else el.textContent = formatNumber(target);
      }
      requestAnimationFrame(step);
    }
    function refreshCounters() {
      if (!countersDone) return;
      counters.forEach(function (el) {
        el.textContent = formatNumber(Number(el.getAttribute("data-target")) || 0);
      });
    }
    if ("IntersectionObserver" in window) {
      var revealIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            revealIO.unobserve(entry.target);
          }
        });
      }, { threshold: 0.16, rootMargin: "0px 0px -6% 0px" });
      document.querySelectorAll(".io-reveal").forEach(function (el) { revealIO.observe(el); });

      var statsIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting && !countersDone) {
            countersDone = true;
            counters.forEach(animateCounter);
            statsIO.disconnect();
          }
        });
      }, { threshold: 0.35 });
      statsIO.observe($("statsSection"));
    } else {
      document.querySelectorAll(".io-reveal").forEach(function (el) { el.classList.add("in"); });
      countersDone = true;
      counters.forEach(animateCounter);
    }

    /* ---------- Parallax on visual + cursor glow on panel ---------- */
    var visual = $("visualPanel");
    var campusWrap = $("campusWrap");
    var finePointer = window.matchMedia("(pointer: fine)").matches;
    if (finePointer && !reducedMotion) {
      visual.addEventListener("mousemove", function (e) {
        var rect = visual.getBoundingClientRect();
        var x = (e.clientX - rect.left) / rect.width - 0.5;
        var y = (e.clientY - rect.top) / rect.height - 0.5;
        campusWrap.style.transform = "translate(" + (x * -16) + "px, " + (y * -12) + "px)";
      });
      visual.addEventListener("mouseleave", function () {
        campusWrap.style.transform = "";
      });

      var panel = $("formPanel");
      panel.addEventListener("mousemove", function (e) {
        var rect = panel.getBoundingClientRect();
        panel.style.setProperty("--mx", ((e.clientX - rect.left) / rect.width * 100) + "%");
        panel.style.setProperty("--my", ((e.clientY - rect.top) / rect.height * 100) + "%");
      });
    }

    /* ---------- Golden dust particles (canvas) ---------- */
    (function initParticles() {
      var canvas = $("particles");
      if (!canvas || reducedMotion) return;
      var ctx = canvas.getContext("2d");
      if (!ctx) return;
      var particles = [];
      var rafId = null;
      var running = false;
      var W = 0, H = 0;

      function resize() {
        var rect = visual.getBoundingClientRect();
        var dpr = Math.min(window.devicePixelRatio || 1, 2);
        W = rect.width; H = rect.height;
        canvas.width = Math.round(W * dpr);
        canvas.height = Math.round(H * dpr);
        canvas.style.width = W + "px";
        canvas.style.height = H + "px";
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      function spawn() {
        var count = Math.max(26, Math.min(64, Math.round(W / 16)));
        particles = [];
        for (var i = 0; i < count; i++) {
          particles.push({
            x: Math.random() * W,
            y: Math.random() * H,
            r: 0.8 + Math.random() * 2.2,
            speed: 0.14 + Math.random() * 0.42,
            drift: Math.random() * Math.PI * 2,
            driftSpeed: 0.004 + Math.random() * 0.01,
            alpha: 0.25 + Math.random() * 0.6,
            gold: Math.random() > 0.35
          });
        }
      }
      function frame() {
        if (!running) return;
        ctx.clearRect(0, 0, W, H);
        particles.forEach(function (p) {
          p.y -= p.speed;
          p.drift += p.driftSpeed;
          p.x += Math.sin(p.drift) * 0.35;
          if (p.y < -6) { p.y = H + 6; p.x = Math.random() * W; }
          if (p.x < -6) p.x = W + 6;
          if (p.x > W + 6) p.x = -6;
          var twinkle = 0.65 + 0.35 * Math.sin(p.drift * 3);
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = p.gold
            ? "rgba(232, 217, 174, " + (p.alpha * twinkle).toFixed(3) + ")"
            : "rgba(255, 255, 255, " + (p.alpha * 0.8 * twinkle).toFixed(3) + ")";
          ctx.shadowColor = "rgba(201, 162, 75, 0.8)";
          ctx.shadowBlur = 6;
          ctx.fill();
        });
        rafId = requestAnimationFrame(frame);
      }
      function start() {
        if (running || document.hidden) return;
        running = true;
        rafId = requestAnimationFrame(frame);
      }
      function stop() {
        running = false;
        if (rafId) cancelAnimationFrame(rafId);
      }
      resize();
      spawn();
      window.addEventListener("resize", function () { resize(); spawn(); });
      document.addEventListener("visibilitychange", function () {
        if (document.hidden) stop(); else start();
      });
      if ("IntersectionObserver" in window) {
        new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) start(); else stop();
          });
        }, { threshold: 0.05 }).observe(visual);
      } else {
        start();
      }
    })();

    /* ---------- Scroll cue + back to top ---------- */
    $("scrollCue").addEventListener("click", function () {
      $("statsSection").scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    });
    var toTopBtn = $("toTopBtn");
    var scrollTicking = false;
    window.addEventListener("scroll", function () {
      if (scrollTicking) return;
      scrollTicking = true;
      requestAnimationFrame(function () {
        toTopBtn.classList.toggle("show", window.scrollY > 560);
        scrollTicking = false;
      });
    }, { passive: true });
    toTopBtn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
    });

    applyRole();
    updateStrength();
  })();
});
