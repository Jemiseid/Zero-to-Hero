window.ZTH_DATA = {
  chapters: [
    {
      id: 'ch1-arena',
      shortTitle: '1. Arena AI',
      title: '1. Arena AI (AI Coding Workspace)',
      subtitle: 'የሲሽን አስተዳደር፣ የቅርንጫፍ ትስስር፣ የፕሮምፕት ዲሲፕሊን እና የመጀመሪያ ደረጃ ፍተሻዎች (Smoke Tests)',
      notesHtml: `
        <h3>አጠቃላይ እይታ (Overview)</h3>
        <p><strong>Arena AI</strong> ኮድ የሚጻፍበት፣ ፋይሎች የሚስተካከሉበት እና የ <strong>GitHub</strong> ማጠራቀሚያዎ በቀጥታ የሚተሳሰርበት የአርቴፊሻል ኢንተለጀንስ የስራ ቦታ (AI Coding Workspace) ነው። ይህንን የስራ ፍሰት ከዜሮ ጀምሮ በዲሲፕሊን መጠቀም ስህተቶችን ይቀንሳል፣ ኮድዎን ይጠብቃል እና የህትመት ፍጥነትዎን ይጨምራል።</p>

        <h3>ደረጃ 1፦ አዲስ ሲሽን መጀመር (New Session / Workspace)</h3>
        <ol>
          <li>ወደ Arena AI ገብተው <strong>አዲስ ሲሽን (New Session)</strong> ይፍጠሩ።</li>
          <li>የሚሰሩበትን የ GitHub ማጠራቀሚያ (Repository) ይምረጡ።</li>
          <li><strong>የስራ ቦታ (Workspace)</strong> ሲከፈት፣ ሁሉም የፕሮጀክቱ ፋይሎች (<code>index.html</code>, <code>styles.css</code>, <code>app.js</code>, <code>sw.js</code>) በቀጥታ ለ AI ወኪሉ (Agent) ተደራሽ ይሆናሉ።</li>
        </ol>

        <h3>ደረጃ 2፦ የቅርንጫፍና የማጠራቀሚያ ትስስር (Repository & Branch Binding)</h3>
        <p>Arena AI በራሱ በተለየ <strong>የስራ ቅርንጫፍ (Working Branch)</strong> ላይ እንዲሰራ ያድርጉ (ለምሳሌ፦ <code>arena/xxxx-project-name</code>)።</p>
        <ul>
          <li><strong>የቅርንጫፍ መቀየሪያ (Branch Selector)</strong> ላይ የትኛው ቅርንጫፍ ንቁ (Active) እንደሆነ ሁልጊዜ ያረጋግጡ።</li>
          <li>ዋናው ቅርንጫፍ (<code>main</code>) ሁልጊዜ ንጹህ እና የሚሰራ (Production-ready) እንዲሆን፣ ለውጦችን በስራ ቅርንጫፉ ላይ ብቻ ያድርጉ፤ ከዚያም በ GitHub በኩል በ <strong>Pull Request (PR)</strong> ወደ <code>main</code> ያዋህዱ (Merge)።</li>
        </ul>

        <h3>ደረጃ 3፦ የፕሮምፕት ዲሲፕሊን (Prompting Discipline)</h3>
        <p>ግልጽ እና ተጨባጭ ትዕዛዝ (Prompt) መስጠት 80% የስራውን ጥራት ይወስናል። በእያንዳንዱ ፕሮምፕት 3 ነገሮችን ያካትቱ፦ <strong>ምን እንደሚሰራ</strong>፣ <strong>የትኛው ፋይል እንደሚነካ</strong> እና <strong>ምን መነካት እንደሌለበት</strong>።</p>
        <pre><code>ጥሩ ፕሮምፕት ምሳሌ፦
"በ styles.css እና app.js ውስጥ የጨለማ ሞድ (Dark Mode) መቀየሪያ ጨምር።
በ index.html ውስጥ ያለውን window.__FIREBASE_CONFIG__ አትንካ።
ስራውን ከጨረስክ በኋላ node --check በመጠቀም የ JS ስህተት አለመኖሩን አረጋግጥ።"</code></pre>

        <h3>ደረጃ 4፦ ማረጋገጫዎችና ፈተናዎች (Validation & Smoke Tests)</h3>
        <ol>
          <li><strong>የአገባብ ፍተሻ (Syntax Check)፦</strong> በ JavaScript ፋይሎች ላይ <code>node --check</code> በማካሄድ የኮድ አገባብ ስህተት አለመኖሩን ያረጋግጡ።</li>
          <li><strong>የ JSON ፍተሻ፦</strong> <code>manifest.json</code> እና <code>manifest.webmanifest</code> ትክክለኛ JSON መሆናቸውን ያረጋግጡ።</li>
          <li><strong>የቀጥታ ቅድመ-እይታ (Live Preview)፦</strong> በአሳሽ (Browser) ውስጥ ከፍተው ዋና ዋና ቁልፎችን፣ ፍለጋን እና የፈተና አፈጻጸምን ይሞክሩ።</li>
        </ol>

        <div class="callout">
          <strong>የተግባር ቼክሊስት (Checklist):</strong> ትክክለኛው Repository ተመርጧል → የስራ ቅርንጫፍ ከ <code>main</code> ተለይቷል → ፕሮምፕቱ ግልጽ ገደቦች አሉት → <code>node --check</code> እና Smoke Test አልፈዋል።
        </div>

        <h3>የተለመዱ ስህተቶች እና መፍትሄዎች (Troubleshooting)</h3>
        <table>
          <thead><tr><th>ስህተት</th><th>መፍትሄ</th></tr></thead>
          <tbody>
            <tr><td>AI ወኪሉ ያልተፈለጉ ፋይሎችን መቀየር</td><td>በፕሮምፕቱ ውስጥ "ይህንን ፋይል ብቻ አስተካክል፤ ሌሎችን አትንካ" ብለው በግልጽ ይጥቀሱ።</td></tr>
            <tr><td>ለውጦች በተሳሳተ ቅርንጫፍ ላይ መቀመጥ</td><td>ስራ ከመጀመርዎ በፊት የቅርንጫፍ መቀየሪያውን (Branch Selector) እና <code>git branch</code> ያረጋግጡ።</td></tr>
            <tr><td>ትልቅ ፕሮምፕት ከፊል ብቻ መሰራቱ</td><td>ስራውን በትንንሽ ደረጃዎች (Incremental Changes) ከፋፍለው ይጠይቁ።</td></tr>
          </tbody>
        </table>
      `,
      exam: [
        {
          type: 'Scenario',
          q: 'Arena AI በአንድ ጊዜ 5 ፋይሎችን ቀይሮ የማይፈልጉትን window.__FIREBASE_CONFIG__ ነክቶታል። በቀጣይ ፕሮምፕትዎ ምን ማድረግ ይሻላል?',
          options: [
            'ሁሉንም ነገር በአንድ ረጅም አረፍተ ነገር መጠየቅ',
            'የሚስተካከለውን ፋይል በስም ጠቅሶ፣ window.__FIREBASE_CONFIG__ እንዳይነካ ግልጽ ገደብ (Constraint) ማስቀመጥ',
            'በቀጥታ በ main ቅርንጫፍ ላይ ኮዱን መቀየር',
            'ምንም Smoke Test ሳያደርጉ ወዲያውኑ Merge ማድረግ'
          ],
          answer: 1,
          explanation: 'የፕሮምፕት ዲሲፕሊን (Prompting Discipline) ማለት የሚነኩ ፋይሎችን እና መነካት የሌለባቸውን ገደቦች (Constraints) በግልጽ መጥቀስ ነው።'
        },
        {
          type: 'Workflow Order',
          q: 'በ Arena AI ውስጥ ትክክለኛው የስራ ቅደም ተከተል (Workflow Order) የቱ ነው?',
          options: [
            'Merge → New Session → Smoke Test → Prompt',
            'Prompt → Merge → Branch Binding → Validation',
            'New Session & Branch Binding → Scoped Prompt → Validation / Smoke Test → Pull Request',
            'Smoke Test → New Session → Direct push to main'
          ],
          answer: 2,
          explanation: 'መጀመሪያ ሲሽንና ቅርንጫፍ መለየት፣ ከዚያ ግልጽ ፕሮምፕት መስጠት፣ ከዚያም Validation/Smoke Test ማድረግ እና በመጨረሻ PR መክፈት ትክክለኛው ቅደም ተከተል ነው።'
        },
        {
          type: 'Applied MCQ',
          q: 'ለምንድነው Arena AI በቀጥታ main ቅርንጫፍ ላይ እንዳይሰራ የሚመከረው?',
          options: [
            'GitHub main ቅርንጫፍን ስለማይፈቅድ',
            'በ Vercel ላይ main ስለማይታተም',
            'የተረጋገጠው የቀጥታ (Production) ኮድ እንዳይበላሽ እና ለውጦች በ PR ተገምግመው እንዲዋሃዱ',
            'CSS በ main ላይ ስለማይሰራ'
          ],
          answer: 2,
          explanation: 'Working Branch መጠቀም ዋናውን main ቅርንጫፍ ከስህተት ይጠብቃል፤ ለውጦች ከተፈተሹ በኋላ ብቻ በ PR ይዋሃዳሉ።'
        },
        {
          type: 'Troubleshooting',
          q: 'በ app.js ላይ ለውጥ ከተደረገ በኋላ ድረ-ገጹ ባዶ ሆነ። በ Arena AI ውስጥ የመጀመሪያው ፈጣን የኮድ ፍተሻ ምን መሆን አለበት?',
          options: [
            'የኮምፒውተር ስክሪን ብሩህነት መጨመር',
            'node --check app.js በማስኬድ የ JavaScript አገባብ ስህተት (Syntax Error) መኖሩን ማረጋገጥ',
            'Firebase ፕሮጀክቱን መሰረዝ',
            'README.md መቀየር'
          ],
          answer: 1,
          explanation: 'node --check የ JavaScript ፋይሎችን ሳያስኬድ የአገባብ ስህተቶችን (Syntax Errors) ወዲያውኑ ያገኛል።'
        },
        {
          type: 'Conceptual',
          q: 'በ Arena AI ውስጥ "Incremental Changes" (ደረጃ-በ-ደረጃ ለውጥ) ማለት ምን ማለት ነው?',
          options: [
            'ሁሉንም ባህሪያት በአንድ ትዕዛዝ መጨረስ',
            'ትልቅ ስራን በትንንሽ፣ በቀላሉ በሚፈተሹ ደረጃዎች ከፋፍሎ መስራት',
            'ፋይሎችን በየቀኑ መሰረዝ',
            'CSS ሳይጠቀሙ HTML ብቻ መጻፍ'
          ],
          answer: 1,
          explanation: 'ትንንሽ ለውጦች ስህተት ቢፈጠር እንኳን በፍጥነት ለመለየትና ለማስተካከል በጣም ቀላል ናቸው።'
        },
        {
          type: 'Scenario',
          q: 'የቅርንጫፍ መቀየሪያ (Branch Selector) ላይ ያሉት ቅርንጫፎች main እና arena/123-fix ናቸው። አዲስ ባህሪ ለመጨመር የቱ ላይ መስራት አለብዎት?',
          options: [
            'arena/123-fix (Working Branch) ላይ',
            'በ main ላይ ብቻ',
            'ያለ ቅርንጫፍ በውጭ ፎልደር ላይ',
            'በ .git/config ፋይል ላይ'
          ],
          answer: 0,
          explanation: 'Arena AI የሚሰራው በተመደበለት Working Branch (arena/...) ላይ ነው።'
        },
        {
          type: 'Applied MCQ',
          q: 'ከሚከተሉት ውስጥ ከ Smoke Test የሚመደበው የቱ ነው?',
          options: [
            'የ CSS ቀለሞችን መወሰን',
            'የፋይሎች መኖር፣ JS syntax check (node --check) እና ዋና ቁልፎች መስራታቸውን ማረጋገጥ',
            'የዶሜይን ስም መግዛት',
            'የዳታቤዝ ዋጋ ማወዳደር'
          ],
          answer: 1,
          explanation: 'Smoke Test አፕሊኬሽኑ መሰረታዊ በሆነ መልኩ ያለ ዋና ስህተት መነሳቱንና መስራቱን የሚያረጋግጥ ፈጣን ፍተሻ ነው።'
        },
        {
          type: 'Conceptual',
          q: 'በ Arena AI ውስጥ Workspace ምን ያቀርባል?',
          options: [
            'የቪዲዮ አርትዖት መሳሪያ ብቻ',
            'የፕሮጀክቱን ፋይሎች፣ git ታሪክ እና የትዕዛዝ ማስኬጃ (bash) ለ AI ወኪሉ የሚያገናኝ የስራ ቦታ',
            'የኢሜይል አገልግሎት',
            'የፎቶ ማከማቻ ብቻ'
          ],
          answer: 1,
          explanation: 'Workspace ሁሉንም ፋይሎች እና መሳሪያዎች በአንድ ቦታ ለ AI ወኪሉ ተደራሽ ያደርጋል።'
        },
        {
          type: 'Troubleshooting',
          q: 'manifest.json ከተስተካከለ በኋላ PWA አልተጫነም። የትኛው ፍተሻ ስህተቱን በፍጥነት ያገኘዋል?',
          options: [
            'JSON.parse በመጠቀም የ manifest.json ቅርጸት ትክክለኛነት (JSON Validation) መፈተሽ',
            'የፎንት መጠን መጨመር',
            'Dark Mode ማብራት',
            'አዲስ GitHub አካውንት መክፈት'
          ],
          answer: 0,
          explanation: 'አንድ ትርፍ ኮማ ወይም የጎደለ ቅንፍ JSON ፋይሉን ያበላሻል፤ JSON.parse ወዲያውኑ ያገኘዋል።'
        },
        {
          type: 'Scenario',
          q: 'ከመጨረሻው ስራዎ በፊት Live Preview ውስጥ የ "ፈተና" ትር አልተከፈተም። ትክክለኛው እርምጃ ምንድን ነው?',
          options: [
            'ችላ ብሎ ወደ main Merge ማድረግ',
            'ስህተቱን በ DevTools Console እና በ app.js አረጋግጦ ከተስተካከለ በኋላ PR መክፈት',
            'GitHub Repository መሰረዝ',
            'Print/PDF መጫን'
          ],
          answer: 1,
          explanation: 'ያልተረጋገጠ እና የተሰበረ ባህሪ ወደ main መዋሃድ የለበትም።'
        }
      ]
    },
    {
      id: 'ch2-github',
      shortTitle: '2. GitHub & CI',
      title: '2. GitHub (Source Control & Automation)',
      subtitle: 'ማጠራቀሚያ (Repository)፣ ቅርንጫፎች (Branches)፣ Pull Requests፣ ውህደት (Merge) እና GitHub Actions (node --check)',
      notesHtml: `
        <h3>አጠቃላይ እይታ (Overview)</h3>
        <p><strong>GitHub</strong> የፕሮጀክቱ ኮድ በደህንነት የሚቀመጥበት፣ የእያንዳንዱ ለውጥ ታሪክ የሚመዘገብበት እና አውቶማቲክ ፍተሻዎች (<strong>GitHub Actions</strong>) የሚከናወኑበት መድረክ ነው።</p>

        <h3>ደረጃ 1፦ ማጠራቀሚያ መፍጠር (Create Repository)</h3>
        <ol>
          <li>ወደ GitHub ገብተው <strong>New repository</strong> የሚለውን ይጫኑ።</li>
          <li>ግልጽ የፕሮጀክት ስም (ለምሳሌ፦ <code>Zero-to-Hero</code>) ያስገቡ።</li>
          <li><strong>Public</strong> ወይም <strong>Private</strong> ይምረጡና <strong>Create repository</strong> ይጫኑ።</li>
        </ol>

        <h3>ደረጃ 2፦ ቅርንጫፎች (Branches)</h3>
        <ul>
          <li><code>main</code> <strong>Branch:</strong> ሁልጊዜ በኢንተርኔት ላይ የሚሰራው እና የተረጋገጠው ንጹህ ኮድ (Production)።</li>
          <li><strong>Working / Feature Branch:</strong> አዳዲስ ለውጦችና ማስተካከያዎች የሚሞከሩበት ቅርንጫፍ።</li>
        </ul>

        <h3>ደረጃ 3፦ የለውጥ ጥያቄ (Pull Request - PR) እና ውህደት (Merge)</h3>
        <ol>
          <li>ለውጥዎን ወደ GitHub ከላኩ (<code>git push</code>) በኋላ በ <strong>Pull requests</strong> ትር ውስጥ <strong>New pull request</strong> ይጫኑ።</li>
          <li><code>base: main</code> እና <code>compare: የስራ-ቅርንጫፍዎ</code> መሆኑን ያረጋግጡ።</li>
          <li><strong>Files changed</strong> ላይ የተቀየሩትን መስመሮች ይገምግሙ።</li>
          <li>ሁሉም <strong>GitHub Actions</strong> ፍተሻዎች አረንጓዴ (Passed) ሲሆኑ <strong>Merge pull request</strong> ይጫኑ።</li>
        </ol>

        <h3>ደረጃ 4፦ የስራ ፍሰቶች (GitHub Actions Workflows)</h3>
        <p>ለ <strong>Static / Build-less PWA</strong> ምንም build ባያስፈልግም፣ በ <code>.github/workflows/ci.yml</code> ውስጥ አውቶማቲክ ፍተሻ ማስቀመጥ የኮድ ስህተቶች ወደ <code>main</code> እንዳይገቡ ይከላከላል፦</p>
        <pre><code>name: CI
on: [push, pull_request]
jobs:
  validate:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
      - name: JS syntax check
        run: |
          node --check app.js
          node --check data/chapters.js
          node --check sw.js
      - name: Validate PWA manifests
        run: |
          node -e "JSON.parse(require('fs').readFileSync('manifest.json','utf8'));"
          node -e "JSON.parse(require('fs').readFileSync('manifest.webmanifest','utf8'));"</code></pre>

        <h3>የተለመዱ ስህተቶች እና መፍትሄዎች (Troubleshooting)</h3>
        <table>
          <thead><tr><th>ስህተት</th><th>መፍትሄ</th></tr></thead>
          <tbody>
            <tr><td>Merge Conflict (የውህደት ግጭት)</td><td>የ <code>main</code> አዲስ ኮድ ወደ ቅርንጫፍዎ Pull/Rebase ያድርጉ፣ የተጋጩትን መስመሮች አስተካክለው Push ያድርጉ።</td></tr>
            <tr><td>GitHub Actions ቀይ (Failed) መሆን</td><td><strong>Actions</strong> ትር ገብተው Logs ያንብቡ፤ ብዙውን ጊዜ የ <code>node --check</code> ወይም JSON ስህተት ነው።</td></tr>
            <tr><td>Vercel Deployment አለመነሳት</td><td>PR ወደ <code>main</code> መዋሃዱን (Merged) እና GitHub ትስስሩ ንቁ መሆኑን ያረጋግጡ።</td></tr>
          </tbody>
        </table>
      `,
      exam: [
        {
          type: 'Conceptual',
          q: 'ለ Static / Build-less PWA ፕሮጀክት GitHub Actions (.github/workflows/ci.yml) ለምን ይጠቅማል?',
          options: [
            'ምስሎችን በ Photoshop ለማስተካከል',
            'ወደ main ከመዋሃዱ በፊት node --check፣ JSON validation እና የዋና ፋይሎች መኖርን በራስ-ሰር ለመፈተሽ',
            'የኮምፒውተር ባትሪ ለመቆጠብ',
            'ዶሜይን ለመግዛት'
          ],
          answer: 1,
          explanation: 'build ባያስፈልግም እንኳን፣ አውቶማቲክ syntax እና manifest ፍተሻ ስህተት ወደ Production እንዳይገባ ይከላከላል።'
        },
        {
          type: 'Troubleshooting',
          q: 'በ PR ላይ GitHub Actions ቀይ (Failed) ሆነ። የመጀመሪያው ትክክለኛ እርምጃ ምንድን ነው?',
          options: [
            'ወዲያውኑ Merge ማድረግ',
            'Actions ትር ውስጥ ገብቶ የስህተት ሎጎችን (Logs) ማንበብ',
            'Repositoryን መሰረዝ',
            'main ቅርንጫፍን መቀየር'
          ],
          answer: 1,
          explanation: 'የ CI Logs ትክክለኛውን የስህተት ፋይል እና መስመር ቁጥር ያሳያሉ።'
        },
        {
          type: 'Workflow Order',
          q: 'በ GitHub ላይ ለውጥን ወደ main ለማድረስ ትክክለኛው ቅደም ተከተል የቱ ነው?',
          options: [
            'Merge → Push → Commit → PR',
            'Commit on working branch → Push → Open PR & check CI → Merge to main',
            'Edit directly in main → Delete branch → Open PR',
            'Run Vercel → Push → Commit'
          ],
          answer: 1,
          explanation: 'Commit → Push → PR (CI green) → Merge መደበኛ እና ደህንነቱ የተጠበቀ የ GitHub ፍሰት ነው።'
        },
        {
          type: 'Scenario',
          q: 'ሁለት ለውጦች በ index.html ላይ ተመሳሳይ መስመር ቀይረው Merge Conflict ተፈጠረ። ምን ማድረግ አለብዎት?',
          options: [
            'አዲሱን PR ሳያስተካክሉ መተው',
            'የ main አዲሱን ኮድ ወደ ቅርንጫፍዎ አምጥተው (Pull/Rebase) ግጭቱን አስተካክለው Push ማድረግ',
            'manifest.json መሰረዝ',
            'Firestore Rules መቀየር'
          ],
          answer: 1,
          explanation: 'Merge Conflict የሚፈታው የሁለቱን ቅርንጫፎች ልዩነት በማስታረቅ (Resolve) እና እንደገና Push በማድረግ ነው።'
        },
        {
          type: 'Applied MCQ',
          q: 'በ .github/workflows/ci.yml ውስጥ node --check app.js ምን ያረጋግጣል?',
          options: [
            'የ CSS ቀለም ትክክል መሆኑን',
            'app.js የ JavaScript አገባብ ስህተት (Syntax Error) እንደሌለው',
            'Firebase ፓስወርድ ትክክል መሆኑን',
            'Vercel domain መገዛቱን'
          ],
          answer: 1,
          explanation: 'node --check ፋይሉን ሳያስፈጽም syntax errors ብቻ ይፈትሻል።'
        },
        {
          type: 'Conceptual',
          q: 'በ Pull Request ውስጥ "Files changed" ትር ለምን ያገለግላል?',
          options: [
            'የተጨመሩና የተቀነሱ መስመሮችን (Diff) ከመዋሃዳቸው በፊት ለመገምገም',
            'ኢሜይል ለመላክ',
            'ድረ-ገጹን ለማተም',
            'አዶ (Icon) ለመሳል'
          ],
          answer: 0,
          explanation: 'Files changed የእያንዳንዱን ለውጥ ዝርዝር (diff) በቀላሉ ለመገምገም ያስችላል።'
        },
        {
          type: 'Scenario',
          q: 'በ CI ውስጥ "Missing required file: manifest.webmanifest" የሚል ስህተት መጣ። መፍትሄው ምንድን ነው?',
          options: [
            'CI ፋይሉን መሰረዝ',
            'manifest.webmanifest ፋይሉን በ root ማውጫ መፍጠር፣ ትክክለኛ JSON መሆኑን አረጋግጦ Push ማድረግ',
            'sw.js መሰረዝ',
            'Dark Mode መቀየር'
          ],
          answer: 1,
          explanation: 'የተጠየቀው ፋይል በማጠራቀሚያው ውስጥ ሲፈጠር እና ትክክለኛ JSON ሲሆን CI አረንጓዴ ይሆናል።'
        },
        {
          type: 'Applied MCQ',
          q: 'በ GitHub ውስጥ base: main እና compare: arena/feature ማለት ምን ማለት ነው?',
          options: [
            'የ main ለውጦችን ወደ arena/feature ለመሰረዝ',
            'የ arena/feature ለውጦችን ወደ main ለማዋሃድ (Merge) ማወዳደር',
            'ሁለቱንም ቅርንጫፎች ለመዝጋት',
            'አዲስ ኮምፒውተር ለመጨመር'
          ],
          answer: 1,
          explanation: 'compare ቅርንጫፍ አዲስ ለውጥ ያለበት ሲሆን base ደግሞ ለውጡ የሚዋሃድበት ዋና ቅርንጫፍ ነው።'
        },
        {
          type: 'Conceptual',
          q: 'Private Repository ከ Public Repository የሚለየው በምንድን ነው?',
          options: [
            'Private ኮድ GitHub Actions መጠቀም አይችልም',
            'Private ኮድ የሚታየው ለተፈቀደላቸው ሰዎች ብቻ ነው፤ Public ግን ለሁሉም ይታያል',
            'Public ኮድ ከ Vercel ጋር አይገናኝም',
            'ምንም ልዩነት የላቸውም'
          ],
          answer: 1,
          explanation: 'Private ማጠራቀሚያ የመዳረሻ ቁጥጥር (Access Control) አለው።'
        },
        {
          type: 'Troubleshooting',
          q: 'ኮድዎን አስተካክለው ግን በ GitHub ላይ አልታየም። የትኛው ትዕዛዝ ተረስቶ ሊሆን ይችላል?',
          options: [
            'git push',
            'window.print()',
            'localStorage.clear()',
            'console.log()'
          ],
          answer: 0,
          explanation: 'Commit በአካባቢዎ (Local) ብቻ ነው የሚቀመጠው፤ ወደ GitHub ለመላክ git push ያስፈልጋል።'
        }
      ]
    },
    {
      id: 'ch3-vercel',
      shortTitle: '3. Vercel Hosting',
      title: '3. Vercel (Static & Build-less Hosting)',
      subtitle: 'ከ GitHub ማገናኘት፣ Build-less ቅንብር፣ Production Deployment፣ ዶሜይን እና የ Static HTML ገደቦች',
      notesHtml: `
        <h3>አጠቃላይ እይታ (Overview)</h3>
        <p><strong>Vercel</strong> የ <strong>Static / Build-less PWA</strong> ድረ-ገጾችን ከ GitHub ጋር በቀጥታ በማገናኘት በፍጥነት፣ በነጻ እና በ <strong>HTTPS</strong> ወደ ኢንተርኔት ለማተም የሚያገለግል መድረክ ነው።</p>

        <h3>ደረጃ 1፦ ከ GitHub ጋር ማገናኘት (Import Git Repository)</h3>
        <ol>
          <li>ወደ Vercel ዳሽቦርድ ገብተው <strong>Add New... → Project</strong> ይጫኑ።</li>
          <li><strong>Import Git Repository</strong> ውስጥ <code>Jemiseid/Zero-to-Hero</code>ን ይምረጡና <strong>Import</strong> ይበሉ።</li>
        </ol>

        <h3>ደረጃ 2፦ የ Build-less ቅንብሮች (Configure Project)</h3>
        <ul>
          <li><strong>Framework Preset:</strong> <code>Other</code></li>
          <li><strong>Build Command:</strong> ባዶ ይተዉት (ምንም build አያስፈልግም)</li>
          <li><strong>Output Directory:</strong> <code>.</code> (Root)</li>
        </ul>
        <p>ከዚያም <strong>Deploy</strong> ይጫኑ።</p>

        <h3>ደረጃ 3፦ የቀጥታ ህትመት (Production & Preview Deployments)</h3>
        <ul>
          <li>ወደ <code>main</code> የሚደረግ ማንኛውም <strong>Merge</strong> በራሱ <strong>Production Deployment</strong> ያስነሳል።</li>
          <li>እያንዳንዱ <strong>Pull Request</strong> ደግሞ የራሱን <strong>Preview URL</strong> ይሰጥዎታል፤ ከመዋሃዱ በፊት በቀጥታ እንዲሞክሩት።</li>
        </ul>

        <h3>ደረጃ 4፦ የድረ-ገጽ አድራሻ (Default / Custom Domain)</h3>
        <p>Vercel በነባሪነት እንደ <code>https://your-project.vercel.app</code> ያለ ነጻ <strong>HTTPS</strong> አድራሻ ይሰጥዎታል። የራስዎ ዶሜይን ካለዎት <strong>Settings → Domains</strong> ውስጥ ማከል ይችላሉ።</p>

        <div class="callout callout-warn">
          <strong>ወሳኝ ገደብ (No Server Env Injection into Static HTML):</strong><br>
          በ <strong>Build-less Static HTML</strong> ውስጥ (ያለ Vite/Next.js build step) የ Vercel <strong>Environment Variables</strong> በቀጥታ <code>index.html</code> ውስጥ አይገቡም። ስለዚህ ለአሳሽ (Client-side) የሚሆኑ የ Firebase ቁልፎች በቀጥታ በ <code>index.html</code> ውስጥ በ <code>window.__FIREBASE_CONFIG__</code> መቀመጥ አለባቸው። ደህንነታቸው የሚጠበቀው በ <strong>Firestore Security Rules</strong> ነው።
        </div>

        <h3>የተለመዱ ስህተቶች እና መፍትሄዎች (Troubleshooting)</h3>
        <table>
          <thead><tr><th>ስህተት</th><th>መፍትሄ</th></tr></thead>
          <tbody>
            <tr><td>404: NOT_FOUND</td><td><code>index.html</code> በዋናው ማውጫ (Root) ውስጥ መኖሩን እና Output Directory ትክክል መሆኑን ያረጋግጡ።</td></tr>
            <tr><td>አዲስ ለውጥ አለመታየቱ</td><td>Vercel Deployments ትር ላይ የመጨረሻው Deploy <strong>Ready</strong> መሆኑን ያረጋግጡና <strong>Hard Refresh</strong> (<code>Ctrl+Shift+R</code>) ያድርጉ።</td></tr>
            <tr><td>process.env is not defined</td><td>Static HTML build-less ስለሆነ <code>window.__FIREBASE_CONFIG__</code> ይጠቀሙ።</td></tr>
          </tbody>
        </table>
      `,
      exam: [
        {
          type: 'Applied MCQ',
          q: 'ለ Build-less Static PWA በ Vercel ላይ Framework Preset እና Build Command ምን መሆን አለባቸው?',
          options: [
            'Next.js እና npm run build',
            'Other እና ባዶ (Empty)',
            'Angular እና ng serve',
            'Python እና pip install'
          ],
          answer: 1,
          explanation: 'Build-less static ፕሮጀክት ምንም build ስለማይፈልግ Framework Preset: Other እና Build Command ባዶ መሆን አለበት።'
        },
        {
          type: 'Conceptual',
          q: 'በ Build-less Static HTML ውስጥ የ Vercel Environment Variables በቀጥታ index.html ውስጥ የማይገቡት ለምንድን ነው?',
          options: [
            'Vercel HTML ስለማይደግፍ',
            'Environment variables በ HTML ውስጥ የሚተኩት በ build/server step ሲሆን build-less ፍሰት ያ step ስለሌለው',
            'HTTPS ስለሚከለክል',
            'CSS ስለሚያበላሽ'
          ],
          answer: 1,
          explanation: 'No Server Env Injection into Static HTML ማለት ያለ bundler/server ቁልፎች በቀጥታ HTML ውስጥ አይተኩም ማለት ነው።'
        },
        {
          type: 'Troubleshooting',
          q: 'Vercel ላይ ድረ-ገጽዎን ሲከፍቱ "404: NOT_FOUND" መጣ። መጀመሪያ ምን ያረጋግጣሉ?',
          options: [
            'index.html በ Root ማውጫ ውስጥ መኖሩን እና Output Directory "." መሆኑን',
            'Firebase ፓስወርድ መቀየር',
            'manifest.json መሰረዝ',
            'Font size መቀነስ'
          ],
          answer: 0,
          explanation: '404 ማለት Vercel index.htmlን በተመደበው Output Directory ውስጥ አላገኘውም ማለት ነው።'
        },
        {
          type: 'Scenario',
          q: 'አንድ PR ወደ main ከመዋሃዱ በፊት በእውነተኛ URL ላይ ለመሞከር የ Vercel የትኛው ባህሪ ይረዳዎታል?',
          options: [
            'Preview Deployment',
            'Environment Variable',
            'Billing Tab',
            'Custom DNS'
          ],
          answer: 0,
          explanation: 'Vercel ለእያንዳንዱ PR ራሱን የቻለ Preview Deployment URL ይፈጥራል።'
        },
        {
          type: 'Troubleshooting',
          q: 'አዲስ ኮድ ወደ main ተዋህዷል ግን በአሳሽዎ ላይ የቆየው ገጽ ነው የሚታየው። ትክክለኛው እርምጃ ምንድን ነው?',
          options: [
            'Vercel Deployments "Ready" መሆኑን አረጋግጦ Hard Refresh (Ctrl+Shift+R) ማድረግ',
            'Repositoryን መሰረዝ',
            'አዲስ ዶሜይን መግዛት',
            'HTML ፋይል መሰረዝ'
          ],
          answer: 0,
          explanation: 'ብዙውን ጊዜ አሳሹ ወይም Service Worker የቆየውን cache ስለሚያሳይ Hard Refresh ያስፈልጋል።'
        },
        {
          type: 'Applied MCQ',
          q: 'በ Vercel ላይ Custom Domain ለማከል የትኛው ሜኑ ውስጥ መግባት አለብዎት?',
          options: [
            'Project Settings → Domains',
            'Deployments → Delete',
            'Logs → Filter',
            'Storage → Blob'
          ],
          answer: 0,
          explanation: 'የዶሜይን ቅንብሮች በ Project Settings → Domains ውስጥ ይገኛሉ።'
        },
        {
          type: 'Scenario',
          q: 'በ Static JS ፋይል ውስጥ `process.env.FIREBASE_API_KEY` ብለው ጽፈው "process is not defined" ስህተት መጣ። መፍትሄው ምንድን ነው?',
          options: [
            'በ index.html ውስጥ window.__FIREBASE_CONFIG__ መጠቀም',
            'process.envን ሁለት ጊዜ መጻፍ',
            'Dark Mode ማጥፋት',
            'Print button መጫን'
          ],
          answer: 0,
          explanation: 'process.env በ Node.js/build tools ብቻ የሚገኝ ነው፤ አሳሽ (Browser) ውስጥ window.__FIREBASE_CONFIG__ ይጠቅማል።'
        },
        {
          type: 'Conceptual',
          q: 'Vercel በነባሪነት የሚሰጠው .vercel.app አድራሻ ለ PWA መጫን (Install) ተስማሚ የሚያደርገው ምንድን ነው?',
          options: [
            'በ HTTP ብቻ ስለሚሰራ',
            'በነጻ HTTPS (SSL) ስለሚሰጥ',
            'Service Worker ስለማይፈልግ',
            'manifest.json ስለሚሰርዝ'
          ],
          answer: 1,
          explanation: 'Service Worker እና PWA install በ HTTPS (ወይም localhost) ላይ ብቻ ነው የሚሰሩት።'
        },
        {
          type: 'Workflow Order',
          q: 'Vercelን ከ GitHub ጋር ለማገናኘት ትክክለኛው ቅደም ተከተል የቱ ነው?',
          options: [
            'Deploy → Add Custom Domain → Import Repo',
            'Add New Project → Import Git Repository → Set Other / empty build → Deploy',
            'Delete main → Deploy → Import',
            'Enable Firestore → Deploy without GitHub'
          ],
          answer: 1,
          explanation: 'Add New Project → Import Git Repository → Framework Other / empty build command → Deploy ትክክለኛው ቅደም ተከተል ነው።'
        },
        {
          type: 'Conceptual',
          q: 'Production Deployment በራስ-ሰር የሚነሳው መቼ ነው?',
          options: [
            'ማንኛውም ለውጥ ወደ main ቅርንጫፍ ሲዋሃድ (Push/Merge)',
            'README ሲነበብ',
            'Dark Mode ሲቀየር',
            'Hard Refresh ሲደረግ'
          ],
          answer: 0,
          explanation: 'Vercel ከ main ቅርንጫፍ ጋር ስለተሳሰረ፣ እያንዳንዱ merge አዲስ Production Deployment ያስነሳል።'
        }
      ]
    },
    {
      id: 'ch4-firebase',
      shortTitle: '4. Firebase Sync',
      title: '4. Firebase (Auth & Firestore Cloud Sync)',
      subtitle: 'ፕሮጀክት መፍጠር፣ Email/Password Auth፣ Firestore Rules፣ apiKey እና Authorized domains',
      notesHtml: `
        <h3>አጠቃላይ እይታ (Overview)</h3>
        <p><strong>Firebase</strong> ለ Static PWA አፕሊኬሽኖች የመግቢያ (<strong>Authentication</strong>) እና የደመና ዳታቤዝ (<strong>Firestore Cloud Sync</strong>) አገልግሎትን ያለ ሰርቨር (Serverless) ይሰጣል።</p>

        <h3>ደረጃ 1፦ ፕሮጀክት መፍጠር (Create Project)</h3>
        <p>ወደ <strong>Firebase Console</strong> ገብተው <strong>Add project</strong> ይጫኑ፣ ስም ይስጡ እና ፕሮጀክቱን ይፍጠሩ።</p>

        <h3>ደረጃ 2፦ መግቢያን ማንቃት (Authentication - Email/Password)</h3>
        <ol>
          <li><strong>Build → Authentication → Get started</strong> ይጫኑ።</li>
          <li>በ <strong>Sign-in method</strong> ትር ውስጥ <strong>Email/Password</strong>ን <strong>Enable</strong> አድርገው <strong>Save</strong> ይጫኑ።</li>
        </ol>

        <h3>ደረጃ 3፦ ዳታቤዝ እና የደህንነት ሕግጋት (Firestore & Security Rules)</h3>
        <p><strong>Build → Firestore Database → Create database</strong> በመጫን በ <strong>Production mode</strong> ይፍጠሩ። ከዚያም በ <strong>Rules</strong> ትር ውስጥ እያንዳንዱ ተጠቃሚ የራሱን ውሂብ ብቻ እንዲያነብና እንዲጽፍ የሚያደርግ ሕግ ያስቀምጡ፦</p>
        <pre><code>rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId}/{document=**} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}</code></pre>

        <h3>ደረጃ 4፦ የድረ-ገጽ ቁልፎች (<code>firebaseConfig</code>) እና Authorized domains</h3>
        <p><strong>Project Settings (⚙️) → General → Your apps → Web (&lt;/&gt;)</strong> በመጫን <code>apiKey</code> ያለበትን <code>firebaseConfig</code> ይቅዱና በ <code>index.html</code> ውስጥ በ <code>window.__FIREBASE_CONFIG__</code> ያስቀምጡ፦</p>
        <pre><code>&lt;script&gt;
  window.__FIREBASE_CONFIG__ = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT.firebasestorage.app",
    messagingSenderId: "YOUR_SENDER_ID",
    appId: "YOUR_APP_ID"
  };
&lt;/script&gt;</code></pre>
        <div class="callout">
          <strong>ወሳኝ ደረጃ (Authorized domains):</strong> በ Firebase Console ውስጥ <strong>Authentication → Settings → Authorized domains</strong> ስር የ Vercel ዶሜይንዎ (<code>your-project.vercel.app</code>) መኖሩን ያረጋግጡ።
        </div>

        <h3>የተለመዱ ስህተቶች እና መፍትሄዎች (Troubleshooting)</h3>
        <table>
          <thead><tr><th>ስህተት</th><th>መፍትሄ</th></tr></thead>
          <tbody>
            <tr><td><code>auth/unauthorized-domain</code></td><td><strong>Authentication → Settings → Authorized domains</strong> ውስጥ የ Vercel ዶሜይንዎን ያክሉ።</td></tr>
            <tr><td><code>Missing or insufficient permissions</code></td><td>ተጠቃሚው መግባቱን እና <strong>Firestore Security Rules</strong> ትክክለኛውን <code>users/{userId}</code> path መፍቀዱን ያረጋግጡ።</td></tr>
            <tr><td>apiKey ስህተት (invalid-api-key)</td><td>በ <code>index.html</code> ውስጥ <code>window.__FIREBASE_CONFIG__.apiKey</code> በትክክል መቀመጡን ያረጋግጡ።</td></tr>
          </tbody>
        </table>
      `,
      exam: [
        {
          type: 'Troubleshooting',
          q: '«auth/unauthorized-domain» ስህተት በ Vercel ድረ-ገጽዎ ላይ ሲመጣ የት ገብተው ምን ታስተካክላላችሁ?',
          options: [
            'GitHub → Settings → Danger Zone ውስጥ Repository መሰረዝ',
            'Firebase Console → Authentication → Settings → Authorized domains ውስጥ የ Vercel ዶሜይንዎን ማከል',
            'manifest.json ውስጥ theme_color መቀየር',
            'sw.js ውስጥ CACHE_NAME መሰረዝ'
          ],
          answer: 1,
          explanation: 'Firebase Authentication የሚሰራው በ Authorized domains ዝርዝር ውስጥ ላሉ ዶሜይኖች ብቻ ነው።'
        },
        {
          type: 'Troubleshooting',
          q: '«FirebaseError: Missing or insufficient permissions» ሲያጋጥም መጀመሪያ ምን ያረጋግጣሉ?',
          options: [
            'ተጠቃሚው መግባቱን (Signed in) እና Firestore Security Rules የ users/{userId} መዳረሻ መፍቀዳቸውን',
            'የ CSS font-size መቀየር',
            'Vercel Build Command መጨመር',
            'የ HTML title መቀየር'
          ],
          answer: 0,
          explanation: 'Firestore Rules request.auth != null && request.auth.uid == userId የሚለውን ሕግ ሲጠይቁ ተጠቃሚው ካልገባ ወይም path ከተሳሳተ ይህ ስህተት ይመጣል።'
        },
        {
          type: 'Conceptual',
          q: 'firebaseConfig (apiKeyን ጨምሮ) በ index.html ውስጥ መቀመጡ ደህንነቱ የተጠበቀ የሚሆነው በምንድን ነው?',
          options: [
            'ማንም View Source ማድረግ ስለማይችል',
            'Firestore Security Rules የማንበብና የመጻፍ ፈቃድን በተጠቃሚው uid ስለሚቆጣጠሩ',
            'Vercel apiKeyን ስለሚደብቀው',
            'Service Worker ስለሚያጠፋው'
          ],
          answer: 1,
          explanation: 'Firebase web apiKey ለህዝብ እንዲታይ የተሰራ ነው፤ እውነተኛው ደህንነት የሚጠበቀው በ Authentication እና Firestore Security Rules ነው።'
        },
        {
          type: 'Applied MCQ',
          q: 'እያንዳንዱ ተጠቃሚ የራሱን ውሂብ ብቻ እንዲያነብና እንዲጽፍ የሚያደርገው Firestore Rule የቱ ነው?',
          options: [
            'allow read, write: if true;',
            'allow read, write: if false;',
            'allow read, write: if request.auth != null && request.auth.uid == userId;',
            'allow read: if true;'
          ],
          answer: 2,
          explanation: 'request.auth != null && request.auth.uid == userId ተጠቃሚው መግባቱንና የራሱን document ብቻ መድረሱን ያረጋግጣል።'
        },
        {
          type: 'Workflow Order',
          q: 'Firebase ለ Static PWA ለማገናኘት ትክክለኛው ቅደም ተከተል የቱ ነው?',
          options: [
            'Copy apiKey → Delete project → Enable Auth',
            'Create Project → Enable Email/Password Auth → Create Firestore & Rules → Add Web App → Paste window.__FIREBASE_CONFIG__ in index.html & add Authorized domain',
            'Add Authorized domain → Never create Firestore',
            'Write SQL schema → Connect Vercel env vars'
          ],
          answer: 1,
          explanation: 'ይህ ቅደም ተከተል Auth፣ Firestore፣ Rules እና የ Vercel ዶሜይን ትስስርን በትክክል ያሟላል።'
        },
        {
          type: 'Scenario',
          q: 'በ index.html ውስጥ window.__FIREBASE_CONFIG__ አልተቀየረም (YOUR_API_KEY ይላል)። የእኛ Offline-First PWA ምን ማድረግ አለበት?',
          options: [
            'ሙሉ በሙሉ መበላሸት (Crash)',
            'በ Local Storage ብቻ ያለ ስህተት (Graceful Local Fallback) መስራቱን መቀጠል',
            'ሁሉንም CSS ማጥፋት',
            'ማስታወሻዎቹን መሰረዝ'
          ],
          answer: 1,
          explanation: 'Offline-First አርክቴክቸር Firebase ገና ባይዋቀር እንኳን በ localStorage መስራቱን መቀጠል አለበት።'
        },
        {
          type: 'Conceptual',
          q: 'Firebase Console ውስጥ Web App config ለማግኘት የትኛው አዶ መጫን አለበት?',
          options: [
            'Web (</>)',
            'Android ብቻ',
            'Analytics',
            'Extensions'
          ],
          answer: 0,
          explanation: 'ለድረ-ገጽ (Web / PWA) firebaseConfig የሚገኘው Web (</>) አዶ ሲጫን ነው።'
        },
        {
          type: 'Troubleshooting',
          q: 'Sign-up ሲሞከር "auth/operation-not-allowed" ስህተት መጣ። መፍትሄው ምንድን ነው?',
          options: [
            'Authentication → Sign-in method ውስጥ Email/Passwordን Enable አድርጎ Save ማድረግ',
            'Firestore Database መሰረዝ',
            'manifest.json መቀየር',
            'Print ማድረግ'
          ],
          answer: 0,
          explanation: 'Email/Password sign-in method ካልነቃ Firebase ምዝገባን አይፈቅድም።'
        },
        {
          type: 'Applied MCQ',
          q: 'Firestore Security Rules ከተቀየሩ በኋላ ተግባራዊ እንዲሆኑ የትኛውን ቁልፍ መጫን አለብዎት?',
          options: [
            'Publish',
            'Cancel',
            'Export',
            'Clear'
          ],
          answer: 0,
          explanation: 'በ Rules editor የተደረገ ለውጥ Publish ካልተጫነ አይተገበርም።'
        },
        {
          type: 'Conceptual',
          q: 'Firestore Database ስንፈጥር ለጀማሪ በ Production mode መጀመር ለምን ይመከራል?',
          options: [
            'ውሂቡን ለሁሉም ክፍት ስለሚያደርገው',
            'በነባሪነት ያልተፈቀደ መዳረሻን ስለሚዘጋ እና ደህንነቱ የተጠበቀ ስለሆነ',
            'ኢንተርኔት ስለማይፈልግ',
            'SQL ስለሚጠቀም'
          ],
          answer: 1,
          explanation: 'Production mode የዳታቤዙን ደህንነት ከመጀመሪያው ይጠብቃል።'
        }
      ]
    },
    {
      id: 'ch5-supabase',
      shortTitle: '5. Supabase ውሳኔ',
      title: '5. Supabase (ውሳኔና መቼ እንደሚያስፈልግ)',
      subtitle: 'ለምን በአሁኑ የጥናት PWAዎች እንደማያስፈልግ፣ ከ Firebase ጋር ያለው ልዩነት እና SQL/PostgreSQL መቼ እንደሚያስፈልግ',
      notesHtml: `
        <h3>አጠቃላይ እይታ (Overview)</h3>
        <p><strong>Supabase</strong> ጠንካራ የ <strong>PostgreSQL</strong> ዳታቤዝ፣ <strong>SQL</strong> እና <strong>Backend API</strong> የሚሰጥ መድረክ ነው። ሆኖም ጥሩ ምህንድስና ማለት <em>መቼ መጠቀም እንደሌለብን</em> ማወቅም ጭምር ነው።</p>

        <h3>ለምን በአሁኑ የጥናት PWAዎች አያስፈልግም?</h3>
        <ul>
          <li>የአሁኑ የጥናት <strong>Offline-First PWA</strong> ፍላጎቶች ቀላል ናቸው፦ መግቢያ (Auth) እና የግል ውሂብ ማመሳሰል (Per-user Cloud Sync)።</li>
          <li><strong>Firebase (Auth + Firestore)</strong> እነዚህን ፍላጎቶች ያለምንም ተጨማሪ ሰርቨርና ውስብስብ ቅንብር በቀጥታ ከ Static HTML ጋር ያሟላል።</li>
          <li>ሁለት ዳታቤዞችን (Firebase + Supabase) አብሮ መጠቀም ውስብስብነትን እና የስህተት እድልን ይጨምራል።</li>
        </ul>

        <h3>ከ Firebase ጋር ያለው ዋና ልዩነት</h3>
        <table>
          <thead><tr><th>ባህሪ</th><th>Firebase (Firestore)</th><th>Supabase (PostgreSQL)</th></tr></thead>
          <tbody>
            <tr><td><strong>የዳታቤዝ አይነት</strong></td><td>NoSQL (Document / JSON)</td><td>SQL (Relational Tables)</td></tr>
            <tr><td><strong>Offline-First ድጋፍ</strong></td><td>አብሮ የተሰራ በጣም ጠንካራ ድጋፍ</td><td>ተጨማሪ ኮድ/ቤተ-መጻሕፍት ይፈልጋል</td></tr>
            <tr><td><strong>ለ Static PWA ተስማሚነት</strong></td><td>በጣም ቀላል (<code>firebaseConfig</code>)</td><td>ጥሩ ነው፣ ግን SQL Schema ንድፍ ይፈልጋል</td></tr>
          </tbody>
        </table>

        <h3>PostgreSQL / SQL (Supabase) መቼ ያስፈልጋል?</h3>
        <ul>
          <li>ውስብስብ የሰንጠረዥ ግንኙነቶች (Complex Relational Joins) ሲያስፈልጉ (ለምሳሌ፦ ሙሉ የትምህርት ቤት አስተዳደር፣ ክፍያና የሂሳብ መዝገብ)።</li>
          <li>የላቀ የ SQL ሪፖርት፣ ፍለጋ (Full-Text Search) ወይም የፋይናንስ ስሌት (ACID Transactions) ሲያስፈልግ።</li>
          <li>ፕሮጀክቱ ከግል የጥናት PWA አልፎ ወደ ትልቅ የብዙ-ተጠቃሚ (Multi-tenant Enterprise) ስርዓት ሲያድግ።</li>
        </ul>
      `,
      exam: [
        {
          type: 'Conceptual',
          q: 'ለአሁኑ የጥናት Offline-First PWA Supabase የማያስፈልገው ዋናው ምክንያት ምንድን ነው?',
          options: [
            'Supabase በኢትዮጵያ ስለማይሰራ',
            'የጥናት PWA ፍላጎት (Auth + per-user sync) በ Firebase ብቻ በቀላሉ ስለሚሟላ እና ሁለት ዳታቤዝ ውስብስብነት ስለሚጨምር',
            'Supabase HTTPS ስለሌለው',
            'PWA ከ SQL ጋር ፈጽሞ ስለማይሰራ'
          ],
          answer: 1,
          explanation: 'አንድ የእውነት ምንጭ (Single Source of Truth) መያዝ ኮዱን ቀላልና አስተማማኝ ያደርገዋል።'
        },
        {
          type: 'Scenario',
          q: 'አዲስ ፕሮጀክትዎ የተማሪዎች ክፍያ፣ መምህራን፣ ክፍሎች እና ውስብስብ የ SQL ሪፖርቶችን (Joins) ይፈልጋል። የቱን ይመርጣሉ?',
          options: [
            'localStorage ብቻ',
            'Supabase (PostgreSQL / SQL)',
            'manifest.json',
            'sw.js'
          ],
          answer: 1,
          explanation: 'ውስብስብ relational joins እና SQL ሪፖርቶች ሲያስፈልጉ Supabase (PostgreSQL) ተመራጭ ነው።'
        },
        {
          type: 'Applied MCQ',
          q: 'በ Firebase እና Supabase መካከል ያለው መሠረታዊ የዳታቤዝ አይነት ልዩነት ምንድን ነው?',
          options: [
            'Firebase NoSQL (Document) ሲሆን Supabase PostgreSQL (Relational SQL) ነው',
            'ሁለቱም የ CSS framework ናቸው',
            'Supabase የምስል ማከማቻ ብቻ ነው',
            'Firebase ሰንጠረዦችን ብቻ ይጠቀማል'
          ],
          answer: 0,
          explanation: 'Firestore Document/NoSQL ሲሆን Supabase ደግሞ Relational SQL (PostgreSQL) ነው።'
        },
        {
          type: 'Troubleshooting',
          q: 'አንድ ጀማሪ በአንድ ቀላል የጥናት PWA ውስጥ Firebase እና Supabaseን በአንድ ጊዜ አገናኝቶ የማመሳሰል ግጭት (Sync Conflict) ተፈጠረ። መፍትሄው ምንድን ነው?',
          options: [
            'ሶስተኛ ዳታቤዝ መጨመር',
            'አንድ የእውነት ምንጭ (Single Source of Truth — Firebase ብቻ) መምረጥ እና ሌላውን ማስወገድ',
            'Service Worker መሰረዝ',
            'Dark Mode ማብራት'
          ],
          answer: 1,
          explanation: 'ሁለት ዳታቤዞችን ያለ አስፈላጊ ምክንያት ማቀላቀል የ sync ስህተትና የጥገና ጫና ያመጣል።'
        },
        {
          type: 'Conceptual',
          q: 'በዚህ የጥናት መድረክ "Single Source of Truth" ማለት ምን ማለት ነው?',
          options: [
            'ውሂብ በአንድ የታመነ ቦታ ብቻ (Firebase + localStorage mirror) እንዲመራ ማድረግ',
            'ሁለት የተለያዩ ዳታቤዞችን በየቀኑ መቀየር',
            'ሁሉንም ነገር በ README መጻፍ',
            'Password ሳይጠቀሙ መግባት'
          ],
          answer: 0,
          explanation: 'አንድ ግልጽ የውሂብ ምንጭ መኖሩ የውሂብ መጣረስን (Inconsistency) ይከላከላል።'
        },
        {
          type: 'Applied MCQ',
          q: 'ከሚከተሉት ውስጥ ለ Supabase / PostgreSQL ተስማሚ ምሳሌ የቱ ነው?',
          options: [
            'የግል ማስታወሻ ዝርዝር',
            'የፋይናንስ ሂሳብ መዝገብ ከ ACID transactions እና multi-table joins ጋር',
            'ነጠላ ቆጣሪ (Counter) ገጽ',
            'የማይለወጥ (Static) የምስል ጋለሪ'
          ],
          answer: 1,
          explanation: 'የፋይናንስ ግብይቶችና የብዙ-ሰንጠረዥ ግንኙነቶች የ PostgreSQL ጠንካራ ጎኖች ናቸው።'
        },
        {
          type: 'Scenario',
          q: 'በአሁኑ ቀላል የጥናት መተግበሪያዎ ውስጥ Offline-First ድጋፍ በጣም አስፈላጊ ነው። በትንሽ ኮድ የቱ ይቀላል?',
          options: [
            'Firebase (Firestore + localStorage)',
            'ብጁ SQL server መገንባት',
            'CSV ፋይሎችን በኢሜይል መላክ',
            'ምንም ዳታቤዝ አለመጠቀም'
          ],
          answer: 0,
          explanation: 'Firebase ለ Static PWAዎች በጣም ቀላል እና ጠንካራ የ offline sync ድጋፍ ይሰጣል።'
        },
        {
          type: 'Conceptual',
          q: 'Supabase የሚመረጠው በየትኛው የፕሮጀክት እድገት ደረጃ ነው?',
          options: [
            'በመጀመሪያው "Hello World" ቀን',
            'ፕሮጀክቱ ውስብስብ SQL queries፣ joins ወይም relational data integrity ሲፈልግ',
            'HTML ፋይል ሲጠፋ',
            'Print/PDF ሲያስፈልግ'
          ],
          answer: 1,
          explanation: 'ቴክኖሎጂ መመረጥ ያለበት እንደ እውነተኛው የፕሮጀክት ፍላጎት (Requirements) ነው።'
        },
        {
          type: 'Applied MCQ',
          q: 'ለ Static / Build-less PWA ምንም backend server ሳያስፈልግ ቀላል Auth የሚሰጠው የቱ ነው?',
          options: [
            'Firebase Authentication (Email/Password)',
            'CSS Grid',
            'GitHub README',
            'SVG Icon'
          ],
          answer: 0,
          explanation: 'Firebase Authentication በቀጥታ ከ client-side JS ይሰራል።'
        },
        {
          type: 'Conceptual',
          q: 'በ Supabase ውሳኔ ክፍል ውስጥ ዋናው ትምህርት ምንድን ነው?',
          options: [
            'ሁልጊዜ አዲሱን መሳሪያ ሁሉ መጫን አለብን',
            'ከፍላጎት በላይ ውስብስብነት (Over-engineering) ሳንጨምር ትክክለኛውን መሳሪያ መምረጥ',
            'Firebase ፈጽሞ መጥፎ ነው',
            'PWA ሁልጊዜ SQL ይፈልጋል'
          ],
          answer: 1,
          explanation: 'ጥሩ ምህንድስና ቀላልና አስተማማኝ መፍትሄን መምረጥ ነው።'
        }
      ]
    },
    {
      id: 'ch6-pwa',
      shortTitle: '6. PWA & ውህደት',
      title: '6. የ PWAና የመጨረሻ ውህደት (Offline-First PWA & End-to-End Workflow)',
      subtitle: 'Service Worker (sw.js)፣ manifest.json / manifest.webmanifest፣ Local Storage፣ Cloud Sync እና Console Check',
      notesHtml: `
        <h3>አጠቃላይ እይታ (Overview)</h3>
        <p><strong>PWA (Progressive Web App)</strong> ድረ-ገጽዎን እንደ እውነተኛ የስልክ ወይም የኮምፒውተር አፕሊኬሽን እንዲጫን እና ኢንተርኔት በሌለበት ጊዜ (<strong>Offline-First</strong>) እንዲሰራ ያደርገዋል።</p>

        <h3>ደረጃ 1፦ ሰርቪስ ወርከር (Service Worker - <code>sw.js</code>)</h3>
        <p><code>sw.js</code> ዋና ዋና ፋይሎችን (<code>index.html</code>, <code>styles.css</code>, <code>app.js</code>, <code>data/chapters.js</code>, <code>manifest.json</code>, <code>manifest.webmanifest</code>) በአሳሹ <strong>Cache</strong> ውስጥ ያስቀምጣል።</p>
        <ul>
          <li>አዲስ ለውጥ ሲያደርጉ የ <code>CACHE_NAME</code> ስሪት (Version) መጨመርን (ለምሳሌ <code>v1 → v2</code>) አይርሱ።</li>
          <li>በ <code>activate</code> ክስተት ላይ የቆዩ caches እንዲሰረዙ ያድርጉ።</li>
        </ul>

        <h3>ደረጃ 2፦ ማኒፌስት (<code>manifest.json</code> እና <code>manifest.webmanifest</code>)</h3>
        <p>የአፕሊኬሽኑን ስም (<code>name</code>/<code>short_name</code>)፣ ቀለሞች (<code>theme_color</code>/<code>background_color</code>)፣ አዶዎች (<code>icons</code>) እና <code>"display": "standalone"</code> ይይዛል። በ <code>index.html</code> <code>&lt;head&gt;</code> ውስጥ ይገናኛል፦</p>
        <pre><code>&lt;link rel="manifest" href="./manifest.webmanifest"&gt;</code></pre>

        <h3>ደረጃ 3፦ የአካባቢ ማከማቻ (Local Storage) እና የደመና ማመሳሰል (Cloud Sync)</h3>
        <ol>
          <li>ተጠቃሚው የሚያደርጋቸው ለውጦች (የተጠናቀቁ ምዕራፎች፣ የፈተና ውጤቶች፣ ገጽታ) መጀመሪያ በ <strong>localStorage</strong> ውስጥ ወዲያውኑ ይቀመጣሉ።</li>
          <li>ኢንተርኔት ሲኖር እና ተጠቃሚው ሲገባ (Signed in)፣ ውሂቡ ወደ <strong>Firebase Firestore</strong> ይላካል (Cloud Sync)።</li>
        </ol>

        <h3>ደረጃ 4፦ የመጨረሻ ማረጋገጫ (Hard Refresh & Console Check)</h3>
        <ul>
          <li><strong>Hard Refresh:</strong> <code>Ctrl + Shift + R</code> (Mac: <code>Cmd + Shift + R</code>)</li>
          <li><strong>Console Check:</strong> <code>F12 → Console</code> ምንም ቀይ የ JS ስህተት አለመኖሩን ያረጋግጡ።</li>
          <li><strong>Application Check:</strong> <code>F12 → Application</code> ውስጥ <strong>Manifest</strong> እና <strong>Service Workers</strong> በትክክል መመዝገባቸውን ያረጋግጡ።</li>
        </ul>

        <h3>የተለመዱ ስህተቶች እና መፍትሄዎች (Troubleshooting)</h3>
        <table>
          <thead><tr><th>ስህተት</th><th>መፍትሄ</th></tr></thead>
          <tbody>
            <tr><td>የቆየው ገጽ (Old Cache) አሁንም መታየቱ</td><td>በ <code>sw.js</code> ውስጥ <code>CACHE_NAME</code> ስሪት ይጨምሩ፣ ከዚያ DevTools → Service Workers → Update & Hard Refresh ያድርጉ።</td></tr>
            <tr><td>"Install App" አማራጭ አለመታየቱ</td><td><strong>HTTPS</strong>፣ ትክክለኛ <code>manifest.json</code>/<code>manifest.webmanifest</code> አዶዎች እና Service Worker መመዝገቡን ያረጋግጡ።</td></tr>
            <tr><td>Offline ሲሆን ውሂብ መጥፋቱ</td><td>ሁሉም እድገት መጀመሪያ በ <code>localStorage</code> ውስጥ መቀመጡን ያረጋግጡ።</td></tr>
          </tbody>
        </table>

        <h3>የሥርዓቱ ትስስርና ሪሌሽንሺፕ (System Correlation & Relationship Map)</h3>
        <pre><code>Arena AI (Working Branch)
  ⇄ GitHub (PR + GitHub Actions CI Gate: node --check & JSON validation)
  → Vercel (Git Webhook Auto-Deploy: Framework Other, empty Build Command, "." Output Dir)
  → Browser (index.html + window.__FIREBASE_CONFIG__ + sw.js + localStorage)
  ⇄ Firebase (Auth + Firestore Cloud Sync + Authorized domains trust)</code></pre>
        <ol>
          <li><strong>Arena AI ↔ GitHub (CI Gate):</strong> ኮድ በ <strong>Working Branch</strong> ላይ ተጽፎ በ <strong>PR</strong> ይላካል፤ <strong>GitHub Actions</strong> <code>node --check</code> እና የ <code>manifest.json</code> / <code>manifest.webmanifest</code> <strong>JSON validation</strong> ያረጋግጣል።</li>
          <li><strong>GitHub → Vercel (Auto-Deploy):</strong> በ <strong>Git Webhook / Import Integration</strong> (<code>Framework Preset: Other</code>፣ ባዶ <code>Build Command</code>፣ <code>.</code> <code>Output Directory</code>) አማካኝነት በ <code>main</code> <strong>Merge</strong> ጊዜ <strong>Auto-Deploy</strong> ይከሰታል።</li>
          <li><strong>Vercel → Browser → Firebase (Build-less Flow):</strong> Server Env Injection በ build-less static HTML ውስጥ ስለማይሠራ፣ <code>window.__FIREBASE_CONFIG__</code> በ <code>index.html</code> ውስጥ ይቀመጣል እና Browser-side JS ወደ <strong>Firebase Auth & Firestore</strong> በቀጥታ ይደውላል።</li>
          <li><strong>Firebase ↔ Vercel (Domain Trust):</strong> <code>auth/unauthorized-domain</code> ስህተትን ለማስወገድ በ <strong>Firebase Console (Authentication → Settings → Authorized domains)</strong> ውስጥ የ Vercel ዶሜይን መግባት አለበት።</li>
          <li><strong>Offline-First Loop:</strong> <code>localStorage</code> (Instant local write) + <code>sw.js</code> (Cache) + <strong>Firestore</strong> (Cloud sync when online)።</li>
        </ol>
      `,
      exam: [
        {
          type: 'Troubleshooting',
          q: 'አዲስ ባህሪ Deploy አድርገው ነገር ግን አሳሽዎ አሁንም የቆየውን ገጽ እያሳየ ነው። በ sw.js ውስጥ ምን ማስተካከል አለብዎት?',
          options: [
            'manifest.json መሰረዝ',
            'CACHE_NAME ስሪት (Version) መጨመር (ለምሳሌ ከ v1 ወደ v2) እና Hard Refresh ማድረግ',
            'Firebase apiKey መቀየር',
            'CSS ፋይል መሰረዝ'
          ],
          answer: 1,
          explanation: 'CACHE_NAME ሲቀየር አዲሱ Service Worker በ activate ጊዜ የቆየውን cache አጥፍቶ አዲሱን ያስቀምጣል።'
        },
        {
          type: 'Conceptual',
          q: 'በ Offline-First PWA ውስጥ "localStorage መጀመሪያ፣ Cloud Sync በመቀጠል" የሚለው መርህ ምን ጥቅም አለው?',
          options: [
            'ኢንተርኔት ባይኖርም አፕሊኬሽኑ በፍጥነት እንዲሰራ እና ውሂብ እንዳይጠፋ',
            'HTTPS እንዳያስፈልግ',
            'HTML እንዳይጻፍ',
            'GitHub Actions እንዳይሮጥ'
          ],
          answer: 0,
          explanation: 'Local-first storage ፈጣን ምላሽና አስተማማኝ offline ተሞክሮ ይሰጣል።'
        },
        {
          type: 'Applied MCQ',
          q: 'PWA በስልክ ላይ እንደ ራሱን የቻለ አፕሊኬሽን (ያለ አሳሽ አድራሻ አሞሌ) እንዲከፈት በ manifest ውስጥ ምን መቀመጥ አለበት?',
          options: [
            '"display": "standalone"',
            '"display": "none"',
            '"theme_color": "error"',
            '"lang": "0"'
          ],
          answer: 0,
          explanation: '"display": "standalone" አፕሊኬሽኑን እንደ native app በራሱ መስኮት ያሳያል።'
        },
        {
          type: 'Troubleshooting',
          q: 'በአሳሽ DevTools (F12) ውስጥ የ Service Worker እና Manifest ሁኔታ የሚረጋገጠው በየትኛው ትር ውስጥ ነው?',
          options: [
            'Application ትር',
            'Elements ትር ብቻ',
            'Memory ትር',
            'Security ትር ብቻ'
          ],
          answer: 0,
          explanation: 'Application ትር ውስጥ Manifest፣ Service Workers፣ Cache Storage እና Local Storage ይገኛሉ።'
        },
        {
          type: 'Workflow Order',
          q: 'የ End-to-End PWA ህትመትና ማረጋገጫ ቅደም ተከተል የቱ ነው?',
          options: [
            'Hard Refresh → Build → Merge',
            'Code & local smoke tests → GitHub PR & CI green → Merge to main → Vercel Deploy → Hard Refresh & Console/Application Check',
            'Delete sw.js → Merge → Deploy',
            'Enable Supabase → Clear localStorage'
          ],
          answer: 1,
          explanation: 'ይህ ሙሉ የምህንድስና ፍሰት ከኮድ እስከ ቀጥታ ማረጋገጫ ድረስ ስህተትን ይከላከላል።'
        },
        {
          type: 'Scenario',
          q: 'ተጠቃሚው ኢንተርኔት ሳይኖረው የምዕራፍ 1ን ፈተና ጨረሰ። ኢንተርኔት ሲመለስ ምን መሆን አለበት?',
          options: [
            'ውጤቱ መጥፋት አለበት',
            'ውጤቱ በ localStorage ተቀምጦ፣ ተጠቃሚው signed in ከሆነ ወደ Firebase Firestore መመሳሰል አለበት',
            'ድረ-ገጹ 404 ማሳየት አለበት',
            'Cache መሰረዝ አለበት'
          ],
          answer: 1,
          explanation: 'Offline የተመዘገበ ውጤት መጀመሪያ localStorage ላይ ይቀመጣል፣ ከዚያም online ሲሆን sync ይደረጋል።'
        },
        {
          type: 'Applied MCQ',
          q: 'Service Worker (sw.js) እንዲመዘገብ የትኛው መስፈርት ግድ ነው?',
          options: [
            'ድረ-ገጹ በ HTTPS (ወይም localhost) መሆን አለበት',
            'Supabase መኖር አለበት',
            'PDF ማተም አለበት',
            'Dark Mode መብራት አለበት'
          ],
          answer: 0,
          explanation: 'ለደህንነት ሲባል Service Workers በ HTTPS ወይም localhost ላይ ብቻ ይሰራሉ።'
        },
        {
          type: 'Conceptual',
          q: 'በ Chrome/Edge ላይ Hard Refresh ለማድረግ የሚጠቅመው ቁልፍ ጥምረት የቱ ነው?',
          options: [
            'Ctrl + Shift + R (Mac: Cmd + Shift + R)',
            'Alt + F4',
            'Ctrl + P',
            'Ctrl + S'
          ],
          answer: 0,
          explanation: 'Hard Refresh የአሳሹን cache ችላ ብሎ አዲሱን ፋይል ከሰርቨር ያመጣል።'
        },
        {
          type: 'Troubleshooting',
          q: 'manifest.webmanifest እና manifest.json ሁለቱም እንዲኖሩና በ CI እንዲፈተሹ ማድረግ ለምን ይጠቅማል?',
          options: [
            'የተለያዩ አሳሾችንና ፍተሻዎችን (Browser & tooling compatibility) በአንድ ጊዜ ለማሟላት',
            'የኮዱን መጠን ለመቀነስ ብቻ',
            'Firebase apiKeyን ለመደበቅ',
            'CSS ለመተካት'
          ],
          answer: 0,
          explanation: 'ሁለቱም መኖራቸው እና JSON መረጋገጣቸው ከሁሉም አሳሾችና CI ፍተሻዎች ጋር ተስማሚነትን ይጨምራል።'
        },
        {
          type: 'Scenario',
          q: 'የመጨረሻው የ DevTools Console Check ምን ማሳየት አለበት?',
          options: [
            '10 ቀይ የ ReferenceError መልዕክቶች',
            '0 ቀይ የ JavaScript ስህተቶች (Zero Red Console Errors)',
            'የ 404 ማስጠንቀቂያዎች',
            'invalid-api-key'
          ],
          answer: 1,
          explanation: 'ንጹህ Production PWA በ Console ውስጥ 0 ቀይ ስህተቶች ሊኖሩት ይገባል።'
        },
        {
          type: 'Scenario',
          q: 'Arena AI ↔ GitHub → Vercel ትስስር ላይ አዲስ PR ወደ main ከተዋሃደ በኋላ Vercel Auto-Deploy አልተነሳም ወይም CI ቀይ ሆነ። የመጀመሪያው ማረጋገጫ የቱ ነው?',
          options: [
            'GitHub Actions (node --check & JSON validation) ማለፉን እና Vercel Git Webhook / Output Directory (".") ትክክል መሆኑን መፈተሽ',
            'የኮምፒውተር ድምጽ መጨመር',
            'window.__FIREBASE_CONFIG__ መሰረዝ',
            'Dark Mode ማጥፋት'
          ],
          answer: 0,
          explanation: 'በዚህ ትስስር GitHub Actions CI Gate ስህተትን ይይዛል፤ Vercel ደግሞ በ Git Webhook ከ main merge ጋር ተሳስሮ Auto-Deploy ያደርጋል።'
        },
        {
          type: 'Troubleshooting',
          q: 'በ Vercel ላይ የታተመው Build-less Static PWA ላይ Login ሲሞከር «auth/unauthorized-domain» መጣ፣ እንዲሁም Server Env Injection አልሠራም። ሁለቱም ትስስሮች እንዴት ይስተካከላሉ?',
          options: [
            'Firebase ቁልፎችን በ index.html (window.__FIREBASE_CONFIG__) አስቀምጦ፣ በ Firebase Console → Authentication → Settings → Authorized domains ውስጥ የ Vercel ዶሜይን ማከል',
            'process.envን በ index.html መጻፍ ብቻ',
            'sw.js መሰረዝ',
            'README.md መቀየር'
          ],
          answer: 0,
          explanation: 'Build-less static HTML ውስጥ Server Env Injection ስለማይሠራ window.__FIREBASE_CONFIG__ ያስፈልጋል፤ domain trust ደግሞ በ Firebase Authorized domains ይረጋገጣል።'
        },
        {
          type: 'Workflow Order',
          q: 'የ Offline-First Loop ትክክለኛው የውሂብና የፋይል ፍሰት የቱ ነው?',
          options: [
            'Firestore → Delete cache → Crash when offline',
            'localStorage (Instant local write) + sw.js (Cache) → Firestore (Cloud sync when online & signed in)',
            'GitHub Actions → localStorage → No browser cache',
            'Vercel Build Command → SQL → Offline error'
          ],
          answer: 1,
          explanation: 'Offline-First Loop መጀመሪያ localStorage ላይ ይጽፋል፣ sw.js ፋይሎችን cache ያደርጋል፣ ከዚያ ኢንተርኔት ሲኖር ወደ Firestore ያመሳስላል።'
        }
      ]
    },
    {
      id: 'final-exam',
      shortTitle: '★ የማጠቃለያ ፈተና',
      title: 'የማጠቃለያ አጠቃላይ ፈተና (Final Comprehensive Exam)',
      subtitle: 'ከ 6ቱም ምዕራፎች የተውጣጡ 12 ጥልቅ የትግበራ እና የችግር መፍቻ (Scenario & Troubleshooting) ጥያቄዎች',
      notesHtml: `
        <h3>የማጠቃለያ ፈተና መመሪያ</h3>
        <p>ይህ <strong>የማጠቃለያ አጠቃላይ ፈተና (Final Comprehensive Exam)</strong> ከ 6ቱም ምዕራፎች (Arena AI፣ GitHub &amp; GitHub Actions፣ Vercel፣ Firebase፣ Supabase ውሳኔ እና Offline-First PWA) የተውጣጡ 12 ጥልቅ ጥያቄዎችን ይዟል።</p>
        <div class="callout">
          <strong>እንዴት ይጀመራል?</strong> ከላይ ያለውን <strong>«የምዕራፍ ፈተና (Chapter Exam)»</strong> የሚለውን ትር በመጫን ፈተናውን ይውሰዱ።
        </div>
        <h3>የምዘና መስፈርት</h3>
        <ul>
          <li><strong>90% – 100%:</strong> ድንቅ (Mastery Level) — ፕሮጀክትዎን በራስ-መተማመን መምራት ይችላሉ።</li>
          <li><strong>70% – 89%:</strong> በጣም ጥሩ — ያመለጡዎትን ጥያቄዎች ማብራሪያ ይከልሱ።</li>
          <li><strong>ከ 70% በታች:</strong> ሙሉ ማብራሪያውን (Complete Notes) እንደገና አንብበው ፈተናውን ይድገሙ።</li>
        </ul>
      `,
      exam: [
        {
          type: 'Workflow Order',
          q: '1. ከዜሮ እስከ ሄሮ የቀጥታ ህትመት ሙሉው ፍሰት (End-to-End Stack) የቱ ነው?',
          options: [
            'Arena AI (Working Branch) → GitHub PR & Actions (node --check) → Merge to main → Vercel Static Deploy → Firebase Sync & PWA',
            'Direct edit in main → Skip tests → Delete sw.js',
            'Supabase SQL → No GitHub → HTTP only',
            'Print/PDF → Email files → No CI'
          ],
          answer: 0,
          explanation: 'ይህ ፍሰት ኮድ፣ CI፣ Static Hosting፣ Cloud Sync እና Offline-First PWAን በአንድ የተደራጀ መስመር ያገናኛል።'
        },
        {
          type: 'Troubleshooting',
          q: '2. በ Vercel ላይ Login ሲሞከር «auth/unauthorized-domain» መጣ። መፍትሄው የት ነው?',
          options: [
            'Firebase Console → Authentication → Settings → Authorized domains',
            'GitHub → Actions → Disable',
            'manifest.json → icons',
            'styles.css → :root'
          ],
          answer: 0,
          explanation: 'የ Vercel ዶሜይንዎ በ Firebase Authorized domains ውስጥ መታከል አለበት።'
        },
        {
          type: 'Conceptual',
          q: '3. ለ Build-less Static PWA በ Vercel ላይ Environment Variables በ index.html ውስጥ የማይገቡት ለምንድን ነው?',
          options: [
            'No Server Env Injection into Static HTML — build/server step ስለሌለ',
            'JavaScript ስለማይሰራ',
            'manifest.json ስለሚከለክል',
            'Dark Mode ስለሚያጠፋው'
          ],
          answer: 0,
          explanation: 'በ build-less static ድረ-ገጽ ውስጥ client config በ window.__FIREBASE_CONFIG__ መቀመጥ አለበት።'
        },
        {
          type: 'Applied MCQ',
          q: '4. በ .github/workflows/ci.yml ውስጥ JavaScript ፋይሎችን በፍጥነት ለመፈተሽ የምንጠቀመው ትዕዛዝ የቱ ነው?',
          options: [
            'node --check <file.js>',
            'npm uninstall all',
            'git delete --force',
            'window.alert()'
          ],
          answer: 0,
          explanation: 'node --check የአገባብ ስህተቶችን (syntax errors) ሳያስኬድ ይፈትሻል።'
        },
        {
          type: 'Troubleshooting',
          q: '5. Deploy ከተደረገ በኋላ አሳሹ የቆየውን UI ካሳየ ምን ታደርጋላችሁ?',
          options: [
            'በ sw.js ውስጥ CACHE_NAME ስሪት ጨምሮ Hard Refresh (Ctrl+Shift+R) ማድረግ',
            'Repositoryን መሰረዝ',
            'Firestore Rules ማጥፋት',
            'አዲስ ኮምፒውተር መግዛት'
          ],
          answer: 0,
          explanation: 'አዲስ CACHE_NAME የቆየውን Service Worker cache በአዲስ እንዲተካ ያደርጋል።'
        },
        {
          type: 'Conceptual',
          q: '6. ለአሁኑ የጥናት PWA Firebase (Auth + Firestore) ብቻ መጠቀም ከ Firebase + Supabase አብሮ ከመጠቀም የሚበልጠው ለምንድን ነው?',
          options: [
            'አንድ የእውነት ምንጭ (Single Source of Truth) ስለሆነ እና ውስብስብነትን ስለሚቀንስ',
            'Supabase በፍጹም ስለማይሰራ',
            'HTML ከ SQL ጋር ስለማይገናኝ',
            'Vercel Firebase ብቻ ስለሚፈቅድ'
          ],
          answer: 0,
          explanation: 'ቀላል የጥናት PWA በ Firebase ብቻ ሙሉ በሙሉ ይሰራል።'
        },
        {
          type: 'Scenario',
          q: '7. Arena AI የ firebaseConfig ቅንብርን እንዳይነካ እንዴት ትቆጣጠራላችሁ?',
          options: [
            'በፕሮምፕቱ ውስጥ "window.__FIREBASE_CONFIG__ን አትንካ" ብሎ ግልጽ ገደብ በማስቀመጥ እና PR Diff በመገምገም',
            'ምንም PR ሳይገመግሙ Merge በማድረግ',
            'በ main ቅርንጫፍ ላይ ብቻ በመስራት',
            'CI በማጥፋት'
          ],
          answer: 0,
          explanation: 'ግልጽ prompt ገደቦች እና PR review አላስፈላጊ ለውጦችን ይከላከላሉ።'
        },
        {
          type: 'Applied MCQ',
          q: '8. Firestore ውስጥ ተጠቃሚ A የተጠቃሚ B ውሂብ እንዳያነብ የሚከለክለው ሕግ የቱ ነው?',
          options: [
            'allow read, write: if request.auth != null && request.auth.uid == userId;',
            'allow read, write: if true;',
            'allow read: if request.auth == null;',
            'match /{doc=**} { allow write: if true; }'
          ],
          answer: 0,
          explanation: 'በ uid ማረጋገጥ የእያንዳንዱን ተጠቃሚ ውሂብ ይጠብቃል።'
        },
        {
          type: 'Scenario',
          q: '9. ተጠቃሚው ኢንተርኔት ሳይኖረው አፕሊኬሽኑን ከፍቶ ፈተና ሰራ። ውጤቱ መጀመሪያ የት ይቀመጣል?',
          options: [
            'በ localStorage ውስጥ',
            'በ GitHub Actions Logs ውስጥ',
            'በ Vercel Settings ውስጥ',
            'የትም አይቀመጥም'
          ],
          answer: 0,
          explanation: 'Offline-First አፕሊኬሽን መጀመሪያ localStorage ላይ ይጽፋል፣ online ሲሆን ደግሞ ወደ Firestore ያመሳስላል።'
        },
        {
          type: 'Applied MCQ',
          q: '10. ለ Vercel Static Build-less ፕሮጀክት ትክክለኛው Output Directory ምንድን ነው?',
          options: [
            '. (Root)',
            'dist/build/server',
            'node_modules',
            '.git'
          ],
          answer: 0,
          explanation: 'index.html በ root ማውጫ ውስጥ ስለሆነ Output Directory "." ይሆናል።'
        },
        {
          type: 'Conceptual',
          q: '11. PostgreSQL / SQL (Supabase) የሚያስፈልግበት ትክክለኛ ሁኔታ የቱ ነው?',
          options: [
            'ውስብስብ relational joins፣ የፋይናንስ transactions እና የላቀ SQL ሪፖርቶች ሲያስፈልጉ',
            'የ CSS Dark Mode ሲሰራ',
            'SVG icon ሲታከል',
            'Print/PDF ሲጫን'
          ],
          answer: 0,
          explanation: 'Relational data integrity እና complex joins የ SQL ዳታቤዝ ዋና ጥቅሞች ናቸው።'
        },
        {
          type: 'Troubleshooting',
          q: '12. በ PR ላይ manifest.webmanifest JSON Validation ቢወድቅ ምን ያደርጋሉ?',
          options: [
            'በ manifest.webmanifest ውስጥ የኮማ/ቅንፍ/ጥቅስ ስህተት አስተካክለው JSON.parse ፍተሻውን ማለፍ',
            'PRን ቀጥታ Merge ማድረግ',
            'index.htmlን መሰረዝ',
            'Domain መቀየር'
          ],
          answer: 0,
          explanation: 'ትክክለኛ JSON ቅርጸት ለ PWA መጫን እና ለአረንጓዴ CI ግድ ነው።'
        }
      ]
    }
  ]
};
