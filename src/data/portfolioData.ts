export type Lang = 'en' | 'tr';

export interface BilingualText {
  en: string;
  tr: string;
}

export type LocalizedValue = string | BilingualText;
export const pickText = (v: LocalizedValue, lang: Lang): string => (typeof v === 'string' ? v : v[lang]);

/**
 * Single place to update Suİz's live status. No dates here: the start has moved before.
 * When the A/B experiment (E5 in the Suİz repo) really starts, flip this to:
 *   en: 'The A/B experiment is in progress; results will be published as measured.'
 *   tr: 'A/B deneyi sürüyor; sonuçları ölçtüğümüz gibi yayımlayacağız.'
 * The rest of the Suİz story (rule-based decisions, planned model) is in PROJECTS below.
 */
export const SUIZ_STATUS: BilingualText = {
  en: 'The A/B experiment is next; we will publish the results as measured, good or bad.',
  tr: 'Sırada A/B deneyi var; sonuç iyi de çıksa kötü de çıksa ölçtüğümüz gibi yayımlayacağız.',
};

export interface ExperienceItem {
  id: string;
  role: BilingualText;
  company: string;
  period: BilingualText;
  location: BilingualText;
  type: BilingualText;
  repoUrl?: string;
  liveUrl?: string;
  /** Screenshot under public/, shown on the card. */
  image?: string;
  mentors?: BilingualText;
  bullets: {
    en: string[];
    tr: string[];
  };
  tags: LocalizedValue[];
}

export interface ProjectItem {
  id: string;
  name: string;
  badge?: BilingualText;
  category: 'ml' | 'web' | 'systems';
  period: BilingualText;
  repoUrl?: string;
  liveUrl?: string;
  /** Screenshot under public/, shown on the card. */
  image?: string;
  /** Says what the image shows when it is not a plain screenshot. */
  imageAlt?: BilingualText;
  liveLabel?: string;
  tech: string[];
  summary: BilingualText;
  metrics?: {
    label: BilingualText;
    value: LocalizedValue;
  }[];
  bullets: {
    en: string[];
    tr: string[];
  };
  agentNote?: BilingualText;
  /** Not being worked on ('paused') or ended for good ('cancelled'): listed last, never featured, marked on the card and the page. */
  status?: 'paused' | 'cancelled';
  /** Extra buttons on the detail page: stores, downloads, docs. */
  links?: { label: LocalizedValue; url: string }[];
  /** The longer story on the detail page. Plain text, one short paragraph each. */
  story?: { problem: BilingualText; approach: BilingualText; outcome: BilingualText };
  /** Slugs of related posts under content/blog, in reading order. */
  posts?: string[];
}

export interface MiniProject {
  name: string;
  tech: string;
  desc: BilingualText;
  /** Repo or live page. Only set when it is public. */
  url?: string;
}

export const PROFILE_DATA = {
  name: 'Süleyman Kara',
  title: {
    en: 'Computer Engineering Student · AI Engineering',
    tr: 'Bilgisayar Mühendisliği Öğrencisi · Yapay Zekâ',
  },
  location: {
    en: 'Adana, Türkiye',
    tr: 'Adana, Türkiye',
  },
  email: 'suleymankara600@gmail.com',
  github: 'https://github.com/suleyman-kara',
  githubHandle: 'github.com/suleyman-kara',
  linkedin: 'https://linkedin.com/in/suleymankara',
  linkedinHandle: 'linkedin.com/in/suleymankara',
  kaggle: 'https://kaggle.com/sleymankara',
  instagram: 'https://www.instagram.com/slmnnkara',
  youtube: 'https://www.youtube.com/@slmnkara',
  summary: {
    en: 'I’m a third-year Computer Engineering student at Çukurova University, and AI engineering is what I most want to work on. I like taking things all the way to release: Servis Ağı, a shuttle marketplace, is on Google Play and the App Store, and I’m now building Suİz with my team, an irrigation system that makes its decisions on the device.',
    tr: 'Çukurova Üniversitesi’nde 3. sınıf Bilgisayar Mühendisliği öğrencisiyim, en çok yapay zekâ mühendisliğiyle ilgileniyorum. Başladığım işi yayına kadar götürmeyi seviyorum: servis pazaryeri Servis Ağı Google Play ve App Store’da; şimdi de takımımla, kararını cihaz üzerinde veren sulama sistemi Suİz’i geliştiriyoruz.',
  },
  agenticStatement: {
    en: 'I use AI tools such as Claude Code while writing code; the architecture, the technical decisions and the code review are mine. Automated tests run on changes, and GitHub Actions builds the releases, Servis Ağı’s store builds included.',
    tr: 'Kod yazarken Claude Code gibi yapay zekâ araçlarını kullanıyorum; mimari, teknik kararlar ve kod incelemesi bende. Değişiklikler otomatik testlerden geçiyor, sürümleri GitHub Actions hazırlıyor; Servis Ağı’nın mağaza derlemeleri de oradan çıkıyor.',
  },
  education: {
    school: {
      en: 'Çukurova University',
      tr: 'Çukurova Üniversitesi',
    },
    degree: {
      en: 'B.Sc. in Computer Engineering (3rd Year)',
      tr: 'Bilgisayar Mühendisliği Lisans (3. Sınıf)',
    },
    period: {
      en: 'Sep 2024 – Jun 2028 (Expected)',
      tr: 'Eylül 2024 – Haziran 2028 (Beklenen)',
    },
    gpa: '3.20 / 4.00',
    location: 'Adana, Türkiye',
  },
  systemMetrics: [
    {
      code: 'NODE-ML-01',
      label: { en: 'TEKNOFEST 2026 AI in Healthcare', tr: 'TEKNOFEST 2026 Sağlıkta Yapay Zeka' },
      value: '92/100',
      sub: { en: 'Prelim Score · Semi-Finalist (78/100 Tech)', tr: 'Ön Değerlendirme · Yarı Finalist (78/100 Teknik)' },
    },
    {
      code: 'NODE-GENAI-02',
      label: { en: 'GenAI Idea-to-Product Hackathon', tr: 'GenAI Fikirden Ürüne Maratonu' },
      value: { en: '3rd Place', tr: '3.’lük' } as LocalizedValue,
      sub: { en: 'Çukurova GİK · DersimHazır (Dec 2025)', tr: 'Çukurova GİK · DersimHazır (Aralık 2025)' },
    },
    {
      code: 'NODE-GPA-03',
      label: { en: 'Çukurova University B.Sc. CE', tr: 'Çukurova Üni. Bilgisayar Müh.' },
      value: '3.20 / 4.00',
      sub: { en: '3rd Year Undergraduate · Class of 2028', tr: '3. Sınıf Lisans Öğrencisi · 2028 Mezuniyeti' },
    },
    {
      code: 'NODE-OPS-04',
      label: { en: 'Languages & Communication', tr: 'Dil Yetkinliği & İletişim' },
      value: 'EN C1 / TR',
      sub: { en: 'Turkish (Native) · English (C1 Advanced)', tr: 'Türkçe (Ana Dil) · İngilizce (C1 İleri)' },
    },
  ],
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'efa-ml',
    role: {
      en: 'Data Science & ML Intern',
      tr: 'Veri Bilimi ve Makine Öğrenmesi Stajyeri',
    },
    company: 'EFA',
    period: {
      en: 'Jun 2026 – Jul 2026',
      tr: 'Haziran 2026 – Temmuz 2026',
    },
    location: {
      en: 'Adana, Türkiye · Hybrid',
      tr: 'Adana, Türkiye · Hibrit',
    },
    type: {
      en: 'Internship',
      tr: 'Staj',
    },
    repoUrl: 'https://github.com/suleyman-kara/retail-sales-forecasting',
    mentors: {
      en: 'Advisors: Sude Sarı, Prof. Mehmet Fatih Akay',
      tr: 'Danışmanlar: Sude Sarı, Prof. Dr. Mehmet Fatih Akay',
    },
    bullets: {
      en: [
        'Built an end-to-end sales forecasting pipeline (XGBoost) on the Walmart Sales Forecast dataset, covering data preprocessing, feature engineering, and model evaluation.',
        'Compared feature selection algorithms (MRMR, RFE, SFS) across varying feature counts to identify the best-performing feature subset.',
        'Tuned model hyperparameters using Grid Search and Bayesian Optimization (scikit-optimize).',
        'Built a dataset-agnostic Streamlit web application that runs the same pipeline on any uploaded dataset, with configurable feature engineering and tuning options.',
        'Engineered Year, Month, Week of Year, Quarter, and lag features (Target Lag 1, Target Lag 52); joined train and test sets before feature engineering so lag features do not restart at zero in the test set.',
        'Diagnosed a MAPE failure on zero-valued targets (scikit-learn epsilon division spike) and resolved it by filtering zero actuals and ranking models by MAE.',
      ],
      tr: [
        'Walmart Satış Tahmini veri seti üzerinde veri ön işleme, özellik mühendisliği ve model değerlendirmesini kapsayan uçtan uca bir satış tahminleme hattı (XGBoost) kurdum.',
        'En iyi performans gösteren özellik alt kümesini belirlemek için farklı özellik sayılarında seçim algoritmalarını (MRMR, RFE, SFS) karşılaştırdım.',
        'Grid Search ve Bayesian Optimization (scikit-optimize) kullanarak model hiperparametrelerini optimize ettim.',
        'Yüklenen herhangi bir veri seti üzerinde aynı hattı çalıştırabilen, yapılandırılabilir özellik mühendisliği ve optimizasyon seçeneklerine sahip veri setinden bağımsız bir Streamlit web uygulaması geliştirdim.',
        'Yıl, Ay, Yılın Haftası, Çeyrek ve gecikme özellikleri (Target Lag 1, Target Lag 52) ürettim; test setinde gecikme özelliklerinin sıfırdan başlamasını önlemek için eğitim ve test setlerini birleştirerek işledim.',
        'Sıfır değerli hedeflerdeki MAPE hesaplama hatasını (scikit-learn epsilon bölünmesi) teşhis edip sıfır gerçek değerleri atlayarak ve modelleri MAE ile sıralayarak çözdüm.',
      ],
    },
    tags: ['XGBoost', 'Scikit-Learn', 'Scikit-Optimize', 'MRMR / RFE / SFS', 'Streamlit', 'Pandas', { en: 'Time Series Forecasting', tr: 'Zaman Serisi Tahmini' }],
  },
  {
    id: 'pitwall-fs',
    role: {
      en: 'Software Developer (Pitwall)',
      tr: 'Yazılım Geliştirici (Pitwall)',
    },
    company: '1.5 Adana Formula Student Team',
    period: {
      en: 'Feb 2026 – Oct 2026',
      tr: 'Şubat 2026 – Ekim 2026',
    },
    location: {
      en: 'Adana, Türkiye · Hybrid',
      tr: 'Adana, Türkiye · Hibrit',
    },
    type: {
      en: 'Part-time',
      tr: 'Yarı Zamanlı',
    },
    bullets: {
      en: [
        'Engineered backend services and API integrations for Pitwall, the team’s internal project and task management platform (Django 5 + DRF backend, React + Vite + TypeScript frontend, Supabase Postgres).',
        'Added a token refresh route, a 401 unauthorized interceptor, and email-based authentication login to the Pitwall application.',
        'Connected the calendar, projects, and search views to the backend API; resolved issues in the members endpoint, user serializer, and seed data.',
        'Implemented a real-time active user presence indicator in the application sidebar and updated the API contract and backend documentation.',
      ],
      tr: [
        'Takımın iç görev ve proje yönetim platformu Pitwall için backend servisleri ve API entegrasyonları geliştirdim (Django 5 + DRF backend, React + Vite + TypeScript frontend, Supabase Postgres).',
        'Pitwall uygulamasına token yenileme rotası, 401 interceptor ve e-posta tabanlı giriş sistemini ekledim.',
        'Takvim, projeler ve arama görünümlerini backend API’sine bağladım; üye uç noktasını, kullanıcı serializer yapısını ve başlangıç verilerini düzelttim.',
        'Kenar çubuğuna gerçek zamanlı aktif kullanıcı göstergesi ekledim; API kontratını ve backend dokümantasyonunu güncelledim.',
      ],
    },
    tags: ['Django 5', 'Django REST Framework', 'React', 'TypeScript', 'Supabase Postgres', 'REST API', 'GitHub Actions'],
  },
  {
    id: 'merci-insurance',
    image: 'projects/merci-insurance.jpg',
    role: {
      en: 'Web Developer',
      tr: 'Web Geliştirici',
    },
    company: 'Merci Insurance',
    period: {
      en: 'Mar 2026 – Apr 2026',
      tr: 'Mart 2026 – Nisan 2026',
    },
    location: {
      en: 'Mersin, Erdemli · Remote',
      tr: 'Mersin, Erdemli · Uzaktan',
    },
    type: {
      en: 'Freelance',
      tr: 'Freelance',
    },
    liveUrl: 'https://www.mercisigorta.com',
    repoUrl: 'https://github.com/suleyman-kara/merci-sigorta-web',
    bullets: {
      en: [
        'Built a multilingual corporate website for an insurance consultancy business using Eleventy v3, Nunjucks, and JavaScript.',
        'Shipped English, Turkish, and Russian versions with automatic browser language detection and a comprehensive technical SEO setup.',
        'Optimized site performance using AVIF/WebP next-gen image formats and minified assets.',
        'Configured build-time static fetching of Google Business reviews and automated weekly site rebuilds via GitHub Actions on GitHub Pages.',
      ],
      tr: [
        'Eleventy v3, Nunjucks ve JavaScript kullanarak bir sigorta danışmanlık şirketi için çok dilli kurumsal web sitesi geliştirdim.',
        'Otomatik dil algılama ve kapsamlı SEO yapılandırması ile Türkçe, İngilizce ve Rusça sürümlerini yayına aldım.',
        'AVIF/WebP görüntü formatları ve küçültülmüş kod çıktılarıyla sayfa performansını optimize ettim.',
        'Derleme anında Google İşletme yorumlarını statik olarak çeken ve GitHub Actions ile her hafta otomatik yeniden derlenen GitHub Pages mimarisi kurdum.',
      ],
    },
    tags: ['Eleventy v3', 'Nunjucks', 'JavaScript', { en: 'Technical SEO', tr: 'Teknik SEO' }, 'AVIF/WebP', 'GitHub Actions'],
  },
  {
    id: 'cenga-club',
    role: {
      en: 'Social Events Coordinator',
      tr: 'Sosyal Etkinlikler Koordinatörü',
    },
    company: 'CENGA (Çukurova Computer Engineering Club)',
    period: {
      en: 'Aug 2026 – Present',
      tr: 'Ağustos 2026 – Günümüz',
    },
    location: {
      en: 'Adana, Türkiye · Hybrid',
      tr: 'Adana, Türkiye · Hibrit',
    },
    type: {
      en: 'Part-time · Community',
      tr: 'Yarı Zamanlı · Topluluk',
    },
    bullets: {
      en: [
        'Designed informal networking activities to strengthen peer connections and boost active student participation across the computer engineering community.',
        'Organizing department-wide technical networking and social events to foster peer collaboration and engineering culture.',
      ],
      tr: [
        'Bilgisayar mühendisliği topluluğunda akran iletişimini güçlendirmek ve aktif katılımı artırmak için sosyal etkileşim etkinlikleri tasarladım.',
        'Bölüm genelinde iş birliğini ve topluluk kültürünü geliştirmek amacıyla tanışma ve sosyal etkinlikler organize ediyorum.',
      ],
    },
    tags: [
      { en: 'Team Leadership', tr: 'Takım Liderliği' },
      { en: 'Community Building', tr: 'Topluluk Oluşturma' },
      { en: 'Event Coordination', tr: 'Etkinlik Koordinasyonu' },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'suiz',
    image: 'projects/suiz-v2.jpg',
    name: 'Suİz',
    badge: {
      en: 'Arduino UNO Q Competition · Top 100',
      tr: 'Arduino UNO Q Yarışması · İlk 100',
    },
    category: 'ml',
    period: { en: 'Nov 2026 – Present', tr: 'Kasım 2026 – Devam ediyor' },
    repoUrl: 'https://github.com/Berceste-Team/Su-z',
    liveUrl: 'https://berceste-team.github.io/Su-z/',
    liveLabel: 'berceste-team.github.io/Su-z',
    tech: ['Arduino UNO Q', 'STM32 · C++', 'Python', 'SQLite', 'pytest'],
    summary: {
      en: 'Decides on the device when and how much to water, based on how much water is left. A closed-loop irrigation prototype on the Arduino UNO Q, built with my teammates Aysima Çil and Hilal Pusa.',
      tr: 'Ne zaman ve ne kadar sulayacağına, kalan suya bakarak cihaz üzerinde karar veren kapalı döngülü sulama prototipi. Arduino UNO Q üzerinde, takım arkadaşlarım Aysima Çil ve Hilal Pusa ile geliştiriyoruz.',
    },
    metrics: [
      { label: { en: 'Competition category', tr: 'Yarışma kategorisi' }, value: { en: 'AI', tr: 'Yapay Zekâ' } },
      { label: { en: 'Selection', tr: 'Seçim' }, value: { en: 'Top 100', tr: 'İlk 100' } },
      { label: { en: 'Status', tr: 'Durum' }, value: { en: 'Prototype', tr: 'Prototip' } },
    ],
    story: {
      problem: {
        en: 'Most automatic irrigation waters when the soil drops below a threshold. When water is limited that is not enough: you also have to ask whether what is left in the tank will last until harvest.',
        tr: 'Otomatik sulama sistemlerinin çoğu, toprak belli bir eşiğin altına inince pompayı çalıştırıyor. Su kısıtlıysa bu yetmiyor; depoda kalan suyun hasada kadar yetip yetmeyeceğini de sormak gerekiyor.',
      },
      approach: {
        en: 'We kept pump safety on the microcontroller, so a crash or a bad decision on the Linux side cannot flood the plants. We also count the water budget in millimetres instead of litres. When the crates we could find turned out smaller than planned, only the area value had to change.',
        tr: 'Pompa güvenliğini mikrodenetleyicide tuttuk; Linux tarafı çökse ya da yanlış karar verse bile bitkileri su basmasın istedik. Su bütçesini de litreyle değil milimetreyle hesaplıyoruz. Bulabildiğimiz kasalar plandakinden küçük çıkınca yalnızca alan değerini değiştirmemiz yetti.',
      },
      outcome: {
        en: `The sensors are calibrated and the board has logged real measurements. Watering decisions are rule-based for now; the soil moisture forecast model is planned, not built. The hardware fought back: four of our first six moisture sensors were unstable and had to be replaced, and the flow sensors picked up noise from the pumps. ${SUIZ_STATUS.en}`,
        tr: `Sensörler kalibre edildi, kart gerçek ölçümleri kaydetti. Sulama kararını şimdilik kurallar veriyor; toprak nemi tahmin modeli planda, henüz yok. Donanım epey uğraştırdı: ilk aldığımız altı nem sensörünün dördü kararsız çıktı, yenilerini aldık; akış sensörleri de pompaların parazitini su sandı. ${SUIZ_STATUS.tr}`,
      },
    },
    bullets: {
      en: [
        'The board’s two processors do separate jobs: the STM32 microcontroller reads the sensors, drives the pumps and counts flow, while the Linux side stores measurements, leaves out suspect sensors and applies the watering rule and the water budget.',
        'The Linux side can only request water. The microcontroller checks tank level, maximum run time, the wait between runs and the daily limit, and stops the pump if Linux goes silent or no flow is detected.',
        'The A/B experiment compares two identical planters, one on a tuned timer and one on Suİz, by water used, time in the target moisture range and yield.',
      ],
      tr: [
        'Kartın iki işlemcisi ayrı işler yapıyor: STM32 mikrodenetleyici sensörleri okuyor, pompaları sürüyor ve akışı sayıyor; Linux tarafı ölçümleri kaydediyor, şüpheli sensörleri devre dışı bırakıyor, sulama kuralını ve su bütçesini uyguluyor.',
        'Linux tarafı yalnızca su isteyebiliyor. Mikrodenetleyici depo seviyesine, azami çalışma süresine, iki sulama arasındaki beklemeye ve günlük sınıra bakıyor; Linux susarsa ya da akış görülmezse pompayı durduruyor.',
        'A/B deneyi, biri ayarlı zamanlayıcıyla diğeri Suİz ile sulanan iki özdeş kasayı karşılaştırıyor: verilen su, hedef nem aralığında kalma süresi ve hasat.',
      ],
    },
    posts: [
      'two-ideas-one-accepted',
      'suiz-plan-vs-balcony-reality',
      'suiz-arduino-uno-q-bringup-tailscale-bridge',
      'suiz-bench-testing-mosfet-emi-float-switch',
      'suiz-flow-sensor-calibration',
      'suiz-capacitive-moisture-sensor-detective',
    ],
  },
  {
    id: 'pathguard',
    image: 'projects/pathguard.jpg',
    imageAlt: {
      en: 'Bar chart of PathGuard’s expected test F1 per panel: CFTR 0.7671, Cancer 0.7138, Master 0.6043, PAH 0.5601',
      tr: 'PathGuard’ın panel başına beklenen test F1 değerleri: CFTR 0.7671, Kanser 0.7138, Master 0.6043, PAH 0.5601',
    },
    name: 'PathGuard',
    badge: {
      en: 'TEKNOFEST 2026 · Semi-Finalist',
      tr: 'TEKNOFEST 2026 · Yarı Finalist',
    },
    category: 'ml',
    period: { en: 'Apr 2026 – Jun 2026', tr: 'Nisan 2026 – Haziran 2026' },
    repoUrl: 'https://github.com/MEN-INA/pathGuard',
    tech: ['Python', 'LightGBM', 'XGBoost', 'Optuna', 'Scikit-Learn', 'SHAP', 'Isotonic Calibration'],
    summary: {
      en: 'Classifies missense genetic variants as pathogenic or benign with four independent models (Master, Cancer, PAH, CFTR). Built with team MEN-INA for the TEKNOFEST 2026 AI in Healthcare competition.',
      tr: 'Missense genetik varyantları dört bağımsız modelle (Master, Kanser, PAH, CFTR) patojenik ya da benign olarak sınıflandırıyor. MEN-INA takımıyla TEKNOFEST 2026 Sağlıkta Yapay Zeka yarışması için geliştirdik.',
    },
    metrics: [
      { label: { en: 'Preliminary evaluation', tr: 'Ön değerlendirme' }, value: '92 / 100' },
      { label: { en: 'Expected test F1, Master', tr: 'Beklenen test F1, Master' }, value: '0.6043' },
      { label: { en: 'Expected test F1, CFTR / Cancer', tr: 'Beklenen test F1, CFTR / Kanser' }, value: '0.7671 / 0.7138' },
      {
        label: { en: 'Average expected F1, baseline → final', tr: 'Ortalama beklenen F1, ilk → son' },
        value: { en: '0.6406 → 0.6613 (+2.07 pp)', tr: '0.6406 → 0.6613 (+2,07 puan)' },
      },
    ],
    story: {
      problem: {
        en: 'The competition data was lopsided in opposite directions: about 80% of the training variants were pathogenic, but only about 20% of the test set. A model that looked good in training could easily fall apart on the test data.',
        tr: 'Yarışma verisinin dengesi iki tarafta tersti: eğitim setinin yaklaşık %80’i patojenikti, test setinin ise yalnızca %20 kadarı. Eğitimde iyi görünen bir model testte kolayca dağılabilirdi.',
      },
      approach: {
        en: 'Our first design fed the Master model’s predictions into the smaller panels. The panels overlapped with the Master training data, so labels leaked and the scores looked better than they were. I separated the models and accepted the lower, honest numbers. I also picked the decision thresholds for the test set’s 20% ratio instead of the training ratio.',
        tr: 'İlk tasarımda Master modelinin tahminlerini küçük panellere girdi olarak veriyorduk. Paneller Master’ın eğitim verisiyle örtüştüğü için etiket sızıyor, skorlar olduğundan iyi görünüyordu. Modelleri birbirinden ayırdım, düşen ama dürüst skoru kabul ettim. Karar eşiklerini de eğitim setine göre değil, test setindeki %20 orana göre seçtim.',
      },
      outcome: {
        en: 'We scored 92/100 in the preliminary evaluation and reached the semi-final, where we were eliminated. It was our first project, we leaned heavily on AI tools, and past a certain point that was not enough. PAH stayed the weakest panel, with an expected F1 of 0.5601. The F1 values here are our own cross-validation estimates, not competition results.',
        tr: 'Ön değerlendirmeden 92/100 alıp yarı finale çıktık, orada elendik. İlk projemizdi, yapay zekâ araçlarına çok yaslandık ve bir noktadan sonra bu yetmedi. En zayıf panel 0.5601 beklenen F1 ile PAH oldu. Buradaki F1 değerleri yarışma sonucu değil, çapraz doğrulamadan çıkan kendi tahminlerimiz.',
      },
    },
    bullets: {
      en: [
        'Built the training pipeline and most of the modelling: LightGBM and XGBoost tuned with Optuna, 5-fold stratified cross-validation, isotonic calibration on the Master model, and a choice between soft voting and stacking.',
        'Wrote the preprocessing: variant feature encoding, missingness flags, IterativeImputer or median depending on the missing rate, RobustScaler, and removal of duplicates and records with conflicting labels.',
        'Fixed every random step to one seed (42), Optuna included, so a full training run can be reproduced; SHAP reports show which features drive the predictions.',
      ],
      tr: [
        'Eğitim hattını ve modellemenin büyük kısmını kurdum: Optuna ile ayarlanan LightGBM ve XGBoost, 5 katlı katmanlı çapraz doğrulama, Master modelinde izotonik kalibrasyon, soft voting ile stacking arasında seçim.',
        'Ön işlemeyi yazdım: varyant özelliklerinin kodlanması, eksiklik bayrakları, eksiklik oranına göre IterativeImputer ya da medyan, RobustScaler, tekrarlanan ve etiketi çelişen kayıtların ayıklanması.',
        'Optuna dahil bütün rastgele adımları tek seed’e (42) bağladım, eğitim baştan sona aynı sonuçla tekrarlanabiliyor. SHAP raporları da tahminlerde hangi özelliklerin etkili olduğunu gösteriyor.',
      ],
    },
    agentNote: {
      en: 'I kept the competition rules and modelling decisions in one CLAUDE.md file, so every session with the AI tool started from the same constraints.',
      tr: 'Yarışma kurallarını ve model kararlarını tek bir CLAUDE.md dosyasında tuttum; yapay zekâ aracıyla her oturum aynı kısıtlarla başladı.',
    },
    posts: ['ai-on-a-first-project'],
  },
  {
    id: 'servis-agi',
    image: 'projects/servis-agi.jpg',
    imageAlt: {
      en: 'Three Servis Ağı screens with sample data: my requests, incoming offers and the driver’s job list',
      tr: 'Servis Ağı’nın örnek verili üç ekranı: taleplerim, gelen teklifler ve servisçinin iş listesi',
    },
    name: 'Servis Ağı',
    badge: {
      en: 'Live on Google Play & App Store',
      tr: 'Google Play ve App Store’da yayında',
    },
    category: 'web',
    period: { en: 'Oct 2026 – Present', tr: 'Ekim 2026 – Devam ediyor' },
    repoUrl: 'https://github.com/suleyman-kara/servis-agi-app',
    liveUrl: 'https://servisagi.app',
    liveLabel: 'servisagi.app',
    links: [
      { label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.servisagi.app' },
      { label: 'App Store', url: 'https://apps.apple.com/tr/app/servis-a%C4%9F%C4%B1/id6837964022' },
    ],
    tech: ['Expo / React Native', 'React', 'Vite', 'Tailwind CSS', 'Supabase', 'PostgreSQL RLS', 'Cloudflare Pages', 'GitHub Actions'],
    summary: {
      en: 'Connects people in Istanbul who need a school, staff or one-time shuttle with drivers. You post a request, drivers send sealed price offers, and you pick one. On iOS, Android and the web.',
      tr: 'İstanbul’da okul, personel ya da tek seferlik servis arayanları servisçilerle buluşturuyor. Talebini yazıyorsun, servisçiler kapalı fiyat teklifi veriyor, sana uyanı seçiyorsun. iOS, Android ve web’de.',
    },
    metrics: [
      { label: { en: 'Platforms', tr: 'Platformlar' }, value: 'iOS · Android · Web' },
      { label: { en: 'Business Logic', tr: 'İş Kuralları' }, value: 'DB Triggers & RLS' },
      { label: { en: 'Releases', tr: 'Sürümler' }, value: 'GitHub Actions + EAS' },
    ],
    story: {
      problem: {
        en: 'Someone looking for a shuttle should be able to describe the route once and compare prices in one place, and a driver should see the open requests in the districts they work in. Neither side should have to hand out their phone number to do it.',
        tr: 'Servis arayan güzergâhını bir kez yazıp fiyatları tek yerde karşılaştırabilmeli, servisçi de çalıştığı ilçelerdeki açık talepleri görebilmeliydi. Bunun için iki tarafın da telefon numarasını ortaya dökmesi gerekmemeliydi.',
      },
      approach: {
        en: 'The mobile apps and the web panel share one backend, so the business rules live in the database instead of being written again in every client. No screen can skip a rule by mistake. Offers are sealed: drivers cannot see each other’s price, and the phone number is shared only with the driver you choose.',
        tr: 'Mobil uygulama ve web paneli aynı arka ucu kullanıyor. Bu yüzden iş kuralları her istemcide yeniden yazılmıyor, veritabanında duruyor; hiçbir ekran bir kuralı yanlışlıkla atlayamıyor. Teklifler kapalı: servisçiler birbirinin fiyatını görmüyor, telefon numarası da yalnızca seçtiğin servisçiyle paylaşılıyor.',
      },
      outcome: {
        en: 'It is live on the web, and in Türkiye on Google Play and the App Store. The test APKs from before the store release are retired. Not every early decision survived: vehicle approval used to ask for insurance and inspection papers too, now the registration is enough. The source code is closed, so the GitHub repo is only the product page.',
        tr: 'Web’de, Türkiye’de de Google Play ve App Store’da yayında. Mağaza öncesi test APK’ları emekli oldu. İlk kararların hepsi kalmadı: araç onayı için önceleri sigorta ve muayene belgesi de isteniyordu, şimdi ruhsat yetiyor. Kaynak kod kapalı, GitHub’daki repo yalnızca tanıtım sayfası.',
      },
    },
    bullets: {
      en: [
        'Rules are PostgreSQL constraints, triggers, atomic functions and row-level security. A vehicle, for example, cannot bid until its documents are approved.',
        'New offers and requests arrive live through Supabase Realtime. Matched users can message and rate each other, documents are reviewed in an admin panel, and there are flows for the KVKK privacy notice, explicit consent and account deletion.',
        'GitHub Actions runs database rule tests, end-to-end scenarios, Vitest and Jest on changes. Merging deploys the web apps and database migrations; store builds come from the same place (Google Play bundle, iOS through EAS).',
      ],
      tr: [
        'Kurallar PostgreSQL kısıtları, tetikleyiciler, atomik fonksiyonlar ve satır düzeyi güvenlikle (RLS) işliyor. Örneğin belgeleri onaylanmayan araç teklif veremiyor.',
        'Yeni teklif ve talepler Supabase Realtime ile canlı geliyor. Eşleşenler yazışıp birbirini puanlayabiliyor, belgeler yönetici panelinde inceleniyor; KVKK aydınlatma metni, açık rıza ve hesap silme akışları da var.',
        'GitHub Actions değişikliklerde veritabanı kural testlerini, uçtan uca senaryoları, Vitest ve Jest testlerini çalıştırıyor. Birleştirince web ve veritabanı migration’ları yayına çıkıyor; mağaza derlemeleri de oradan alınıyor (Google Play paketi, EAS ile iOS).',
      ],
    },
  },
  {
    id: 'cenga-quiz',
    image: 'projects/cenga-quiz.jpg',
    imageAlt: {
      en: 'A CENGA Quiz question on the big screen and on a player’s phone at the same moment',
      tr: 'CENGA Quiz’de aynı soru, aynı anda büyük ekranda ve bir oyuncunun telefonunda',
    },
    name: 'CENGA Quiz',
    badge: {
      en: 'Open Source · Live Quiz',
      tr: 'Açık Kaynak · Canlı Quiz',
    },
    category: 'web',
    period: { en: 'Nov 2026 – Present', tr: 'Kasım 2026 – Devam ediyor' },
    repoUrl: 'https://github.com/suleyman-kara/cenga-quiz',
    // The demo page plays a whole game with simulated players; the home page only asks for a game PIN.
    liveUrl: 'https://cenga-quiz.web.app/demo',
    liveLabel: 'cenga-quiz.web.app',
    tech: ['React 19', 'TypeScript', 'Firebase', 'Cloud Functions', 'Web Audio API', 'Vitest', 'GitHub Actions'],
    summary: {
      en: 'A live quiz for club events: the question goes up on the big screen and players answer from their phones, with no app and no account. I built it for CENGA, our computer engineering club.',
      tr: 'Kulüp etkinlikleri için canlı quiz: soru büyük ekrana yansıyor, oyuncular uygulama indirmeden ve hesap açmadan telefonlarından cevaplıyor. Kulübümüz CENGA için geliştirdim.',
    },
    metrics: [
      { label: { en: 'Used at', tr: 'Kullanıldığı yer' }, value: { en: '2 club events', tr: '2 kulüp etkinliği' } },
      { label: { en: 'Players at an event', tr: 'Etkinlikte oynayan' }, value: { en: 'Up to 30', tr: 'En fazla 30 kişi' } },
      { label: { en: 'Automated tests', tr: 'Otomatik test' }, value: { en: '1,300+', tr: '1.300+' } },
    ],
    story: {
      problem: {
        en: 'A quiz at an event has to start quickly, so nobody should have to install an app or open an account. Then there is the hard part: phones lock, the Wi-Fi drops, and anyone can open the browser’s developer tools to look for the answer.',
        tr: 'Etkinlikte oynanan bir quiz hızlı başlamalı; kimse uygulama indirmekle, hesap açmakla uğraşmamalı. İşin zor tarafı da var: telefonun ekranı kilitleniyor, Wi-Fi kopuyor, isteyen tarayıcının geliştirici araçlarını açıp cevabı arayabiliyor.',
      },
      approach: {
        en: 'Players join by scanning a QR code or typing a 6-digit PIN. The server keeps score and moves the game forward; the phone only sends the chosen option. Options cannot be read before the timer starts, and the correct answer is not written to the live database until it is shown, so watching the network traffic does not help.',
        tr: 'Oyuncular QR kodu okutarak ya da 6 haneli PIN’i yazarak katılıyor. Puanı sunucu hesaplıyor, oyunu da o ilerletiyor; telefon yalnızca seçilen şıkkı gönderiyor. Şıklar süre başlamadan okunamıyor, doğru cevap da gösterilene kadar canlı veritabanına yazılmıyor; yani ağ trafiğini izlemek işe yaramıyor.',
      },
      outcome: {
        en: 'We have used it at two CENGA events: in November, on the day we hosted guests from the industry, and in December at our New Year’s party. Up to 30 people played, and it ran without a problem both times. The code is under the MIT licence; any club can fork it, fill in one settings file and connect its own Firebase project.',
        tr: 'İki CENGA etkinliğinde kullandık: kasımda sektörden konukları ağırladığımız gün, aralıkta da yılbaşı gecesinde. En fazla 30 kişi oynadı, ikisi de sorunsuz geçti. Kod MIT lisanslı; isteyen kulüp repoyu çatallayıp tek bir ayar dosyasını doldurarak kendi Firebase projesiyle kullanabilir.',
      },
    },
    bullets: {
      en: [
        'The host can pause the game, add 15 seconds, skip a faulty question without scoring it or remove a player.',
        'If a phone locks or the host’s laptop loses its connection, the game picks up where it left off.',
        'I first set the limit at 300 players and later lowered it to 100: on campus Wi-Fi everyone shares one IP address, and Firebase allows 100 new accounts per hour from the same address.',
        'The music and sound effects are generated in code with the Web Audio API, so there are no audio files and no licences to sort out.',
        'Only the nickname, the answers and the score are stored, on servers in the EU, and results are deleted automatically after a year.',
      ],
      tr: [
        'Yarışmayı sunan kişi oyunu duraklatabiliyor, süreye 15 saniye ekleyebiliyor, hatalı bir soruyu puanlamadan atlayabiliyor ya da bir oyuncuyu çıkarabiliyor.',
        'Telefonun ekranı kilitlense ya da sunan kişinin bilgisayarı bağlantıyı kaybetse de oyun kaldığı yerden devam ediyor.',
        'Oyuncu sınırını önce 300 yapmıştım, sonra 100’e indirdim: kampüs Wi-Fi’ında herkes aynı IP adresinden çıkıyor, Firebase de bir adresten saatte 100 yeni hesaba izin veriyor.',
        'Müzik ve ses efektleri Web Audio API ile kodda üretiliyor; ses dosyası da yok, uğraşılacak lisans da.',
        'Yalnızca takma ad, cevaplar ve puan saklanıyor; veriler AB’deki sunucularda duruyor, sonuçlar bir yıl sonra kendiliğinden siliniyor.',
      ],
    },
  },
  {
    // No repo or live link on purpose: the repo is private and the site went offline after the event.
    id: 'mezuniyet-exe',
    image: 'projects/mezuniyet-exe.jpg',
    imageAlt: {
      en: 'Two screens from Mezuniyet.exe: the graduation scene, and a decision the room votes on with a QR code (sample votes)',
      tr: 'Mezuniyet.exe’den iki ekran: mezuniyet töreni sahnesi ve salonun QR kodla oy verdiği bir karar (örnek oylarla)',
    },
    name: 'Mezuniyet.exe',
    badge: {
      en: 'Interactive Story · Club Event',
      tr: 'İnteraktif Hikâye · Kulüp Etkinliği',
    },
    category: 'web',
    period: { en: 'Nov 2026', tr: 'Kasım 2026' },
    tech: ['JavaScript', 'Firebase', 'Service Worker', 'Gemini TTS', 'GitHub Actions'],
    summary: {
      en: 'An animated story (“mezuniyet” is Turkish for graduation) that plays on the projector while the room decides what happens next by voting on their phones. A computer engineering student looks for an internship, then a job. Made for an event of our club, CENGA.',
      tr: 'Projeksiyonda akan, sonraki adımına salonun telefonla oy vererek karar verdiği bir animasyon hikâyesi. Bir bilgisayar mühendisliği öğrencisi önce staj, sonra iş arıyor. Kulübümüz CENGA’nın bir etkinliği için hazırlandı.',
    },
    metrics: [
      { label: { en: 'Decisions', tr: 'Karar' }, value: '6' },
      { label: { en: 'Endings', tr: 'Farklı son' }, value: '5' },
      { label: { en: 'Voiced lines', tr: 'Seslendirilen replik' }, value: '146' },
    ],
    story: {
      problem: {
        en: 'The story had to play by itself on the projector while the room made the decisions. That meant everyone needed to vote from their phone without installing anything, and the show could not stop halfway if the internet dropped.',
        tr: 'Hikâye projeksiyonda kendi kendine akacak, kararları ise salon verecekti. Bunun için herkesin uygulama indirmeden telefonundan oy verebilmesi, internet giderse de gösterinin yarıda kalmaması gerekiyordu.',
      },
      approach: {
        en: 'At each decision a QR code appears, the room has 30 seconds to vote and the story follows the majority. Votes go through Firestore, and the presenter’s laptop counts them, so there is no separate server. The scenes and voices are downloaded to that laptop beforehand; the internet is only needed for the voting.',
        tr: 'Karar anında ekranda QR kod çıkıyor, salonun oy vermek için 30 saniyesi oluyor ve hikâye çoğunluğun seçtiği yola giriyor. Oylar Firestore’dan geçiyor, sayımı da sunumu yapan bilgisayar yapıyor; ayrı bir sunucu yok. Sahneler ve sesler o bilgisayara önceden indiği için internet yalnızca oylamada gerekiyor.',
      },
      outcome: {
        en: 'We played it with the room in November, on the day we hosted guests from the industry. It was made for that event and is no longer online, so there is no demo to link to.',
        tr: 'Kasımda, sektörden konukları ağırladığımız gün salonla birlikte oynadık. O etkinlik için yapılmıştı, artık yayında değil; bu yüzden burada demo bağlantısı yok.',
      },
    },
    bullets: {
      en: [
        'Every choice moves three counters: visibility, connections and skill. Together they pick the ending, and each of the 729 possible paths leads to one of the five.',
        'The built-in test does not play all 729 paths. It picks a small set that still covers every distinct step and plays only those.',
        'The presenter can run the show from their phone. The remote’s QR code pairs only once, so nobody in the room can take over by scanning it later.',
        'The lines were voiced with Gemini text-to-speech in a GitHub Actions job, and a script filtered out the recordings that looked faulty.',
      ],
      tr: [
        'Her seçim üç sayacı değiştiriyor: görünürlük, çevre ve yetkinlik. Sonu bunlar belirliyor; olası 729 yolun her biri beş sondan birine çıkıyor.',
        'Oyunun kendi testi 729 yolun hepsini oynatmıyor. Bütün farklı adımları kapsayan küçük bir yol kümesi seçip yalnızca onları oynatıyor.',
        'Sunan kişi gösteriyi telefonundan yönetebiliyor. Kumandanın QR kodu yalnızca bir kez eşleşiyor; salondan biri kodu sonradan okutsa da kontrolü alamıyor.',
        'Replikleri bir GitHub Actions işi Gemini’nin metin okuma modeliyle seslendirdi, bir betik de hatalı görünen kayıtları ayıkladı.',
      ],
    },
  },
  {
    id: 'dersim-hazir',
    image: 'projects/dersim-hazir.jpg',
    imageAlt: {
      en: 'DersimHazır’s start screen: topic, narrative style and depth settings',
      tr: 'DersimHazır’ın açılış ekranı: konu, anlatım tarzı ve derinlik ayarları',
    },
    name: 'DersimHazır',
    badge: {
      en: '3rd Place · GenAI Hackathon 2025',
      tr: '3.’lük · GenAI Fikirden Ürüne 2025',
    },
    category: 'web',
    period: { en: 'Dec 2025', tr: 'Aralık 2025' },
    repoUrl: 'https://github.com/suleyman-kara/dersimHazir',
    liveUrl: 'https://suleyman-kara.github.io/dersimHazir/',
    liveLabel: 'suleyman-kara.github.io/dersimHazir',
    tech: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Google GenAI SDK (Gemini)'],
    summary: {
      en: 'Type a topic and it writes study notes with Google Gemini, at the length and in the tone you choose. Built with Astra Team at the GenAI Idea-to-Product hackathon.',
      tr: 'Konuyu yazıyorsun, seçtiğin uzunlukta ve anlatımla Google Gemini’ye ders notu hazırlatıyor. Astra Takımı ile GenAI Fikirden Ürüne Maratonu’nda geliştirdik.',
    },
    metrics: [
      { label: { en: 'Hackathon Rank', tr: 'Yarışma Derecesi' }, value: { en: '3rd Place', tr: '3.’lük' } },
      { label: { en: 'AI Engine', tr: 'Yapay Zekâ' }, value: 'Google Gemini SDK' },
    ],
    story: {
      problem: {
        en: 'We had the two days of the hackathon to turn an idea into something that works. Ours was study material that adapts to the student: the same topic told as a story, as a plain lesson or in academic language.',
        tr: 'Maratonun iki gününde bir fikri çalışan bir şeye çevirmemiz gerekiyordu. Bizimki öğrenciye uyan ders notuydu: aynı konu masal gibi, düz anlatımla ya da akademik dille.',
      },
      approach: {
        en: 'We ask Gemini for structured data instead of one long text, so the app can treat each section on its own, add images to it and put a quiz at the end of the topic. The public version has no backend: you enter your own Gemini key, and it is stored only in your browser.',
        tr: 'Gemini’den tek parça uzun bir metin yerine yapılandırılmış veri istiyoruz; böylece uygulama her bölümü ayrı ele alıp görsel ekleyebiliyor, konunun sonuna da test koyabiliyor. Yayındaki sürümün arka ucu yok: kendi Gemini anahtarını giriyorsun, anahtar yalnızca tarayıcında saklanıyor.',
      },
      outcome: {
        en: 'We finished third. Afterwards I added the depth setting and the quiz mode, removed the user and streak tracking, and put it on GitHub Pages. The catch is that key: without your own Gemini API key you can look around the live page but not generate anything.',
        tr: 'Üçüncü olduk. Sonrasında derinlik ayarını ve sınav modunu ekledim, kullanıcı ve seri takibini çıkardım, uygulamayı GitHub Pages’e koydum. Zayıf yanı da o anahtar: kendi Gemini API anahtarın yoksa canlı sayfayı gezebiliyorsun ama not üretemiyorsun.',
      },
    },
    bullets: {
      en: [
        'Three narrative tones and three levels of depth, with optional images generated for each section.',
        'Podcast mode writes a script from the notes and turns it into audio; the quiz mode adds 5, 10 or 20 questions.',
      ],
      tr: [
        'Üç anlatım tarzı ve üç derinlik seviyesi var; istersen bölümlere görsel de üretiliyor.',
        'Podcast modu notlardan bir metin yazıp sese çeviriyor, sınav modu 5, 10 ya da 20 soru ekliyor.',
      ],
    },
  },
  {
    id: 'retail-sales-forecasting',
    image: 'projects/retail-sales-forecasting.jpg',
    imageAlt: {
      en: 'Chart from the app comparing actual sales with the predictions of four feature sets',
      tr: 'Uygulamadan bir grafik: gerçek satışlar ve dört özellik setinin tahminleri',
    },
    name: 'Retail Sales Forecasting App',
    badge: {
      en: 'Dataset-Agnostic ML Web App',
      tr: 'Veri Setinden Bağımsız ML Uygulaması',
    },
    category: 'ml',
    period: { en: 'Jun 2026 – Jul 2026', tr: 'Haziran 2026 – Temmuz 2026' },
    repoUrl: 'https://github.com/suleyman-kara/retail-sales-forecasting',
    liveUrl: 'https://retail-sales-forecasting-sk.streamlit.app/',
    liveLabel: 'retail-sales-forecasting-sk.streamlit.app',
    tech: ['Python', 'Streamlit', 'XGBoost', 'Scikit-Optimize', 'Pandas', 'NumPy'],
    summary: {
      en: 'Upload a sales dataset, pick the target column, and it builds the features, compares feature selection methods and trains XGBoost models. The Streamlit app that came out of my internship at EFA.',
      tr: 'Satış verini yüklüyorsun, hedef sütunu seçiyorsun; özellikleri üretiyor, özellik seçme yöntemlerini karşılaştırıyor ve XGBoost modellerini eğitiyor. EFA’daki stajımdan çıkan Streamlit uygulaması.',
    },
    story: {
      problem: {
        en: 'My internship work started as a notebook written for one dataset, Walmart’s weekly sales. Trying another dataset meant going back into the code.',
        tr: 'Staj çalışmam tek bir veri seti, Walmart’ın haftalık satışları için yazılmış bir notebook’tu. Başka bir veri denemek için koda geri dönmek gerekiyordu.',
      },
      approach: {
        en: 'I turned the notebook into an app where every step is a setting. Because it has to accept any data, I rank the models by MAE instead of MAPE: when an actual value is 0, scikit-learn divides by a tiny number, and a 29% error showed up as 5.6e+18%.',
        tr: 'Notebook’u her adımı ayarlanabilen bir uygulamaya çevirdim. Her veriyi kabul etmesi gerektiği için modelleri MAPE ile değil MAE ile sıralıyorum: gerçek değer 0 olunca scikit-learn çok küçük bir sayıya bölüyor ve %29’luk hata %5.6e+18 görünüyordu.',
      },
      outcome: {
        en: 'It runs on Streamlit Cloud and the repo includes sample data to try. The known limits are in the README. The two main ones: the best model is chosen on the test set, so its scores are optimistic, and the cross-validation used in tuning does not respect time order.',
        tr: 'Streamlit Cloud’da çalışıyor, denemek için repoda örnek veri var. Bildiğim eksikleri README’ye yazdım, en önemli ikisi şunlar: en iyi model test setine bakılarak seçildiği için skorlar iyimser, ayar aramasındaki çapraz doğrulama da zaman sırasını gözetmiyor.',
      },
    },
    bullets: {
      en: [
        'Builds calendar and lag features (Lag 1, Lag 52) on the joined train and test data, so the lags do not restart at zero in the test set.',
        'Compares MRMR, RFE and SFS at different feature counts against a baseline that uses every feature, with RMSE, MAE and MAPE tables and charts against the actual values.',
        'The winning model can be tuned with Grid Search or Bayesian Optimization; both use the same scoring, so their results are comparable.',
      ],
      tr: [
        'Takvim ve gecikme özelliklerini (Lag 1, Lag 52) birleştirilmiş eğitim ve test verisi üzerinde üretiyor; böylece gecikmeler test setinde sıfırdan başlamıyor.',
        'MRMR, RFE ve SFS’yi farklı özellik sayılarında, bütün özellikleri kullanan bir temel modelle karşılaştırıyor; RMSE, MAE ve MAPE tablolarını ve gerçek değerlere karşı grafikleri gösteriyor.',
        'Kazanan model Grid Search ya da Bayesian Optimization ile ayarlanabiliyor; ikisi de aynı ölçütü kullandığı için sonuçları karşılaştırılabiliyor.',
      ],
    },
  },
  {
    id: 'ras-template',
    image: 'projects/ras-template.jpg',
    name: 'RAS Template',
    badge: {
      en: 'Residential Management Web App',
      tr: 'Site ve Apartman Yönetim Uygulaması',
    },
    category: 'web',
    period: { en: 'Dec 2025 – Mar 2026', tr: 'Aralık 2025 – Mart 2026' },
    repoUrl: 'https://github.com/suleyman-kara/ras-template',
    liveUrl: 'https://ras-template.web.app',
    liveLabel: 'ras-template.web.app',
    tech: ['Vanilla JavaScript', 'Tailwind CSS', 'Firebase Auth', 'Cloud Firestore', 'Firebase Hosting'],
    summary: {
      en: 'Web-based apartment and residential complex management application for dues tracking, income/expense management, Excel reporting, and resident communication.',
      tr: 'Aidat takibi, gelir-gider yönetimi, Excel raporlama ve sakin iletişimi için web tabanlı apartman ve site yönetim uygulaması.',
    },
    bullets: {
      en: [
        'Implemented apartment and resident management, debt tracking, Excel export, and a mobile-responsive interface backed by Firebase Authentication and Firestore.',
        'Wrote down what went wrong in the README: managing the whole interface in plain JavaScript without a framework, and calling the database straight from the client, made the code hard to maintain.',
      ],
      tr: [
        'Firebase Authentication ve Firestore altyapısıyla daire/sakin yönetimi, borç takibi, Excel raporlama ve mobil uyumlu arayüz geliştirdim.',
        'Neyin yanlış gittiğini README’ye yazdım: bütün arayüzü framework olmadan düz JavaScript ile yönetmek ve veritabanını doğrudan istemciden çağırmak kodun bakımını zorlaştırdı.',
      ],
    },
  },
  {
    id: 'cli-template',
    image: 'projects/cli-template.jpg',
    imageAlt: {
      en: 'Terminal session: switching to admin mode, setting a password and listing the commands',
      tr: 'Terminal oturumu: yönetici moduna geçiş, parola belirleme ve komut listesi',
    },
    name: 'CLI Template (C++17)',
    badge: {
      en: 'Modular Command-Line Framework',
      tr: 'Modüler Komut Satırı Şablonu',
    },
    category: 'systems',
    period: { en: '2026', tr: '2026' },
    repoUrl: 'https://github.com/suleyman-kara/cli-template',
    tech: ['C++17', 'CMake', 'OpenSSL'],
    summary: {
      en: 'Extensible command-line application template in C++17 featuring OpenSSL-based password hashing and role-based interactive command execution.',
      tr: 'OpenSSL ile parola hash’leyen, kullanıcı ve yönetici modları olan, genişletilebilir C++17 komut satırı uygulaması şablonu.',
    },
    bullets: {
      en: [
        'Designed user and admin privilege modes with OpenSSL hashed passwords and an interactive shell command set (help, enable, disable, password, clear, exit).',
      ],
      tr: [
        'OpenSSL ile hashlenmiş parolalar, kullanıcı ve yönetici modları ve etkileşimli komut seti (help, enable, disable, password, clear, exit) tasarladım.',
      ],
    },
  },
  {
    id: 'capone',
    status: 'paused',
    image: 'projects/capone.jpg',
    imageAlt: {
      en: 'Capone’s live tab with the stream and camera controls',
      tr: 'Capone’un canlı sekmesi: yayın ve kamera düğmeleri',
    },
    name: 'Capone',
    badge: {
      en: 'Open Source · Windows · Tauri + Rust',
      tr: 'Açık Kaynak · Windows · Tauri + Rust',
    },
    category: 'systems',
    period: { en: 'Dec 2026', tr: 'Aralık 2026' },
    repoUrl: 'https://github.com/suleyman-kara/capone',
    tech: ['Rust', 'Tauri 2', 'JavaScript · WebCodecs', 'ADB', 'scrcpy', 'GitHub Actions'],
    summary: {
      en: 'Turns an Android phone on a stand into a camera you run from Windows: watch the frame live over USB or Wi-Fi, start recording with the space bar and copy the clips to your PC.',
      tr: 'Standdaki Android telefonu Windows’tan yönetilen bir kameraya çeviriyor: kadrajı USB ya da Wi-Fi üzerinden canlı izle, boşluk tuşuyla kaydı başlat, çekimleri bilgisayarına aktar.',
    },
    metrics: [
      { label: { en: 'Latest release', tr: 'Son sürüm' }, value: '0.2.0' },
      { label: { en: 'Connection', tr: 'Bağlantı' }, value: 'USB / Wi-Fi' },
      { label: { en: 'App on the phone', tr: 'Telefona uygulama' }, value: { en: 'Not needed', tr: 'Gerekmiyor' } },
    ],
    story: {
      problem: {
        en: 'While filming us wiring up Suİz, I kept reaching for the phone on the stand to check the frame and to start and stop recording.',
        tr: 'Suİz çekimlerinde devre kurarken kadrajı kontrol etmek, kaydı başlatıp durdurmak için sürekli standdaki telefona uzanıyordum.',
      },
      approach: {
        en: 'It started as a small live-view page on a Node server. I moved everything into one Tauri and Rust executable, so there is no server or browser tab to manage. It talks to the phone through ADB and the scrcpy server it carries inside, which means nothing has to be installed on the phone.',
        tr: 'İlk hali bir Node sunucusunda çalışan küçük bir canlı izleme sayfasıydı. Sunucu ve tarayıcı sekmesiyle uğraşmamak için hepsini tek bir Tauri ve Rust uygulamasına taşıdım. Telefonla, içinde taşıdığı ADB ve scrcpy sunucusu üzerinden konuşuyor; telefona uygulama kurmak gerekmiyor.',
      },
      outcome: {
        en: 'It is open source under the MIT licence, in Turkish and English. I built it for one phone, the Galaxy A42 5G: the video button is a tap at a calculated point, so on a phone with a different camera layout you may have to tap the video tab in the live view yourself. The exe is unsigned, so Windows SmartScreen may show a warning.',
        tr: 'MIT lisansıyla açık kaynak, Türkçe ve İngilizce. Tek bir telefon için, Galaxy A42 5G için geliştirdim: video düğmesi ekranda hesaplanan bir noktaya dokunuyor, kamera düzeni farklı bir telefonda video sekmesine canlı görüntüden kendin tıklaman gerekebilir. Exe imzasız olduğu için Windows SmartScreen uyarı gösterebilir.',
      },
    },
    bullets: {
      en: [
        'The phone’s H.264 stream is decoded in the app window with WebCodecs. Clicking the image taps the phone, and the preview can move to a separate always-on-top window.',
        'New recordings are copied into folders by day. Before deleting anything from the phone, Capone asks and checks again that the PC copy has the same file size.',
        'It tracks battery temperature and free space while recording, with warnings at 40 °C and 43 °C.',
        'The bundled tools are pinned by version and SHA-256. GitHub Actions checks formatting, Clippy and tests, and publishes the exe with checksums when a version tag is pushed.',
      ],
      tr: [
        'Telefondan gelen H.264 görüntü uygulama penceresinde WebCodecs ile çözülüyor. Görüntüye tıklayınca telefona dokunmuş oluyorsun; önizleme her zaman üstte duran ayrı bir pencereye taşınabiliyor.',
        'Yeni kayıtlar günlere ayrılmış klasörlere kopyalanıyor. Capone telefondan bir şey silmeden önce onay istiyor ve PC’deki kopyanın boyutunu yeniden kontrol ediyor.',
        'Kayıt sırasında pil sıcaklığını ve boş alanı izliyor, 40 °C ve 43 °C’de uyarı veriyor.',
        'İçindeki araçların sürümü ve SHA-256 değeri sabit. GitHub Actions biçimi, Clippy uyarılarını ve testleri denetliyor; sürüm etiketi gönderilince exe’yi sağlama toplamlarıyla yayımlıyor.',
      ],
    },
  },
  {
    id: 'shock-convert',
    status: 'cancelled',
    image: 'projects/shock-convert-v3.jpg',
    imageAlt: {
      en: 'Illustration: Shock Convert in the File Explorer right-click menu, with the list of formats open',
      tr: 'Çizim: Dosya Gezgini’nin sağ tık menüsünde Shock Convert ve açılan format listesi',
    },
    name: 'Shock Convert',
    badge: {
      en: 'Open Source · Windows · Rust',
      tr: 'Açık Kaynak · Windows · Rust',
    },
    category: 'systems',
    period: { en: 'Oct 2026 – Dec 2026', tr: 'Ekim 2026 – Aralık 2026' },
    repoUrl: 'https://github.com/suleyman-kara/shock-convert',
    tech: ['Rust', 'Windows Shell Integration', 'Parallel Processing', 'Inno Setup', 'GitHub Actions'],
    summary: {
      en: 'Converts images (PNG, JPG, WebP, BMP, GIF, TIFF, ICO) and merges PDFs from the File Explorer right-click menu. A small Windows tool; your files never leave the computer.',
      tr: 'Dosya Gezgini’nin sağ tık menüsünden görüntüleri (PNG, JPG, WebP, BMP, GIF, TIFF, ICO) dönüştürüyor, PDF’leri birleştiriyor. Küçük bir Windows aracı; dosyalar bilgisayardan çıkmıyor.',
    },
    metrics: [
      { label: { en: 'Formats', tr: 'Format Desteği' }, value: { en: '7 Image Formats', tr: '7 Görüntü Formatı' } },
      { label: { en: 'Last release', tr: 'Son sürüm' }, value: { en: '1.0.0 (Dec 2026)', tr: '1.0.0 (Aralık 2026)' } },
      { label: { en: 'CI Workflows', tr: 'CI İş Akışları' }, value: { en: '4 Automated Pipelines', tr: '4 Otomatik İş Akışı' } },
    ],
    story: {
      problem: {
        en: 'I was running the product side of an e-commerce business, and the panel we used accepted only JPEG. Most images came as PNG or WebP, so I was converting files every day. Online converters were quick, but I did not want to upload the files.',
        tr: 'Bir e-ticaret işinin ürün tarafını yönetiyordum ve kullandığımız panel yalnızca JPEG kabul ediyordu. Görsellerin çoğu PNG ya da WebP geldiği için her gün dosya dönüştürüyordum. Çevrimiçi dönüştürücüler hızlıydı ama dosyaları internete yüklemek istemiyordum.',
      },
      approach: {
        en: 'I put the tool where the file already is, in the right-click menu, and kept all the work on the computer. It never overwrites an existing file. Output is written under a temporary name and renamed when it is done, so an interrupted conversion does not leave a broken file that looks finished.',
        tr: 'Aracı dosyanın zaten durduğu yere, sağ tık menüsüne koydum ve bütün işi bilgisayarda tuttum. Var olan dosyanın üzerine hiç yazmıyor. Çıktıyı önce geçici bir adla yazıp bitince asıl adına taşıyor; yarıda kesilen bir dönüşüm sağlam görünen bozuk bir dosya bırakmıyor.',
      },
      outcome: {
        en: 'I used it in my own work and stopped at version 1.0.0. Early versions also handled audio, video and Office files. I removed all of that, went back to images, and added PDF merging in 1.0. It has limits: encrypted PDFs are not supported, and only the first frame of an animated GIF is converted.',
        tr: 'Kendi işimde kullandım, 1.0.0 sürümünde de bıraktım. İlk sürümler ses, video ve Office dosyalarıyla da uğraşıyordu. Hepsini çıkarıp görüntülere döndüm, 1.0’da PDF birleştirmeyi ekledim. Sınırları da var: şifreli PDF’leri desteklemiyor, hareketli GIF’in yalnızca ilk karesini dönüştürüyor.',
      },
    },
    bullets: {
      en: [
        'Custom presets, parallel batch conversion, a no-admin installer and a plugin system, built as a Rust workspace (core library and CLI crates) with unit tests.',
        'PDF merging keeps bookmarks and editable form fields. The merged file is unsigned, so signed originals can be attached to it for separate verification.',
        'Releases ran on GitHub Actions: every pull request got a pre-release installer to test, and merging to main published a version based on the PR’s labels.',
        'Developed with AI coding assistance (Claude Code) while leading system architecture, crate boundaries, and code review.',
      ],
      tr: [
        'Özel ön ayarlar, paralel toplu dönüştürme, yönetici izni istemeyen kurulum ve eklenti sistemi var. Rust workspace olarak (çekirdek kütüphane ve CLI crate’leri) birim testleriyle geliştirdim.',
        'PDF birleştirme yer imlerini ve düzenlenebilir form alanlarını koruyor. Birleşen dosya imzasız olduğu için imzalı asıllar ayrıca doğrulanabilsin diye içine eklenebiliyor.',
        'Sürümleri GitHub Actions çıkarıyordu: her PR için denenecek bir ön sürüm kurulumu hazırlanıyor, main’e birleşince PR etiketine göre yeni sürüm yayımlanıyordu.',
        'Mimari kararları, crate sınırlarını ve kod incelemesini ben yürüterek Claude Code desteğiyle tamamladım.',
      ],
    },
    posts: ['why-shock-convert-exists'],
  },
  {
    id: 'sks-bot',
    status: 'cancelled',
    image: 'projects/sks-bot.jpg',
    imageAlt: {
      en: 'The notification email the bot sends, with a sample announcement',
      tr: 'Botun gönderdiği bildirim e-postası, örnek bir ilanla',
    },
    name: 'Çukurova SKS Notification Bot',
    badge: {
      en: 'Serverless · GitHub Actions',
      tr: 'Sunucusuz · GitHub Actions',
    },
    category: 'systems',
    period: { en: 'Aug 2026 – Oct 2026', tr: 'Ağustos 2026 – Ekim 2026' },
    repoUrl: 'https://github.com/suleyman-kara/cu-sks-takip',
    tech: ['Python', 'GitHub Actions Cron', 'HTML Email Automation', 'Diff Detection'],
    summary: {
      en: 'A serverless bot that checked Çukurova University’s part-time student job and exam announcements every morning and sent an HTML email only when something had changed.',
      tr: 'Çukurova Üniversitesi’nin kısmi zamanlı öğrenci iş ve sınav duyurularını her sabah kontrol eden, yalnızca değişiklik olduğunda HTML e-posta gönderen sunucusuz bot.',
    },
    bullets: {
      en: [
        'Configured daily scheduled GitHub Actions workflows with state diffing so subscribers receive formatted HTML notifications only when announcements are added, removed, or updated.',
      ],
      tr: [
        'Yalnızca yeni duyuru eklendiğinde, kaldırıldığında veya güncellendiğinde e-posta gönderen durum karşılaştırmalı (diff) günlük GitHub Actions iş akışı kurdum.',
      ],
    },
  },
];

export const MINI_PROJECTS: MiniProject[] = [
  {
    name: 'FotoAlbüm Studio',
    tech: 'Canvas API · WebP · Static Web',
    url: 'https://suleyman-kara.github.io/album/',
    desc: {
      en: 'Turns your photos into an A4 album in the browser, with 4 themes and automatic collages. Photos are resized to 1080p WebP on your device, never uploaded, and the album exports to PDF or print.',
      tr: 'Fotoğraflarını tarayıcıda A4 albüme çeviriyor; 4 tema ve otomatik kolaj var. Fotoğraflar kendi cihazında 1080p WebP’ye küçültülüyor, sunucuya yüklenmiyor; albümü PDF alabiliyor ya da yazdırabiliyorsun.',
    },
  },
  {
    name: 'Block Blast Clone',
    tech: 'C · Raylib',
    url: 'https://github.com/suleyman-kara/blockblast-raylib',
    desc: {
      en: 'A desktop Block Blast clone with an adventure mode of 10 levels. All the game code lives in a single C file.',
      tr: '10 seviyelik macera modu olan masaüstü Block Blast klonu. Oyun kodunun tamamı tek bir C dosyasında.',
    },
  },
  {
    name: 'Underwater Dream',
    tech: 'C · Raylib · CMake',
    url: 'https://github.com/suleyman-kara/underwaterDream',
    desc: {
      en: 'A match-three puzzle game with levels, target scores and move limits, plus music and sound effects.',
      tr: 'Seviyeleri, hedef puanı ve hamle sınırı olan bir üçlü eşleştirme oyunu; müziği ve ses efektleri de var.',
    },
  },
  {
    name: 'Library System',
    tech: 'C++17 · Console',
    url: 'https://github.com/suleyman-kara/library-system',
    desc: {
      en: 'A console library app with member types, a borrowing limit for each type, and a timestamped log of every action.',
      tr: 'Üye tipleri, her tipe ayrı ödünç alma limiti ve zaman damgalı işlem kaydı olan konsol kütüphane uygulaması.',
    },
  },
  {
    name: 'Birlik Bahçesi',
    tech: 'Tailwind CSS · Vanilla JS · Firestore',
    url: 'https://suleyman-kara.github.io/birlik-bahcesi/',
    desc: {
      en: 'A digital garden made as a thank-you to our teacher: visitors plant virtual flowers and leave notes.',
      tr: 'Öğretmenimize teşekkür için yapılmış dijital bir bahçe: ziyaretçiler sanal çiçek dikiyor, not bırakıyor.',
    },
  },
];

export const SKILL_GROUPS = [
  {
    code: 'SEC-01',
    title: { en: 'Data Science & Machine Learning', tr: 'Veri Bilimi ve Makine Öğrenmesi' },
    skills: [
      'XGBoost',
      'LightGBM',
      'Scikit-Learn',
      'Pandas',
      'NumPy',
      'Optuna',
      'Scikit-Optimize',
      'SHAP (Explainability)',
      'Time Series Forecasting',
      'Feature Selection (MRMR, RFE, SFS)',
      'Isotonic Calibration',
      'Ensembles (Soft-Voting, Stacking)',
    ],
  },
  {
    code: 'SEC-02',
    title: { en: 'Web, Mobile & Generative AI', tr: 'Web, Mobil ve Üretken Yapay Zekâ' },
    skills: [
      'React 19',
      'Next.js',
      'TypeScript',
      'JavaScript (ES6+)',
      'Tailwind CSS',
      'Vite',
      'Expo / React Native',
      'Eleventy v3 & Nunjucks',
      'Google GenAI SDK (Gemini)',
      'Streamlit',
      'Technical SEO & AVIF/WebP',
    ],
  },
  {
    code: 'SEC-03',
    title: { en: 'Backend, Cloud & DevOps', tr: 'Backend, Bulut ve DevOps' },
    skills: [
      'Supabase (Postgres, RLS, Realtime)',
      'Django 5 & DRF (REST API)',
      'Firebase (Auth, Firestore, Hosting)',
      'GitHub Actions (CI/CD, Cron, Releases)',
      'Cloudflare Pages',
      'Vercel & Render',
      'Automated Testing (Vitest, Jest, pytest)',
      'Git & PR Workflows',
    ],
  },
  {
    code: 'SEC-04',
    title: { en: 'Programming Languages & Systems', tr: 'Programlama Dilleri ve Sistem' },
    skills: [
      'Python',
      'TypeScript / JavaScript',
      'C++ (C++17)',
      'C',
      'Rust (Workspace / CLI, Tauri 2)',
      'Arduino / STM32 (C++)',
      'CMake & OpenSSL',
      'AI-Assisted Engineering (Claude Code)',
    ],
  },
];

export const COMPETITIONS = [
  {
    date: { en: 'Nov 2026', tr: 'Kasım 2026' },
    title: {
      en: 'Arduino UNO Q Türkiye Innovation Project Competition, Robotistan (Suİz)',
      tr: 'Arduino UNO Q Türkiye İnovasyon Proje Yarışması, Robotistan (Suİz)',
    },
    result: {
      en: 'Selected among the top 100 teams · Artificial Intelligence category',
      tr: 'İlk 100 takım arasına seçildi · Yapay Zekâ kategorisi',
    },
    highlight: true,
  },
  {
    date: '2026',
    title: {
      en: 'TEKNOFEST 2026 AI in Healthcare (Team MEN-INA · PathGuard)',
      tr: 'TEKNOFEST 2026 Sağlıkta Yapay Zeka (MEN-INA Takımı · PathGuard)',
    },
    result: {
      en: '92/100 Preliminary Score · Advanced to Semi-Finals · 78/100 Technical Score',
      tr: '92/100 Ön Değerlendirme · Yarı Finale Yükseldi · 78/100 Teknik Skor',
    },
    highlight: true,
  },
  {
    date: { en: 'Dec 13–14, 2025', tr: '13–14 Aralık 2025' },
    title: {
      en: 'GenAI Idea-to-Product Marathon, Çukurova GİK (Astra Team · DersimHazır)',
      tr: 'GenAI Fikirden Ürüne Maratonu, Çukurova GİK (Astra Takımı · DersimHazır)',
    },
    result: {
      en: '3rd Place Winner',
      tr: '3.’lük Ödülü',
    },
    highlight: true,
  },
  {
    date: { en: 'Nov 29, 2025', tr: '29 Kasım 2025' },
    title: {
      en: 'GDG Adana · DevFest Adana 2025',
      tr: 'GDG Adana · DevFest Adana 2025',
    },
    result: {
      en: 'Participant',
      tr: 'Katılımcı',
    },
    highlight: false,
  },
  {
    date: { en: 'Oct 2025', tr: 'Ekim 2025' },
    title: {
      en: 'Paribu University Code Prix · Gaziantep Stage (Astra Team)',
      tr: 'Paribu University Code Prix · Gaziantep Etabı (Astra Takımı)',
    },
    result: {
      en: 'Algorithmic problem solving & team competition experience',
      tr: 'Algoritma geliştirme ve takım çalışması deneyimi',
    },
    highlight: false,
  },
];
