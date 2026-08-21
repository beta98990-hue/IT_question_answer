# 🚀 DevQuiz — Professional Programming Test Platform

> Online dasturlash bilimini tekshiruvchi zamonaviy, production-ready platforma

---

## ✅ Final Checklist

| Feature | Status |
|---------|--------|
| Frontend button ishlaydi | ✅ |
| Backend button ishlaydi | ✅ |
| Barcha 31 texnologiya ko'rinadi | ✅ |
| Har bir texnologiyada 50 ta savol | ✅ |
| Har bir savolda 4 ta variant | ✅ |
| Javoblar to'g'ri hisoblanadi | ✅ |
| Progress bar ishlaydi | ✅ |
| 0–14 → "80% dan kam" | ✅ |
| 15–29 → "Qoniqarli" | ✅ |
| 30–49 → "Yaxshi" | ✅ |
| 50 → "A'lo" + Confetti | ✅ |
| Dark/Light mode | ✅ |
| localStorage theme saqlash | ✅ |
| Mobile versiya responsive | ✅ |
| Keyboard navigation (A/B/C/D) | ✅ |
| Exit confirmation modal | ✅ |
| Finish confirmation modal | ✅ |
| Timer (stopwatch) | ✅ |
| Score circle animation | ✅ |
| Error handling | ✅ |
| Backend API (Node.js + Express) | ✅ |
| MongoDB model | ✅ |
| File-based fallback | ✅ |
| SEO meta tags | ✅ |

---

## 📁 Loyiha Strukturasi

```
quiz/
├── index.html           # Asosiy HTML (SPA)
├── style.css            # To'liq design system (2000+ satr)
├── app.js               # Application logic
├── questions-data.js    # 31 × 50 = 1550 savol (embedded)
│
└── backend/
    ├── server.js        # Express server
    ├── package.json     # Dependencies
    ├── .env.example     # Environment variables
    ├── config/
    │   └── db.js        # MongoDB connection
    ├── controllers/
    │   ├── technologyController.js
    │   └── quizController.js
    ├── models/
    │   ├── Technology.js
    │   └── QuizResult.js
    ├── routes/
    │   └── api.js
    ├── middleware/
    │   ├── errorHandler.js
    │   └── validateRequest.js
    └── data/
        ├── technologies.json
        └── questions/
            ├── html.json       (50 savol)
            ├── css.json        (50 savol)
            ├── javascript.json (50 savol)
            ├── sass.json       (50 savol)
            ├── scss.json       (50 savol)
            ├── less.json       (50 savol)
            ├── react.json      (50 savol)
            ├── vue.json        (50 savol)
            ├── angular.json    (50 savol)
            ├── tailwind.json   (50 savol)
            ├── bootstrap.json  (50 savol)
            ├── python.json     (50 savol)
            ├── java.json       (50 savol)
            ├── php.json        (50 savol)
            ├── nodejs.json     (50 savol)
            ├── go.json         (50 savol)
            ├── csharp.json     (50 savol)
            ├── ruby.json       (50 savol)
            ├── rust.json       (50 savol)
            ├── cpp.json        (50 savol)
            ├── c.json          (50 savol)
            ├── kotlin.json     (50 savol)
            ├── swift.json      (50 savol)
            ├── scala.json      (50 savol)
            ├── perl.json       (50 savol)
            ├── r.json          (50 savol)
            ├── haskell.json    (50 savol)
            ├── elixir.json     (50 savol)
            ├── erlang.json     (50 savol)
            ├── clojure.json    (50 savol)
            └── dart.json       (50 savol)
```

---

## 🌐 Ishga Tushirish

### 1. Sodda usul — Brauzerda to'g'ridan-to'g'ri ochish

```
C:\Users\Acer\OneDrive\Desktop\quiz\index.html
```

Faylni brauzerda oching — barcha savollar `questions-data.js` ichida embedded.

### 2. Backend server bilan (Node.js o'rnatilgan bo'lsa)

```bash
# Node.js ni o'rnating: https://nodejs.org

cd backend
npm install
npm run dev
```

Server ishga tushgandan keyin: **http://localhost:5000**

### 3. MongoDB bilan (ixtiyoriy)

```bash
# backend/.env faylini yarating:
MONGODB_URI=mongodb://localhost:27017/devquiz
PORT=5000
NODE_ENV=development
```

---

## 🛠 API Endpoints

| Method | Endpoint | Tavsif |
|--------|----------|--------|
| GET | `/api/technologies` | Barcha texnologiyalar |
| GET | `/api/technologies?category=frontend` | Frontend texnologiyalar |
| GET | `/api/questions/:technology` | Texnologiya savollari |
| POST | `/api/submit` | Natijani yuborish |
| GET | `/api/results` | Natijalar ro'yxati |
| GET | `/health` | Server holati |

---

## 🎮 Keyboard Shortcuts

| Tugma | Amal |
|-------|------|
| `A` / `1` | Birinchi variant |
| `B` / `2` | Ikkinchi variant |
| `C` / `3` | Uchinchi variant |
| `D` / `4` | To'rtinchi variant |
| `→` / `↓` | Keyingi savol |
| `←` / `↑` | Oldingi savol |
| `Ctrl+Enter` | Testni yakunlash |
| `Esc` | Modalni yopish |

---

## 📊 Savol Statistikasi

| Daraja | Soni | % |
|--------|------|---|
| 🟢 Easy | 15 | 30% |
| 🟡 Medium | 20 | 40% |
| 🔴 Hard | 15 | 30% |
| **Jami** | **50** | **100%** |

---

## 🏆 Natija Tizimi

| Ball | Foiz | Baho |
|------|------|------|
| 0–14 | 0–28% | 80% dan kam |
| 15–29 | 30–58% | Qoniqarli |
| 30–49 | 60–98% | Yaxshi |
| 50 | 100% | A'lo 🏆 + Confetti |

---

*DevQuiz — Professional Programming Assessment Platform*
