# 🍽️ Restaurant Management System - Documentație Completă

## 📋 Cuprins
1. [Prezentare Generală](#prezentare-generală)
2. [Arhitectura Aplicației](#arhitectura-aplicației)
3. [Sistemul de Autentificare](#sistemul-de-autentificare)
4. [Roluri și Permisiuni](#roluri-și-permisiuni)
5. [Module Funcționale](#module-funcționale)
6. [Optimizări Mobile](#optimizări-mobile)
7. [Tehnologii Utilizate](#tehnologii-utilizate)
8. [Structura Fișierelor](#structura-fișierelor)
9. [Ghid de Utilizare](#ghid-de-utilizare)
10. [Configurare și Instalare](#configurare-și-instalare)

---

## 🎯 Prezentare Generală

**Restaurant Management System** este o aplicație web modernă, responsivă, construită cu Next.js și TypeScript, destinată gestionării complete a unui restaurant. Aplicația oferă funcționalități avansate pentru managementul meselor, comenzilor, inventarului, pontajului, taskurilor și registrului de casă.

### ✨ Caracteristici Principale:
- **🔐 Sistem de autentificare** cu roluri diferențiate
- **📱 Design responsive** optimizat pentru mobile
- **🎨 Interfață modernă** cu Tailwind CSS și shadcn/ui
- **📊 Dashboard-uri personalizate** pe roluri
- **📸 Suport pentru imagini** în taskuri, inventar și tranzacții
- **📈 Grafice și statistici** avansate
- **🔄 Actualizări în timp real** pentru statusuri

---

## 🏗️ Arhitectura Aplicației

### **Frontend Framework:**
- **Next.js 13** cu App Router
- **React 18** cu hooks moderne
- **TypeScript** pentru type safety

### **Styling & UI:**
- **Tailwind CSS** pentru styling
- **shadcn/ui** pentru componente
- **Lucide React** pentru iconițe
- **Recharts** pentru grafice

### **State Management:**
- **React Context** pentru autentificare
- **Local State** cu useState/useEffect
- **LocalStorage** pentru persistența datelor

### **Structura Arhitecturală:**
```
├── app/                    # Next.js App Router
├── components/            # Componente reutilizabile
├── contexts/             # Context providers
├── lib/                  # Utilități și helpers
└── public/              # Assets statice
```

---

## 🔐 Sistemul de Autentificare

### **AuthContext Provider:**
Gestionează starea globală de autentificare și permisiuni.

```typescript
interface User {
  id: string;
  email: string;
  nume: string;
  rol: UserRole;
  permissions: UserPermissions;
  avatar?: string;
}
```

### **Funcționalități:**
- **Login/Logout** cu validare credențiale
- **Persistența sesiunii** în localStorage
- **Reconstruirea permisiunilor** la reload
- **Protecția rutelor** bazată pe roluri

### **Conturi Demo Disponibile:**
| Rol | Email | Parolă | Descriere |
|-----|-------|--------|-----------|
| Super Admin | superadmin@restaurant.com | superadmin123 | Acces complet |
| Manager | manager@restaurant.com | manager123 | Gestionare restaurant |
| Contabil | contabil@restaurant.com | contabil123 | Financiar |
| Angajat | angajat@restaurant.com | angajat123 | Operațiuni de bază |
| Chef | chef@restaurant.com | chef123 | Bucătărie |
| Ospătar | ospatar@restaurant.com | ospatar123 | Servire |

---

## 👥 Roluri și Permisiuni

### **🔱 Super Admin**
- **Acces complet** la toate funcționalitățile
- **Gestionare utilizatori** (CRUD)
- **Configurări avansate** sistem
- **Acces la toate modulele**

### **👑 Manager**
- **Dashboard managerial** cu statistici complete
- **Gestionare mese** și comenzi
- **Administrare angajați** și taskuri
- **Registru de casă** complet
- **Inventar** cu modificări
- **Pontaj** echipă

### **💰 Contabil**
- **Dashboard financiar** specializat
- **Registru de casă** complet
- **Pontaj** pentru calculul salariilor
- **Rapoarte financiare**
- **Fără acces** la operațiuni operaționale

### **👤 Angajat**
- **Dashboard personal** cu taskuri
- **Mese** și comenzi
- **Inventar** (doar vizualizare)
- **Pontaj personal**
- **Taskuri** asignate

### **👨‍🍳 Chef (Angajat Specializat)**
- **Acces limitat** la inventar și taskuri
- **Fără acces** la mese și pontaj
- **Focus** pe bucătărie

### **🍽️ Ospătar (Angajat Specializat)**
- **Acces complet** la mese și comenzi
- **Fără acces** la inventar
- **Focus** pe servire

---

## 🏢 Module Funcționale

### **🏠 Dashboard**
**Locație:** `/dashboard`

#### **Funcționalități:**
- **Statistici personalizate** pe rol
- **Activitate recentă** în timp real
- **Performanță echipă** (pentru manageri)
- **Indicatori KPI** relevanți

#### **Componente:**
- `StatsCard` - Carduri cu statistici
- `ActivityFeed` - Feed activitate recentă
- `PerformanceChart` - Grafice performanță

---

### **🍽️ Mese Restaurant**
**Locație:** `/mese`

#### **Funcționalități:**
- **Gestionare mese** (4 statusuri)
- **Adăugare mese noi** (doar manageri)
- **Rezervări** și ocupări
- **Tracking comenzi** active

#### **Statusuri Mese:**
- 🟢 **Liberă** - Disponibilă pentru ocupare
- 🔴 **Ocupată** - Cu clienți și comandă activă
- 🔵 **Rezervată** - Rezervare pentru oră specifică
- 🟠 **Curățenie** - În proces de curățare

#### **Acțiuni Disponibile:**
- **Ocupă/Rezervă** masă liberă
- **Vezi comandă** pentru mese ocupate
- **Eliberează** masă după plată
- **Confirmă** rezervare
- **Finalizează** curățenie

---

### **📋 Taskuri**
**Locație:** `/taskuri`

#### **Funcționalități:**
- **Creare taskuri** cu priorități
- **Asignare** la angajați
- **Tracking progres** (3 statusuri)
- **📸 Taskuri cu poză obligatorie**
- **Filtrare** după status

#### **Statusuri Taskuri:**
- 🔵 **Nou** - Abia creat, neînceput
- 🟠 **În progres** - În curs de execuție
- 🟢 **Finalizat** - Complet terminat

#### **Priorități:**
- 🟢 **Scăzută** - Poate aștepta
- 🟡 **Medie** - Prioritate normală
- 🔴 **Ridicată** - Urgent, prioritar

#### **Funcționalități Avansate:**
- **Poză obligatorie** pentru anumite taskuri
- **Upload direct** din telefon/cameră
- **Validare finalizare** cu poză
- **Istoric vizual** al taskurilor

---

### **📦 Inventar**
**Locație:** `/inventar`

#### **Funcționalități:**
- **Gestionare produse** complete
- **Categorii** organizate
- **Statusuri stoc** automate
- **📸 Imagini produse**
- **Arhivare** produse

#### **Categorii Produse:**
- 🥤 **Băuturi** - Sucuri, apă, alcool
- 🥬 **Legume** - Produse proaspete
- 🍞 **Panificație** - Pâine, produse de patiserie
- 🥛 **Lactate** - Lapte, brânză, iaurt
- 🥩 **Carne** - Produse din carne
- 📦 **Diverse** - Alte produse

#### **Statusuri Stoc:**
- 🟢 **Disponibil** - Stoc suficient (>10 unități)
- 🟠 **Stoc scăzut** - Atenție (1-10 unități)
- 🔴 **Epuizat** - Fără stoc (0 unități)

#### **Funcționalități Avansate:**
- **Upload imagini** pentru produse
- **URL sau fișier local** pentru imagini
- **Preview** în timp real
- **Arhivare** produse vechi
- **Filtrare** după categorie și status

---

### **⏰ Pontaj**
**Locație:** `/pontaj`

#### **Funcționalități:**
- **Înregistrare intrări/ieșiri**
- **Calculare ore lucrate** automată
- **Filtrare** după dată
- **Statistici** zilnice
- **Gestionare** pentru toți angajații

#### **Statusuri Pontaj:**
- 🟢 **Activ** - Angajat prezent, fără ieșire
- 🔵 **Finalizat** - Program complet cu ore calculate
- 🔴 **Absent** - Nu s-a prezentat

#### **Funcționalități:**
- **Marcare ieșire** automată cu ora curentă
- **Calculare ore** în timp real
- **Observații** pentru fiecare intrare
- **Rapoarte** zilnice și lunare

---

### **💰 Registru de Casă**
**Locație:** `/registru`

#### **Funcționalități Principale:**
- **Înregistrare tranzacții** (venituri/cheltuieli)
- **📸 Poze pentru tranzacții**
- **🍽️ Secțiune încasări mese** (controlată de admin)
- **📊 Grafice interactive** cu perioade selectabile
- **Statistici** financiare complete

#### **Tipuri Tranzacții:**
- 🟢 **Venituri** - Vânzări, tips, diverse
- 🔴 **Cheltuieli** - Aprovizionare, utilități, salarii

#### **Categorii Venituri:**
- 💰 **Vânzări** - Încasări din comenzi
- 🎁 **Tips** - Bacșișuri angajați
- 📦 **Diverse** - Alte venituri

#### **Categorii Cheltuieli:**
- 🛒 **Aprovizionare** - Cumpărături ingrediente
- ⚡ **Utilități** - Curent, gaz, apă
- 👥 **Salarii** - Plăți angajați
- 🔧 **Reparații** - Mentenanță echipamente
- 📦 **Diverse** - Alte cheltuieli

#### **Metode de Plată:**
- 💵 **Numerar** - Plăți cash
- 💳 **Card** - Plăți electronice
- 🏦 **Transfer** - Viramente bancare

#### **📊 Grafice și Analize:**
- **Perioade selectabile:** 7, 14, 30 zile
- **Grafic linie** - Evoluție în timp
- **Grafic bare** - Comparații directe
- **Statistici:** Total, medie, profit
- **Design responsive** pentru mobile

#### **🍽️ Încasări Mese (Secțiune Specială):**
- **Control admin** - Doar manageri pot activa
- **Înregistrare separată** pentru fiecare masă
- **Link cu comenzi** - Număr comandă asociat
- **Statistici separate** - Card dedicat
- **Integrare balanță** - Se adună la total

---

### **👥 Administrare Utilizatori**
**Locație:** `/admin`

#### **Funcționalități:**
- **CRUD utilizatori** complet
- **Gestionare roluri** și permisiuni
- **Permisiuni personalizate** pe utilizator
- **Activare/dezactivare** conturi
- **Statistici** utilizatori

#### **Acces:** Doar Super Admin

#### **Funcționalități Avansate:**
- **Editare permisiuni** granulare
- **Vizualizare parole** (toggle)
- **Protecție cont propriu** - Nu te poți șterge
- **Validări** email unic
- **Audit trail** modificări

---

## 📱 Optimizări Mobile

### **🎨 Design Responsive:**
- **Viewport optimizat** - Previne zoom nedorit
- **Safe area support** - Compatibilitate iPhone notch
- **Touch targets** - Minimum 44px pentru toate elementele
- **Font size** - Previne zoom automat iOS

### **🧭 Navigare:**
- **Bottom Navigation** - Acces rapid la toate modulele
- **Sticky header** - Header fix în partea de sus
- **Scroll optimization** - Smooth scrolling pe touch
- **Overflow handling** - Scroll containers pentru conținut lung

### **⚡ Performanță:**
- **Touch manipulation** - Optimizare pentru touch
- **Prevent zoom** - Input-uri care nu declanșează zoom
- **Lazy loading** - Încărcare optimizată imagini
- **Compression** - Imagini optimizate

### **🎛️ Interfață:**
- **Spacing adaptat** - p-3 pe mobile, p-4 pe desktop
- **Text responsive** - text-xs sm:text-sm
- **Grid columns** - Adaptate pentru ecrane mici
- **Dialog width** - w-[95vw] pentru mobile

### **📱 PWA Ready:**
- **Meta tags** pentru aplicație web progresivă
- **Theme color** - Culoare personalizată status bar
- **Apple Web App** - Optimizat pentru Safari iOS
- **Manifest** - Configurare PWA

---

## 🛠️ Tehnologii Utilizate

### **Frontend Core:**
- **Next.js 13.5.1** - React framework cu App Router
- **React 18.2.0** - Biblioteca UI
- **TypeScript 5.2.2** - Type safety

### **Styling & UI:**
- **Tailwind CSS 3.3.3** - Utility-first CSS
- **shadcn/ui** - Componente moderne
- **tailwindcss-animate** - Animații
- **class-variance-authority** - Variante componente

### **Componente UI:**
- **@radix-ui** - Componente primitive accesibile
- **lucide-react** - Iconițe moderne
- **recharts** - Grafice și charts
- **cmdk** - Command palette

### **Utilități:**
- **clsx** - Conditional classes
- **tailwind-merge** - Merge Tailwind classes
- **date-fns** - Manipulare date
- **react-hook-form** - Gestionare formulare

### **Development:**
- **ESLint** - Linting cod
- **PostCSS** - CSS processing
- **Autoprefixer** - CSS vendor prefixes

---

## 📁 Structura Fișierelor

```
restaurant-management/
├── 📁 app/                          # Next.js App Router
│   ├── 📄 globals.css              # Stiluri globale + mobile optimizations
│   ├── 📄 layout.tsx               # Layout principal cu AuthProvider
│   ├── 📄 page.tsx                 # Pagina principală (redirect)
│   ├── 📁 admin/                   # Administrare utilizatori
│   │   └── 📄 page.tsx            # CRUD utilizatori (Super Admin)
│   ├── 📁 comenzi/                 # Module comenzi (placeholder)
│   │   └── 📄 page.tsx            # Gestionare comenzi
│   ├── 📁 dashboard/               # Dashboard principal
│   │   └── 📄 page.tsx            # Statistici personalizate pe rol
│   ├── 📁 inventar/                # Gestionare inventar
│   │   └── 📄 page.tsx            # CRUD produse cu imagini
│   ├── 📁 login/                   # Autentificare
│   │   └── 📄 page.tsx            # Formular login cu conturi demo
│   ├── 📁 mese/                    # Gestionare mese
│   │   └── 📄 page.tsx            # Statusuri mese și operațiuni
│   ├── 📁 pontaj/                  # Pontaj angajați
│   │   └── 📄 page.tsx            # Intrări/ieșiri cu calculare ore
│   ├── 📁 registru/                # Registru de casă
│   │   └── 📄 page.tsx            # Tranzacții + grafice + încasări mese
│   └── 📁 taskuri/                 # Gestionare taskuri
│       └── 📄 page.tsx            # Taskuri cu poze obligatorii
├── 📁 components/                   # Componente reutilizabile
│   ├── 📁 layout/                  # Componente layout
│   │   ├── 📄 BottomNavigation.tsx # Navigare mobilă cu permisiuni
│   │   └── 📄 Header.tsx          # Header responsive cu user info
│   └── 📁 ui/                      # Componente UI (shadcn/ui)
│       ├── 📄 badge.tsx           # Badge component
│       ├── 📄 button.tsx          # Button variants
│       ├── 📄 card.tsx            # Card layouts
│       ├── 📄 dialog.tsx          # Modal dialogs
│       ├── 📄 input.tsx           # Form inputs
│       ├── 📄 label.tsx           # Form labels
│       ├── 📄 select.tsx          # Select dropdowns
│       ├── 📄 stats-card.tsx      # Statistici dashboard
│       └── 📄 switch.tsx          # Toggle switches
├── 📁 contexts/                     # React Context
│   └── 📄 AuthContext.tsx         # Autentificare + permisiuni
├── 📁 lib/                         # Utilități
│   └── 📄 utils.ts                # Helper functions (cn)
├── 📄 components.json              # Configurare shadcn/ui
├── 📄 next.config.js              # Configurare Next.js
├── 📄 package.json                # Dependencies
├── 📄 postcss.config.js           # PostCSS config
├── 📄 tailwind.config.ts          # Tailwind configuration
└── 📄 tsconfig.json               # TypeScript config
```

---

## 📖 Ghid de Utilizare

### **🚀 Primul Pas - Autentificare:**
1. **Accesează** aplicația la `http://localhost:3000`
2. **Selectează** un cont demo din lista disponibilă
3. **Introdu** credențialele (email și parolă)
4. **Click** pe "Conectare"

### **🏠 Dashboard:**
- **Vizualizează** statisticile relevante pentru rolul tău
- **Monitorizează** activitatea recentă
- **Accesează** rapid modulele prin bottom navigation

### **🍽️ Gestionare Mese:**
1. **Vizualizează** statusul tuturor meselor
2. **Ocupă** o masă liberă pentru clienți noi
3. **Rezervă** o masă pentru o oră specifică
4. **Eliberează** masa după plată
5. **Adaugă** mese noi (doar manageri)

### **📋 Taskuri:**
1. **Creează** taskuri noi cu priorități (manageri)
2. **Asignează** la angajați specifici
3. **Marchează** ca "În progres" când începi
4. **Finalizează** cu sau fără poză (după cerințe)
5. **Filtrează** după status pentru organizare

### **📦 Inventar:**
1. **Adaugă** produse noi cu detalii complete
2. **Încarcă** imagini pentru vizualizare
3. **Monitorizează** statusurile de stoc
4. **Arhivează** produse vechi
5. **Filtrează** după categorii

### **⏰ Pontaj:**
1. **Înregistrează** intrarea la începutul programului
2. **Marchează** ieșirea la sfârșitul zilei
3. **Vizualizează** orele lucrate calculate automat
4. **Adaugă** observații dacă e necesar

### **💰 Registru de Casă:**
1. **Înregistrează** toate tranzacțiile zilnice
2. **Adaugă** poze pentru documentare
3. **Activează** secțiunea încasări mese (admin)
4. **Analizează** graficele pentru perioade diferite
5. **Monitorizează** balanța zilnică

### **👥 Administrare (Super Admin):**
1. **Creează** utilizatori noi
2. **Editează** permisiuni personalizate
3. **Activează/dezactivează** conturi
4. **Monitorizează** statisticile utilizatorilor

---

## ⚙️ Configurare și Instalare

### **📋 Cerințe Sistem:**
- **Node.js** 18.0+ 
- **npm** sau **yarn**
- **Browser modern** cu suport ES6+

### **🚀 Instalare:**

```bash
# 1. Clonează repository-ul
git clone [repository-url]
cd restaurant-management

# 2. Instalează dependențele
npm install

# 3. Pornește serverul de development
npm run dev

# 4. Accesează aplicația
# Browser: http://localhost:3000
```

### **🔧 Configurări Disponibile:**

#### **next.config.js:**
```javascript
const nextConfig = {
  output: 'export',           // Static export
  eslint: {
    ignoreDuringBuilds: true, // Skip ESLint în build
  },
  images: { 
    unoptimized: true         // Imagini neoptimizate pentru export
  },
};
```

#### **tailwind.config.ts:**
- **Dark mode** support
- **Custom colors** și **animations**
- **Responsive breakpoints**
- **Custom utilities** pentru mobile

### **📱 Configurare PWA (Opțional):**
Pentru a transforma aplicația într-o PWA completă:

1. **Adaugă** `next-pwa` package
2. **Configurează** `manifest.json`
3. **Adaugă** service worker
4. **Testează** pe dispozitive mobile

### **🔒 Securitate:**
- **Validare** input-uri pe frontend
- **Sanitizare** date utilizator
- **Protecție** rute bazată pe roluri
- **Gestionare** sigură a imaginilor

### **📊 Monitorizare:**
- **Console logs** pentru debugging
- **Error boundaries** pentru erori React
- **Performance monitoring** cu Web Vitals
- **User analytics** (opțional)

---

## 🎯 Concluzie

**Restaurant Management System** este o aplicație completă, modernă și scalabilă, perfect adaptată nevoilor unui restaurant modern. Cu funcționalități avansate, design responsive și o arhitectură robustă, aplicația oferă o soluție completă pentru gestionarea eficientă a tuturor aspectelor operaționale ale unui restaurant.

### **🌟 Puncte Forte:**
- ✅ **Interfață intuitivă** și modernă
- ✅ **Optimizare mobilă** completă
- ✅ **Sistem de permisiuni** granular
- ✅ **Funcționalități avansate** (poze, grafice)
- ✅ **Arhitectură scalabilă** și mentenabilă
- ✅ **Documentație completă** și detaliată

### **🚀 Viitor:**
Aplicația poate fi extinsă cu:
- **Backend real** cu bază de date
- **Notificări push** în timp real
- **Integrări** cu sisteme POS
- **Rapoarte** avansate PDF
- **Multi-restaurant** support
- **API** pentru aplicații mobile native

---

**Dezvoltat cu ❤️ pentru industria HoReCa**