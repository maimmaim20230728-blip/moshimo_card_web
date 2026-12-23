/* もしもカード・そよぎ 多言語テーブル(SPEC_V1・12言語)
   ・window.MOSHIMO_I18N = { ja, en, de, fr, es, it, pt, nl, sv, ko, zh, ar }
   ・キー構造は全言語で完全一致(_check.js が ja を正としてキー構造・配列要素数を機械照合)
   ・ja(正)+ en(下書き)は手書き。de〜ar の10言語は Workflow(翻訳→ネイティブ検証)で生成(2026-07-23)
   ・クレジット(set.credit)は全言語で「Soyogi / SOYOGI」の名前を必ず残す
   ・{n} は app.js が実値に差し替えるプレースホルダ(訳文でも記号のまま残す)
   ・set.lang は言語切替ラベルなので全言語 'ことば / Language' 固定
   ・配列(fsSizes等)は選択肢の並び。全言語で要素数を揃える
   ・ar は RTL。app.js が ar のとき document.dir='rtl' にする
   ・edit.allOptional=かきこみ画面の全体案内(どの項目も任意)。show.call=緊急連絡先の発信ボタン(2026-07-23追加)
   ・show.written=みせる画面のいちばん下の「このカードを書いた日」。{d} は app.js が日付に差し替える(2026-10-30追加) */
(function(){
'use strict';

/* ============ ja(正) ============ */
var ja = {
  app: {
    name:'もしもカード・そよぎ',
    tagline:'もしもの時は、これを見せてください。'
  },
  tab: { card:'カード', edit:'かきこみ', set:'せってい' },
  home: {
    show:'🆘 これを みせる',
    empty:'まだカードは からっぽです。「かきこみ」から つくれます。',
    filled:'かいてあること: {n}こ',
    bkRemind:'カードを 書いてから しばらく たちました。スマホを かえたり 初期化すると 消えます。「せってい」の「かきだす」で ほぞんできます。'
  },
  edit: {
    allOptional:'ぜんぶ 書かなくても だいじょうぶです。ひつような ところだけ 書いてください。',
    name:'なまえ',
    blood:'血液型',
    cond:'びょうき・しょうがい',
    meds:'のんでいる くすり',
    allergy:'アレルギー',
    doctor:'かかりつけ(びょういん・くすりや)',
    trouble:'にがてなこと・こまること',
    request:'おねがいしたい こと',
    contact:'きんきゅう れんらくさき',
    free:'じゆうに かくところ',
    save:'ほぞんする',
    saved:'ほぞんしました ✓',
    saveFail:'ほぞんできませんでした',
    contactHint:'1行に 1人ずつ、「母 090-0000-0000」のように 書いてください。だれの 番号か わかると、見た人が まよいません。',
    ph:{
      name:'れい: 山田 太郎',
      blood:'れい: A型(Rh+)',
      cond:'れい: ぜんそく、てんかん、耳が きこえない',
      meds:'れい: 血圧の くすり(朝 1錠)',
      allergy:'れい: そば、たまご、ペニシリン',
      doctor:'れい: ○○びょういん、△△ やっきょく',
      trouble:'れい: 大きな 音が にがて、声が 出にくい',
      request:'れい: ゆっくり 話してください。家族に 電話してください。',
      contact:'れい: 母 090-0000-0000',
      free:'れい: 保険証の ばしょ、うちで かっている ペット'
    }
  },
  show: {
    head:'これは わたしの「もしもカード」です。読んでください。',
    close:'とじる',
    empty:'まだ なにも かかれていません',
    rot:'⟳ よこむき',
    play:'🔔 おとを ならす',
    stop:'🔇 おとを とめる',
    call:'📞 でんわする',
    written:'このカードを 書いた日: {d}',
    call119:'📞 119に 電話する(救急・火事)',
    call119Ask:'119番に 電話します。よろしいですか?',
    call119Go:'📞 119に かける',
    call119Cancel:'やめる',
    net119:'声が 出せない ときは、お住まいの ちいきに「NET119」など、声を 出さずに 知らせる しくみが あるかもしれません(多くは 先に 登録が いります)。'
  },
  set: {
    hNormal:'ふだんの せってい',
    hShow:'みせるときの せってい',
    hBackup:'きしゅへんこう(バックアップ)',
    fs:'もじの大きさ',
    fsSizes:['ふつう','大きい','とても大きい'],
    lang:'ことば / Language',
    theme:'いろ',
    themes:['みどり','みずいろ','しろ','くろ'],
    bgm:'BGM',
    bgms:['なし','みどりの音','あおの音'],
    sound:'タップ音',
    on:'ON', off:'OFF',
    fx:'めだちかた',
    fxs:['ふつう','いろを はんてん','てんめつ','いろを はんてん+てんめつ'],
    alert:'おと',
    alerts:['ならさない','チャイム','アラーム','ホイッスル'],
    vol:'おとの おおきさ',
    vols:['ちいさい','ふつう','おおきい','爆音(災害用)'],
    order:'ならびじゅん',
    orders:['ふつう','だいじな ものを うえに'],
    boomHint:'爆音は 災害の ときに とおくの 人に 気づいてもらう ための おとです。みみの ちかくで ならさないで ください。スマホ本体の 音量も 大きくしてください。',
    bkHint:'あたらしい スマホに うつるときは、「かきだす」で ファイルを ほぞんして、あたらしい スマホで「よみこむ」を おしてください。',
    bkExport:'かきだす',
    bkImport:'よみこむ',
    exported:'かきだしました ✓',
    imported:'よみこみました ✓',
    importFail:'よみこめませんでした',
    paperNote:'お住まいの ちいきの 紙のヘルプカード・ヘルプマークと あわせて つかえます。',
    print:'紙に いんさつ(A6)',
    privacy:'プライバシーポリシー',
    credit:'アプリ開発：介護と支援の相談どころ そよぎ'
  },
  /* はじめての つかいかた(app.js openGuide・初回に必ず出す・2026-09-30)。heads と bodies は同じ数。
     ボタン名・画面名は その言語の画面の文字と同じにする(画面の文言を変えたら ここも)。隠れた入口は無い=せっていから もう一度 見られる */
  "guide": {
    "title": "つかいかた",
    "step": "{n} / {m}",
    "start": "はじめる",
    "again": "もういちど 見る",
    "prev": "まえ",
    "next": "つぎ",
    "heads": [
      "もしもカード・そよぎ へ ようこそ",
      "まず「かきこみ」で カードを つくる",
      "「🆘 これを みせる」で 見せる",
      "おとと めだちかた",
      "書いた ことは この 端末の 中だけ",
      "見やすく する・もう一度 見る"
    ],
    "bodies": [
      "この アプリは、もしもの ときに まわりの 人に 見せる カードです。\nびょうき・のんでいる くすり・アレルギー・きんきゅう れんらくさき などを 書いておけます。\nことばで 説明できない ときも、画面を 見せれば つたわります。",
      "下の「かきこみ」を おして、なまえ・血液型・のんでいる くすり・きんきゅう れんらくさき などを 書きます。\nぜんぶ 書かなくても だいじょうぶです。ひつような ところだけ 書いてください。\n書いた ことは すぐに ほぞんされます。「ほぞんする」を おすと「ほぞんしました ✓」と 出ます。",
      "もしもの ときは、「カード」の 画面で「🆘 これを みせる」を おします。書いた ことが 大きな 字で 画面いっぱいに 出ます。\n「きんきゅう れんらくさき」に 電話ばんごうが あれば「📞 でんわする」が 出て、そのまま 電話を かけられます。\n「⟳ よこむき」で 横に できます。見せ おわったら「とじる」を おします。",
      "見せる 画面で「🔔 おとを ならす」を おすと、まわりの 人に 気づいて もらう ための おとが 鳴ります。「🔇 おとを とめる」で 止まります。\n「せってい」の「みせるときの せってい」で、「めだちかた」(ふつう・いろを はんてん・てんめつ・いろを はんてん+てんめつ)、見せた ときに 鳴らす「おと」、「おとの おおきさ」を えらべます。\n「爆音(災害用)」は、みみの ちかくで 鳴らさないで ください。",
      "書いた ことは この 端末の 中だけに ほぞんされ、どこにも 送られません。登録も いりません。\nスマホを かえる ときは、「せってい」の「かきだす」で ファイルを のこし、あたらしい スマホで「よみこむ」を おします。",
      "「せってい」の「ふだんの せってい」で、「もじの大きさ」(ふつう・大きい・とても大きい)、「いろ」(みどり・みずいろ・しろ・くろ)、「BGM」、「タップ音」を かえられます。\nことばは 右上の 🌐 で えらべます。\nこの 案内は「せってい」の「つかいかた」の「もういちど 見る」で、いつでも もう一度 見られます。"
    ]
  }
};

/* ============ en ============ */
var en = {
  app: {
    name:'MOSHIMO Card / Soyogi',
    tagline:'In an emergency, please show this card.'
  },
  tab: { card:'Card', edit:'Write', set:'Settings' },
  home: {
    show:'🆘 Show this card',
    empty:'The card is still empty. You can fill it in on the "Write" tab.',
    filled:'Filled items: {n}',
    bkRemind:'It has been a while since you wrote your card. It is lost if you change phones or reset this one. Tap "Export" in "Settings" to keep a copy.'
  },
  edit: {
    allOptional:"You don't need to fill in everything. Just write the parts that matter for you.",
    name:'Name',
    blood:'Blood type',
    cond:'Conditions / disabilities',
    meds:'Medicines I take',
    allergy:'Allergies',
    doctor:'My doctor / pharmacy',
    trouble:'Things I struggle with',
    request:'What I would like you to do',
    contact:'Emergency contact',
    free:'Anything else',
    save:'Save',
    saved:'Saved ✓',
    saveFail:'Could not save',
    contactHint:'One person per line, like "Mother 090-0000-0000". Writing whose number it is helps the people who see it.',
    ph:{
      name:'e.g. Taro Yamada',
      blood:'e.g. Type A (Rh+)',
      cond:'e.g. asthma, epilepsy, deaf',
      meds:'e.g. blood pressure pills (1 each morning)',
      allergy:'e.g. buckwheat, eggs, penicillin',
      doctor:'e.g. ABC Hospital, XYZ Pharmacy',
      trouble:'e.g. loud noises, hard to speak',
      request:'e.g. Please speak slowly. Please call my family.',
      contact:'e.g. Mother 090-0000-0000',
      free:'e.g. where my insurance card is, my pet at home'
    }
  },
  show: {
    head:'This is my MOSHIMO Card. Please read it.',
    close:'Close',
    empty:'Nothing is written yet',
    rot:'⟳ Rotate',
    play:'🔔 Play sound',
    stop:'🔇 Stop sound',
    call:'📞 Call',
    written:'Date this card was written: {d}',
    call119:'📞 Call 119 (Japan: ambulance, fire)',
    call119Ask:'This will call 119. Is that OK?',
    call119Go:'📞 Call 119',
    call119Cancel:'Cancel',
    net119:'If you cannot speak, some areas offer ways to report without a voice, such as "NET119" (usually you must register in advance).'
  },
  set: {
    hNormal:'Everyday settings',
    hShow:'Settings for showing',
    hBackup:'Phone change (backup)',
    fs:'Text size',
    fsSizes:['Normal','Large','Extra large'],
    lang:'ことば / Language',
    theme:'Color',
    themes:['Green','Aqua','White','Black'],
    bgm:'Music',
    bgms:['Off','Green tone','Blue tone'],
    sound:'Tap sound',
    on:'ON', off:'OFF',
    fx:'Attention style',
    fxs:['Normal','Inverted colors','Flashing','Inverted + flashing'],
    alert:'Sound',
    alerts:['Silent','Chime','Alarm','Whistle'],
    vol:'Volume',
    vols:['Soft','Normal','Loud','Max (disaster)'],
    order:'Order',
    orders:['Normal','Important first'],
    boomHint:'The maximum level is meant to reach people far away in a disaster. Do not sound it close to anyone\'s ears. Also turn up the phone\'s own volume.',
    bkHint:'When moving to a new phone, tap "Export" to save a file, then tap "Import" on the new phone.',
    bkExport:'Export',
    bkImport:'Import',
    exported:'Exported ✓',
    imported:'Imported ✓',
    importFail:'Could not import',
    paperNote:'You can use this together with the paper help card or help mark of your local area.',
    print:'Print on paper (A6)',
    privacy:'Privacy Policy',
    credit:'App development: Soyogi / SOYOGI'
  },
  "guide": {
    "title": "How to use",
    "step": "{n} / {m}",
    "start": "Start",
    "again": "Show again",
    "prev": "Previous",
    "next": "Next",
    "heads": [
      "Welcome to MOSHIMO Card / Soyogi",
      "First, make your card in \"Write\"",
      "Show it with \"🆘 Show this card\"",
      "Sound and attention style",
      "What you write stays on this device",
      "Make it easier to see, and see this again"
    ],
    "bodies": [
      "This app is a card you show to the people around you in an emergency.\nYou can write down your conditions, the medicines you take, allergies, an emergency contact and more.\nEven when you cannot explain in words, showing the screen gets the message across.",
      "Tap \"Write\" at the bottom and fill in things like your name, blood type, the medicines you take and an emergency contact.\nYou don't need to fill in everything. Just write the parts that matter for you.\nWhat you write is saved right away. When you tap \"Save\", \"Saved ✓\" appears.",
      "In an emergency, tap \"🆘 Show this card\" on the \"Card\" screen. What you wrote appears in large letters across the whole screen.\nIf the \"Emergency contact\" includes a phone number, \"📞 Call\" appears so you can call right away.\n\"⟳ Rotate\" turns the view sideways. When you are done, tap \"Close\".",
      "On the showing screen, tap \"🔔 Play sound\" to sound an alert so people nearby notice you. \"🔇 Stop sound\" stops it.\nIn \"Settings\", under \"Settings for showing\", you can choose the \"Attention style\" (Normal, Inverted colors, Flashing, Inverted + flashing), the \"Sound\" played when showing, and the \"Volume\".\nDo not play \"Max (disaster)\" close to anyone's ears.",
      "Everything you write is stored only on this device. Nothing is sent anywhere, and no sign-up is needed.\nWhen you change phones, tap \"Export\" in \"Settings\" to save a file, then tap \"Import\" on the new phone.",
      "Under \"Everyday settings\" in \"Settings\", you can change the \"Text size\" (Normal, Large, Extra large), \"Color\" (Green, Aqua, White, Black), \"Music\" and \"Tap sound\".\nChoose the language with 🌐 at the top right.\nYou can see this guide again at any time with \"Show again\" next to \"How to use\" in \"Settings\"."
    ]
  }
};

/* ============ de ============ */
var de = {
  "app": { "name": "MOSHIMO Card / Soyogi", "tagline": "Bitte zeigen Sie im Notfall diese Karte." },
  "tab": { "card": "Karte", "edit": "Eintragen", "set": "Einstellungen" },
  "home": {
    "show": "🆘 Diese Karte zeigen",
    "empty": "Die Karte ist noch leer. Sie können sie im Bereich „Eintragen“ ausfüllen.",
    "filled": "Ausgefüllte Angaben: {n}",
    "bkRemind": "Sie haben die Karte vor einiger Zeit geschrieben. Bei einem Handywechsel oder Zurücksetzen geht sie verloren. Tippen Sie unter „Einstellungen“ auf „Exportieren“, um eine Kopie zu sichern."
  },
  "edit": {
    "allOptional": "Sie müssen nicht alles ausfüllen. Schreiben Sie nur, was für Sie wichtig ist.",
    "name": "Name",
    "blood": "Blutgruppe",
    "cond": "Krankheiten / Behinderungen",
    "meds": "Medikamente, die ich nehme",
    "allergy": "Allergien",
    "doctor": "Mein Arzt / meine Apotheke",
    "trouble": "Was mir schwerfällt",
    "request": "Worum ich Sie bitte",
    "contact": "Notfallkontakt",
    "free": "Sonstiges",
    "save": "Speichern",
    "saved": "Gespeichert ✓",
    "saveFail": "Speichern fehlgeschlagen",
    "contactHint": "Eine Person pro Zeile, z. B. „Mutter 090-0000-0000“. Wenn dabeisteht, wessen Nummer es ist, finden sich Helfende besser zurecht.",
    "ph": {
      "name": "z. B. Taro Yamada",
      "blood": "z. B. A (Rh+)",
      "cond": "z. B. Asthma, Epilepsie, gehörlos",
      "meds": "z. B. Blutdrucktabletten (morgens 1)",
      "allergy": "z. B. Buchweizen, Eier, Penicillin",
      "doctor": "z. B. Klinik ABC, Apotheke XYZ",
      "trouble": "z. B. laute Geräusche, Sprechen fällt schwer",
      "request": "z. B. Bitte langsam sprechen. Bitte meine Familie anrufen.",
      "contact": "z. B. Mutter 090-0000-0000",
      "free": "z. B. wo meine Versichertenkarte ist, mein Haustier zu Hause"
    }
  },
  "show": {
    "head": "Das ist meine MOSHIMO-Karte. Bitte lesen Sie sie.",
    "close": "Schließen",
    "empty": "Es ist noch nichts eingetragen",
    "rot": "⟳ Drehen",
    "play": "🔔 Ton abspielen",
    "stop": "🔇 Ton stoppen",
    "call": "📞 Anrufen",
    "written": "Diese Karte wurde geschrieben am: {d}",
    "call119": "📞 119 anrufen (Japan: Rettung, Feuerwehr)",
    "call119Ask": "119 wird angerufen. Ist das in Ordnung?",
    "call119Go": "📞 119 anrufen",
    "call119Cancel": "Abbrechen",
    "net119": "Wenn Sie nicht sprechen können, gibt es in manchen Regionen Möglichkeiten für einen Notruf ohne Stimme, z. B. „NET119“ (meist ist vorher eine Anmeldung nötig)."
  },
  "set": {
    "hNormal": "Alltägliche Einstellungen",
    "hShow": "Einstellungen zum Zeigen",
    "hBackup": "Handywechsel (Sicherung)",
    "fs": "Schriftgröße",
    "fsSizes": ["Normal", "Groß", "Sehr groß"],
    "lang": "ことば / Language",
    "theme": "Farbe",
    "themes": ["Grün", "Hellblau", "Weiß", "Schwarz"],
    "bgm": "Musik",
    "bgms": ["Aus", "Grüner Klang", "Blauer Klang"],
    "sound": "Tippton",
    "on": "AN", "off": "AUS",
    "fx": "Auffälligkeit",
    "fxs": ["Normal", "Farben umkehren", "Blinken", "Farben umkehren + Blinken"],
    "alert": "Ton",
    "alerts": ["Stumm", "Glocke", "Alarm", "Pfeife"],
    "vol": "Lautstärke",
    "vols": ["Leise", "Normal", "Laut", "Maximal (Katastrophe)"],
    "order": "Reihenfolge",
    "orders": ["Normal", "Wichtiges zuerst"],
    "boomHint": "Die höchste Stufe soll bei einer Katastrophe weit entfernte Menschen erreichen. Lassen Sie sie nicht direkt am Ohr ertönen. Stellen Sie auch die Lautstärke des Handys hoch.",
    "bkHint": "Wenn Sie auf ein neues Handy wechseln, tippen Sie auf „Exportieren“, um eine Datei zu speichern, und tippen Sie dann auf dem neuen Handy auf „Importieren“.",
    "bkExport": "Exportieren",
    "bkImport": "Importieren",
    "exported": "Exportiert ✓",
    "imported": "Importiert ✓",
    "importFail": "Import fehlgeschlagen",
    "paperNote": "Sie können diese Karte zusammen mit der gedruckten Hilfekarte oder dem Hilfe-Symbol Ihrer Region verwenden.",
    "print": "Auf Papier drucken (A6)",
    "privacy": "Datenschutzerklärung",
    "credit": "App-Entwicklung: Soyogi / SOYOGI"
  },
  "guide": {
    "title": "Anleitung",
    "step": "{n} / {m}",
    "start": "Loslegen",
    "again": "Noch einmal ansehen",
    "prev": "Vorherige",
    "next": "Weiter",
    "heads": [
      "Willkommen bei MOSHIMO Card / Soyogi",
      "Zuerst die Karte unter „Eintragen“ anlegen",
      "Mit „🆘 Diese Karte zeigen“ zeigen",
      "Ton und Auffälligkeit",
      "Ihre Angaben bleiben auf diesem Gerät",
      "Besser lesbar machen und erneut ansehen"
    ],
    "bodies": [
      "Diese App ist eine Karte, die Sie im Notfall den Menschen um Sie herum zeigen.\nSie können Krankheiten, Ihre Medikamente, Allergien, einen Notfallkontakt und mehr eintragen.\nAuch wenn Sie etwas nicht mit Worten erklären können, genügt es, den Bildschirm zu zeigen.",
      "Tippen Sie unten auf „Eintragen“ und tragen Sie zum Beispiel Name, Blutgruppe, Ihre Medikamente und einen Notfallkontakt ein.\nSie müssen nicht alles ausfüllen. Schreiben Sie nur, was für Sie wichtig ist.\nWas Sie schreiben, wird sofort gespeichert. Wenn Sie auf „Speichern“ tippen, erscheint „Gespeichert ✓“.",
      "Im Notfall tippen Sie im Bereich „Karte“ auf „🆘 Diese Karte zeigen“. Ihre Angaben erscheinen in großer Schrift auf dem ganzen Bildschirm.\nSteht beim „Notfallkontakt“ eine Telefonnummer, erscheint „📞 Anrufen“, und Sie können direkt anrufen.\nMit „⟳ Drehen“ wird die Ansicht quer. Wenn Sie fertig sind, tippen Sie auf „Schließen“.",
      "Auf dem Zeige-Bildschirm tippen Sie auf „🔔 Ton abspielen“, damit Menschen in der Nähe auf Sie aufmerksam werden. „🔇 Ton stoppen“ beendet ihn.\nIn den „Einstellungen“ unter „Einstellungen zum Zeigen“ wählen Sie die „Auffälligkeit“ (Normal, Farben umkehren, Blinken, Farben umkehren + Blinken), den „Ton“ beim Zeigen und die „Lautstärke“.\nLassen Sie „Maximal (Katastrophe)“ nicht direkt am Ohr ertönen.",
      "Alles, was Sie schreiben, wird nur auf diesem Gerät gespeichert. Nichts wird gesendet, und eine Anmeldung ist nicht nötig.\nBeim Handywechsel tippen Sie in den „Einstellungen“ auf „Exportieren“, um eine Datei zu speichern, und auf dem neuen Handy auf „Importieren“.",
      "Unter „Alltägliche Einstellungen“ in den „Einstellungen“ ändern Sie „Schriftgröße“ (Normal, Groß, Sehr groß), „Farbe“ (Grün, Hellblau, Weiß, Schwarz), „Musik“ und „Tippton“.\nDie Sprache wählen Sie oben rechts mit 🌐.\nDiese Anleitung können Sie jederzeit mit „Noch einmal ansehen“ bei „Anleitung“ in den „Einstellungen“ erneut ansehen."
    ]
  }
};

/* ============ fr ============ */
var fr = {
  "app": { "name": "MOSHIMO Card / Soyogi", "tagline": "En cas d'urgence, veuillez montrer cette carte." },
  "tab": { "card": "Carte", "edit": "Écrire", "set": "Réglages" },
  "home": {
    "show": "🆘 Montrer cette carte",
    "empty": "La carte est encore vide. Vous pouvez la remplir dans l'onglet « Écrire ».",
    "filled": "Éléments remplis : {n}",
    "bkRemind": "Cela fait un moment que vous avez écrit votre carte. Elle sera perdue si vous changez de téléphone ou le réinitialisez. Appuyez sur « Exporter » dans « Réglages » pour garder une copie."
  },
  "edit": {
    "allOptional": "Vous n'avez pas besoin de tout remplir. Notez seulement ce qui compte pour vous.",
    "name": "Nom",
    "blood": "Groupe sanguin",
    "cond": "Maladies / handicaps",
    "meds": "Médicaments que je prends",
    "allergy": "Allergies",
    "doctor": "Mon médecin / ma pharmacie",
    "trouble": "Ce qui me pose problème",
    "request": "Ce que j'aimerais que vous fassiez",
    "contact": "Contact d'urgence",
    "free": "Autres informations",
    "save": "Enregistrer",
    "saved": "Enregistré ✓",
    "saveFail": "Échec de l'enregistrement",
    "contactHint": "Une personne par ligne, par exemple « Mère 090-0000-0000 ». Indiquer à qui est le numéro aide les personnes qui lisent la carte.",
    "ph": {
      "name": "ex. : Taro Yamada",
      "blood": "ex. : A (Rh+)",
      "cond": "ex. : asthme, épilepsie, sourd(e)",
      "meds": "ex. : médicament pour la tension (1 le matin)",
      "allergy": "ex. : sarrasin, œufs, pénicilline",
      "doctor": "ex. : hôpital ABC, pharmacie XYZ",
      "trouble": "ex. : les bruits forts, difficulté à parler",
      "request": "ex. : Parlez lentement. Appelez ma famille.",
      "contact": "ex. : Mère 090-0000-0000",
      "free": "ex. : où est ma carte d'assurance, mon animal à la maison"
    }
  },
  "show": {
    "head": "Ceci est ma carte MOSHIMO. Veuillez la lire.",
    "close": "Fermer",
    "empty": "Rien n'a encore été écrit",
    "rot": "⟳ Pivoter",
    "play": "🔔 Émettre un son",
    "stop": "🔇 Arrêter le son",
    "call": "📞 Appeler",
    "written": "Date à laquelle cette carte a été écrite : {d}",
    "call119": "📞 Appeler le 119 (Japon : urgences, pompiers)",
    "call119Ask": "Le 119 va être appelé. Est-ce d'accord ?",
    "call119Go": "📞 Appeler le 119",
    "call119Cancel": "Annuler",
    "net119": "Si vous ne pouvez pas parler, certaines régions proposent un moyen d'alerter sans la voix, comme « NET119 » (une inscription préalable est souvent nécessaire)."
  },
  "set": {
    "hNormal": "Réglages habituels",
    "hShow": "Réglages pour montrer la carte",
    "hBackup": "Changement de téléphone (sauvegarde)",
    "fs": "Taille du texte",
    "fsSizes": ["Normale", "Grande", "Très grande"],
    "lang": "ことば / Language",
    "theme": "Couleur",
    "themes": ["Vert", "Bleu clair", "Blanc", "Noir"],
    "bgm": "Musique",
    "bgms": ["Aucune", "Son vert", "Son bleu"],
    "sound": "Son au toucher",
    "on": "ON", "off": "OFF",
    "fx": "Mise en évidence",
    "fxs": ["Normal", "Couleurs inversées", "Clignotement", "Couleurs inversées + clignotement"],
    "alert": "Son",
    "alerts": ["Silencieux", "Carillon", "Alarme", "Sifflet"],
    "vol": "Volume",
    "vols": ["Faible", "Normal", "Fort", "Maximum (catastrophe)"],
    "order": "Ordre",
    "orders": ["Normal", "L'important d'abord"],
    "boomHint": "Le niveau maximum sert à alerter des personnes éloignées lors d'une catastrophe. Ne le faites pas retentir près des oreilles. Augmentez aussi le volume du téléphone.",
    "bkHint": "Pour passer à un nouveau téléphone, appuyez sur « Exporter » pour enregistrer un fichier, puis appuyez sur « Importer » sur le nouveau téléphone.",
    "bkExport": "Exporter",
    "bkImport": "Importer",
    "exported": "Exporté ✓",
    "imported": "Importé ✓",
    "importFail": "Échec de l'importation",
    "paperNote": "Vous pouvez l'utiliser avec la carte d'aide ou le pictogramme d'aide en papier de votre région.",
    "print": "Imprimer sur papier (A6)",
    "privacy": "Politique de confidentialité",
    "credit": "Développement de l'application : Soyogi / SOYOGI"
  },
  "guide": {
    "title": "Mode d'emploi",
    "step": "{n} / {m}",
    "start": "Commencer",
    "again": "Revoir",
    "prev": "Précédent",
    "next": "Suivant",
    "heads": [
      "Bienvenue dans MOSHIMO Card / Soyogi",
      "D'abord, créez la carte dans « Écrire »",
      "Montrer avec « 🆘 Montrer cette carte »",
      "Son et mise en évidence",
      "Ce que vous écrivez reste sur cet appareil",
      "Mieux voir et revoir ce guide"
    ],
    "bodies": [
      "Cette application est une carte à montrer aux personnes autour de vous en cas d'urgence.\nVous pouvez y noter vos maladies, les médicaments que vous prenez, vos allergies, un contact d'urgence, etc.\nMême quand vous ne pouvez pas expliquer avec des mots, il suffit de montrer l'écran.",
      "Appuyez sur « Écrire » en bas et notez par exemple votre nom, votre groupe sanguin, vos médicaments et un contact d'urgence.\nVous n'avez pas besoin de tout remplir. Notez seulement ce qui compte pour vous.\nCe que vous écrivez est enregistré tout de suite. Si vous appuyez sur « Enregistrer », « Enregistré ✓ » s'affiche.",
      "En cas d'urgence, appuyez sur « 🆘 Montrer cette carte » dans l'écran « Carte ». Ce que vous avez écrit s'affiche en grands caractères sur tout l'écran.\nSi le « Contact d'urgence » contient un numéro de téléphone, « 📞 Appeler » apparaît et vous pouvez appeler directement.\n« ⟳ Pivoter » met l'affichage à l'horizontale. Quand vous avez fini, appuyez sur « Fermer ».",
      "Sur l'écran affiché, appuyez sur « 🔔 Émettre un son » pour que les personnes proches vous remarquent. « 🔇 Arrêter le son » l'arrête.\nDans « Réglages », sous « Réglages pour montrer la carte », vous choisissez la « Mise en évidence » (Normal, Couleurs inversées, Clignotement, Couleurs inversées + clignotement), le « Son » joué quand vous montrez la carte et le « Volume ».\nNe faites pas retentir « Maximum (catastrophe) » près des oreilles.",
      "Tout ce que vous écrivez est enregistré uniquement sur cet appareil. Rien n'est envoyé, et aucune inscription n'est nécessaire.\nPour changer de téléphone, appuyez sur « Exporter » dans « Réglages » pour enregistrer un fichier, puis sur « Importer » sur le nouveau téléphone.",
      "Dans « Réglages », sous « Réglages habituels », vous pouvez changer la « Taille du texte » (Normale, Grande, Très grande), la « Couleur » (Vert, Bleu clair, Blanc, Noir), la « Musique » et le « Son au toucher ».\nChoisissez la langue avec 🌐 en haut à droite.\nVous pouvez revoir ce guide à tout moment avec « Revoir », à la ligne « Mode d'emploi » des « Réglages »."
    ]
  }
};

/* ============ es ============ */
var es = {
  "app": { "name": "MOSHIMO Card / Soyogi", "tagline": "En una emergencia, por favor muestre esta tarjeta." },
  "tab": { "card": "Tarjeta", "edit": "Escribir", "set": "Ajustes" },
  "home": {
    "show": "🆘 Mostrar esta tarjeta",
    "empty": "La tarjeta aún está vacía. Puede rellenarla en la pestaña «Escribir».",
    "filled": "Elementos rellenados: {n}",
    "bkRemind": "Hace tiempo que escribió su tarjeta. Se pierde si cambia de teléfono o lo restablece. Toque «Exportar» en «Ajustes» para guardar una copia."
  },
  "edit": {
    "allOptional": "No hace falta rellenarlo todo. Escriba solo lo que le importe.",
    "name": "Nombre",
    "blood": "Grupo sanguíneo",
    "cond": "Enfermedades / discapacidades",
    "meds": "Medicamentos que tomo",
    "allergy": "Alergias",
    "doctor": "Mi médico habitual / farmacia",
    "trouble": "Cosas que me cuestan",
    "request": "Lo que le pido que haga",
    "contact": "Contacto de emergencia",
    "free": "Otra información",
    "save": "Guardar",
    "saved": "Guardado ✓",
    "saveFail": "No se pudo guardar",
    "contactHint": "Una persona por línea, por ejemplo «Madre 090-0000-0000». Si se indica de quién es el número, quien lea la tarjeta no se confunde.",
    "ph": {
      "name": "p. ej.: Taro Yamada",
      "blood": "p. ej.: A (Rh+)",
      "cond": "p. ej.: asma, epilepsia, sordera",
      "meds": "p. ej.: pastilla para la tensión (1 por la mañana)",
      "allergy": "p. ej.: alforfón, huevo, penicilina",
      "doctor": "p. ej.: Hospital ABC, Farmacia XYZ",
      "trouble": "p. ej.: los ruidos fuertes, me cuesta hablar",
      "request": "p. ej.: Hable despacio. Llame a mi familia.",
      "contact": "p. ej.: Madre 090-0000-0000",
      "free": "p. ej.: dónde está mi tarjeta del seguro, mi mascota en casa"
    }
  },
  "show": {
    "head": "Esta es mi tarjeta MOSHIMO. Por favor, léala.",
    "close": "Cerrar",
    "empty": "Aún no hay nada escrito",
    "rot": "⟳ Girar",
    "play": "🔔 Reproducir sonido",
    "stop": "🔇 Detener sonido",
    "call": "📞 Llamar",
    "written": "Fecha en que se escribió esta tarjeta: {d}",
    "call119": "📞 Llamar al 119 (Japón: ambulancia, bomberos)",
    "call119Ask": "Se llamará al 119. ¿Está bien?",
    "call119Go": "📞 Llamar al 119",
    "call119Cancel": "Cancelar",
    "net119": "Si no puede hablar, en algunas zonas hay formas de avisar sin voz, como «NET119» (normalmente hay que registrarse antes)."
  },
  "set": {
    "hNormal": "Ajustes habituales",
    "hShow": "Ajustes para mostrar",
    "hBackup": "Cambio de teléfono (copia de seguridad)",
    "fs": "Tamaño del texto",
    "fsSizes": ["Normal", "Grande", "Muy grande"],
    "lang": "ことば / Language",
    "theme": "Color",
    "themes": ["Verde", "Celeste", "Blanco", "Negro"],
    "bgm": "Música",
    "bgms": ["Ninguna", "Tono verde", "Tono azul"],
    "sound": "Sonido al tocar",
    "on": "ON", "off": "OFF",
    "fx": "Forma de destacar",
    "fxs": ["Normal", "Colores invertidos", "Parpadeo", "Invertidos + parpadeo"],
    "alert": "Sonido",
    "alerts": ["Silencio", "Timbre", "Alarma", "Silbato"],
    "vol": "Volumen",
    "vols": ["Bajo", "Normal", "Alto", "Máximo (catástrofe)"],
    "order": "Orden",
    "orders": ["Normal", "Lo importante primero"],
    "boomHint": "El nivel máximo sirve para que le oigan personas lejanas en una catástrofe. No lo haga sonar cerca de los oídos. Suba también el volumen del teléfono.",
    "bkHint": "Al cambiar a un teléfono nuevo, toque «Exportar» para guardar un archivo y luego toque «Importar» en el teléfono nuevo.",
    "bkExport": "Exportar",
    "bkImport": "Importar",
    "exported": "Exportado ✓",
    "imported": "Importado ✓",
    "importFail": "No se pudo importar",
    "paperNote": "Puede usarla junto con la tarjeta de ayuda o el distintivo de ayuda en papel de su localidad.",
    "print": "Imprimir en papel (A6)",
    "privacy": "Política de privacidad",
    "credit": "Desarrollo de la app: Soyogi / SOYOGI"
  },
  "guide": {
    "title": "Cómo se usa",
    "step": "{n} / {m}",
    "start": "Empezar",
    "again": "Ver de nuevo",
    "prev": "Anterior",
    "next": "Siguiente",
    "heads": [
      "Le damos la bienvenida a MOSHIMO Card / Soyogi",
      "Primero, cree la tarjeta en «Escribir»",
      "Mostrar con «🆘 Mostrar esta tarjeta»",
      "Sonido y forma de destacar",
      "Lo que escribe se queda en este dispositivo",
      "Verlo mejor y volver a ver esta guía"
    ],
    "bodies": [
      "Esta app es una tarjeta para mostrar a las personas de su alrededor en una emergencia.\nPuede anotar sus enfermedades, los medicamentos que toma, alergias, un contacto de emergencia y más.\nAunque no pueda explicarlo con palabras, basta con mostrar la pantalla.",
      "Toque «Escribir» abajo y anote, por ejemplo, su nombre, su grupo sanguíneo, los medicamentos que toma y un contacto de emergencia.\nNo hace falta rellenarlo todo. Escriba solo lo que le importe.\nLo que escribe se guarda al momento. Al tocar «Guardar», aparece «Guardado ✓».",
      "En una emergencia, toque «🆘 Mostrar esta tarjeta» en la pantalla «Tarjeta». Lo que escribió aparece en letras grandes en toda la pantalla.\nSi el «Contacto de emergencia» tiene un número de teléfono, aparece «📞 Llamar» y puede llamar directamente.\n«⟳ Girar» pone la vista en horizontal. Cuando termine, toque «Cerrar».",
      "En la pantalla que muestra, toque «🔔 Reproducir sonido» para que las personas cercanas se den cuenta. «🔇 Detener sonido» lo para.\nEn «Ajustes», dentro de «Ajustes para mostrar», puede elegir la «Forma de destacar» (Normal, Colores invertidos, Parpadeo, Invertidos + parpadeo), el «Sonido» al mostrar y el «Volumen».\nNo haga sonar «Máximo (catástrofe)» cerca de los oídos.",
      "Todo lo que escribe se guarda solo en este dispositivo. No se envía nada y no hace falta registrarse.\nAl cambiar de teléfono, toque «Exportar» en «Ajustes» para guardar un archivo y luego «Importar» en el teléfono nuevo.",
      "En «Ajustes», dentro de «Ajustes habituales», puede cambiar el «Tamaño del texto» (Normal, Grande, Muy grande), el «Color» (Verde, Celeste, Blanco, Negro), la «Música» y el «Sonido al tocar».\nElija el idioma con 🌐 arriba a la derecha.\nPuede volver a ver esta guía cuando quiera con «Ver de nuevo», junto a «Cómo se usa» en «Ajustes»."
    ]
  }
};

/* ============ it ============ */
var it = {
  "app": { "name": "MOSHIMO Card / Soyogi", "tagline": "In caso di emergenza, mostra questa scheda." },
  "tab": { "card": "Scheda", "edit": "Compila", "set": "Impostazioni" },
  "home": {
    "show": "🆘 Mostra questa scheda",
    "empty": "La scheda è ancora vuota. Puoi compilarla nella sezione \"Compila\".",
    "filled": "Voci compilate: {n}",
    "bkRemind": "È passato un po' di tempo da quando hai scritto la scheda. Si perde se cambi telefono o lo ripristini. Tocca \"Esporta\" in \"Impostazioni\" per tenerne una copia."
  },
  "edit": {
    "allOptional": "Non devi compilare tutto. Scrivi solo ciò che conta per te.",
    "name": "Nome",
    "blood": "Gruppo sanguigno",
    "cond": "Malattie / disabilità",
    "meds": "Farmaci che assumo",
    "allergy": "Allergie",
    "doctor": "Il mio medico / la mia farmacia",
    "trouble": "Cose che mi risultano difficili",
    "request": "Cosa vorrei che faceste",
    "contact": "Contatto di emergenza",
    "free": "Note libere",
    "save": "Salva",
    "saved": "Salvato ✓",
    "saveFail": "Impossibile salvare",
    "contactHint": "Una persona per riga, ad esempio \"Madre 090-0000-0000\". Scrivere di chi è il numero aiuta chi legge la scheda.",
    "ph": {
      "name": "es.: Taro Yamada",
      "blood": "es.: A (Rh+)",
      "cond": "es.: asma, epilessia, sordità",
      "meds": "es.: pastiglia per la pressione (1 al mattino)",
      "allergy": "es.: grano saraceno, uova, penicillina",
      "doctor": "es.: ospedale ABC, farmacia XYZ",
      "trouble": "es.: i rumori forti, faccio fatica a parlare",
      "request": "es.: Parli piano. Chiami la mia famiglia.",
      "contact": "es.: Madre 090-0000-0000",
      "free": "es.: dove si trova la tessera sanitaria, il mio animale a casa"
    }
  },
  "show": {
    "head": "Questa è la mia MOSHIMO Card. Vi prego di leggerla.",
    "close": "Chiudi",
    "empty": "Non è ancora stato scritto nulla",
    "rot": "⟳ Ruota",
    "play": "🔔 Riproduci il suono",
    "stop": "🔇 Ferma il suono",
    "call": "📞 Chiama",
    "written": "Data in cui è stata scritta questa card: {d}",
    "call119": "📞 Chiama il 119 (Giappone: ambulanza, vigili del fuoco)",
    "call119Ask": "Verrà chiamato il 119. Va bene?",
    "call119Go": "📞 Chiama il 119",
    "call119Cancel": "Annulla",
    "net119": "Se non riesci a parlare, in alcune zone esistono modi per chiamare senza voce, come \"NET119\" (di solito serve registrarsi prima)."
  },
  "set": {
    "hNormal": "Impostazioni abituali",
    "hShow": "Impostazioni per mostrare la scheda",
    "hBackup": "Cambio telefono (backup)",
    "fs": "Dimensione del testo",
    "fsSizes": ["Normale", "Grande", "Molto grande"],
    "lang": "ことば / Language",
    "theme": "Colore",
    "themes": ["Verde", "Azzurro", "Bianco", "Nero"],
    "bgm": "Musica",
    "bgms": ["Nessuna", "Tono verde", "Tono blu"],
    "sound": "Suono del tocco",
    "on": "ON", "off": "OFF",
    "fx": "Modalità di risalto",
    "fxs": ["Normale", "Colori invertiti", "Lampeggiante", "Colori invertiti + lampeggio"],
    "alert": "Suono",
    "alerts": ["Silenzioso", "Campanello", "Allarme", "Fischietto"],
    "vol": "Volume",
    "vols": ["Basso", "Normale", "Alto", "Massimo (catastrofe)"],
    "order": "Ordine",
    "orders": ["Normale", "Prima le cose importanti"],
    "boomHint": "Il livello massimo serve a farsi sentire da persone lontane durante una catastrofe. Non farlo suonare vicino alle orecchie. Alza anche il volume del telefono.",
    "bkHint": "Quando passi a un nuovo telefono, tocca \"Esporta\" per salvare un file, poi tocca \"Importa\" sul nuovo telefono.",
    "bkExport": "Esporta",
    "bkImport": "Importa",
    "exported": "Esportato ✓",
    "imported": "Importato ✓",
    "importFail": "Impossibile importare",
    "paperNote": "Puoi usarla insieme alla scheda o al contrassegno cartaceo di assistenza della tua zona.",
    "print": "Stampa su carta (A6)",
    "privacy": "Informativa sulla privacy",
    "credit": "Sviluppo dell'app: Soyogi / SOYOGI"
  },
  "guide": {
    "title": "Come si usa",
    "step": "{n} / {m}",
    "start": "Inizia",
    "again": "Rivedi",
    "prev": "Prima",
    "next": "Avanti",
    "heads": [
      "Ti diamo il benvenuto in MOSHIMO Card / Soyogi",
      "Per prima cosa, crea la scheda in \"Compila\"",
      "Mostrala con \"🆘 Mostra questa scheda\"",
      "Suono e modalità di risalto",
      "Ciò che scrivi resta su questo dispositivo",
      "Vedere meglio e rivedere questa guida"
    ],
    "bodies": [
      "Questa app è una scheda da mostrare alle persone intorno a te in caso di emergenza.\nPuoi annotare malattie, farmaci che assumi, allergie, un contatto di emergenza e altro.\nAnche quando non riesci a spiegarlo a parole, basta mostrare lo schermo.",
      "Tocca \"Compila\" in basso e scrivi, per esempio, nome, gruppo sanguigno, i farmaci che assumi e un contatto di emergenza.\nNon devi compilare tutto. Scrivi solo ciò che conta per te.\nQuello che scrivi viene salvato subito. Toccando \"Salva\" appare \"Salvato ✓\".",
      "In caso di emergenza, tocca \"🆘 Mostra questa scheda\" nella schermata \"Scheda\". Ciò che hai scritto appare a caratteri grandi su tutto lo schermo.\nSe nel \"Contatto di emergenza\" c'è un numero di telefono, appare \"📞 Chiama\" e puoi chiamare subito.\n\"⟳ Ruota\" mette la vista in orizzontale. Quando hai finito, tocca \"Chiudi\".",
      "Nella schermata che mostri, tocca \"🔔 Riproduci il suono\" perché le persone vicine ti notino. \"🔇 Ferma il suono\" lo interrompe.\nIn \"Impostazioni\", sotto \"Impostazioni per mostrare la scheda\", scegli la \"Modalità di risalto\" (Normale, Colori invertiti, Lampeggiante, Colori invertiti + lampeggio), il \"Suono\" quando mostri la scheda e il \"Volume\".\nNon far suonare \"Massimo (catastrofe)\" vicino alle orecchie.",
      "Tutto ciò che scrivi viene salvato solo su questo dispositivo. Non viene inviato nulla e non serve registrarsi.\nQuando cambi telefono, tocca \"Esporta\" in \"Impostazioni\" per salvare un file, poi \"Importa\" sul nuovo telefono.",
      "In \"Impostazioni\", sotto \"Impostazioni abituali\", puoi cambiare \"Dimensione del testo\" (Normale, Grande, Molto grande), \"Colore\" (Verde, Azzurro, Bianco, Nero), \"Musica\" e \"Suono del tocco\".\nScegli la lingua con 🌐 in alto a destra.\nPuoi rivedere questa guida in qualsiasi momento con \"Rivedi\", accanto a \"Come si usa\" in \"Impostazioni\"."
    ]
  }
};

/* ============ pt ============ */
var pt = {
  "app": { "name": "MOSHIMO Card / Soyogi", "tagline": "Em caso de emergência, mostre este cartão, por favor." },
  "tab": { "card": "Cartão", "edit": "Preencher", "set": "Ajustes" },
  "home": {
    "show": "🆘 Mostrar este cartão",
    "empty": "O cartão ainda está vazio. Pode criá-lo em «Preencher».",
    "filled": "Itens preenchidos: {n}",
    "bkRemind": "Faz um tempo que você escreveu o cartão. Ele se perde se você trocar de telefone ou restaurá-lo. Toque em «Exportar» em «Ajustes» para guardar uma cópia."
  },
  "edit": {
    "allOptional": "Não precisa preencher tudo. Escreva apenas o que for importante para você.",
    "name": "Nome",
    "blood": "Tipo sanguíneo",
    "cond": "Doenças / deficiências",
    "meds": "Medicamentos que tomo",
    "allergy": "Alergias",
    "doctor": "Médico / farmácia habitual",
    "trouble": "Coisas que me são difíceis",
    "request": "O que gostaria de pedir",
    "contact": "Contato de emergência",
    "free": "Outras informações",
    "save": "Salvar",
    "saved": "Salvo ✓",
    "saveFail": "Não foi possível salvar",
    "contactHint": "Uma pessoa por linha, por exemplo «Mãe 090-0000-0000». Escrever de quem é o número ajuda quem lê o cartão.",
    "ph": {
      "name": "ex.: Taro Yamada",
      "blood": "ex.: A (Rh+)",
      "cond": "ex.: asma, epilepsia, surdez",
      "meds": "ex.: comprimido para a pressão (1 de manhã)",
      "allergy": "ex.: trigo-sarraceno, ovo, penicilina",
      "doctor": "ex.: Hospital ABC, Farmácia XYZ",
      "trouble": "ex.: barulhos altos, dificuldade para falar",
      "request": "ex.: Fale devagar. Ligue para a minha família.",
      "contact": "ex.: Mãe 090-0000-0000",
      "free": "ex.: onde está meu cartão do seguro, meu animal em casa"
    }
  },
  "show": {
    "head": "Este é o meu Cartão MOSHIMO. Por favor, leia.",
    "close": "Fechar",
    "empty": "Ainda não há nada escrito",
    "rot": "⟳ Girar",
    "play": "🔔 Tocar som",
    "stop": "🔇 Parar som",
    "call": "📞 Ligar",
    "written": "Data em que este cartão foi escrito: {d}",
    "call119": "📞 Ligar para o 119 (Japão: ambulância, bombeiros)",
    "call119Ask": "Vai ligar para o 119. Tudo bem?",
    "call119Go": "📞 Ligar para o 119",
    "call119Cancel": "Cancelar",
    "net119": "Se você não consegue falar, algumas regiões têm formas de pedir ajuda sem voz, como o «NET119» (em geral é preciso se cadastrar antes)."
  },
  "set": {
    "hNormal": "Ajustes do dia a dia",
    "hShow": "Ajustes para mostrar o cartão",
    "hBackup": "Troca de telefone (backup)",
    "fs": "Tamanho do texto",
    "fsSizes": ["Normal", "Grande", "Muito grande"],
    "lang": "ことば / Language",
    "theme": "Cor",
    "themes": ["Verde", "Azul-claro", "Branco", "Preto"],
    "bgm": "Música",
    "bgms": ["Nenhuma", "Som verde", "Som azul"],
    "sound": "Som do toque",
    "on": "Ligado", "off": "Desligado",
    "fx": "Modo de destaque",
    "fxs": ["Normal", "Cores invertidas", "Intermitente", "Invertidas + intermitente"],
    "alert": "Som",
    "alerts": ["Sem som", "Sino", "Alarme", "Apito"],
    "vol": "Volume",
    "vols": ["Baixo", "Normal", "Alto", "Máximo (catástrofe)"],
    "order": "Ordem",
    "orders": ["Normal", "O importante primeiro"],
    "boomHint": "O nível máximo serve para alcançar pessoas distantes em uma catástrofe. Não o toque perto dos ouvidos. Aumente também o volume do telefone.",
    "bkHint": "Ao mudar para um telefone novo, toque em «Exportar» para salvar um arquivo e, depois, toque em «Importar» no telefone novo.",
    "bkExport": "Exportar",
    "bkImport": "Importar",
    "exported": "Exportado ✓",
    "imported": "Importado ✓",
    "importFail": "Não foi possível importar",
    "paperNote": "Pode usar isto junto com o cartão de ajuda em papel ou o símbolo de ajuda da sua região.",
    "print": "Imprimir em papel (A6)",
    "privacy": "Política de Privacidade",
    "credit": "Desenvolvimento do app: Soyogi / SOYOGI"
  },
  "guide": {
    "title": "Como usar",
    "step": "{n} / {m}",
    "start": "Começar",
    "again": "Ver de novo",
    "prev": "Anterior",
    "next": "Próximo",
    "heads": [
      "Boas-vindas ao MOSHIMO Card / Soyogi",
      "Primeiro, crie o cartão em «Preencher»",
      "Mostrar com «🆘 Mostrar este cartão»",
      "Som e modo de destaque",
      "O que você escreve fica neste aparelho",
      "Ver melhor e rever este guia"
    ],
    "bodies": [
      "Este app é um cartão para mostrar às pessoas ao seu redor em uma emergência.\nVocê pode anotar doenças, os medicamentos que toma, alergias, um contato de emergência e mais.\nMesmo quando não conseguir explicar com palavras, basta mostrar a tela.",
      "Toque em «Preencher» embaixo e escreva, por exemplo, seu nome, tipo sanguíneo, os medicamentos que toma e um contato de emergência.\nNão precisa preencher tudo. Escreva apenas o que for importante para você.\nO que você escreve é salvo na hora. Ao tocar em «Salvar», aparece «Salvo ✓».",
      "Em uma emergência, toque em «🆘 Mostrar este cartão» na tela «Cartão». O que você escreveu aparece em letras grandes na tela inteira.\nSe o «Contato de emergência» tiver um número de telefone, aparece «📞 Ligar» e você pode ligar direto.\n«⟳ Girar» deixa a tela na horizontal. Quando terminar, toque em «Fechar».",
      "Na tela que você mostra, toque em «🔔 Tocar som» para que as pessoas por perto percebam. «🔇 Parar som» faz parar.\nEm «Ajustes», na parte «Ajustes para mostrar o cartão», você escolhe o «Modo de destaque» (Normal, Cores invertidas, Intermitente, Invertidas + intermitente), o «Som» ao mostrar e o «Volume».\nNão toque «Máximo (catástrofe)» perto dos ouvidos.",
      "Tudo o que você escreve fica salvo apenas neste aparelho. Nada é enviado e não é preciso cadastro.\nAo trocar de telefone, toque em «Exportar» em «Ajustes» para salvar um arquivo e depois em «Importar» no telefone novo.",
      "Em «Ajustes», na parte «Ajustes do dia a dia», você pode mudar o «Tamanho do texto» (Normal, Grande, Muito grande), a «Cor» (Verde, Azul-claro, Branco, Preto), a «Música» e o «Som do toque».\nEscolha o idioma com 🌐 no canto superior direito.\nVocê pode ver este guia de novo a qualquer momento com «Ver de novo», ao lado de «Como usar» em «Ajustes»."
    ]
  }
};

/* ============ nl ============ */
var nl = {
  "app": { "name": "MOSHIMO Card / Soyogi", "tagline": "Laat deze kaart zien in geval van nood." },
  "tab": { "card": "Kaart", "edit": "Invullen", "set": "Instellingen" },
  "home": {
    "show": "🆘 Laat deze kaart zien",
    "empty": "De kaart is nog leeg. Je kunt hem invullen op het tabblad \"Invullen\".",
    "filled": "Ingevulde onderdelen: {n}",
    "bkRemind": "Je hebt je kaart een tijdje geleden geschreven. Als je een andere telefoon neemt of je telefoon reset, ben je de kaart kwijt. Tik bij \"Instellingen\" op \"Exporteren\" om een kopie te bewaren."
  },
  "edit": {
    "allOptional": "Je hoeft niet alles in te vullen. Schrijf alleen wat voor jou belangrijk is.",
    "name": "Naam",
    "blood": "Bloedgroep",
    "cond": "Ziektes / beperkingen",
    "meds": "Medicijnen die ik gebruik",
    "allergy": "Allergieën",
    "doctor": "Mijn arts / apotheek",
    "trouble": "Waar ik moeite mee heb",
    "request": "Wat ik graag wil vragen",
    "contact": "Contactpersoon voor noodgevallen",
    "free": "Verder nog iets",
    "save": "Opslaan",
    "saved": "Opgeslagen ✓",
    "saveFail": "Opslaan mislukt",
    "contactHint": "Eén persoon per regel, bijvoorbeeld \"Moeder 090-0000-0000\". Als erbij staat van wie het nummer is, weet de lezer meteen wie het is.",
    "ph": {
      "name": "bijv. Taro Yamada",
      "blood": "bijv. A (Rh+)",
      "cond": "bijv. astma, epilepsie, doof",
      "meds": "bijv. bloeddrukpil (1 per ochtend)",
      "allergy": "bijv. boekweit, ei, penicilline",
      "doctor": "bijv. ziekenhuis ABC, apotheek XYZ",
      "trouble": "bijv. harde geluiden, moeite met praten",
      "request": "bijv. Praat langzaam. Bel mijn familie.",
      "contact": "bijv. Moeder 090-0000-0000",
      "free": "bijv. waar mijn verzekeringspas is, mijn huisdier thuis"
    }
  },
  "show": {
    "head": "Dit is mijn MOSHIMO Card. Lees dit alstublieft.",
    "close": "Sluiten",
    "empty": "Er is nog niets ingevuld",
    "rot": "⟳ Draaien",
    "play": "🔔 Geluid afspelen",
    "stop": "🔇 Geluid stoppen",
    "call": "📞 Bellen",
    "written": "Datum waarop deze kaart is geschreven: {d}",
    "call119": "📞 Bel 119 (Japan: ambulance, brandweer)",
    "call119Ask": "Er wordt 119 gebeld. Is dat goed?",
    "call119Go": "📞 Bel 119",
    "call119Cancel": "Annuleren",
    "net119": "Als je niet kunt praten, hebben sommige regio's een manier om zonder stem te melden, zoals \"NET119\" (meestal moet je je vooraf aanmelden)."
  },
  "set": {
    "hNormal": "Gewone instellingen",
    "hShow": "Instellingen voor het tonen",
    "hBackup": "Nieuwe telefoon (back-up)",
    "fs": "Tekstgrootte",
    "fsSizes": ["Normaal", "Groot", "Extra groot"],
    "lang": "ことば / Language",
    "theme": "Kleur",
    "themes": ["Groen", "Lichtblauw", "Wit", "Zwart"],
    "bgm": "Muziek",
    "bgms": ["Uit", "Groene klank", "Blauwe klank"],
    "sound": "Tikgeluid",
    "on": "AAN", "off": "UIT",
    "fx": "Opvallen",
    "fxs": ["Normaal", "Kleuren omkeren", "Knipperen", "Kleuren omkeren + knipperen"],
    "alert": "Geluid",
    "alerts": ["Geen geluid", "Belletje", "Alarm", "Fluitje"],
    "vol": "Volume",
    "vols": ["Zacht", "Normaal", "Hard", "Maximaal (ramp)"],
    "order": "Volgorde",
    "orders": ["Normaal", "Belangrijk eerst"],
    "boomHint": "Het hoogste niveau is bedoeld om bij een ramp mensen ver weg te bereiken. Laat het niet vlak bij de oren klinken. Zet ook het volume van de telefoon hoog.",
    "bkHint": "Als je overstapt naar een nieuwe telefoon, tik dan op \"Exporteren\" om een bestand op te slaan. Tik daarna op de nieuwe telefoon op \"Importeren\".",
    "bkExport": "Exporteren",
    "bkImport": "Importeren",
    "exported": "Geëxporteerd ✓",
    "imported": "Geïmporteerd ✓",
    "importFail": "Importeren mislukt",
    "paperNote": "Je kunt dit samen gebruiken met de papieren hulpkaart of het hulpteken uit jouw regio.",
    "print": "Op papier afdrukken (A6)",
    "privacy": "Privacybeleid",
    "credit": "App-ontwikkeling: Soyogi / SOYOGI"
  },
  "guide": {
    "title": "Zo werkt het",
    "step": "{n} / {m}",
    "start": "Beginnen",
    "again": "Nog eens bekijken",
    "prev": "Vorige",
    "next": "Volgende",
    "heads": [
      "Welkom bij MOSHIMO Card / Soyogi",
      "Maak eerst je kaart bij \"Invullen\"",
      "Laten zien met \"🆘 Laat deze kaart zien\"",
      "Geluid en opvallen",
      "Wat je schrijft, blijft op dit apparaat",
      "Beter leesbaar maken en opnieuw bekijken"
    ],
    "bodies": [
      "Deze app is een kaart die je in geval van nood aan de mensen om je heen laat zien.\nJe kunt ziektes, medicijnen die je gebruikt, allergieën, een contactpersoon voor noodgevallen en meer invullen.\nOok als je het niet met woorden kunt uitleggen, is het scherm laten zien genoeg.",
      "Tik onderaan op \"Invullen\" en vul bijvoorbeeld je naam, bloedgroep, je medicijnen en een contactpersoon voor noodgevallen in.\nJe hoeft niet alles in te vullen. Schrijf alleen wat voor jou belangrijk is.\nWat je schrijft, wordt meteen opgeslagen. Als je op \"Opslaan\" tikt, verschijnt \"Opgeslagen ✓\".",
      "Tik in geval van nood op \"🆘 Laat deze kaart zien\" in het scherm \"Kaart\". Wat je hebt geschreven, verschijnt in grote letters over het hele scherm.\nStaat er bij \"Contactpersoon voor noodgevallen\" een telefoonnummer, dan verschijnt \"📞 Bellen\" en kun je direct bellen.\nMet \"⟳ Draaien\" zet je het beeld dwars. Ben je klaar, tik dan op \"Sluiten\".",
      "Tik op het getoonde scherm op \"🔔 Geluid afspelen\", zodat mensen in de buurt je opmerken. \"🔇 Geluid stoppen\" zet het uit.\nBij \"Instellingen\", onder \"Instellingen voor het tonen\", kies je \"Opvallen\" (Normaal, Kleuren omkeren, Knipperen, Kleuren omkeren + knipperen), het \"Geluid\" bij het tonen en het \"Volume\".\nLaat \"Maximaal (ramp)\" niet vlak bij iemands oren klinken.",
      "Alles wat je schrijft, wordt alleen op dit apparaat opgeslagen. Er wordt niets verzonden en je hoeft je niet te registreren.\nBij een nieuwe telefoon tik je bij \"Instellingen\" op \"Exporteren\" om een bestand op te slaan, en daarna op de nieuwe telefoon op \"Importeren\".",
      "Bij \"Instellingen\", onder \"Gewone instellingen\", kun je \"Tekstgrootte\" (Normaal, Groot, Extra groot), \"Kleur\" (Groen, Lichtblauw, Wit, Zwart), \"Muziek\" en \"Tikgeluid\" wijzigen.\nKies de taal met 🌐 rechtsboven.\nDeze uitleg kun je altijd opnieuw bekijken met \"Nog eens bekijken\" bij \"Zo werkt het\" in \"Instellingen\"."
    ]
  }
};

/* ============ sv ============ */
var sv = {
  "app": { "name": "MOSHIMO Card / Soyogi", "tagline": "Om något händer, visa det här kortet." },
  "tab": { "card": "Kort", "edit": "Skriv", "set": "Inställningar" },
  "home": {
    "show": "🆘 Visa det här kortet",
    "empty": "Kortet är fortfarande tomt. Du kan fylla i det under fliken \"Skriv\".",
    "filled": "Ifyllda uppgifter: {n}",
    "bkRemind": "Det var ett tag sedan du skrev kortet. Det försvinner om du byter telefon eller återställer den. Tryck på \"Exportera\" under \"Inställningar\" för att spara en kopia."
  },
  "edit": {
    "allOptional": "Du behöver inte fylla i allt. Skriv bara det som är viktigt för dig.",
    "name": "Namn",
    "blood": "Blodgrupp",
    "cond": "Sjukdomar / funktionsnedsättningar",
    "meds": "Läkemedel jag tar",
    "allergy": "Allergier",
    "doctor": "Min läkare / mitt apotek",
    "trouble": "Saker jag har svårt för",
    "request": "Vad jag vill be dig om",
    "contact": "Kontakt vid nödfall",
    "free": "Övrigt",
    "save": "Spara",
    "saved": "Sparat ✓",
    "saveFail": "Det gick inte att spara",
    "contactHint": "En person per rad, till exempel \"Mamma 090-0000-0000\". Om det står vems nummer det är blir det lätt för den som läser.",
    "ph": {
      "name": "t.ex. Taro Yamada",
      "blood": "t.ex. A (Rh+)",
      "cond": "t.ex. astma, epilepsi, döv",
      "meds": "t.ex. blodtryckstablett (1 på morgonen)",
      "allergy": "t.ex. bovete, ägg, penicillin",
      "doctor": "t.ex. sjukhus ABC, apotek XYZ",
      "trouble": "t.ex. höga ljud, svårt att prata",
      "request": "t.ex. Prata långsamt. Ring min familj.",
      "contact": "t.ex. Mamma 090-0000-0000",
      "free": "t.ex. var mitt försäkringskort finns, mitt husdjur hemma"
    }
  },
  "show": {
    "head": "Det här är mitt MOSHIMO Card. Läs det, tack.",
    "close": "Stäng",
    "empty": "Inget är skrivet än",
    "rot": "⟳ Vrid",
    "play": "🔔 Spela ljud",
    "stop": "🔇 Stoppa ljud",
    "call": "📞 Ring",
    "written": "Datum då kortet skrevs: {d}",
    "call119": "📞 Ring 119 (Japan: ambulans, brandkår)",
    "call119Ask": "119 kommer att ringas. Är det okej?",
    "call119Go": "📞 Ring 119",
    "call119Cancel": "Avbryt",
    "net119": "Om du inte kan tala finns det i vissa områden sätt att larma utan röst, till exempel \"NET119\" (oftast måste man registrera sig i förväg)."
  },
  "set": {
    "hNormal": "Vanliga inställningar",
    "hShow": "Inställningar för att visa",
    "hBackup": "Byta telefon (säkerhetskopia)",
    "fs": "Textstorlek",
    "fsSizes": ["Normal", "Stor", "Mycket stor"],
    "lang": "ことば / Language",
    "theme": "Färg",
    "themes": ["Grön", "Ljusblå", "Vit", "Svart"],
    "bgm": "Musik",
    "bgms": ["Av", "Grön ton", "Blå ton"],
    "sound": "Tryckljud",
    "on": "PÅ", "off": "AV",
    "fx": "Synlighet",
    "fxs": ["Normal", "Omvända färger", "Blinkande", "Omvända färger + blinkande"],
    "alert": "Ljud",
    "alerts": ["Tyst", "Klockspel", "Alarm", "Visselpipa"],
    "vol": "Volym",
    "vols": ["Låg", "Normal", "Hög", "Maximalt (katastrof)"],
    "order": "Ordning",
    "orders": ["Normal", "Viktigt först"],
    "boomHint": "Den högsta nivån är till för att nå personer långt bort vid en katastrof. Låt den inte ljuda nära öronen. Höj även telefonens egen volym.",
    "bkHint": "När du byter till en ny telefon: tryck på \"Exportera\" för att spara en fil, och tryck sedan på \"Importera\" på den nya telefonen.",
    "bkExport": "Exportera",
    "bkImport": "Importera",
    "exported": "Exporterat ✓",
    "imported": "Importerat ✓",
    "importFail": "Det gick inte att importera",
    "paperNote": "Du kan använda den tillsammans med ett hjälpkort eller en hjälpmärkning i pappersform från din kommun.",
    "print": "Skriv ut på papper (A6)",
    "privacy": "Integritetspolicy",
    "credit": "Apputveckling: Soyogi / SOYOGI"
  },
  "guide": {
    "title": "Så används appen",
    "step": "{n} / {m}",
    "start": "Börja",
    "again": "Visa igen",
    "prev": "Föregående",
    "next": "Nästa",
    "heads": [
      "Välkommen till MOSHIMO Card / Soyogi",
      "Gör först ditt kort under \"Skriv\"",
      "Visa med \"🆘 Visa det här kortet\"",
      "Ljud och synlighet",
      "Det du skriver stannar på den här enheten",
      "Gör det lättare att se och visa igen"
    ],
    "bodies": [
      "Den här appen är ett kort som du visar för personer omkring dig om något händer.\nDu kan skriva in sjukdomar, läkemedel du tar, allergier, en kontakt vid nödfall och mer.\nÄven när du inte kan förklara med ord räcker det att visa skärmen.",
      "Tryck på \"Skriv\" längst ner och fyll i till exempel namn, blodgrupp, dina läkemedel och en kontakt vid nödfall.\nDu behöver inte fylla i allt. Skriv bara det som är viktigt för dig.\nDet du skriver sparas direkt. När du trycker på \"Spara\" visas \"Sparat ✓\".",
      "Om något händer trycker du på \"🆘 Visa det här kortet\" på skärmen \"Kort\". Det du har skrivit visas med stor text över hela skärmen.\nOm det finns ett telefonnummer under \"Kontakt vid nödfall\" visas \"📞 Ring\", så att du kan ringa direkt.\n\"⟳ Vrid\" vänder bilden på tvären. När du är klar trycker du på \"Stäng\".",
      "På skärmen du visar trycker du på \"🔔 Spela ljud\" så att personer i närheten märker dig. \"🔇 Stoppa ljud\" stänger av det.\nUnder \"Inställningar\", i delen \"Inställningar för att visa\", väljer du \"Synlighet\" (Normal, Omvända färger, Blinkande, Omvända färger + blinkande), vilket \"Ljud\" som spelas när du visar kortet och \"Volym\".\nSpela inte \"Maximalt (katastrof)\" nära någons öron.",
      "Allt du skriver sparas bara på den här enheten. Inget skickas någonstans och ingen registrering behövs.\nNär du byter telefon trycker du på \"Exportera\" under \"Inställningar\" för att spara en fil, och sedan på \"Importera\" på den nya telefonen.",
      "Under \"Inställningar\", i delen \"Vanliga inställningar\", kan du ändra \"Textstorlek\" (Normal, Stor, Mycket stor), \"Färg\" (Grön, Ljusblå, Vit, Svart), \"Musik\" och \"Tryckljud\".\nVälj språk med 🌐 uppe till höger.\nDen här guiden kan du se igen när som helst med \"Visa igen\" vid \"Så används appen\" under \"Inställningar\"."
    ]
  }
};

/* ============ ko ============ */
var ko = {
  "app": { "name": "MOSHIMO Card / Soyogi", "tagline": "위급할 때는 이것을 보여 주세요." },
  "tab": { "card": "카드", "edit": "작성", "set": "설정" },
  "home": {
    "show": "🆘 이것을 보여 주기",
    "empty": "아직 카드가 비어 있어요. \"작성\"에서 만들 수 있어요.",
    "filled": "적힌 항목: {n}개",
    "bkRemind": "카드를 쓴 지 시간이 꽤 지났어요. 휴대폰을 바꾸거나 초기화하면 사라져요. \"설정\"의 \"내보내기\"로 사본을 저장해 두세요."
  },
  "edit": {
    "allOptional": "모두 적지 않아도 괜찮아요. 필요한 것만 적어 주세요.",
    "name": "이름",
    "blood": "혈액형",
    "cond": "질병 · 장애",
    "meds": "복용 중인 약",
    "allergy": "알레르기",
    "doctor": "단골 병원 · 약국",
    "trouble": "힘든 것 · 곤란한 것",
    "request": "부탁하고 싶은 것",
    "contact": "긴급 연락처",
    "free": "자유롭게 적는 곳",
    "save": "저장하기",
    "saved": "저장했어요 ✓",
    "saveFail": "저장하지 못했어요",
    "contactHint": "한 줄에 한 명씩 \"어머니 090-0000-0000\"처럼 적어 주세요. 누구의 번호인지 알 수 있으면 보는 사람이 헷갈리지 않아요.",
    "ph": {
      "name": "예: 야마다 타로",
      "blood": "예: A형 (Rh+)",
      "cond": "예: 천식, 뇌전증, 청각 장애",
      "meds": "예: 혈압약 (아침에 1알)",
      "allergy": "예: 메밀, 달걀, 페니실린",
      "doctor": "예: ABC 병원, XYZ 약국",
      "trouble": "예: 큰 소리가 힘들어요, 말하기 어려워요",
      "request": "예: 천천히 말해 주세요. 가족에게 전화해 주세요.",
      "contact": "예: 어머니 090-0000-0000",
      "free": "예: 보험증이 있는 곳, 집에 있는 반려동물"
    }
  },
  "show": {
    "head": "이것은 저의 \"모시모 카드\"입니다. 읽어 주세요.",
    "close": "닫기",
    "empty": "아직 아무것도 적혀 있지 않아요",
    "rot": "⟳ 가로 보기",
    "play": "🔔 소리 내기",
    "stop": "🔇 소리 멈추기",
    "call": "📞 전화하기",
    "written": "이 카드를 쓴 날: {d}",
    "call119": "📞 119에 전화 (일본: 구급, 화재)",
    "call119Ask": "119에 전화합니다. 괜찮으세요?",
    "call119Go": "📞 119에 걸기",
    "call119Cancel": "취소",
    "net119": "말을 할 수 없을 때는, 지역에 따라 목소리 없이 신고할 수 있는 \"NET119\" 같은 방법이 있을 수 있어요 (대개 미리 등록해야 해요)."
  },
  "set": {
    "hNormal": "평소 설정",
    "hShow": "보여 줄 때 설정",
    "hBackup": "기기 변경 (백업)",
    "fs": "글자 크기",
    "fsSizes": ["보통", "크게", "아주 크게"],
    "lang": "ことば / Language",
    "theme": "색",
    "themes": ["초록", "하늘색", "흰색", "검정"],
    "bgm": "배경 음악",
    "bgms": ["없음", "초록 소리", "파랑 소리"],
    "sound": "탭 소리",
    "on": "ON", "off": "OFF",
    "fx": "눈에 띄는 방식",
    "fxs": ["보통", "색 반전", "깜빡임", "색 반전+깜빡임"],
    "alert": "소리",
    "alerts": ["안 울림", "차임", "알람", "호루라기"],
    "vol": "소리 크기",
    "vols": ["작게", "보통", "크게", "최대 (재난용)"],
    "order": "순서",
    "orders": ["보통", "중요한 것 먼저"],
    "boomHint": "최대 음량은 재난 때 멀리 있는 사람이 알아차리도록 하기 위한 소리입니다. 귀 가까이에서 울리지 마세요. 휴대전화 자체의 음량도 크게 해 주세요.",
    "bkHint": "새 스마트폰으로 옮길 때는 \"내보내기\"로 파일을 저장하고, 새 스마트폰에서 \"불러오기\"를 눌러 주세요.",
    "bkExport": "내보내기",
    "bkImport": "불러오기",
    "exported": "내보냈어요 ✓",
    "imported": "불러왔어요 ✓",
    "importFail": "불러오지 못했어요",
    "paperNote": "사시는 지역의 종이 도움 카드 · 도움 마크와 함께 사용할 수 있어요.",
    "print": "종이로 인쇄 (A6)",
    "privacy": "개인정보 처리방침",
    "credit": "앱 개발: Soyogi / SOYOGI"
  },
  "guide": {
    "title": "사용 방법",
    "step": "{n} / {m}",
    "start": "시작하기",
    "again": "다시 보기",
    "prev": "이전",
    "next": "다음",
    "heads": [
      "MOSHIMO Card / Soyogi에 오신 것을 환영해요",
      "먼저 \"작성\"에서 카드를 만들어요",
      "\"🆘 이것을 보여 주기\"로 보여 줘요",
      "소리와 눈에 띄는 방식",
      "적은 내용은 이 기기 안에만 있어요",
      "보기 쉽게 하기 · 다시 보기"
    ],
    "bodies": [
      "이 앱은 위급할 때 주변 사람에게 보여 주는 카드예요.\n질병, 복용 중인 약, 알레르기, 긴급 연락처 등을 적어 둘 수 있어요.\n말로 설명하기 어려울 때도 화면을 보여 주면 전해져요.",
      "아래의 \"작성\"을 누르고 이름, 혈액형, 복용 중인 약, 긴급 연락처 등을 적어요.\n모두 적지 않아도 괜찮아요. 필요한 것만 적어 주세요.\n적은 내용은 바로 저장돼요. \"저장하기\"를 누르면 \"저장했어요 ✓\"가 나와요.",
      "위급할 때는 \"카드\" 화면에서 \"🆘 이것을 보여 주기\"를 눌러요. 적은 내용이 화면 가득 큰 글자로 나와요.\n\"긴급 연락처\"에 전화번호가 있으면 \"📞 전화하기\"가 나와서 바로 전화를 걸 수 있어요.\n\"⟳ 가로 보기\"로 화면을 가로로 볼 수 있어요. 다 보여 주었으면 \"닫기\"를 눌러요.",
      "보여 주는 화면에서 \"🔔 소리 내기\"를 누르면 주변 사람이 알아차리도록 소리가 나요. \"🔇 소리 멈추기\"로 멈춰요.\n\"설정\"의 \"보여 줄 때 설정\"에서 \"눈에 띄는 방식\"(보통, 색 반전, 깜빡임, 색 반전+깜빡임), 보여 줄 때 울릴 \"소리\", \"소리 크기\"를 고를 수 있어요.\n\"최대 (재난용)\"은 귀 가까이에서 울리지 마세요.",
      "적은 내용은 모두 이 기기 안에만 저장되고, 어디에도 보내지지 않아요. 가입도 필요 없어요.\n스마트폰을 바꿀 때는 \"설정\"의 \"내보내기\"로 파일을 저장하고, 새 스마트폰에서 \"불러오기\"를 눌러요.",
      "\"설정\"의 \"평소 설정\"에서 \"글자 크기\"(보통, 크게, 아주 크게), \"색\"(초록, 하늘색, 흰색, 검정), \"배경 음악\", \"탭 소리\"를 바꿀 수 있어요.\n언어는 오른쪽 위의 🌐에서 고를 수 있어요.\n이 안내는 \"설정\"의 \"사용 방법\" 옆 \"다시 보기\"로 언제든지 다시 볼 수 있어요."
    ]
  }
};

/* ============ zh(简体中文) ============ */
var zh = {
  "app": { "name": "MOSHIMO Card / Soyogi", "tagline": "遇到紧急情况时，请出示这张卡片。" },
  "tab": { "card": "卡片", "edit": "填写", "set": "设置" },
  "home": {
    "show": "🆘 出示这张卡片",
    "empty": "卡片还是空的。可以在“填写”里创建。",
    "filled": "已填写的内容：{n} 项",
    "bkRemind": "您写下这张卡片已经有一段时间了。换手机或恢复出厂设置后，卡片会消失。请点“设置”里的“导出”保存一份。"
  },
  "edit": {
    "allOptional": "不必全部填写。只写对您重要的部分就好。",
    "name": "姓名",
    "blood": "血型",
    "cond": "疾病、残障",
    "meds": "正在服用的药",
    "allergy": "过敏",
    "doctor": "常去的医院、药店",
    "trouble": "不擅长的事、感到困扰的事",
    "request": "想拜托的事",
    "contact": "紧急联系人",
    "free": "自由填写",
    "save": "保存",
    "saved": "已保存 ✓",
    "saveFail": "无法保存",
    "contactHint": "每行写一个人，例如“妈妈 090-0000-0000”。写明是谁的号码，看到的人就不会弄错。",
    "ph": {
      "name": "例：山田太郎",
      "blood": "例：A型（Rh+）",
      "cond": "例：哮喘、癫痫、听力障碍",
      "meds": "例：降压药（早上1片）",
      "allergy": "例：荞麦、鸡蛋、青霉素",
      "doctor": "例：ABC医院、XYZ药店",
      "trouble": "例：害怕很大的声音、说话有困难",
      "request": "例：请慢慢说。请给我的家人打电话。",
      "contact": "例：妈妈 090-0000-0000",
      "free": "例：医保卡放在哪里、家里的宠物"
    }
  },
  "show": {
    "head": "这是我的“紧急卡片”。请读一读。",
    "close": "关闭",
    "empty": "还没有写任何内容",
    "rot": "⟳ 横向",
    "play": "🔔 播放声音",
    "stop": "🔇 停止声音",
    "call": "📞 拨打电话",
    "written": "这张卡片的填写日期：{d}",
    "call119": "📞 拨打119（日本：急救、火警）",
    "call119Ask": "将拨打119。可以吗？",
    "call119Go": "📞 拨打119",
    "call119Cancel": "取消",
    "net119": "如果无法说话，有些地区提供不用出声也能报警的方式，例如“NET119”（通常需要事先登记）。"
  },
  "set": {
    "hNormal": "平时的设置",
    "hShow": "出示时的设置",
    "hBackup": "更换手机（备份）",
    "fs": "文字大小",
    "fsSizes": ["普通", "大", "非常大"],
    "lang": "ことば / Language",
    "theme": "颜色",
    "themes": ["绿色", "水蓝色", "白色", "黑色"],
    "bgm": "背景音乐",
    "bgms": ["无", "绿之音", "蓝之音"],
    "sound": "点按音",
    "on": "开", "off": "关",
    "fx": "醒目方式",
    "fxs": ["普通", "反转颜色", "闪烁", "反转颜色+闪烁"],
    "alert": "声音",
    "alerts": ["不响", "门铃声", "警报声", "哨声"],
    "vol": "声音大小",
    "vols": ["小", "普通", "大", "最大音量(灾害用)"],
    "order": "顺序",
    "orders": ["普通", "重要的放前面"],
    "boomHint": "最大音量是为了在灾害时让远处的人察觉。请不要在耳边鸣响。也请把手机本身的音量调大。",
    "bkHint": "换新手机时，请用“导出”保存文件，然后在新手机上按“导入”。",
    "bkExport": "导出",
    "bkImport": "导入",
    "exported": "已导出 ✓",
    "imported": "已导入 ✓",
    "importFail": "无法导入",
    "paperNote": "可以和您所在地区发放的纸质帮助卡、帮助标志一起使用。",
    "print": "打印到纸上（A6）",
    "privacy": "隐私政策",
    "credit": "应用开发：护理与支援咨询处 Soyogi / SOYOGI"
  },
  "guide": {
    "title": "使用方法",
    "step": "{n} / {m}",
    "start": "开始",
    "again": "再看一次",
    "prev": "上一步",
    "next": "下一步",
    "heads": [
      "欢迎使用 MOSHIMO Card / Soyogi",
      "先在“填写”里制作卡片",
      "用“🆘 出示这张卡片”出示",
      "声音和醒目方式",
      "写下的内容只保存在这台设备里",
      "调整显示方式・再看一次"
    ],
    "bodies": [
      "这个应用是一张在紧急时刻出示给周围人看的卡片。\n可以写下疾病、正在服用的药、过敏、紧急联系人等。\n即使无法用语言说明，只要出示画面就能传达。",
      "点按下方的“填写”，写下姓名、血型、正在服用的药、紧急联系人等。\n不必全部填写。只写对您重要的部分就好。\n写下的内容会立即保存。点按“保存”后会显示“已保存 ✓”。",
      "遇到紧急情况时，在“卡片”画面点按“🆘 出示这张卡片”。写下的内容会以大字显示在整个画面上。\n如果“紧急联系人”里有电话号码，会出现“📞 拨打电话”，可以直接打电话。\n“⟳ 横向”可以把画面横过来。出示完毕后点按“关闭”。",
      "在出示的画面上点按“🔔 播放声音”，就会发出让周围人注意到的声音。点按“🔇 停止声音”即可停止。\n在“设置”的“出示时的设置”中，可以选择“醒目方式”（普通、反转颜色、闪烁、反转颜色+闪烁）、出示时播放的“声音”和“声音大小”。\n请不要在耳边播放“最大音量(灾害用)”。",
      "写下的内容只保存在这台设备里，不会发送到任何地方，也不需要注册。\n更换手机时，请在“设置”中点按“导出”保存文件，再在新手机上点按“导入”。",
      "在“设置”的“平时的设置”中，可以更改“文字大小”（普通、大、非常大）、“颜色”（绿色、水蓝色、白色、黑色）、“背景音乐”和“点按音”。\n语言可以用右上角的 🌐 选择。\n在“设置”中“使用方法”一行点按“再看一次”，随时可以再次查看本说明。"
    ]
  }
};

/* ============ ar(العربية・RTL) ============ */
var ar = {
  "app": { "name": "MOSHIMO Card / Soyogi", "tagline": "عند الطوارئ، من فضلك أظهر هذه البطاقة." },
  "tab": { "card": "البطاقة", "edit": "الكتابة", "set": "الإعدادات" },
  "home": {
    "show": "🆘 أظهر هذه البطاقة",
    "empty": "البطاقة ما زالت فارغة. يمكنك تعبئتها من تبويب «الكتابة».",
    "filled": "العناصر المكتوبة: {n}",
    "bkRemind": "مضى وقت منذ كتبت بطاقتك. ستضيع إذا غيّرت الهاتف أو أعدت ضبطه. اضغط «تصدير» في «الإعدادات» لحفظ نسخة."
  },
  "edit": {
    "allOptional": "لا حاجة لتعبئة كل شيء. اكتب فقط ما يهمّك.",
    "name": "الاسم",
    "blood": "فصيلة الدم",
    "cond": "الأمراض / الإعاقات",
    "meds": "الأدوية التي أتناولها",
    "allergy": "الحساسية",
    "doctor": "الطبيب والصيدلية المعتادان",
    "trouble": "الأمور الصعبة عليّ",
    "request": "ما أرجو منك فعله",
    "contact": "جهة الاتصال في الطوارئ",
    "free": "كتابة حرة",
    "save": "حفظ",
    "saved": "تم الحفظ ✓",
    "saveFail": "تعذّر الحفظ",
    "contactHint": "اكتب شخصًا واحدًا في كل سطر، مثل «الأم 090-0000-0000». عندما يُكتب لمن الرقم، لا يرتبك من يرى البطاقة.",
    "ph": {
      "name": "مثال: تارو ياماده",
      "blood": "مثال: A (Rh+)",
      "cond": "مثال: الربو، الصرع، الصمم",
      "meds": "مثال: دواء الضغط (حبة واحدة صباحًا)",
      "allergy": "مثال: الحنطة السوداء، البيض، البنسلين",
      "doctor": "مثال: مستشفى ABC، صيدلية XYZ",
      "trouble": "مثال: الأصوات العالية، صعوبة الكلام",
      "request": "مثال: تحدّث ببطء من فضلك. اتصل بعائلتي.",
      "contact": "مثال: الأم 090-0000-0000",
      "free": "مثال: مكان بطاقة التأمين، حيواني الأليف في البيت"
    }
  },
  "show": {
    "head": "هذه هي بطاقتي «MOSHIMO Card». أرجو قراءتها.",
    "close": "إغلاق",
    "empty": "لم تُكتب أي معلومات بعد",
    "rot": "⟳ تدوير",
    "play": "🔔 تشغيل الصوت",
    "stop": "🔇 إيقاف الصوت",
    "call": "📞 اتصال",
    "written": "تاريخ كتابة هذه البطاقة: {d}",
    "call119": "📞 اتصل بـ 119 (اليابان: إسعاف، إطفاء)",
    "call119Ask": "سيتم الاتصال بـ 119. هل هذا مناسب؟",
    "call119Go": "📞 اتصل بـ 119",
    "call119Cancel": "إلغاء",
    "net119": "إذا لم تستطع الكلام، تتوفر في بعض المناطق طرق للإبلاغ دون صوت مثل «NET119» (يلزم غالبًا التسجيل مسبقًا)."
  },
  "set": {
    "hNormal": "الإعدادات اليومية",
    "hShow": "إعدادات العرض",
    "hBackup": "تغيير الهاتف (نسخة احتياطية)",
    "fs": "حجم الخط",
    "fsSizes": ["عادي", "كبير", "كبير جدًا"],
    "lang": "ことば / Language",
    "theme": "اللون",
    "themes": ["أخضر", "سماوي", "أبيض", "أسود"],
    "bgm": "الموسيقى",
    "bgms": ["بدون", "نغمة خضراء", "نغمة زرقاء"],
    "sound": "صوت اللمس",
    "on": "تشغيل", "off": "إيقاف",
    "fx": "طريقة لفت الانتباه",
    "fxs": ["عادي", "ألوان معكوسة", "وميض", "ألوان معكوسة + وميض"],
    "alert": "الصوت",
    "alerts": ["بلا صوت", "جرس", "إنذار", "صافرة"],
    "vol": "مستوى الصوت",
    "vols": ["منخفض", "عادي", "مرتفع", "أقصى (للكوارث)"],
    "order": "الترتيب",
    "orders": ["عادي", "المهم أولًا"],
    "boomHint": "أعلى مستوى مخصص لتنبيه من هم بعيدون أثناء الكوارث. لا تشغّله قرب الأذن. ارفع أيضًا مستوى صوت الهاتف نفسه.",
    "bkHint": "عند الانتقال إلى هاتف جديد، اضغط «تصدير» لحفظ ملف، ثم اضغط «استيراد» في الهاتف الجديد.",
    "bkExport": "تصدير",
    "bkImport": "استيراد",
    "exported": "تم التصدير ✓",
    "imported": "تم الاستيراد ✓",
    "importFail": "تعذّر الاستيراد",
    "paperNote": "يمكنك استخدامها مع بطاقة المساعدة الورقية أو شارة المساعدة الخاصة بمنطقتك.",
    "print": "طباعة على الورق (A6)",
    "privacy": "سياسة الخصوصية",
    "credit": "تطوير التطبيق: Soyogi / SOYOGI"
  },
  "guide": {
    "title": "طريقة الاستخدام",
    "step": "{n} / {m}",
    "start": "ابدأ",
    "again": "عرض مرة أخرى",
    "prev": "السابق",
    "next": "التالي",
    "heads": [
      "مرحبًا بك في MOSHIMO Card / Soyogi",
      "أولًا، أنشئ بطاقتك من «الكتابة»",
      "أظهرها بزر «🆘 أظهر هذه البطاقة»",
      "الصوت وطريقة لفت الانتباه",
      "ما تكتبه يبقى على هذا الجهاز",
      "اجعل العرض أوضح، وشاهد الدليل مرة أخرى"
    ],
    "bodies": [
      "هذا التطبيق بطاقة تُظهرها لمن حولك عند الطوارئ.\nيمكنك أن تكتب فيها الأمراض والأدوية التي تتناولها والحساسية وجهة الاتصال في الطوارئ وغير ذلك.\nحتى إن لم تستطع الشرح بالكلام، يكفي أن تُظهر الشاشة.",
      "اضغط «الكتابة» في الأسفل واكتب مثلًا اسمك وفصيلة دمك والأدوية التي تتناولها وجهة الاتصال في الطوارئ.\nلا حاجة لتعبئة كل شيء. اكتب فقط ما يهمّك.\nما تكتبه يُحفظ فورًا. عند الضغط على «حفظ» تظهر «تم الحفظ ✓».",
      "عند الطوارئ اضغط «🆘 أظهر هذه البطاقة» في شاشة «البطاقة». يظهر ما كتبته بخط كبير على الشاشة كلها.\nإذا كان في «جهة الاتصال في الطوارئ» رقم هاتف، يظهر زر «📞 اتصال» لتتصل مباشرة.\nزر «⟳ تدوير» يجعل العرض أفقيًا. عند الانتهاء اضغط «إغلاق».",
      "في شاشة العرض اضغط «🔔 تشغيل الصوت» ليصدر صوت ينبّه من حولك، وزر «🔇 إيقاف الصوت» يوقفه.\nفي «الإعدادات» ضمن «إعدادات العرض» تختار «طريقة لفت الانتباه» (عادي، ألوان معكوسة، وميض، ألوان معكوسة + وميض)، و«الصوت» الذي يُشغَّل عند العرض، و«مستوى الصوت».\nلا تشغّل «أقصى (للكوارث)» قرب أذن أحد.",
      "كل ما تكتبه يُحفظ على هذا الجهاز فقط، ولا يُرسل إلى أي مكان، ولا حاجة للتسجيل.\nعند تغيير الهاتف اضغط «تصدير» في «الإعدادات» لحفظ ملف، ثم اضغط «استيراد» في الهاتف الجديد.",
      "في «الإعدادات» ضمن «الإعدادات اليومية» يمكنك تغيير «حجم الخط» (عادي، كبير، كبير جدًا) و«اللون» (أخضر، سماوي، أبيض، أسود) و«الموسيقى» و«صوت اللمس».\nاختر اللغة من 🌐 في أعلى الشاشة.\nيمكنك مشاهدة هذا الدليل مرة أخرى في أي وقت بزر «عرض مرة أخرى» بجانب «طريقة الاستخدام» في «الإعدادات»."
    ]
  }
};

/* ---- 2026-12-23 に足した文言(12言語)。キーの末尾の + は、前からある文の後ろに1行足す ---- */
var ADD1223 = {
  ja:{"edit.contactName": "名前", "edit.contactTel": "番号", "edit.addPerson": "＋ 1人 ふやす", "edit.delPerson": "けす", "edit.delAgain": "もういちど おすと けします", "edit.memoH": "前に書いたメモ", "edit.memoHint": "前に 書いた 文です。上の 欄に 入れ直せたら、消しても だいじょうぶです。", "edit.willButton": "この番号が 発信ボタンになります: {n}", "edit.noButton": "発信ボタンになる番号が 見つかりません", "edit.contactHint": "1人ずつ、名前と 番号を 書いてください。だれの 番号か わかると、見た人が まよいません。", "set.impAsk": "いまの カードは おきかわります。", "set.impExportFirst": "さきに いまの カードを かきだす", "set.impGo": "ファイルを えらんで おきかえる", "set.impCancel": "やめる", "set.peek": "ホームに 中身の 先頭を 出す", "set.peekOn": "出す", "set.peekOff": "かくす", "guide.bodies.1+": "きんきゅう れんらくさきは、名前と 番号を 1人ずつ 足せます。"},
  en:{"edit.contactName": "Name", "edit.contactTel": "Number", "edit.addPerson": "＋ Add a person", "edit.delPerson": "Delete", "edit.delAgain": "Tap again to delete", "edit.memoH": "Note written before", "edit.memoHint": "This is what you wrote before. Once it is in the fields above, you may delete it.", "edit.willButton": "These numbers become call buttons: {n}", "edit.noButton": "No number for a call button was found", "edit.contactHint": "Write a name and number for each person. When it is clear whose number it is, the reader will not hesitate.", "set.impAsk": "Your current card will be replaced.", "set.impExportFirst": "First export the current card", "set.impGo": "Choose a file and replace", "set.impCancel": "Cancel", "set.peek": "Show the start of the card on Home", "set.peekOn": "Show", "set.peekOff": "Hide", "guide.bodies.1+": "Add emergency contacts one person at a time, with name and number."},
  de:{"edit.contactName": "Name", "edit.contactTel": "Nummer", "edit.addPerson": "＋ Person hinzufügen", "edit.delPerson": "Löschen", "edit.delAgain": "Zum Löschen erneut tippen", "edit.memoH": "Früher geschriebene Notiz", "edit.memoHint": "Das haben Sie früher geschrieben. Wenn es oben in den Feldern steht, können Sie es löschen.", "edit.willButton": "Daraus werden Anruftasten: {n}", "edit.noButton": "Keine Nummer für eine Anruftaste gefunden", "edit.contactHint": "Schreiben Sie für jede Person Name und Nummer. Wenn klar ist, wessen Nummer es ist, muss niemand zögern.", "set.impAsk": "Ihre jetzige Karte wird ersetzt.", "set.impExportFirst": "Zuerst die jetzige Karte exportieren", "set.impGo": "Datei wählen und ersetzen", "set.impCancel": "Abbrechen", "set.peek": "Anfang der Karte auf der Startseite", "set.peekOn": "Anzeigen", "set.peekOff": "Verbergen", "guide.bodies.1+": "Notfallkontakte fügen Sie einzeln mit Name und Nummer hinzu."},
  fr:{"edit.contactName": "Nom", "edit.contactTel": "Numéro", "edit.addPerson": "＋ Ajouter une personne", "edit.delPerson": "Supprimer", "edit.delAgain": "Touchez encore pour supprimer", "edit.memoH": "Note écrite auparavant", "edit.memoHint": "Ce texte a été écrit auparavant. Une fois reporté dans les champs ci-dessus, vous pouvez l’effacer.", "edit.willButton": "Ces numéros deviennent des boutons d’appel : {n}", "edit.noButton": "Aucun numéro trouvé pour un bouton d’appel", "edit.contactHint": "Écrivez un nom et un numéro pour chaque personne. Quand on sait à qui est le numéro, on n’hésite pas.", "set.impAsk": "Votre carte actuelle sera remplacée.", "set.impExportFirst": "Exporter d’abord la carte actuelle", "set.impGo": "Choisir un fichier et remplacer", "set.impCancel": "Annuler", "set.peek": "Début de la carte sur l’accueil", "set.peekOn": "Afficher", "set.peekOff": "Masquer", "guide.bodies.1+": "Ajoutez les contacts d’urgence un par un, avec nom et numéro."},
  es:{"edit.contactName": "Nombre", "edit.contactTel": "Número", "edit.addPerson": "＋ Añadir una persona", "edit.delPerson": "Borrar", "edit.delAgain": "Toque otra vez para borrar", "edit.memoH": "Nota escrita antes", "edit.memoHint": "Esto lo escribió antes. Cuando esté en las casillas de arriba, puede borrarlo.", "edit.willButton": "Estos números serán botones de llamada: {n}", "edit.noButton": "No se encontró ningún número para un botón de llamada", "edit.contactHint": "Escriba el nombre y el número de cada persona. Si se sabe de quién es el número, quien lo lea no dudará.", "set.impAsk": "Su tarjeta actual será reemplazada.", "set.impExportFirst": "Exportar primero la tarjeta actual", "set.impGo": "Elegir archivo y reemplazar", "set.impCancel": "Cancelar", "set.peek": "Inicio de la tarjeta en la pantalla principal", "set.peekOn": "Mostrar", "set.peekOff": "Ocultar", "guide.bodies.1+": "Añada los contactos de emergencia uno por uno, con nombre y número."},
  it:{"edit.contactName": "Nome", "edit.contactTel": "Numero", "edit.addPerson": "＋ Aggiungi una persona", "edit.delPerson": "Elimina", "edit.delAgain": "Tocca di nuovo per eliminare", "edit.memoH": "Nota scritta prima", "edit.memoHint": "È il testo scritto in precedenza. Quando è nei campi qui sopra, puoi cancellarlo.", "edit.willButton": "Questi numeri diventano pulsanti di chiamata: {n}", "edit.noButton": "Nessun numero trovato per un pulsante di chiamata", "edit.contactHint": "Scrivi nome e numero di ogni persona. Se è chiaro di chi è il numero, chi legge non ha dubbi.", "set.impAsk": "La tua tessera attuale verrà sostituita.", "set.impExportFirst": "Prima esporta la tessera attuale", "set.impGo": "Scegli il file e sostituisci", "set.impCancel": "Annulla", "set.peek": "Inizio della tessera nella Home", "set.peekOn": "Mostra", "set.peekOff": "Nascondi", "guide.bodies.1+": "Aggiungi i contatti di emergenza uno alla volta, con nome e numero."},
  pt:{"edit.contactName": "Nome", "edit.contactTel": "Número", "edit.addPerson": "＋ Adicionar uma pessoa", "edit.delPerson": "Apagar", "edit.delAgain": "Toque novamente para apagar", "edit.memoH": "Nota escrita antes", "edit.memoHint": "Este é o texto escrito antes. Quando estiver nos campos acima, pode apagá-lo.", "edit.willButton": "Estes números viram botões de chamada: {n}", "edit.noButton": "Nenhum número encontrado para um botão de chamada", "edit.contactHint": "Escreva o nome e o número de cada pessoa. Se ficar claro de quem é o número, quem lê não hesita.", "set.impAsk": "O seu cartão atual será substituído.", "set.impExportFirst": "Exportar primeiro o cartão atual", "set.impGo": "Escolher ficheiro e substituir", "set.impCancel": "Cancelar", "set.peek": "Início do cartão no ecrã inicial", "set.peekOn": "Mostrar", "set.peekOff": "Ocultar", "guide.bodies.1+": "Adicione os contatos de emergência um a um, com nome e número."},
  nl:{"edit.contactName": "Naam", "edit.contactTel": "Nummer", "edit.addPerson": "＋ Persoon toevoegen", "edit.delPerson": "Verwijderen", "edit.delAgain": "Tik nog eens om te verwijderen", "edit.memoH": "Eerder geschreven notitie", "edit.memoHint": "Dit heb je eerder geschreven. Staat het in de velden hierboven, dan mag je het wissen.", "edit.willButton": "Deze nummers worden belknoppen: {n}", "edit.noButton": "Geen nummer voor een belknop gevonden", "edit.contactHint": "Schrijf per persoon een naam en nummer. Als duidelijk is van wie het nummer is, hoeft niemand te twijfelen.", "set.impAsk": "Je huidige kaart wordt vervangen.", "set.impExportFirst": "Eerst de huidige kaart exporteren", "set.impGo": "Bestand kiezen en vervangen", "set.impCancel": "Annuleren", "set.peek": "Begin van de kaart op het beginscherm", "set.peekOn": "Tonen", "set.peekOff": "Verbergen", "guide.bodies.1+": "Voeg noodcontacten een voor een toe, met naam en nummer."},
  sv:{"edit.contactName": "Namn", "edit.contactTel": "Nummer", "edit.addPerson": "＋ Lägg till en person", "edit.delPerson": "Ta bort", "edit.delAgain": "Tryck igen för att ta bort", "edit.memoH": "Tidigare skriven anteckning", "edit.memoHint": "Det här skrev du tidigare. När det finns i fälten ovanför kan du radera det.", "edit.willButton": "De här numren blir ringknappar: {n}", "edit.noButton": "Inget nummer för en ringknapp hittades", "edit.contactHint": "Skriv namn och nummer för varje person. Om det syns vems numret är behöver ingen tveka.", "set.impAsk": "Ditt nuvarande kort ersätts.", "set.impExportFirst": "Exportera först det nuvarande kortet", "set.impGo": "Välj fil och ersätt", "set.impCancel": "Avbryt", "set.peek": "Visa kortets början på startsidan", "set.peekOn": "Visa", "set.peekOff": "Dölj", "guide.bodies.1+": "Lägg till nödkontakter en i taget, med namn och nummer."},
  ko:{"edit.contactName": "이름", "edit.contactTel": "번호", "edit.addPerson": "＋ 한 사람 추가", "edit.delPerson": "삭제", "edit.delAgain": "한 번 더 누르면 삭제됩니다", "edit.memoH": "전에 적은 메모", "edit.memoHint": "전에 적은 글입니다. 위 칸에 옮겨 적었다면 지워도 괜찮습니다.", "edit.willButton": "이 번호가 전화 버튼이 됩니다: {n}", "edit.noButton": "전화 버튼이 될 번호가 없습니다", "edit.contactHint": "한 사람씩 이름과 번호를 적어 주세요. 누구 번호인지 알면 본 사람이 헤매지 않습니다.", "set.impAsk": "지금 카드는 바뀝니다.", "set.impExportFirst": "먼저 지금 카드 내보내기", "set.impGo": "파일을 골라 바꾸기", "set.impCancel": "취소", "set.peek": "홈에 카드 첫 내용 보이기", "set.peekOn": "보이기", "set.peekOff": "숨기기", "guide.bodies.1+": "긴급 연락처는 이름과 번호를 한 사람씩 추가할 수 있어요."},
  zh:{"edit.contactName": "名字", "edit.contactTel": "号码", "edit.addPerson": "＋ 添加一个人", "edit.delPerson": "删除", "edit.delAgain": "再按一次即删除", "edit.memoH": "以前写的备忘", "edit.memoHint": "这是以前写的内容。填到上面的栏里后，可以删掉。", "edit.willButton": "这些号码会变成拨号按钮：{n}", "edit.noButton": "没有找到可做成拨号按钮的号码", "edit.contactHint": "请一人一栏写上名字和号码。知道是谁的号码，看的人就不会犹豫。", "set.impAsk": "现在的卡片会被替换。", "set.impExportFirst": "先导出现在的卡片", "set.impGo": "选择文件并替换", "set.impCancel": "取消", "set.peek": "在首页显示卡片开头内容", "set.peekOn": "显示", "set.peekOff": "隐藏", "guide.bodies.1+": "紧急联系人请一个一个添加名字和号码。"},
  ar:{"edit.contactName": "الاسم", "edit.contactTel": "الرقم", "edit.addPerson": "＋ إضافة شخص", "edit.delPerson": "حذف", "edit.delAgain": "اضغط مرة أخرى للحذف", "edit.memoH": "ملاحظة كُتبت سابقًا", "edit.memoHint": "هذا ما كتبته من قبل. بعد نقله إلى الخانات أعلاه يمكنك مسحه.", "edit.willButton": "هذه الأرقام ستصبح أزرار اتصال: {n}", "edit.noButton": "لم يُعثر على رقم لزر الاتصال", "edit.contactHint": "اكتب لكل شخص اسمه ورقمه. حين يُعرف صاحب الرقم لا يتردد من يقرأ.", "set.impAsk": "سيتم استبدال بطاقتك الحالية.", "set.impExportFirst": "صدّر البطاقة الحالية أولًا", "set.impGo": "اختر ملفًا واستبدل", "set.impCancel": "إلغاء", "set.peek": "إظهار بداية البطاقة في الرئيسية", "set.peekOn": "إظهار", "set.peekOff": "إخفاء", "guide.bodies.1+": "أضف جهات اتصال الطوارئ واحدة تلو الأخرى، بالاسم والرقم."}
};
Object.keys(ADD1223).forEach(function(l){
  Object.keys(ADD1223[l]).forEach(function(k){
    var more = k.charAt(k.length - 1) === '+', p = (more ? k.slice(0, -1) : k).split('.'), o = ({ ja:ja, en:en, de:de, fr:fr, es:es, it:it, pt:pt, nl:nl, sv:sv, ko:ko, zh:zh, ar:ar })[l];
    for(var i = 0; i < p.length - 1; i++){ if(!o[p[i]]) o[p[i]] = {}; o = o[p[i]]; }
    var last = p[p.length - 1];
    o[last] = more ? o[last] + '\n' + ADD1223[l][k] : ADD1223[l][k];
  });
});
window.MOSHIMO_I18N = { ja:ja, en:en, de:de, fr:fr, es:es, it:it, pt:pt, nl:nl, sv:sv, ko:ko, zh:zh, ar:ar };

})();
