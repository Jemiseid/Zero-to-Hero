# ከዜሮ እስከ ሄሮ (Zero to Hero) የድረ-ገጽና የአፕሊኬሽን ግንባታ መመሪያ

ይህ መመሪያ ምንም የቅድመ-ዕውቀት ሳያስፈልግ ከዜሮ ጀምሮ ዘመናዊ፣ ከመስመር ውጭ የሚሰራ (Offline-First) እና በደመና የሚመሳሰል (Cloud-Synced) **Static / Build-less PWA** (Progressive Web App) ለመገንባት፣ ለመቆጣጠር እና ወደ ኢንተርኔት ለማተም የሚያገለግል ሙሉ መመሪያ ነው።

የምንጠቀመው መሠረታዊ የስራ ፍሰት (Core Stack):
**Arena AI → GitHub (Source Control & GitHub Actions) → Vercel (Static Hosting) → Firebase (Auth & Firestore) → Offline-First PWA**

---

## 1. Arena AI (AI Coding Workspace)

**Arena AI** ኮድ የሚጻፍበት፣ ፋይሎች የሚስተካከሉበት እና የ GitHub ማጠራቀሚያዎ በቀጥታ የሚተሳሰርበት የአርቴፊሻል ኢንተለጀንስ የስራ ቦታ (AI Coding Workspace) ነው።

### ደረጃ-በ-ደረጃ ማብራሪያ

1. **አዲስ ሲሽን መጀመር (New Session / Workspace)**
   - ወደ Arena AI በመግባት **አዲስ ሲሽን (New Session)** ይፍጠሩ።
   - የመስራት ፍላጎት ያለዎትን የ GitHub ማጠራቀሚያ (Repository) ይምረጡ።
   - **የስራ ቦታ (Workspace)** ሲከፈት፣ ሁሉም የፕሮጀክቱ ፋይሎች በቀጥታ ለ AI ወኪሉ (Agent) ተደራሽ ይሆናሉ።

2. **የቅርንጫፍና የማጠራቀሚያ ትስስር (Repository & Branch Binding)**
   - Arena AI በራሱ በተለየ የስራ ቅርንጫፍ (Working Branch) ላይ እንዲሰራ ያድርጉ (ለምሳሌ፦ `arena/xxxx-project-name`)።
   - **የቅርንጫፍ መቀየሪያ (Branch Selector)** ላይ የትኛው ቅርንጫፍ ንቁ (Active) እንደሆነ ሁልጊዜ ያረጋግጡ።
   - ዋናው ቅርንጫፍ (`main`) በቀጥታ እንዳይበላሽ ሁልጊዜ ለውጦችን በስራ ቅርንጫፉ (Feature/Arena Branch) ላይ ያድርጉ፤ ከዚያም በ GitHub በኩል ወደ `main` ያዋህዱ (Merge)።

3. **የፕሮምፕት ዲሲፕሊን (Prompting Discipline)**
   - ግልጽ እና ተጨባጭ ትዕዛዝ (Prompt) ይስጡ።
   - ምን እንደሚሰራ፣ የትኛው ፋይል እንደሚነካ እና ምን መነካት እንደሌለበት በግልጽ ይጥቀሱ።
   - **ምሳሌ ጥሩ ፕሮምፕት፦**
     > "በ `index.html` ውስጥ የጨለማ ሞድ (Dark Mode) ማብሪያና ማጥፊያ ጨምር። የ `firebaseConfig` ቅንብርን አትንካ። ስራውን ከጨረስክ በኋላ የ HTML/JS ስህተት አለመኖሩን አረጋግጥ።"
   - ትልልቅ ስራዎችን በትንንሽ ደረጃዎች ከፋፍለው ይጠይቁ (Incremental Changes)።

4. **ማረጋገጫዎች እና ፈተናዎች (Validation & Smoke Tests)**
   - ለውጥ ከተደረገ በኋላ AI ወኪሉ **የመጀመሪያ ደረጃ ፍተሻ (Smoke Test)** እንዲያደርግ ይጠይቁ።
   - የ JavaScript አገባብ ስህተት (Syntax Error)፣ የጠፉ ፋይሎች (Missing Files) ወይም የማያያዣ ስህተቶች (Broken Paths) አለመኖራቸውን በኮድ ፍተሻ ያረጋግጡ።
   - **የቀጥታ ቅድመ-እይታ (Live Preview)** ካለ በአሳሽ (Browser) ውስጥ ከፍተው ዋና ዋና ቁልፎችን ይሞክሩ።

### የተግባር ቼክሊስት (Arena AI)
- [ ] አዲስ ሲሽን (New Session) ተከፍቶ ትክክለኛው GitHub ማጠራቀሚያ (Repository) ተመርጧል።
- [ ] የስራ ቅርንጫፍ (Working Branch) ከ `main` መለየቱ ተረጋግጧል።
- [ ] ትዕዛዞች (Prompts) ግልጽ፣ አጭር እና ገደቦችን (Constraints) የያዙ ናቸው።
- [ ] ለውጦች ከተደረጉ በኋላ **የመጀመሪያ ደረጃ ፍተሻ (Smoke Test)** ተካሂዷል።

### የተለመዱ ስህተቶች እና መፍትሄዎች (Arena AI)
- **ስህተት፦** AI ወኪሉ ያልተፈለጉ ፋይሎችን መቀየር።
  - **መፍትሄ፦** በፕሮምፕትዎ ውስጥ *"ይህንን ፋይል ብቻ አስተካክል፤ ሌሎችን አትንካ"* (Only modify X, do not touch others) ብለው በግልጽ ይጻፉ።
- **ስህተት፦** ለውጦች በትክክለኛው ቅርንጫፍ ላይ አለመቀመጥ።
  - **መፍትሄ፦** ከመጀመርዎ በፊት `git branch` ወይም የቅርንጫፍ መቀየሪያውን (Branch Selector) ያረጋግጡ።

---

## 2. GitHub (Source Control & Automation)

**GitHub** የፕሮጀክቱ ኮድ በደህንነት የሚቀመጥበት፣ ታሪኩ የሚመዘገብበት እና አውቶማቲክ ስራዎች የሚከናወኑበት መድረክ ነው።

### ደረጃ-በ-ደረጃ ማብራሪያ

1. **ማጠራቀሚያ መፍጠር (Create Repository)**
   - ወደ GitHub ገብተው **New repository** የሚለውን ይጫኑ።
   - የፕሮጀክቱን ስም (Repository Name) ያስገቡ (ለምሳሌ፦ `my-study-pwa`)።
   - እንደ ምርጫዎ **Public** ወይም **Private** ይምረጡና **Create repository** ይበሉ።

2. **ቅርንጫፎች (Branches)**
   - **`main` Branch:** ሁልጊዜ በኢንተርኔት ላይ የሚሰራው እና የተረጋገጠው ንጹህ ኮድ የሚቀመጥበት ቅርንጫፍ ነው።
   - **Feature / Working Branch:** አዳዲስ ባህሪያት እና ማስተካከያዎች የሚሞከሩበት ቅርንጫፍ ነው።

3. **የለውጥ ጥያቄዎች (Pull Requests - PR)**
   - በስራ ቅርንጫፍዎ ላይ የሰሩትን ለውጥ ወደ GitHub ከላኩ (Push) በኋላ በ **Pull requests** ትር ውስጥ **New pull request** ይጫኑ።
   - `base: main` እና `compare: የስራ-ቅርንጫፍዎ` መሆኑን ያረጋግጡ።
   - የተቀየሩትን መስመሮች (Files changed) በጥንቃቄ ይገምግሙ።

4. **ውህደት (Merge)**
   - ሁሉም ነገር ትክክል መሆኑን ካረጋገጡ እና አውቶማቲክ ፍተሻዎች (Checks) ካለፉ በኋላ **Merge pull request** የሚለውን ይጫኑ።
   - ውህደቱ (Merge) እንደተጠናቀቀ **Vercel** አዲሱን ኮድ በራሱ ወደ ኢንተርኔት ያትማል።

5. **የስራ ፍሰቶች (GitHub Actions Workflows)**
   - በማጠራቀሚያዎ ውስጥ `.github/workflows/ci.yml` የሚል ፋይል በመፍጠር ኮድዎ ሲጫን ወይም PR ሲከፈት አውቶማቲክ ፍተሻ እንዲደረግ ማድረግ ይችላሉ።
   - ለ **Static / Build-less PWA** ምንም build ባያስፈልግም፣ የ JavaScript አገባብ ስህተት (Syntax Check)፣ የ `index.html` እና `manifest.json` መኖር፣ እንዲሁም የ JSON ፋይሎች ትክክለኛነት (JSON Validation) እንዲፈተሽ ማድረግ በጣም ጠቃሚ ነው።

### የተግባር ቼክሊስት (GitHub)
- [ ] የ GitHub ማጠራቀሚያ (Repository) ተፈጥሯል።
- [ ] የ `main` ቅርንጫፍ ለቀጥታ ህትመት (Production) ተመድቧል።
- [ ] ለውጦች በ **Pull Request (PR)** በኩል ተገምግመዋል።
- [ ] የ **GitHub Actions** ፍተሻዎች (Checks) አረንጓዴ (Passed) ሆነዋል።
- [ ] PR ወደ `main` ተዋህዷል (Merged)።

### የተለመዱ ስህተቶች እና መፍትሄዎች (GitHub)
- **ስህተት፦** የውህደት ግጭት (Merge Conflict)።
  - **መፍትሄ፦** `main` ላይ ያለውን አዲስ ኮድ ወደ ስራ ቅርንጫፍዎ ያምጡ (Pull/Rebase)፣ የተጋጩትን መስመሮች አስተካክለው እንደገና Push ያድርጉ።
- **ስህተት፦** **GitHub Actions** ቀይ (Failed) መሆን።
  - **መፍትሄ፦** **Actions** ትር ውስጥ ገብተው የስህተት መልዕክቱን (Logs) ያንብቡ (ብዙውን ጊዜ በ JSON ወይም JS ፋይል ውስጥ የነጥብ/ኮማ ስህተት ነው)።

---

## 3. Vercel (Static & Build-less Hosting)

**Vercel** የ **Static / Build-less PWA** ድረ-ገጾችን በፍጥነት እና በነጻ ወደ ኢንተርኔት ለማተም የሚያገለግል መድረክ ነው።

### ደረጃ-በ-ደረጃ ማብራሪያ

1. **ከ GitHub ጋር ማገናኘት (Import Git Repository)**
   - ወደ Vercel ዳሽቦርድ በመግባት **Add New... → Project** ይጫኑ።
   - **Import Git Repository** ውስጥ የ GitHub ማጠራቀሚያዎን ይፈልጉና **Import** ይበሉ።

2. **የፕሮጀክት ቅንብሮች (Configure Project - Build-less Setup)**
   - ምክንያቱም ፕሮጀክቱ **Build-less / Static** ስለሆነ፦
     - **Framework Preset:** `Other` ይምረጡ።
     - **Build Command:** ባዶ ይተዉት (ወይም አያስፈልግም)።
     - **Output Directory:** `.` (Root) ይተዉት።
   - ከዚያም **Deploy** የሚለውን ይጫኑ።

3. **የቀጥታ ህትመት (Production Deployment)**
   - Vercel በሰከንዶች ውስጥ ድረ-ገጽዎን ያትማል።
   - ከዚህ በኋላ በ GitHub ላይ ወደ `main` ቅርንጫፍ የሚደረግ ማንኛውም **Merge** በራሱ **Production Deployment** ያስነሳል።
   - ለ **Pull Request** ቅርንጫፎች ደግሞ Vercel በራሱ **Preview Deployment** ሊንክ ይሰጥዎታል።

4. **የድረ-ገጽ አድራሻ (Default / Custom Domain)**
   - Vercel በነባሪነት እንደ `https://your-project.vercel.app` ያለ ነጻ እና HTTPS ያለው አድራሻ (Default Domain) ይሰጥዎታል።
   - የራስዎ ዶሜይን ካለዎት **Project Settings → Domains** ውስጥ ገብተው **Custom Domain** ማከል ይችላሉ።

5. **የ Build-less Static ገደቦች (No Server Env Injection into Static HTML)**
   - በ **Build-less Static HTML** ውስጥ (ያለ build tool እንደ Vite/Webpack) የ Vercel **Environment Variables** በቀጥታ `index.html` ውስጥ **አይገቡም (No Server Env Injection)**።
   - ስለዚህ እንደ **Firebase Web Config** ያሉ ለአሳሽ (Client-side) የሚሆኑ ቁልፎች በቀጥታ በ `index.html` ውስጥ በ `window.__FIREBASE_CONFIG__` መቀመጥ አለባቸው (እነዚህ ቁልፎች ለህዝብ እንዲታዩ የተሰሩ ናቸው፤ ደህንነታቸው የሚጠበቀው በ **Firestore Security Rules** ነው)።

### የተግባር ቼክሊስት (Vercel)
- [ ] GitHub ማጠራቀሚያው ወደ Vercel ገብቷል (Imported)።
- [ ] **Framework Preset** `Other` ተብሎ **Build Command** ባዶ ተትቷል።
- [ ] የ **Production Deployment** ስኬታማ (Ready) ሆኗል።
- [ ] የድረ-ገጹ አድራሻ (`.vercel.app` ወይም Custom Domain) በ HTTPS ይከፈታል።
- [ ] የአሳሽ ቁልፎች (Client Config) በ `index.html` ውስጥ መኖራቸው ተረጋግጧል።

### የተለመዱ ስህተቶች እና መፍትሄዎች (Vercel)
- **ስህተት፦** `404: NOT_FOUND` ገጹ ሲከፈት።
  - **መፍትሄ፦** `index.html` በማጠራቀሚያው ዋና ማውጫ (Root Directory) ውስጥ መኖሩን እና **Output Directory** ትክክል መሆኑን ያረጋግጡ።
- **ስህተት፦** አዲስ ለውጥ ካደረጉ በኋላ ድረ-ገጹ አለመቀየሩ።
  - **መፍትሄ፦** Vercel ዳሽቦርድ ላይ **Deployments** ገብተው የመጨረሻው **Build/Deploy** መሳካቱን ያረጋግጡ፤ ከዚያም በአሳሹ ላይ **Hard Refresh** (`Ctrl + Shift + R`) ያድርጉ።

---

## 4. Firebase (Auth & Firestore Cloud Sync)

**Firebase** ለ **Static PWA** አፕሊኬሽኖች የመግቢያ (Authentication) እና የደመና ዳታቤዝ (Firestore Cloud Sync) አገልግሎትን ያለ ሰርቨር (Serverless) የሚሰጥ መድረክ ነው።

### ደረጃ-በ-ደረጃ ማብራሪያ

1. **ፕሮጀክት መፍጠር (Create Project)**
   - ወደ [Firebase Console](https://console.firebase.google.com) ይግቡ።
   - **Add project** ይጫኑ፣ የፕሮጀክቱን ስም ያስገቡ እና ፕሮጀክቱን ይፍጠሩ።

2. **መግቢያን ማንቃት (Authentication - Email/Password)**
   - በግራ ሜኑ ውስጥ **Build → Authentication** ይምረጡና **Get started** ይበሉ።
   - በ **Sign-in method** ትር ውስጥ **Email/Password** የሚለውን ይምረጡ፣ **Enable** አድርገው **Save** ይጫኑ።

3. **ዳታቤዝ መፍጠር (Firestore Database)**
   - በግራ ሜኑ ውስጥ **Build → Firestore Database** ይምረጡና **Create database** ይበሉ።
   - ለጀማሪ በ **Production mode** መጀመር ይመከራል (ደህንነቱን ለመጠበቅ)።
   - ለአካባቢዎ ቅርብ የሆነ የዳታቤዝ ቦታ (Location) ይምረጡ።

4. **የደህንነት ሕግጋት (Firestore Security Rules)**
   - **Build → Firestore Database → Rules** ውስጥ ይግቡ።
   - እያንዳንዱ ተጠቃሚ የራሱን ውሂብ ብቻ እንዲያነብና እንዲጽፍ የሚያደርግ ሕግ ያስቀምጡ። ምሳሌ፦
   ```javascript
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /users/{userId}/{document=**} {
         allow read, write: if request.auth != null && request.auth.uid == userId;
       }
     }
   }
   ```
   - ሕጉን ካስገቡ በኋላ **Publish** የሚለውን ይጫኑ።

5. **የድረ-ገጽ ቁልፎችን ማግኘት (Web App Config - `firebaseConfig`)**
   - **Project Settings (⚙️) → General** ውስጥ ወደ ታች ይውረዱ።
   - በ **Your apps** ስር የ **Web (`</>`)** አዶውን ይጫኑ።
   - የአፕሊኬሽኑን ቅጽል ስም (App nickname) አስገብተው **Register app** ይበሉ።
   - Firebase የሚሰጥዎትን `firebaseConfig` ነገር (Object) ይቅዱ (Copy)።

6. **በ `index.html` ውስጥ በ `window.__FIREBASE_CONFIG__` ማገናኘት**
   - በ `index.html` ውስጥ ከዋናው የ JavaScript ኮድ በፊት እንደሚከተለው ያስቀምጡ፦
   ```html
   <script>
     window.__FIREBASE_CONFIG__ = {
       apiKey: "YOUR_API_KEY",
       authDomain: "YOUR_PROJECT.firebaseapp.com",
       projectId: "YOUR_PROJECT_ID",
       storageBucket: "YOUR_PROJECT.firebasestorage.app",
       messagingSenderId: "YOUR_SENDER_ID",
       appId: "YOUR_APP_ID"
     };
   </script>
   ```
   - እንዲሁም በ Firebase Console ውስጥ **Authentication → Settings → Authorized domains** ስር የ Vercel ዶሜይንዎ (`your-project.vercel.app`) መኖሩን ያረጋግጡ።

### የተግባር ቼክሊስት (Firebase)
- [ ] የ Firebase ፕሮጀክት ተፈጥሯል።
- [ ] **Authentication (Email/Password)** ነቅቷል (Enabled)።
- [ ] **Firestore Database** ተፈጥሯል።
- [ ] የ **Firestore Security Rules** እያንዳንዱ ተጠቃሚ የራሱን ውሂብ ብቻ እንዲያገኝ ተቀናብሮ **Publish** ተደርጓል።
- [ ] `window.__FIREBASE_CONFIG__` በ `index.html` ውስጥ በትክክል ተገናኝቷል።
- [ ] የ Vercel ዶሜይን በ **Authorized domains** ውስጥ ታክሏል።

### የተለመዱ ስህተቶች እና መፍትሄዎች (Firebase)
- **ስህተት፦** `FirebaseError: Missing or insufficient permissions`
  - **መፍትሄ፦** ተጠቃሚው በትክክል መግባቱን (Signed in) እና **Firestore Security Rules** ትክክለኛውን path (`users/{userId}`) መፍቀዱን ያረጋግጡ።
- **ስህተት፦** `auth/unauthorized-domain`
  - **መፍትሄ፦** **Authentication → Settings → Authorized domains** ውስጥ የ Vercel ድረ-ገጽ አድራሻዎን ያክሉ።

---

## 5. Supabase (ውሳኔና መቼ እንደሚያስፈልግ)

**Supabase** ጠንካራ የ **PostgreSQL** ዳታቤዝ፣ **SQL** እና **Backend API** የሚሰጥ መድረክ ነው። ሆኖም ለሁሉም ፕሮጀክቶች በአንድ ጊዜ አያስፈልግም።

### ለምን በአሁኑ የጥናት PWAዎች አያስፈልግም?
- የአሁኑ የጥናት እና የግል ምርታማነት **Offline-First PWA** ፍላጎቶች ቀላል ናቸው፦ ተጠቃሚ መግቢያ (Auth) እና የግል ውሂብ ማመሳሰል (Cloud Sync)።
- እነዚህን ፍላጎቶች **Firebase (Auth + Firestore)** በቀጥታ ከ **Static HTML** ጋር ያለምንም ተጨማሪ ሰርቨር እና ውስብስብ ቅንብር በብቃት ያሟላል።
- ሁለት የዳታቤዝ ስርዓቶችን (Firebase እና Supabase) አብሮ መጠቀም ኮዱን ያከብደዋል፣ የስህተት እድልን ይጨምራል እንዲሁም ጥገናን (Maintenance) አስቸጋሪ ያደርጋል።

### ከ Firebase ጋር ያለው ዋና ልዩነት
| ባህሪ | Firebase (Firestore) | Supabase (PostgreSQL) |
|---|---|---|
| **የዳታቤዝ አይነት** | NoSQL (Document / JSON-like) | SQL (Relational Tables) |
| **Offline-First ድጋፍ** | አብሮ የተሰራ በጣም ጠንካራ ድጋፍ | ተጨማሪ ኮድ/ቤተ-መጻሕፍት ይፈልጋል |
| **የ Static PWA ተስማሚነት** | በጣም ቀላል (`firebaseConfig`) | ጥሩ ነው፣ ግን SQL/Schema ንድፍ ይፈልጋል |

### PostgreSQL / SQL (Supabase) መቼ ያስፈልጋል?
- ውስብስብ የሰንጠረዥ ግንኙነቶች (Complex Relational Joins) ሲያስፈልጉ (ለምሳሌ፦ ሙሉ የትምህርት ቤት አስተዳደር፣ ክፍያና የሂሳብ መዝገብ፣ የእቃ ክምችት)።
- የላቀ የ SQL ሪፖርት፣ ፍለጋ (Full-Text Search) ወይም የፋይናንስ ስሌት (Transactions) ሲያስፈልግ።
- አፕሊኬሽኑ ከቀላል የጥናት PWA አልፎ ወደ ትልቅ የብዙ-ተጠቃሚ (Multi-tenant Enterprise) ስርዓት ሲያድግ።

### የተግባር ቼክሊስት (Supabase Decision)
- [ ] የፕሮጀክቱ ውሂብ ቀላል እና በተጠቃሚ የተከፋፈለ (Per-user JSON) መሆኑን አረጋግጥ → **Firebase ብቻ ተጠቀም**።
- [ ] ውስብስብ የ SQL ሰንጠረዥ ግንኙነት (Joins) ካልፈለግክ Supabaseን በአሁኑ ጊዜ **አትጨምር**።

### የተለመዱ ስህተቶች እና መፍትሄዎች (Supabase)
- **ስህተት፦** ሳያስፈልግ ሁለት ዳታቤዞችን (Firebase + Supabase) በአንድ PWA ውስጥ መቀላቀል።
  - **መፍትሄ፦** አንድ የእውነት ምንጭ (Single Source of Truth) ብቻ ይምረጡ። ለአሁኑ **Firebase** በቂ ነው።

---

## 6. የ PWAና የመጨረሻ ውህደት (Offline-First PWA & End-to-End Workflow)

**PWA (Progressive Web App)** ድረ-ገጽዎን እንደ እውነተኛ የስልክ ወይም የኮምፒውተር አፕሊኬሽን እንዲጫን እና ኢንተርኔት በሌለበት ጊዜ እንዲሰራ ያደርገዋል።

### ደረጃ-በ-ደረጃ ማብራሪያ

1. **ሰርቪስ ወርከር (Service Worker - `sw.js`)**
   - `sw.js` ፋይል ዋና ዋና ፋይሎችን (`index.html`, CSS, JS, Icons) በአሳሹ **Cache** ውስጥ ያስቀምጣል።
   - ተጠቃሚው ኢንተርኔት ባይኖረውም አፕሊኬሽኑ እንዲከፈት ያደርጋል።
   - አዲስ ለውጥ ሲያደርጉ የ **Cache Version** ስም መቀየርን (ለምሳሌ ከ `v1` ወደ `v2`) አይርሱ።

2. **ማኒፌስት (Web App Manifest - `manifest.json`)**
   - የአፕሊኬሽኑን ስም (`name` / `short_name`)፣ ቀለም (`theme_color` / `background_color`)፣ አዶዎች (`icons`) እና የማሳያ ሁኔታ (`"display": "standalone"`) ይይዛል።
   - በ `index.html` `<head>` ውስጥ `<link rel="manifest" href="manifest.json">` በማለት ይገናኛል።

3. **የአካባቢ ማከማቻ (Local Storage)**
   - ተጠቃሚው የሚያደርጋቸው ለውጦች መጀመሪያ በ **Local Storage** (ወይም **IndexedDB**) ውስጥ ወዲያውኑ ይቀመጣሉ።
   - ይህ አፕሊኬሽኑ በጣም ፈጣን እና **Offline-First** እንዲሆን ያደርጋል።

4. **የደመና ማመሳሰል (Cloud Sync)**
   - ኢንተርኔት ሲኖር እና ተጠቃሚው ሲገባ (Signed in)፣ በአካባቢ ማከማቻ (Local Storage) ያለው ውሂብ ወደ **Firebase Firestore** ይላካል (Upload) እና ከሌሎች መሳሪያዎች ይመጣል (Sync)።

5. **የመጨረሻ ማረጋገጫ (Hard Refresh & Console Check)**
   - ድረ-ገጹን በአሳሽ ከፍተው **`Ctrl + Shift + R`** (ወይም Mac ላይ **`Cmd + Shift + R`**) በመጫን **Hard Refresh** ያድርጉ።
   - **`F12` → Console** ትርን በመክፈት ምንም ቀይ የ JavaScript ስህተት (Red Errors) አለመኖሩን ያረጋግጡ።
   - **`F12` → Application** ትር ውስጥ **Manifest** እና **Service Workers** በትክክል መመዝገባቸውን (Activated and running) ያረጋግጡ።

### የተግባር ቼክሊስት (End-to-End PWA)
- [ ] `manifest.json` በ `index.html` ውስጥ ተገናኝቶ ያለ ስህተት ይነበባል።
- [ ] `sw.js` (Service Worker) ተመዝግቦ (Activated) ፋይሎችን Cache ያደርጋል።
- [ ] **Offline Mode** (ኢንተርኔት ተቋርጦ) ሲሞከር አፕሊኬሽኑ ይከፈታል እና ውሂብ በ **Local Storage** ይቀመጣል።
- [ ] ኢንተርኔት ሲመለስ ውሂቡ ወደ **Firebase Firestore** ይመሳሰላል (Cloud Sync)።
- [ ] በ **Hard Refresh** እና **DevTools Console (`F12`)** ምንም ቀይ ስህተት የለም።

### የተለመዱ ስህተቶች እና መፍትሄዎች (PWA)
- **ስህተት፦** የቆየው ገጽ (Old Cached Version) አሁንም መታየቱ።
  - **መፍትሄ፦** በ `sw.js` ውስጥ የ `CACHE_NAME` ስሪት (Version) ይጨምሩ (ለምሳሌ `study-pwa-v2`)፣ ከዚያም በ DevTools **Application → Service Workers → Update / Unregister** አድርገው **Hard Refresh** ያድርጉ።
- **ስህተት፦** የ "Install App" (ወደ ስክሪን ጨምር) አማራጭ አለመታየቱ።
  - **መፍትሄ፦** ድረ-ገጹ በ **HTTPS** መሆኑን፣ `manifest.json` ትክክለኛ `192x192` እና `512x512` አዶዎች (Icons) እንዳሉት እና **Service Worker** መመዝገቡን ያረጋግጡ።

---

## 7. የሥርዓቱ ትስስርና ሪሌሽንሺፕ (System Correlation & Relationship Map)

የ **Static / Build-less PWA** ስርዓት ውስጥ ያሉት መሳሪያዎች እርስ በርስ እንዴት እንደሚተሳሰሩ ከታች በግልጽ ቀርቧል፦

```text
Arena AI (Working Branch / Code)
   ⇄ GitHub (PR + GitHub Actions CI Gate: node --check & JSON validation)
   → Vercel (Git Webhook Auto-Deploy: Framework Other, empty Build Command, "." Output Dir)
   → Browser (index.html + window.__FIREBASE_CONFIG__ + sw.js + localStorage)
   ⇄ Firebase (Auth + Firestore Cloud Sync + Authorized domains trust)
```

1. **Arena AI ↔ GitHub (Code & CI Gate):**
   - ኮድ መጻፍና ማስተካከል ሁልጊዜ በ **Working Branch** ላይ ይከናወናል።
   - ለውጦች በ **Pull Request (PR)** ወደ GitHub ሲገቡ፣ **GitHub Actions** (CI Gate) `node --check` እና የ `manifest.json` / `manifest.webmanifest` **JSON validation** ያስኬዳል።
   - ፍተሻዎቹ አረንጓዴ (Passed) ሲሆኑ ብቻ ወደ `main` ይዋሃዳሉ (Merge)።

2. **GitHub → Vercel (Auto-Deploy Integration):**
   - Vercel ከ GitHub ማጠራቀሚያ ጋር በ **Git Webhook / Import Integration** ይገናኛል (`Framework Preset: Other`፣ ባዶ `Build Command`፣ `.` `Output Directory`)።
   - በ `main` ቅርንጫፍ ላይ **Merge** በተደረገ ቁጥር **Auto-Deploy** ይነሳል።

3. **Vercel → Browser → Firebase (Build-less Static Flow):**
   - በ **Build-less static hosting** ውስጥ ምንም server/bundler build step ስለሌለ **Server Env Injection** ወደ `index.html` **አይሠራም**።
   - ስለዚህ `window.__FIREBASE_CONFIG__` በ `index.html` ውስጥ በቀጥታ ይቀመጣል፣ እና **Browser-side JavaScript** በቀጥታ ወደ **Firebase Auth & Firestore** ይደውላል።

4. **Firebase ↔ Vercel (Domain Trust):**
   - `auth/unauthorized-domain` ስህተትን ለማስወገድ፣ በ **Firebase Console (Authentication → Settings → Authorized domains)** ውስጥ የ Vercel ዶሜይን (`your-project.vercel.app`) መግባት አለበት።

5. **Offline-First Loop (`localStorage` + `sw.js` + Firestore):**
   - **Instant local write:** ተጠቃሚው የሚያደርገው ለውጥ መጀመሪያ በ `localStorage` ውስጥ ወዲያውኑ ይቀመጣል።
   - **Cache:** `sw.js` (Service Worker) ዋና ፋይሎችን cache በማድረግ ያለ ኢንተርኔት እንዲከፈት ያደርጋል።
   - **Cloud sync:** ኢንተርኔት ሲኖር እና ተጠቃሚው ሲገባ (Signed in)፣ ውሂቡ ወደ **Firestore** ይመሳሰላል።

