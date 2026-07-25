/* ============================================
   i18n — Internationalization System
   Paper to Markdown — 10 languages supported
   ============================================ */

const I18N = (function() {
  'use strict';

  // Supported languages
  const LANGS = [
    { code: 'en', label: 'English',   flag: 'EN', dir: 'ltr' },
    { code: 'zh', label: '中文',       flag: 'ZH', dir: 'ltr' },
    { code: 'es', label: 'Español',    flag: 'ES', dir: 'ltr' },
    { code: 'fr', label: 'Français',   flag: 'FR', dir: 'ltr' },
    { code: 'de', label: 'Deutsch',    flag: 'DE', dir: 'ltr' },
    { code: 'ja', label: '日本語',      flag: 'JA', dir: 'ltr' },
    { code: 'ko', label: '한국어',      flag: 'KO', dir: 'ltr' },
    { code: 'pt', label: 'Português',  flag: 'PT', dir: 'ltr' },
    { code: 'ru', label: 'Русский',    flag: 'RU', dir: 'ltr' },
    { code: 'ar', label: 'العربية',    flag: 'AR', dir: 'rtl' },
  ];

  // Translation data — keyed by i18n key, valued by language code
  const DATA = {
    // ===== Navigation =====
    'nav.features':  { en:'Features',  zh:'功能',  es:'Funciones',  fr:'Fonctionnalités', de:'Funktionen',  ja:'機能',     ko:'기능',    pt:'Recursos',   ru:'Возможности',  ar:'الميزات' },
    'nav.gallery':   { en:'Gallery',   zh:'案例',  es:'Galería',    fr:'Galerie',        de:'Galerie',     ja:'ギャラリー', ko:'갤러리',  pt:'Galeria',    ru:'Галерея',      ar:'المعرض' },
    'nav.pricing':   { en:'Pricing',   zh:'价格',  es:'Precios',    fr:'Tarifs',         de:'Preise',      ja:'料金',     ko:'가격',    pt:'Preços',     ru:'Цены',         ar:'الأسعار' },
    'nav.api':       { en:'API',       zh:'API',   es:'API',        fr:'API',            de:'API',         ja:'API',      ko:'API',     pt:'API',        ru:'API',          ar:'API' },
    'nav.faq':       { en:'FAQ',       zh:'常见问题', es:'FAQ',     fr:'FAQ',            de:'FAQ',         ja:'FAQ',      ko:'FAQ',     pt:'FAQ',        ru:'FAQ',          ar:'الأسئلة الشائعة' },
    'nav.upload':    { en:'Upload',    zh:'上传',  es:'Subir',      fr:'Télécharger',    de:'Hochladen',   ja:'アップロード', ko:'업로드', pt:'Enviar',     ru:'Загрузить',    ar:'رفع' },
    'nav.home':      { en:'Home',      zh:'首页',  es:'Inicio',     fr:'Accueil',        de:'Startseite',  ja:'ホーム',   ko:'홈',      pt:'Início',     ru:'Главная',      ar:'الرئيسية' },
    'nav.getPro':    { en:'Get Pro',   zh:'升级专业版', es:'Obtener Pro', fr:'Obtenir Pro', de:'Pro holen',  ja:'Proを取得', ko:'Pro 받기', pt:'Obter Pro',  ru:'Получить Pro', ar:'احصل على Pro' },
    'nav.startFree': { en:'Start Free', zh:'免费开始', es:'Empezar gratis', fr:'Commencer gratuitement', de:'Kostenlos starten', ja:'無料で始める', ko:'무료로 시작', pt:'Começar grátis', ru:'Начать бесплатно', ar:'ابدأ مجاناً' },
    'nav.newConvert':{ en:'New Convert', zh:'新建转换', es:'Nueva conversión', fr:'Nouvelle conversion', de:'Neue Konvertierung', ja:'新規変換', ko:'새 변환', pt:'Nova conversão', ru:'Новая конвертация', ar:'تحويل جديد' },
    'nav.convert':   { en:'Convert',   zh:'转换',  es:'Convertir',  fr:'Convertir',      de:'Konvertieren', ja:'変換',     ko:'변환',    pt:'Converter',  ru:'Конвертировать', ar:'تحويل' },

    // ===== Homepage Hero =====
    'hero.title':    { en:'PDF to Markdown,<br><em>perfect every time.</em>', zh:'PDF转Markdown，<br><em>每次都完美。</em>', es:'PDF a Markdown,<br><em>perfecto cada vez.</em>', fr:'PDF vers Markdown,<br><em>parfait à chaque fois.</em>', de:'PDF zu Markdown,<br><em>jedes Mal perfekt.</em>', ja:'PDFをMarkdownに、<br><em>毎回完璧に。</em>', ko:'PDF를 Markdown으로,<br><em>매번 완벽하게.</em>', pt:'PDF para Markdown,<br><em>perfeito sempre.</em>', ru:'PDF в Markdown,<br><em>идеально каждый раз.</em>', ar:'PDF إلى Markdown،<br><em>مثالي في كل مرة.</em>' },
    'hero.lead':     { en:'Turn scanned documents, PDFs, and images into clean, structured Markdown. Tables, code, formulas, footnotes — all preserved with precision.', zh:'将扫描文档、PDF和图片转换为干净、结构化的Markdown。表格、代码、公式、脚注——精确保留。', es:'Convierte documentos escaneados, PDFs e imágenes en Markdown limpio y estructurado. Tablas, código, fórmulas, notas al pie — todo preservado con precisión.', fr:'Transformez les documents numérisés, PDF et images en Markdown propre et structuré. Tableaux, code, formules, notes de bas de page — tout préservé avec précision.', de:'Wandeln Sie gescannte Dokumente, PDFs und Bilder in sauberes, strukturiertes Markdown um. Tabellen, Code, Formeln, Fußnoten — alles präzise erhalten.', ja:'スキャン文書、PDF、画像をクリーンな構造化Markdownに変換。表、コード、数式、脚注 — すべて正確に保持。', ko:'스캔 문서, PDF, 이미지를 깔끔하고 구조화된 Markdown으로 변환. 표, 코드, 수식, 각주 — 모두 정확하게 보존.', pt:'Transforme documentos digitalizados, PDFs e imagens em Markdown limpo e estruturado. Tabelas, código, fórmulas, notas de rodapé — tudo preservado com precisão.', ru:'Превращайте отсканированные документы, PDF и изображения в чистый, структурированный Markdown. Таблицы, код, формулы, сноски — всё сохраняется с точностью.', ar:'حوّل المستندات الممسوحة ضوئيًا وملفات PDF والصور إلى Markdown نظيف ومنظم. الجداول، الكود، الصيغ، الحواشي — كل ذلك محفوظ بدقة.' },
    'hero.cta.start':{ en:'Start Converting', zh:'开始转换', es:'Empezar a convertir', fr:'Commencer la conversion', de:'Konvertierung starten', ja:'変換を開始', ko:'변환 시작', pt:'Começar a converter', ru:'Начать конвертацию', ar:'ابدأ التحويل' },
    'hero.cta.how':  { en:'See How It Works', zh:'了解工作原理', es:'Ver cómo funciona', fr:'Voir comment ça marche', de:'So funktioniert es', ja:'仕組みを見る', ko:'작동 방식 보기', pt:'Veja como funciona', ru:'Как это работает', ar:'شاهد كيف يعمل' },
    'hero.meta.lang':{ en:'52 Languages', zh:'52种语言', es:'52 idiomas', fr:'52 langues', de:'52 Sprachen', ja:'52言語', ko:'52개 언어', pt:'52 idiomas', ru:'52 языка', ar:'52 لغة' },
    'hero.meta.signup':{en:'No Signup Required', zh:'无需注册', es:'Sin registro', fr:'Sans inscription', de:'Keine Anmeldung erforderlich', ja:'登録不要', ko:'가입 불필요', pt:'Sem cadastro', ru:'Без регистрации', ar:'بدون تسجيل' },

    // ===== Hero Flow Indicator =====
    'flow.upload':   { en:'Upload', zh:'上传', es:'Subir', fr:'Télécharger', de:'Hochladen', ja:'アップロード', ko:'업로드', pt:'Enviar', ru:'Загрузить', ar:'رفع' },
    'flow.convert':  { en:'Convert', zh:'转换', es:'Convertir', fr:'Convertir', de:'Konvertieren', ja:'変換', ko:'변환', pt:'Converter', ru:'Конвертировать', ar:'تحويل' },
    'flow.result':   { en:'Result', zh:'结果', es:'Resultado', fr:'Résultat', de:'Ergebnis', ja:'結果', ko:'결과', pt:'Resultado', ru:'Результат', ar:'النتيجة' },

    // ===== Features Section =====
    'feat.eyebrow':  { en:'Crafted for Precision', zh:'为精准而造', es:'Hecho para la precisión', fr:'Conçu pour la précision', de:'Für Präzision gefertigt', ja:'精度のために作られた', ko:'정밀함을 위해 제작', pt:'Feito para precisão', ru:'Создано для точности', ar:'مصمم للدقة' },
    'feat.title':    { en:'Built from the ground up for document fidelity.', zh:'从头开始构建，确保文档保真度。', es:'Construido desde cero para fidelidad documental.', fr:'Conçu dès le départ pour la fidélité des documents.', de:'Von Grund auf für Dokumenttreue gebaut.', ja:'文書の忠実度のためにゼロから構築。', ko:'문서 충실도를 위해 처음부터 구축.', pt:'Construído desde a base para fidelidade documental.', ru:'Создано с нуля для точности документов.', ar:'مبني من الأساس لأمانة المستندات.' },
    'feat.subtitle': { en:'Every component is engineered to preserve your document\'s structure — not just extract text.', zh:'每个组件都旨在保留文档结构——而不仅仅是提取文本。', es:'Cada componente está diseñado para preservar la estructura de tu documento — no solo extraer texto.', fr:'Chaque composant est conçu pour préserver la structure de votre document — pas seulement extraire le texte.', de:'Jede Komponente ist darauf ausgelegt, die Struktur Ihres Dokuments zu erhalten — nicht nur Text zu extrahieren.', ja:'すべてのコンポーネントは文書の構造を保持するように設計 — テキストを抽出するだけではありません。', ko:'모든 구성 요소는 문서 구조를 보존하도록 설계 — 단순히 텍스트를 추출하는 것이 아닙니다.', pt:'Cada componente é projetado para preservar a estrutura do seu documento — não apenas extrair texto.', ru:'Каждый компонент создан для сохранения структуры документа — а не просто извлечения текста.', ar:'كل مكون مصمم للحفاظ على بنية مستندك — وليس مجرد استخراج النص.' },

    // Feature card titles
    'feat.f1.title': { en:'Tables rebuilt, not guessed.', zh:'表格重建，而非猜测。', es:'Tablas reconstruidas, no adivinadas.', fr:'Tableaux reconstruits, non devinés.', de:'Tabellen wiederhergestellt, nicht geraten.', ja:'表は再構築され、推測されない。', ko:'표는 재구성되며, 추측하지 않습니다.', pt:'Tabelas reconstruídas, não adivinhadas.', ru:'Таблицы восстанавливаются, а не угадываются.', ar:'جداول معاد بناؤها، لا تخمين.' },
    'feat.f1.desc':  { en:'Complex multi-row and multi-column tables are reconstructed as proper Markdown with aligned pipes.', zh:'复杂的多行多列表格被重建为带有对齐管道符的正确Markdown。', es:'Las tablas complejas de múltiples filas y columnas se reconstruyen como Markdown adecuado con tuberías alineadas.', fr:'Les tableaux complexes multi-lignes et multi-colonnes sont reconstruits en Markdown approprié avec des tuyaux alignés.', de:'Komplexe mehrzeilige und mehrspaltige Tabellen werden als ordentliches Markdown mit ausgerichteten Pipes wiederhergestellt.', ja:'複雑な複数行・複数列の表は、整列したパイプを持つ適切なMarkdownとして再構築されます。', ko:'복잡한 다중 행 및 다중 열 표는 정렬된 파이프로 적절한 Markdown으로 재구성됩니다.', pt:'Tabelas complexas de várias linhas e colunas são reconstruídas como Markdown adequado com pipes alinhados.', ru:'Сложные многострочные и многостолбцовые таблицы восстанавливаются как правильный Markdown с выровненными каналами.', ar:'يتم إعادة بناء الجداول المعقدة متعددة الصفوف والأعمدة كـ Markdown صحيح مع أنابيب محاذاة.' },
    'feat.f2.title': { en:'Code blocks that compile.', zh:'可编译的代码块。', es:'Bloques de código que compilan.', fr:'Blocs de code qui compilent.', de:'Codeblöcke, die kompilieren.', ja:'コンパイル可能なコードブロック。', ko:'컴파일되는 코드 블록.', pt:'Blocos de código que compilam.', ru:'Блоки кода, которые компилируются.', ar:'كتل الكود التي تترجم.' },
    'feat.f2.desc':  { en:'Indentation, syntax, inline code — all preserved so your snippets work the first time.', zh:'缩进、语法、内联代码——全部保留，让您的代码片段首次即可运行。', es:'Indentación, sintaxis, código en línea — todo preservado para que tus fragmentos funcionen a la primera.', fr:'Indentation, syntaxe, code en ligne — tout préservé pour que vos extraits fonctionnent du premier coup.', de:'Einrückung, Syntax, Inline-Code — alles erhalten, damit Ihre Snippets beim ersten Mal funktionieren.', ja:'インデント、構文、インラインコード — すべて保持され、スニペットが初回で動作します。', ko:'들여쓰기, 구문, 인라인 코드 — 모두 보존되어 스니펫이 첫 번째에 작동합니다.', pt:'Indentação, sintaxe, código embutido — tudo preservado para que seus snippets funcionem na primeira vez.', ru:'Отступы, синтаксис, встроенный код — всё сохраняется, чтобы ваши сниппеты работали с первого раза.', ar:'المسافات البادئة، الصياغة، الكود المضمن — كلها محفوظة لتعمل مقتطفاتك من أول مرة.' },
    'feat.f3.title': { en:'Math, not mayhem.', zh:'数学公式，而非混乱。', es:'Matemáticas, no caos.', fr:'Maths, pas de chaos.', de:'Mathe, kein Chaos.', ja:'数式、混乱ではなく。', ko:'수식, 혼돈이 아닌.', pt:'Matemática, não caos.', ru:'Математика, а не хаос.', ar:'رياضيات، لا فوضى.' },
    'feat.f3.desc':  { en:'Formulas are recognized and rendered as LaTeX, not mangled text. Integrals, fractions, Greek letters — all correct.', zh:'公式被识别并渲染为LaTeX，而非混乱的文本。积分、分数、希腊字母——全部正确。', es:'Las fórmulas se reconocen y renderizan como LaTeX, no texto distorsionado. Integrales, fracciones, letras griegas — todo correcto.', fr:'Les formules sont reconnues et rendues en LaTeX, pas en texte déformé. Intégrales, fractions, lettres grecques — tout est correct.', de:'Formeln werden erkannt und als LaTeX gerendert, nicht als verstümmelter Text. Integrale, Brüche, griechische Buchstaben — alles korrekt.', ja:'数式はLaTeXとして認識され、レンダリングされます。積分、分数、ギリシャ文字 — すべて正確です。', ko:'수식은 LaTeX로 인식되어 렌더링됩니다. 적분, 분수, 그리스 문자 — 모두 정확합니다.', pt:'Fórmulas são reconhecidas e renderizadas como LaTeX, não texto distorcido. Integrais, frações, letras gregas — tudo correto.', ru:'Формулы распознаются и отображаются как LaTeX, а не искажённый текст. Интегралы, дроби, греческие буквы — всё верно.', ar:'يتم التعرف على الصيغ وعرضها كـ LaTeX، وليس نصًا مشوهًا. تكاملات، كسور، أحرف يونانية — كلها صحيحة.' },
    'feat.f4.title': { en:'52 languages, one engine.', zh:'52种语言，一个引擎。', es:'52 idiomas, un motor.', fr:'52 langues, un moteur.', de:'52 Sprachen, eine Engine.', ja:'52言語、ひとつのエンジン。', ko:'52개 언어, 하나의 엔진.', pt:'52 idiomas, um motor.', ru:'52 языка, один движок.', ar:'52 لغة، محرك واحد.' },
    'feat.f4.desc':  { en:'English, Chinese, Japanese, Korean, Arabic, and 47 more — all with equal accuracy.', zh:'英语、中文、日语、韩语、阿拉伯语等52种语言——同等精度。', es:'Inglés, chino, japonés, coreano, árabe y 47 más — todos con la misma precisión.', fr:'Anglais, chinois, japonais, coréen, arabe et 47 autres — tous avec la même précision.', de:'Englisch, Chinesisch, Japanisch, Koreanisch, Arabisch und 47 weitere — alle mit gleicher Genauigkeit.', ja:'英語、中国語、日本語、韓国語、アラビア語など52言語 — すべて同等の精度。', ko:'영어, 중국어, 일본어, 한국어, 아랍어 등 52개 언어 — 모두 동일한 정확도.', pt:'Inglês, chinês, japonês, coreano, árabe e mais 47 — todos com a mesma precisão.', ru:'Английский, китайский, японский, корейский, арабский и ещё 47 — все с одинаковой точностью.', ar:'الإنجليزية، الصينية، اليابانية، الكورية، العربية و47 أخرى — جميعها بدقة متساوية.' },
    'feat.f5.title': { en:'Footnotes, found.', zh:'脚注，已找到。', es:'Notas al pie, encontradas.', fr:'Notes de bas de page, trouvées.', de:'Fußnoten, gefunden.', ja:'脚注、見つかりました。', ko:'각주, 찾았습니다.', pt:'Notas de rodapé, encontradas.', ru:'Сноски найдены.', ar:'الحواشي، وُجدت.' },
    'feat.f5.desc':  { en:'Endnotes, superscripts, references — correctly extracted and linked back to their anchors.', zh:'尾注、上标、引用——正确提取并链接回锚点。', es:'Notas finales, superíndices, referencias — extraídos correctamente y vinculados a sus anclas.', fr:'Notes de fin, exposants, références — correctement extraits et liés à leurs ancres.', de:'Endnoten, Hochstellungen, Referenzen — korrekt extrahiert und mit ihren Ankern verlinkt.', ja:'後注、上付き文字、参照 — 正しく抽出され、アンカーにリンクされます。', ko:'미주, 위첨자, 참조 — 올바르게 추출되어 앵커에 연결됩니다.', pt:'Notas finais, sobrescritos, referências — extraídos corretamente e vinculados às suas âncoras.', ru:'Концевые сноски, надстрочные знаки, ссылки — правильно извлечены и связаны со своими якорями.', ar:'الحواشي الختامية، الحروف العلوية، المراجع — مستخرجة بشكل صحيح ومرتبطة بمراسيها.' },
    'feat.f6.title': { en:'Batch, not one-by-one.', zh:'批量处理，而非逐个。', es:'Lotes, no uno por uno.', fr:'Par lots, pas un par un.', de:'Stapelweise, nicht einzeln.', ja:'バッチ処理、一つずつではなく。', ko:'일괄 처리, 하나씩이 아닌.', pt:'Em lote, não um por um.', ru:'Пакетно, а не по одному.', ar:'دفعة، وليس واحدة تلو الأخرى.' },
    'feat.f6.desc':  { en:'Drop a whole folder. 10 files or 500 — our API handles it with consistent quality.', zh:'拖入整个文件夹。10个文件或500个——我们的API以一致的质量处理。', es:'Suelta una carpeta entera. 10 archivos o 500 — nuestra API lo maneja con calidad consistente.', fr:'Déposez un dossier entier. 10 fichiers ou 500 — notre API gère tout avec une qualité constante.', de:'Ganzen Ordner ablegen. 10 Dateien oder 500 — unsere API verarbeitet alles mit gleichbleibender Qualität.', ja:'フォルダ全体をドロップ。10ファイルでも500ファイルでも — APIが一貫した品質で処理します。', ko:'전체 폴더를 드롭하세요. 10개 파일이든 500개든 — API가 일관된 품질로 처리합니다.', pt:'Solte uma pasta inteira. 10 arquivos ou 500 — nossa API lida com tudo com qualidade consistente.', ru:'Перетащите целую папку. 10 файлов или 500 — наш API справится с постоянным качеством.', ar:'أفلت مجلدًا كاملاً. 10 ملفات أو 500 — واجهة برمجة التطبيقات الخاصة بنا تتعامل معها بجودة متسقة.' },
    'feat.fullList': { en:'Full feature list', zh:'完整功能列表', es:'Lista completa de funciones', fr:'Liste complète des fonctionnalités', de:'Vollständige Funktionsliste', ja:'全機能リスト', ko:'전체 기능 목록', pt:'Lista completa de recursos', ru:'Полный список возможностей', ar:'قائمة الميزات الكاملة' },

    // ===== Gallery Section =====
    'gal.eyebrow':   { en:'See It In Action', zh:'实际效果', es:'Verlo en acción', fr:'Voir en action', de:'In Aktion sehen', ja:'実際の動作', ko:'실제 동작', pt:'Veja em ação', ru:'В действии', ar:'شاهده أثناء العمل' },
    'gal.title':     { en:'Three documents. Three unfolds.', zh:'三份文档。三次展开。', es:'Tres documentos. Tres despliegues.', fr:'Trois documents. Trois déploiements.', de:'Drei Dokumente. Drei Entfaltungen.', ja:'3つの文書。3つの展開。', ko:'3개의 문서. 3개의 전개.', pt:'Três documentos. Três desdobramentos.', ru:'Три документа. Три развёртывания.', ar:'ثلاث مستندات. ثلاث عمليات كشف.' },
    'gal.subtitle':  { en:'Hover each card to see the transformation from source to Markdown.', zh:'悬停每张卡片查看从源文件到Markdown的转换。', es:'Pasa el cursor sobre cada tarjeta para ver la transformación de origen a Markdown.', fr:'Survolez chaque carte pour voir la transformation de la source au Markdown.', de:'Bewegen Sie den Mauszeiger über jede Karte, um die Transformation von der Quelle zum Markdown zu sehen.', ja:'各カードにホバーして、ソースからMarkdownへの変換をご覧ください。', ko:'각 카드에 마우스를 올려 소스에서 Markdown으로의 변환을 보세요.', pt:'Passe o mouse sobre cada cartão para ver a transformação da fonte para Markdown.', ru:'Наведите курсор на каждую карточку, чтобы увидеть преобразование из источника в Markdown.', ar:'مرر المؤشر فوق كل بطاقة لرؤية التحويل من المصدر إلى Markdown.' },
    'gal.viewResult':{ en:'View Result', zh:'查看结果', es:'Ver resultado', fr:'Voir le résultat', de:'Ergebnis ansehen', ja:'結果を見る', ko:'결과 보기', pt:'Ver resultado', ru:'Смотреть результат', ar:'عرض النتيجة' },
    'gal.tag.research':{en:'Research', zh:'研究', es:'Investigación', fr:'Recherche', de:'Forschung', ja:'研究', ko:'연구', pt:'Pesquisa', ru:'Исследование', ar:'بحث' },
    'gal.tag.finance':{en:'Finance', zh:'金融', es:'Finanzas', fr:'Finance', de:'Finanzen', ja:'金融', ko:'금융', pt:'Finanças', ru:'Финансы', ar:'مالية' },
    'gal.tag.tech':  { en:'Technical', zh:'技术', es:'Técnico', fr:'Technique', de:'Technisch', ja:'技術', ko:'기술', pt:'Técnico', ru:'Технический', ar:'تقني' },
    'gal.card1.title':{en:'Research Paper', zh:'研究论文', es:'Artículo de investigación', fr:'Article de recherche', de:'Forschungsarbeit', ja:'研究論文', ko:'연구 논문', pt:'Artigo de pesquisa', ru:'Научная статья', ar:'ورقة بحثية' },
    'gal.card1.desc':{ en:'Academic PDFs with citations, figures, and multi-column layouts.', zh:'含引用、图表和多栏布局的学术PDF。', es:'PDFs académicos con citas, figuras y diseños de varias columnas.', fr:'PDF académiques avec citations, figures et mises en page multi-colonnes.', de:'Akademische PDFs mit Zitaten, Abbildungen und mehrspaltigen Layouts.', ja:'引用、図、多段レイアウトを含む学術PDF。', ko:'인용, 그림, 다단 레이아웃이 있는 학술 PDF.', pt:'PDFs acadêmicos com citações, figuras e layouts de várias colunas.', ru:'Академические PDF с цитатами, рисунками и многоколоночной вёрсткой.', ar:'ملفات PDF أكاديمية مع استشهادات وأشكال وتخطيطات متعددة الأعمدة.' },
    'gal.card2.title':{en:'Financial Report', zh:'财务报告', es:'Informe financiero', fr:'Rapport financier', de:'Finanzbericht', ja:'財務報告', ko:'재무 보고서', pt:'Relatório financeiro', ru:'Финансовый отчёт', ar:'تقرير مالي' },
    'gal.card2.desc':{ en:'Tables, spreadsheets, and data-heavy documents with perfect structure.', zh:'表格、电子表格和数据密集型文档，结构完美。', es:'Tablas, hojas de cálculo y documentos ricos en datos con estructura perfecta.', fr:'Tableaux, feuilles de calcul et documents riches en données avec une structure parfaite.', de:'Tabellen, Tabellenkalkulationen und datenintensive Dokumente mit perfekter Struktur.', ja:'表、スプレッドシート、データ重視の文書を完璧な構造で。', ko:'표, 스프레드시트, 데이터 중심 문서를 완벽한 구조로.', pt:'Tabelas, planilhas e documentos ricos em dados com estrutura perfeita.', ru:'Таблицы, электронные таблицы и документы с большим объёмом данных с идеальной структурой.', ar:'جداول وجداول بيانات ومستندات كثيفة البيانات ببنية مثالية.' },
    'gal.card3.title':{en:'Technical Spec', zh:'技术规范', es:'Especificación técnica', fr:'Spécification technique', de:'Technische Spezifikation', ja:'技術仕様', ko:'기술 사양', pt:'Especificação técnica', ru:'Техническая спецификация', ar:'مواصفات تقنية' },
    'gal.card3.desc':{ en:'Code blocks, API docs, and engineering documentation preserved exactly.', zh:'代码块、API文档和工程文档精确保留。', es:'Bloques de código, docs de API y documentación de ingeniería preservados exactamente.', fr:'Blocs de code, docs API et documentation technique préservés exactement.', de:'Codeblöcke, API-Dokumente und Engineering-Dokumentation exakt erhalten.', ja:'コードブロック、APIドキュメント、エンジニアリングドキュメントを正確に保持。', ko:'코드 블록, API 문서, 엔지니어링 문서를 정확히 보존.', pt:'Blocos de código, docs de API e documentação de engenharia preservados exatamente.', ru:'Блоки кода, документация API и инженерная документация сохраняются точно.', ar:'كتل الكود ووثائق API والتوثيق الهندسي محفوظة بدقة.' },

    // ===== Pricing Section (homepage) =====
    'price.eyebrow': { en:'Simple Pricing', zh:'简单定价', es:'Precios simples', fr:'Tarifs simples', de:'Einfache Preise', ja:'シンプルな料金', ko:'간단한 가격', pt:'Preços simples', ru:'Простые цены', ar:'أسعار بسيطة' },
    'price.title':   { en:'Start free, upgrade when you need more.', zh:'免费开始，需要时升级。', es:'Empieza gratis, mejora cuando necesites más.', fr:'Commencez gratuitement, passez à un niveau supérieur quand vous le souhaitez.', de:'Kostenlos starten, upgraden wenn nötig.', ja:'無料で始めて、必要に応じてアップグレード。', ko:'무료로 시작하고, 필요할 때 업그레이드하세요.', pt:'Comece grátis, faça upgrade quando precisar de mais.', ru:'Начните бесплатно, переходите на платный когда нужно больше.', ar:'ابدأ مجاناً، قم بالترقية عندما تحتاج المزيد.' },
    'price.subtitle':{ en:'No hidden fees. No contracts. Cancel anytime.', zh:'无隐藏费用。无合约。随时取消。', es:'Sin cargos ocultos. Sin contratos. Cancela cuando quieras.', fr:'Pas de frais cachés. Pas de contrats. Annulez à tout moment.', de:'Keine versteckten Gebühren. Keine Verträge. Jederzeit kündbar.', ja:'隠れた費用なし。契約なし。いつでもキャンセル可能。', ko:'숨겨진 비용 없음. 계약 없음. 언제든 취소 가능.', pt:'Sem taxas ocultas. Sem contratos. Cancele quando quiser.', ru:'Никаких скрытых платежей. Никаких контрактов. Отмена в любое время.', ar:'لا رسوم خفية. لا عقود. ألغِ في أي وقت.' },
    'price.free.name':{en:'Free', zh:'免费', es:'Gratis', fr:'Gratuit', de:'Kostenlos', ja:'無料', ko:'무료', pt:'Grátis', ru:'Бесплатно', ar:'مجاني' },
    'price.free.desc':{en:'Try it once, see the quality.', zh:'试用一次，看看质量。', es:'Pruébalo una vez, mira la calidad.', fr:'Essayez une fois, voyez la qualité.', de:'Einmal testen, die Qualität sehen.', ja:'一度試して、品質を確認。', ko:'한 번 사용해 보고 품질을 확인하세요.', pt:'Experimente uma vez, veja a qualidade.', ru:'Попробуйте один раз, оцените качество.', ar:'جربها مرة واحدة، شاهد الجودة.' },
    'price.free.for':{ en:'for 1 conversion', zh:'1次转换', es:'por 1 conversión', fr:'pour 1 conversion', de:'für 1 Konvertierung', ja:'1回の変換', ko:'1회 변환', pt:'por 1 conversão', ru:'за 1 конвертацию', ar:'لتحويل واحد' },
    'price.pro.name':{en:'Pro', zh:'专业版', es:'Pro', fr:'Pro', de:'Pro', ja:'Pro', ko:'Pro', pt:'Pro', ru:'Pro', ar:'Pro' },
    'price.pro.desc':{en:'For individuals and small teams.', zh:'面向个人和小团队。', es:'Para individuos y equipos pequeños.', fr:'Pour les individus et les petites équipes.', de:'Für Einzelpersonen und kleine Teams.', ja:'個人と小規模チーム向け。', ko:'개인과 소규모 팀용.', pt:'Para indivíduos e pequenas equipes.', ru:'Для частных лиц и небольших команд.', ar:'للأفراد والفرق الصغيرة.' },
    'price.pro.for':{ en:'per month · 500 pages', zh:'每月 · 500页', es:'por mes · 500 páginas', fr:'par mois · 500 pages', de:'pro Monat · 500 Seiten', ja:'月額 · 500ページ', ko:'월 · 500페이지', pt:'por mês · 500 páginas', ru:'в месяц · 500 страниц', ar:'شهرياً · 500 صفحة' },
    'price.api.name':{en:'API', zh:'API', es:'API', fr:'API', de:'API', ja:'API', ko:'API', pt:'API', ru:'API', ar:'API' },
    'price.api.desc':{en:'For developers building integrations.', zh:'面向构建集成的开发者。', es:'Para desarrolladores que crean integraciones.', fr:'Pour les développeurs créant des intégrations.', de:'Für Entwickler, die Integrationen erstellen.', ja:'統合を構築する開発者向け。', ko:'통합을 구축하는 개발자용.', pt:'Para desenvolvedores criando integrações.', ru:'Для разработчиков, создающих интеграции.', ar:'للمطورين الذين يبنون التكاملات.' },
    'price.api.for':{ en:'per month · 2000 pages', zh:'每月 · 2000页', es:'por mes · 2000 páginas', fr:'par mois · 2000 pages', de:'pro Monat · 2000 Seiten', ja:'月額 · 2000ページ', ko:'월 · 2000페이지', pt:'por mês · 2000 páginas', ru:'в месяц · 2000 страниц', ar:'شهرياً · 2000 صفحة' },
    'price.popular': { en:'Most Popular', zh:'最受欢迎', es:'Más popular', fr:'Le plus populaire', de:'Beliebteste Wahl', ja:'最も人気', ko:'가장 인기', pt:'Mais popular', ru:'Самый популярный', ar:'الأكثر شعبية' },
    'price.tryFree': { en:'Try It Free', zh:'免费试用', es:'Probar gratis', fr:'Essayer gratuitement', de:'Kostenlos testen', ja:'無料で試す', ko:'무료로 체험', pt:'Experimente grátis', ru:'Попробовать бесплатно', ar:'جرب مجاناً' },
    'price.getPro':  { en:'Get Pro', zh:'升级专业版', es:'Obtener Pro', fr:'Obtenir Pro', de:'Pro holen', ja:'Proを取得', ko:'Pro 받기', pt:'Obter Pro', ru:'Получить Pro', ar:'احصل على Pro' },
    'price.startApi':{ en:'Start API Trial', zh:'开始API试用', es:'Iniciar prueba de API', fr:'Commencer l\'essai API', de:'API-Test starten', ja:'APIトライアル開始', ko:'API 체험 시작', pt:'Iniciar teste de API', ru:'Начать пробный API', ar:'ابدأ تجربة API' },
    'price.orPayWith':{en:'or pay with', zh:'或使用', es:'o paga con', fr:'ou payer avec', de:'oder bezahlen mit', ja:'または支払い', ko:'결제 수단', pt:'ou pague com', ru:'или оплатить через', ar:'أو ادفع باستخدام'},
    'price.subscribePro':{en:'Subscribe $9/mo', zh:'订阅 $9/月', es:'Suscribirse $9/mes', fr:'S\'abonner $9/mois', de:'Abonnieren $9/Monat', ja:'月額$9で購読', ko:'구독 $9/월', pt:'Assinar $9/mês', ru:'Подписаться $9/мес', ar:'اشترك بـ $9/شهر'},
    'price.subscribeApi':{en:'Subscribe $29/mo', zh:'订阅 $29/月', es:'Suscribirse $29/mes', fr:'S\'abonner $29/mois', de:'Abonnieren $29/Monat', ja:'月額$29で購読', ko:'구독 $29/월', pt:'Assinar $29/mês', ru:'Подписаться $29/мес', ar:'اشترك بـ $29/شهر'},
    'price.paypalNote':{en:'CNY settlement to CN bank card', zh:'支持人民币结算至国内银行卡', es:'Liquidación en CNY a tarjeta bancaria de China', fr:'Règlement en CNY vers carte bancaire chinoise', de:'CNY-Abrechnung auf chinesische Bankkarte', ja:'中国銀行カードへ人民元決済', ko:'중국 은행카드로 위안화 정산', pt:'Liquidação em CNY para cartão bancário chinês', ru:'Расчет в юанях на китайскую банковскую карту', ar:'تسوية باليوان الصيني إلى بطاقة بنكية صينية'},
    'price.compare': { en:'View Full Comparison', zh:'查看完整对比', es:'Ver comparación completa', fr:'Voir la comparaison complète', de:'Vollständigen Vergleich ansehen', ja:'完全比較を見る', ko:'전체 비교 보기', pt:'Ver comparação completa', ru:'Смотреть полное сравнение', ar:'عرض المقارنة الكاملة' },
    'price.trusted': { en:'Trusted by', zh:'信赖之选', es:'Con la confianza de', fr:'Approuvé par', de:'Vertraut von', ja:'信頼されている', ko:'신뢰받는', pt:'Com a confiança de', ru:'Нам доверяют', ar:'موثوق به من قبل' },
    'price.trustedDesc':{en:'12,000+ developers and teams', zh:'12,000+开发者和团队', es:'12,000+ desarrolladores y equipos', fr:'12 000+ développeurs et équipes', de:'12.000+ Entwickler und Teams', ja:'12,000以上の開発者とチーム', ko:'12,000+ 개발자 및 팀', pt:'12.000+ desenvolvedores e equipes', ru:'12 000+ разработчиков и команд', ar:'أكثر من 12,000 مطور وفريق' },

    // ===== FAQ Section =====
    'faq.eyebrow':   { en:'FAQ', zh:'常见问题', es:'FAQ', fr:'FAQ', de:'FAQ', ja:'FAQ', ko:'FAQ', pt:'FAQ', ru:'FAQ', ar:'الأسئلة الشائعة' },
    'faq.title':     { en:'Questions, answered.', zh:'问题，已解答。', es:'Preguntas, respondidas.', fr:'Questions, répondues.', de:'Fragen, beantwortet.', ja:'質問にお答えします。', ko:'질문에 답합니다.', pt:'Perguntas, respondidas.', ru:'Вопросы — с ответами.', ar:'أسئلة، تمت الإجابة عليها.' },

    // ===== Footer =====
    'foot.copy':     { en:'© 2025 Paper to MD. All rights reserved.', zh:'© 2025 Paper to MD. 保留所有权利。', es:'© 2025 Paper to MD. Todos los derechos reservados.', fr:'© 2025 Paper to MD. Tous droits réservés.', de:'© 2025 Paper to MD. Alle Rechte vorbehalten.', ja:'© 2025 Paper to MD. All rights reserved.', ko:'© 2025 Paper to MD. All rights reserved.', pt:'© 2025 Paper to MD. Todos os direitos reservados.', ru:'© 2025 Paper to MD. Все права защищены.', ar:'© 2025 Paper to MD. جميع الحقوق محفوظة.' },

    // ===== Upload Page =====
    'upload.eyebrow':{ en:'Upload & Convert', zh:'上传与转换', es:'Subir y convertir', fr:'Télécharger et convertir', de:'Hochladen und konvertieren', ja:'アップロードと変換', ko:'업로드 및 변환', pt:'Enviar e converter', ru:'Загрузить и конвертировать', ar:'رفع وتحويل' },
    'upload.title':  { en:'Drop your file,<br><em>get Markdown.</em>', zh:'拖入文件，<br><em>获取Markdown。</em>', es:'Suelta tu archivo,<br><em>obtén Markdown.</em>', fr:'Déposez votre fichier,<br><em>obtenez du Markdown.</em>', de:'Datei ablegen,<br><em>Markdown erhalten.</em>', ja:'ファイルをドロップ、<br><em>Markdownを取得。</em>', ko:'파일을 드롭하고,<br><em>Markdown을 받으세요.</em>', pt:'Solte seu arquivo,<br><em>obtenha Markdown.</em>', ru:'Перетащите файл,<br><em>получите Markdown.</em>', ar:'أفلت ملفك،<br><em>احصل على Markdown.</em>' },
    'upload.lead':   { en:'Drag and drop your PDF or image. We\'ll convert it to clean Markdown in seconds.', zh:'拖放您的PDF或图片。我们将在几秒内将其转换为干净的Markdown。', es:'Arrastra y suelta tu PDF o imagen. Lo convertiremos a Markdown limpio en segundos.', fr:'Glissez-déposez votre PDF ou image. Nous le convertirons en Markdown propre en quelques secondes.', de:'Ziehen Sie Ihr PDF oder Bild per Drag & Drop. Wir wandeln es in wenigen Sekunden in sauberes Markdown um.', ja:'PDFまたは画像をドラッグ＆ドロップ。数秒でクリーンなMarkdownに変換します。', ko:'PDF 또는 이미지를 드래그 앤 드롭하세요. 몇 초 안에 깔끔한 Markdown으로 변환됩니다.', pt:'Arraste e solte seu PDF ou imagem. Nós o converteremos para Markdown limpo em segundos.', ru:'Перетащите свой PDF или изображение. Мы преобразуем его в чистый Markdown за секунды.', ar:'اسحب وأفلت ملف PDF أو صورتك. سنحوله إلى Markdown نظيف في ثوانٍ.' },
    'upload.drop':   { en:'Drop files here, or click to browse', zh:'将文件拖到此处，或点击浏览', es:'Suelta archivos aquí, o haz clic para explorar', fr:'Déposez les fichiers ici, ou cliquez pour parcourir', de:'Dateien hier ablegen oder klicken zum Durchsuchen', ja:'ファイルをここにドロップ、またはクリックして参照', ko:'여기에 파일을 드롭하거나 클릭하여 찾아보기', pt:'Solte arquivos aqui, ou clique para procurar', ru:'Перетащите файлы сюда или нажмите для обзора', ar:'أفلت الملفات هنا، أو انقر للتصفح' },
    'upload.supported':{en:'Supported: PDF, PNG, JPG, WebP, TIFF · Max 50MB', zh:'支持：PDF、PNG、JPG、WebP、TIFF · 最大50MB', es:'Soportado: PDF, PNG, JPG, WebP, TIFF · Máx 50MB', fr:'Supportés: PDF, PNG, JPG, WebP, TIFF · Max 50 Mo', de:'Unterstützt: PDF, PNG, JPG, WebP, TIFF · Max 50 MB', ja:'対応：PDF、PNG、JPG、WebP、TIFF · 最大50MB', ko:'지원: PDF, PNG, JPG, WebP, TIFF · 최대 50MB', pt:'Suportado: PDF, PNG, JPG, WebP, TIFF · Máx 50MB', ru:'Поддерживается: PDF, PNG, JPG, WebP, TIFF · Макс 50 МБ', ar:'المدعوم: PDF، PNG، JPG، WebP، TIFF · بحد أقصى 50 ميجابايت' },
    'upload.convert.btn':{en:'Convert All', zh:'全部转换', es:'Convertir todo', fr:'Tout convertir', de:'Alle konvertieren', ja:'すべて変換', ko:'모두 변환', pt:'Converter tudo', ru:'Конвертировать все', ar:'تحويل الكل'},
    'upload.clear':  { en:'Clear All', zh:'全部清除', es:'Borrar todo', fr:'Tout effacer', de:'Alle löschen', ja:'すべて削除', ko:'모두 지우기', pt:'Limpar tudo', ru:'Очистить всё', ar:'مسح الكل' },
    'upload.export': { en:'Export', zh:'导出', es:'Exportar', fr:'Exporter', de:'Exportieren', ja:'エクスポート', ko:'내보내기', pt:'Exportar', ru:'Экспорт', ar:'تصدير' },
    'upload.preview':{ en:'Preview', zh:'预览', es:'Vista previa', fr:'Aperçu', de:'Vorschau', ja:'プレビュー', ko:'미리보기', pt:'Pré-visualização', ru:'Предпросмотр', ar:'معاينة' },
    'upload.converting':{en:'Converting...', zh:'转换中...', es:'Convirtiendo...', fr:'Conversion...', de:'Konvertiere...', ja:'変換中...', ko:'변환 중...', pt:'Convertendo...', ru:'Конвертация...', ar:'جاري التحويل...'},
    'upload.done':   { en:'Done', zh:'完成', es:'Listo', fr:'Terminé', de:'Fertig', ja:'完了', ko:'완료', pt:'Concluído', ru:'Готово', ar:'تم' },
    'upload.copied': { en:'Copied to clipboard!', zh:'已复制到剪贴板！', es:'¡Copiado al portapapeles!', fr:'Copié dans le presse-papiers !', de:'In die Zwischenablage kopiert!', ja:'クリップボードにコピーしました！', ko:'클립보드에 복사되었습니다!', pt:'Copiado para a área de transferência!', ru:'Скопировано в буфер обмена!', ar:'تم النسخ إلى الحافظة!' },

    // ===== Pricing Detail Page =====
    'pd.eyebrow':    { en:'Pricing', zh:'定价', es:'Precios', fr:'Tarifs', de:'Preise', ja:'料金', ko:'가격', pt:'Preços', ru:'Цены', ar:'الأسعار' },
    'pd.title':      { en:'Simple, transparent pricing.', zh:'简单、透明的定价。', es:'Precios simples y transparentes.', fr:'Tarifs simples et transparents.', de:'Einfache, transparente Preise.', ja:'シンプルで透明な料金。', ko:'간단하고 투명한 가격.', pt:'Preços simples e transparentes.', ru:'Простые, прозрачные цены.', ar:'أسعار بسيطة وشفافة.' },
    'pd.lead':       { en:'Start free, upgrade when you need more. No hidden fees, no contracts, no surprises — just clean Markdown, billed honestly.', zh:'免费开始，需要时升级。无隐藏费用，无合约，无意外——只有干净的Markdown，诚实计费。', es:'Empieza gratis, mejora cuando necesites más. Sin cargos ocultos, sin contratos, sin sorpresas — solo Markdown limpio, facturado honestamente.', fr:'Commencez gratuitement, passez à un niveau supérieur quand vous le souhaitez. Pas de frais cachés, pas de contrats, pas de surprises — juste du Markdown propre, facturé honnêtement.', de:'Kostenlos starten, upgraden wenn nötig. Keine versteckten Gebühren, keine Verträge, keine Überraschungen — nur sauberes Markdown, ehrlich abgerechnet.', ja:'無料で始めて、必要に応じてアップグレード。隠れた費用なし、契約なし、驚きなし — ただクリーンなMarkdown、正直な請求。', ko:'무료로 시작하고, 필요할 때 업그레이드하세요. 숨겨진 비용 없음, 계약 없음, 예상치 못한 일 없음 — 깔끔한 Markdown, 정직한 청구.', pt:'Comece grátis, faça upgrade quando precisar de mais. Sem taxas ocultas, sem contratos, sem surpresas — apenas Markdown limpo, cobrado com honestidade.', ru:'Начните бесплатно, переходите на платный когда нужно. Никаких скрытых платежей, контрактов или сюрпризов — только чистый Markdown, честная оплата.', ar:'ابدأ مجاناً، قم بالترقية عندما تحتاج المزيد. لا رسوم خفية، لا عقود، لا مفاجآت — فقط Markdown نظيف، فوترة صادقة.' },
    'pd.monthly':    { en:'Monthly', zh:'月付', es:'Mensual', fr:'Mensuel', de:'Monatlich', ja:'月額', ko:'월간', pt:'Mensal', ru:'Ежемесячно', ar:'شهري' },
    'pd.yearly':     { en:'Yearly', zh:'年付', es:'Anual', fr:'Annuel', de:'Jährlich', ja:'年額', ko:'연간', pt:'Anual', ru:'Ежегодно', ar:'سنوي' },
    'pd.saveYear':   { en:'Save 20% with annual billing', zh:'年付节省20%', es:'Ahorra 20% con facturación anual', fr:'Économisez 20% avec la facturation annuelle', de:'20% mit jährlicher Abrechnung sparen', ja:'年額請求で20%節約', ko:'연간 청구로 20% 절약', pt:'Economize 20% com cobrança anual', ru:'Экономия 20% при годовой оплате', ar:'وفّر 20% مع الفوترة السنوية' },
    'pd.compare.title':{en:'Every feature, side by side.', zh:'每个功能，一目了然。', es:'Cada función, lado a lado.', fr:'Chaque fonctionnalité, côte à côte.', de:'Jede Funktion, Seite an Seite.', ja:'すべての機能、並べて比較。', ko:'모든 기능, 나란히.', pt:'Cada recurso, lado a lado.', ru:'Каждая возможность, бок о бок.', ar:'كل ميزة، جنبًا إلى جنب.' },
    'pd.compare.desc':{en:'A detailed breakdown of what\'s included in each plan.', zh:'每个套餐包含内容的详细说明。', es:'Un desglose detallado de lo que incluye cada plan.', fr:'Une ventilation détaillée de ce que comprend chaque forfait.', de:'Eine detaillierte Aufschlüsselung, was in jedem Plan enthalten ist.', ja:'各プランに含まれる内容の詳細内訳。', ko:'각 플랜에 포함된 항목의 상세 분석.', pt:'Uma análise detalhada do que está incluído em cada plano.', ru:'Подробная разбивка того, что входит в каждый план.', ar:'تفصيل دقيق لما يتضمنه كل خطة.' },
    'pd.cta.title':  { en:'Ready to start converting?', zh:'准备好开始转换了吗？', es:'¿Listo para empezar a convertir?', fr:'Prêt à commencer la conversion ?', de:'Bereit, mit der Konvertierung zu beginnen?', ja:'変換を始める準備はできましたか？', ko:'변환을 시작할 준비가 되셨나요?', pt:'Pronto para começar a converter?', ru:'Готовы начать конвертацию?', ar:'هل أنت مستعد لبدء التحويل؟' },
    'pd.cta.desc':   { en:'Begin with a free conversion — no signup required. Upgrade to Pro or API whenever you need more power.', zh:'从免费转换开始——无需注册。需要更多功能时随时升级到Pro或API。', es:'Comienza con una conversión gratuita — sin registro. Actualiza a Pro o API cuando necesites más potencia.', fr:'Commencez par une conversion gratuite — sans inscription. Passez à Pro ou API quand vous avez besoin de plus de puissance.', de:'Beginnen Sie mit einer kostenlosen Konvertierung — keine Anmeldung erforderlich. Upgraden Sie auf Pro oder API, wenn Sie mehr Leistung benötigen.', ja:'無料変換から始めましょう — 登録不要。より多くの機能が必要な場合はProまたはAPIにアップグレードしてください。', ko:'무료 변환으로 시작하세요 — 가입 불필요. 더 많은 기능이 필요할 때 Pro 또는 API로 업그레이드하세요.', pt:'Comece com uma conversão gratuita — sem cadastro. Faça upgrade para Pro ou API sempre que precisar de mais poder.', ru:'Начните с бесплатной конвертации — без регистрации. Переходите на Pro или API, когда нужно больше возможностей.', ar:'ابدأ بتحويل مجاني — بدون تسجيل. قم بالترقية إلى Pro أو API متى احتجت إلى مزيد من القوة.' },
    'pd.cta.start':  { en:'Start Free', zh:'免费开始', es:'Empezar gratis', fr:'Commencer gratuitement', de:'Kostenlos starten', ja:'無料で始める', ko:'무료로 시작', pt:'Começar grátis', ru:'Начать бесплатно', ar:'ابدأ مجاناً' },
    'pd.cta.back':   { en:'Back to Home', zh:'返回首页', es:'Volver al inicio', fr:'Retour à l\'accueil', de:'Zurück zur Startseite', ja:'ホームに戻る', ko:'홈으로 돌아가기', pt:'Voltar ao início', ru:'На главную', ar:'العودة إلى الرئيسية' },

    // ===== Result Page =====
    'res.eyebrow':   { en:'Conversion Complete', zh:'转换完成', es:'Conversión completa', fr:'Conversion terminée', de:'Konvertierung abgeschlossen', ja:'変換完了', ko:'변환 완료', pt:'Conversão concluída', ru:'Конвертация завершена', ar:'اكتمل التحويل' },
    'res.title':     { en:'Document <em>unfolded.</em>', zh:'文档<em>已展开。</em>', es:'Documento <em>desplegado.</em>', fr:'Document <em>déployé.</em>', de:'Dokument <em>entfaltet.</em>', ja:'文書が<em>展開されました。</em>', ko:'문서가 <em>전개되었습니다.</em>', pt:'Documento <em>desdobrado.</em>', ru:'Документ <em>развёрнут.</em>', ar:'تم <em>كشف المستند.</em>' },
    'res.subtitle':  { en:'The original document has been successfully converted to structured Markdown. See the side-by-side preview below.', zh:'原始文档已成功转换为结构化Markdown。下方为双栏对照预览。', es:'El documento original se ha convertido con éxito a Markdown estructurado. Vea la vista previa lado a lado a continuación.', fr:'Le document original a été converti avec succès en Markdown structuré. Voir l\'aperçu côte à côte ci-dessous.', de:'Das Originaldokument wurde erfolgreich in strukturiertes Markdown konvertiert. Siehe die Seiten-an-Seiten-Vorschau unten.', ja:'元の文書が構造化Markdownに正常に変換されました。下の並列プレビューをご覧ください。', ko:'원본 문서가 구조화된 Markdown으로 성공적으로 변환되었습니다. 아래의 나란히 미리보기를 확인하세요.', pt:'O documento original foi convertido com sucesso para Markdown estruturado. Veja a pré-visualização lado a lado abaixo.', ru:'Исходный документ успешно преобразован в структурированный Markdown. Смотрите параллельный предпросмотр ниже.', ar:'تم تحويل المستند الأصلي بنجاح إلى Markdown منظم. شاهد المعاينة جنباً إلى جنب أدناه.' },
    'res.original':  { en:'Original', zh:'原文', es:'Original', fr:'Original', de:'Original', ja:'オリジナル', ko:'원본', pt:'Original', ru:'Оригинал', ar:'الأصلي' },
    'res.converted': { en:'Converted', zh:'已转换', es:'Convertido', fr:'Converti', de:'Konvertiert', ja:'変換済み', ko:'변환됨', pt:'Convertido', ru:'Конвертированный', ar:'المحوّل' },
    'res.copy':      { en:'Copy Markdown', zh:'复制Markdown', es:'Copiar Markdown', fr:'Copier Markdown', de:'Markdown kopieren', ja:'Markdownをコピー', ko:'Markdown 복사', pt:'Copiar Markdown', ru:'Копировать Markdown', ar:'نسخ Markdown' },
    'res.download':  { en:'Download', zh:'下载', es:'Descargar', fr:'Télécharger', de:'Herunterladen', ja:'ダウンロード', ko:'다운로드', pt:'Baixar', ru:'Скачать', ar:'تنزيل' },
    'res.share':     { en:'Share', zh:'分享', es:'Compartir', fr:'Partager', de:'Teilen', ja:'共有', ko:'공유', pt:'Compartilhar', ru:'Поделиться', ar:'مشاركة' },

    // ===== API Docs Page =====
    'apidoc.eyebrow':{ en:'API Reference · v1', zh:'API参考 · v1', es:'Referencia API · v1', fr:'Référence API · v1', de:'API-Referenz · v1', ja:'APIリファレンス · v1', ko:'API 참조 · v1', pt:'Referência API · v1', ru:'Справочник API · v1', ar:'مرجع API · v1' },
    'apidoc.title':  { en:'Convert documents<br><em>at scale.</em>', zh:'大规模<br><em>转换文档。</em>', es:'Convierte documentos<br><em>a escala.</em>', fr:'Convertir des documents<br><em>à grande échelle.</em>', de:'Dokumente konvertieren<br><em>im großen Maßstab.</em>', ja:'文書を<br><em>大規模に変換。</em>', ko:'문서를<br><em>대규모로 변환.</em>', pt:'Converter documentos<br><em>em escala.</em>', ru:'Конвертируйте документы<br><em>в масштабе.</em>', ar:'حوّل المستندات<br><em>على نطاق واسع.</em>' },
    'apidoc.lead':   { en:'REST API for turning PDF, images, and scanned documents into clean, structured Markdown. Tables, code, math, footnotes — all preserved with precision.', zh:'REST API，将PDF、图片和扫描文档转换为干净、结构化的Markdown。表格、代码、数学公式、脚注——全部精确保留。', es:'API REST para convertir PDF, imágenes y documentos escaneados en Markdown limpio y estructurado. Tablas, código, matemáticas, notas al pie — todo preservado con precisión.', fr:'API REST pour transformer PDF, images et documents numérisés en Markdown propre et structuré. Tableaux, code, mathématiques, notes de bas de page — tout préservé avec précision.', de:'REST-API zum Umwandeln von PDF, Bildern und gescannten Dokumenten in sauberes, strukturiertes Markdown. Tabellen, Code, Mathe, Fußnoten — alles präzise erhalten.', ja:'PDF、画像、スキャン文書をクリーンな構造化Markdownに変換するREST API。表、コード、数式、脚注 — すべて正確に保持。', ko:'PDF, 이미지, 스캔 문서를 깔끔하고 구조화된 Markdown으로 변환하는 REST API. 표, 코드, 수식, 각주 — 모두 정확하게 보존.', pt:'API REST para transformar PDF, imagens e documentos digitalizados em Markdown limpo e estruturado. Tabelas, código, matemática, notas de rodapé — tudo preservado com precisão.', ru:'REST API для преобразования PDF, изображений и отсканированных документов в чистый, структурированный Markdown. Таблицы, код, математика, сноски — всё сохраняется с точностью.', ar:'واجهة REST API لتحويل ملفات PDF والصور والمستندات الممسوحة ضوئيًا إلى Markdown نظيف ومنظم. الجداول، الكود، الرياضيات، الحواشي — كل ذلك محفوظ بدقة.' },

    // ===== Common / Misc =====
    'common.loading':{ en:'Loading...', zh:'加载中...', es:'Cargando...', fr:'Chargement...', de:'Lädt...', ja:'読み込み中...', ko:'로딩 중...', pt:'Carregando...', ru:'Загрузка...', ar:'جاري التحميل...' },
    'common.error':  { en:'Something went wrong', zh:'出了点问题', es:'Algo salió mal', fr:'Une erreur est survenue', de:'Etwas ist schiefgelaufen', ja:'エラーが発生しました', ko:'문제가 발생했습니다', pt:'Algo deu errado', ru:'Что-то пошло не так', ar:'حدث خطأ ما' },
  };

  // Current language
  let currentLang = 'en';

  // Get saved language from localStorage or detect from browser
  function detectLang() {
    const saved = localStorage.getItem('ptmd_lang');
    if (saved && LANGS.find(l => l.code === saved)) return saved;
    const browser = (navigator.language || 'en').slice(0, 2).toLowerCase();
    if (LANGS.find(l => l.code === browser)) return browser;
    return 'en';
  }

  // Apply translations to all elements with data-i18n
  function applyTranslations(lang, withTransition) {
    currentLang = lang;
    localStorage.setItem('ptmd_lang', lang);

    // Update html lang attribute and direction
    document.documentElement.lang = lang;
    const langDef = LANGS.find(l => l.code === lang);
    if (langDef) {
      document.documentElement.dir = langDef.dir;
    }

    var doApply = function() {
      // Update all data-i18n elements
      document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        const trans = DATA[key];
        if (trans && trans[lang]) {
          el.innerHTML = trans[lang];
        }
      });

      // Update all data-i18n-text elements (text content only, no HTML)
      document.querySelectorAll('[data-i18n-text]').forEach(el => {
        const key = el.getAttribute('data-i18n-text');
        const trans = DATA[key];
        if (trans && trans[lang]) {
          el.textContent = trans[lang];
        }
      });

      // Update all data-i18n-placeholder elements
      document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        const trans = DATA[key];
        if (trans && trans[lang]) {
          el.setAttribute('placeholder', trans[lang]);
        }
      });

      // Update language switcher label
      updateSwitcherLabel(lang);

      // Dispatch event for custom handlers
      window.dispatchEvent(new CustomEvent('languagechange', { detail: { lang } }));
    };

    if (withTransition && document.body) {
      document.body.style.transition = 'opacity 0.15s ease';
      document.body.style.opacity = '0.3';
      setTimeout(function() {
        doApply();
        document.body.style.opacity = '1';
        setTimeout(function() {
          document.body.style.transition = '';
          document.body.style.opacity = '';
        }, 200);
      }, 150);
    } else {
      doApply();
    }
  }

  // Update the language switcher display
  function updateSwitcherLabel(lang) {
    const langDef = LANGS.find(l => l.code === lang);
    if (!langDef) return;
    document.querySelectorAll('.lang-current-code').forEach(el => {
      el.textContent = langDef.flag;
    });
    document.querySelectorAll('.lang-current-label').forEach(el => {
      el.textContent = langDef.label;
    });
  }

  // Build the language switcher HTML
  function buildSwitcherHTML() {
    const options = LANGS.map(l =>
      `<button class="lang-option" data-lang="${l.code}" role="menuitem">
        <span class="lang-option-code">${l.flag}</span>
        <span class="lang-option-label">${l.label}</span>
      </button>`
    ).join('');

    return `
      <div class="lang-switcher" id="langSwitcher">
        <button class="lang-trigger" id="langTrigger" aria-label="Switch language" aria-haspopup="true" aria-expanded="false">
          <svg class="lang-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
            <circle cx="12" cy="12" r="10"/>
            <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
          </svg>
          <span class="lang-current-code">EN</span>
          <svg class="lang-chevron" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <path d="M6 9l6 6 6-6"/>
          </svg>
        </button>
        <div class="lang-dropdown" id="langDropdown" role="menu" aria-hidden="true">
          ${options}
        </div>
      </div>
    `;
  }

  // Inject the language switcher into the nav
  function injectSwitcher() {
    // Check if already injected
    if (document.getElementById('langSwitcher')) return;

    const html = buildSwitcherHTML();

    // Strategy: insert before the nav-toggle (hamburger) or btn-nav
    const navInner = document.querySelector('.nav-inner');
    if (!navInner) return;

    // Find the nav-toggle or btn-nav
    const navToggle = navInner.querySelector('.nav-toggle');
    const btnNav = navInner.querySelector('.btn-nav');

    // Create a wrapper element
    const wrapper = document.createElement('div');
    wrapper.innerHTML = html;
    const switcher = wrapper.firstElementChild;

    if (btnNav) {
      navInner.insertBefore(switcher, btnNav);
    } else if (navToggle) {
      navInner.insertBefore(switcher, navToggle);
    } else {
      navInner.appendChild(switcher);
    }

    // Attach event listeners
    attachSwitcherEvents();
  }

  // Attach event listeners to the switcher
  function attachSwitcherEvents() {
    const trigger = document.getElementById('langTrigger');
    const dropdown = document.getElementById('langDropdown');
    const switcher = document.getElementById('langSwitcher');
    if (!trigger || !dropdown) return;

    // Toggle dropdown
    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = switcher.classList.contains('open');
      if (isOpen) {
        closeDropdown();
      } else {
        openDropdown();
      }
    });

    // Option clicks
    dropdown.querySelectorAll('.lang-option').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const lang = btn.getAttribute('data-lang');
        applyTranslations(lang, true);
        closeDropdown();
      });
    });

    // Keyboard navigation
    trigger.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (switcher.classList.contains('open')) {
          closeDropdown();
        } else {
          openDropdown();
        }
      } else if (e.key === 'Escape') {
        closeDropdown();
      } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        if (!switcher.classList.contains('open')) {
          openDropdown();
        }
        const opts = Array.from(dropdown.querySelectorAll('.lang-option'));
        const currentIdx = opts.findIndex(o => o.classList.contains('active'));
        let nextIdx;
        if (e.key === 'ArrowDown') {
          nextIdx = currentIdx < opts.length - 1 ? currentIdx + 1 : 0;
        } else {
          nextIdx = currentIdx > 0 ? currentIdx - 1 : opts.length - 1;
        }
        opts[nextIdx].focus();
      }
    });

    // Keyboard navigation on options
    dropdown.querySelectorAll('.lang-option').forEach((btn, idx, opts) => {
      btn.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          const nextIdx = idx < opts.length - 1 ? idx + 1 : 0;
          opts[nextIdx].focus();
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          const prevIdx = idx > 0 ? idx - 1 : opts.length - 1;
          opts[prevIdx].focus();
        } else if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          const lang = btn.getAttribute('data-lang');
          applyTranslations(lang, true);
          closeDropdown();
          trigger.focus();
        } else if (e.key === 'Escape') {
          closeDropdown();
          trigger.focus();
        }
      });
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!switcher.contains(e.target)) {
        closeDropdown();
      }
    });

    // Close on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeDropdown();
      }
    });
  }

  function openDropdown() {
    const switcher = document.getElementById('langSwitcher');
    const trigger = document.getElementById('langTrigger');
    const dropdown = document.getElementById('langDropdown');
    if (!switcher || !trigger || !dropdown) return;

    // Mark current language
    dropdown.querySelectorAll('.lang-option').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-lang') === currentLang);
    });

    switcher.classList.add('open');
    trigger.setAttribute('aria-expanded', 'true');
    dropdown.setAttribute('aria-hidden', 'false');
  }

  function closeDropdown() {
    const switcher = document.getElementById('langSwitcher');
    const trigger = document.getElementById('langTrigger');
    const dropdown = document.getElementById('langDropdown');
    if (!switcher || !trigger || !dropdown) return;

    switcher.classList.remove('open');
    trigger.setAttribute('aria-expanded', 'false');
    dropdown.setAttribute('aria-hidden', 'true');
  }

  // Inject CSS for the language switcher
  function injectCSS() {
    if (document.getElementById('i18n-styles')) return;
    const style = document.createElement('style');
    style.id = 'i18n-styles';
    style.textContent = `
      .lang-switcher{position:relative;display:inline-flex;align-items:center;margin-left:auto}
      .nav-inner > .btn-nav{margin-left:10px}
      .nav-inner > .nav-toggle{margin-left:6px}
      .lang-trigger{display:flex;align-items:center;gap:6px;padding:7px 10px;border-radius:4px;background:rgba(255,255,255,0.04);border:1px solid rgba(58,51,43,0.6);color:var(--paper-3);font-family:var(--mono);font-size:11px;letter-spacing:0.08em;cursor:pointer;transition:all 0.25s var(--ease);white-space:nowrap}
      .lang-trigger:hover{background:rgba(255,91,46,0.08);border-color:rgba(255,91,46,0.3);color:var(--paper)}
      .lang-switcher.open .lang-trigger{background:rgba(255,91,46,0.1);border-color:rgba(255,91,46,0.4);color:var(--paper)}
      .lang-icon{opacity:0.7;flex-shrink:0}
      .lang-current-code{font-weight:600;min-width:18px;text-align:center}
      .lang-chevron{opacity:0.5;transition:transform 0.3s var(--ease);flex-shrink:0}
      .lang-switcher.open .lang-chevron{transform:rotate(180deg)}
      .lang-dropdown{position:absolute;top:calc(100% + 8px);right:0;min-width:180px;background:rgba(18,16,14,0.96);backdrop-filter:blur(24px) saturate(1.4);-webkit-backdrop-filter:blur(24px) saturate(1.4);border:1px solid rgba(58,51,43,0.8);border-radius:8px;padding:6px;box-shadow:0 16px 48px rgba(0,0,0,0.5),0 0 0 1px rgba(255,91,46,0.04);opacity:0;visibility:hidden;transform:translateY(-8px) scale(0.96);transform-origin:top right;transition:all 0.28s cubic-bezier(0.22,1,0.36,1);z-index:200;max-height:380px;overflow-y:auto;scrollbar-width:thin;scrollbar-color:var(--line-2) transparent}
      .lang-dropdown::-webkit-scrollbar{width:5px}
      .lang-dropdown::-webkit-scrollbar-track{background:transparent}
      .lang-dropdown::-webkit-scrollbar-thumb{background:var(--line-2);border-radius:3px}
      .lang-switcher.open .lang-dropdown{opacity:1;visibility:visible;transform:translateY(0) scale(1)}
      .lang-option{display:flex;align-items:center;gap:10px;width:100%;padding:9px 12px;border-radius:5px;background:none;border:none;color:var(--paper-3);font-family:var(--sans);font-size:13px;cursor:pointer;transition:all 0.2s var(--ease);text-align:left}
      .lang-option:hover{background:rgba(255,91,46,0.08);color:var(--paper)}
      .lang-option.active{background:rgba(255,91,46,0.1);color:var(--ember-2)}
      .lang-option-code{font-family:var(--mono);font-size:10px;font-weight:700;color:var(--paper-4);min-width:22px;text-align:center;padding:2px 4px;border-radius:3px;background:rgba(255,255,255,0.05);letter-spacing:0.05em}
      .lang-option.active .lang-option-code{color:var(--ember);background:rgba(255,91,46,0.1)}
      .lang-option-label{flex:1}

      /* Mobile responsive */
      @media(max-width:768px){
        .lang-trigger{padding:6px 8px}
        .lang-trigger .lang-current-code{font-size:10px}
        .lang-icon{display:none}
        .lang-dropdown{right:-8px;min-width:160px}
      }
      @media(max-width:580px){
        .lang-trigger .lang-chevron{display:none}
        .lang-trigger{padding:6px 7px}
      }

      /* RTL support for Arabic */
      [dir="rtl"] .lang-dropdown{right:auto;left:0;transform-origin:top left}
      [dir="rtl"] .lang-switcher.open .lang-dropdown{transform:translateY(0) scale(1)}
      [dir="rtl"] .lang-trigger{flex-direction:row-reverse}
      [dir="rtl"] .lang-chevron{transform:rotate(0deg)}
      [dir="rtl"] .lang-switcher.open .lang-chevron{transform:rotate(180deg)}
      [dir="rtl"] .lang-option{flex-direction:row-reverse;text-align:right}
      [dir="rtl"] .nav-inner{flex-direction:row-reverse}
      [dir="rtl"] .nav-links{flex-direction:row-reverse}
      [dir="rtl"] .brand{flex-direction:row-reverse}
      [dir="rtl"] .hero-inner{direction:rtl}
      [dir="rtl"] .hero-cta{flex-direction:row-reverse}
      [dir="rtl"] .hero-meta{flex-direction:row-reverse}
      [dir="rtl"] .foot-inner{flex-direction:row-reverse}
      [dir="rtl"] .foot-links{flex-direction:row-reverse}
      [dir="rtl"] .craft-grid{direction:rtl}
      [dir="rtl"] .gal-grid{direction:rtl}
      [dir="rtl"] .price-grid{direction:rtl}
      [dir="rtl"] .faq-list{direction:rtl}
      [dir="rtl"] .flow-indicator{flex-direction:row-reverse}
    `;
    document.head.appendChild(style);
  }

  // Initialize
  function init() {
    currentLang = detectLang();
    injectCSS();
    injectSwitcher();
    applyTranslations(currentLang);
  }

  // Public API
  return {
    init,
    setLang: applyTranslations,
    getLang: () => currentLang,
    LANGS,
    DATA,
  };
})();

// Auto-initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', I18N.init);
} else {
  I18N.init();
}
