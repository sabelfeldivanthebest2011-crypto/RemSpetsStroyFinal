import { Service, ProcessStep, Advantage, DocumentLicense, SoutGroup } from "./types";

export const servicesData: Service[] = [
  {
    id: "srv-1",
    num: "01",
    icon: "plumbing",
    title: "Прокладка и ремонт инженерных коммуникаций",
    description: "Строительство наружных сетей теплоснабжения, водоснабжения и водоотведения промышленного масштаба с использованием сертифицированных металлических и композитных трубопроводов.",
  },
  {
    id: "srv-2",
    num: "02",
    icon: "water_drop",
    title: "Промывка трубопроводов",
    description: "Профессиональная гидродинамическая и химическая промывка магистральных линий и отопительных систем до проектных пропускных показателей.",
  },
  {
    id: "srv-3",
    num: "03",
    icon: "park",
    title: "Благоустройство территорий",
    description: "Проектирование и устройство асфальтобетонного покрытия, мощение брусчаткой высокой прочности, зонирование пешеходных подходов и комплексное озеленение.",
  },
  {
    id: "srv-4",
    num: "04",
    icon: "foundation",
    title: "Общестроительные работы",
    description: "Возведение фундаментов, монтаж несущих железобетонных и стальных конструкций, устройство ограждающих перекрытий и полный цикл СМР.",
  },
  {
    id: "srv-5",
    num: "05",
    icon: "hvac",
    title: "Монтаж систем вентиляции и кондиционирования",
    description: "Инсталляция приточно-вытяжных вентиляционных установок, воздуховодов больших диаметров и комплексных климатических станций.",
  },
  {
    id: "srv-6",
    num: "06",
    icon: "security",
    title: "Монтаж систем контроля доступа",
    description: "Интеграция систем СКУД, периметральной охраны, видеонаблюдения ультравысокого разрешения и автоматических шлагбаумов на КПП.",
  },
  {
    id: "srv-7",
    num: "07",
    icon: "electric_bolt",
    title: "Электро- и механомонтажные работы",
    description: "Прокладка кабельных трасс, монтаж щитового оборудования СУ/КУ, ошиновка и полное подключение промышленного оборудования.",
  },
  {
    id: "srv-8",
    num: "08",
    icon: "settings_applications",
    title: "Ремонт насосов, электродвигателей, арматуры",
    description: "Диагностические замеры, восстановление посадочных мест, замена рабочих колес, подшипников и уплотнений, калибровка арматурных приводов.",
  },
];

export const processStepsData: ProcessStep[] = [
  {
    id: "step-1",
    num: "01",
    title: "Заявка",
    desc: "Вы оставляете заявку на сайте или связываетесь по прямому телефону.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuB9UirPZwALNhUVMHOGm4McF9_fCXdaej5xwSkXzirIipUALJ8nhX24znJZarxDfjlR2nWBR9ENOqmvKap8iWrk5xLJPD66muUAd8mBnhS97LH_Av76OAGXpHLf34ifzB80XgUx6TkEBENp6ZVvxJEkcMG8RuxkjnqTjV7sk3WqLL5L9jC0_3Ob8BeWKpsxZk2dHWLe0mS_DALxsDO725GcGBPRpVTpl0HSbAUY-5_O0mssFPn56xdHuPy1cmIuzqRIwuCVkOWEfI5C",
  },
  {
    id: "step-2",
    num: "02",
    title: "Консультация",
    desc: "Наши инженеры выезжают на замеры и обсуждают тонкости будущего проекта.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDsSlE9s-xcrqfVct03dXCMXTBbflPRW6kjtzUf97_JwZsv1KC82sutg_T813rmIV-O32TIGDfJ0xfWDAHq3A7N73kF8svMadOaWJucCwMZuf1heONIsC7bTHGiFzLDPZfJMrWp_6bsm-PGelf-Wm6SGvIwyQ_X3mF23H-c6IPUxMbk9Ao9G7cp0dicXA9TSG9FKpH1s3_TlYZR9nSBeFZHAC0ADQneTwp_XDAyr7YiWOP5D9qx_m1nVZNqovpfAprGpxlPpyXo4BFZ",
  },
  {
    id: "step-3",
    num: "03",
    title: "Смета",
    desc: "Составляем прозрачную смету с фиксацией цен материалов и трудозатрат.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAAX9KRIPj0M1P232HAEx7D80kaVz24Rxfz0Hwtcjd7vkmNj1Tyn4lX1yFS4szPHnjqEIhyQkc1gNJi34T8zW4KHetqYF1y6CWMPUp_8Kda4UYBI8X_YXalTIn-Okxm365JTI4SfXl2h-YR2JlnVxj68aFG9ZAcWf294e7qUJwKMYVmp3cZDxIxceSJiq4hiovVvBYr0WmYtvcrYasgaRCIRRRvfi0pvXSmHN7DNygEK16A96iag3OTEe5-Obr5RbwSFpEpPixtuxkS",
  },
  {
    id: "step-4",
    num: "04",
    title: "Договор",
    desc: "Подписываем контракт с прописанными сроками, ГОСТами и гарантиями.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCb16wPhNwe-o1ViV9N1TV9-H-V3iHbU43qcMC9FKwmRjUfOAYoreXPk-pAO0NIbmg5UCwwY3lPqeNzUOmHVfFP1_ie71aMhgv49oyVimQ6ruf6cNiyIo1IZ4D_vJ6ntga5ONcV7gHmfJbqmhpLeHbwjmzO3fCT3OqkwvM4oM1zmoo3Is4ajvbjvuODafs6lvnhdo7gc8_P2OeVwQx7Omz4fktzrOgrdwqOlDa73Z0Ceju7mkuKJFneVmlVpO2iTfv-Nr_d3WOQiC0M",
  },
  {
    id: "step-5",
    num: "05",
    title: "Работы",
    desc: "Собственные бригады выполняют технический монтаж под авторским надзором.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAauB1Pqed4uSAPgxJgn4CzK82lmOHvoVnXt3dYj8SqNC9esKWB3oEmEUIBQiK58REkAoIav-WBxSPzjVDYdGODve2mB5AoDcu1eE9qw6vVRs-TjS8w0whOFRJ_splsoPYeEfV5zQNzFFt7E8MuPU2vpMgOYogN99gMcBWaPABkbNVYWiX7aQmVFx6Y1sRn3oOeSit9_jE1Z97QNP9yA7SNeimqLcLoMGYZCyn4dvtkHYk5suK7Qh97tEinXEP_BPlesQBXUxSNrJw8",
  },
  {
    id: "step-6",
    num: "06",
    title: "Сдача",
    desc: "Испытательные проливы, подписание актов СМР и передача документации.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuD1NgjB69w7kcoIm_hOG6ETvYsSNMmKrhDjvsDRn02TYkOVzhE_pEvPf60DaId_H1pFJrZDHKvd3PdV3n2yZor3Zmhh202nhR6laPCoiv0S88HVFOCBvzafRL1KyuoRCwNcIMS3AaICZoSLzuydMMZAGfdU6N-pAG0-eu7KFyhs6LIA64EGUQDBrggwqNBz3YLVFn7qqAl6AqMId5lLjnB43-nT2OxR1RLcwLCYenpzXGIapxyu_Jwx-ofO71nmy7zmxwW3hc1ngZIh",
  },
];

export const advantagesData: Advantage[] = [
  { id: "adv-1", icon: "account_tree", title: "Комплексный подход", desc: "Решение задач от стадии архитектурной проработки до ввода в практическую эксплуатацию." },
  { id: "adv-2", icon: "handshake", title: "Выгодные условия", desc: "Гибкая структура оплаты, подробная калькуляция смет и индивидуальные графики финансирования." },
  { id: "adv-3", icon: "engineering", title: "Ведущие эксперты", desc: "Штат опытных строительных прорабов и дипломированных инженеров-проектировщиков." },
  { id: "adv-4", icon: "verified_user", title: "Гарантия на СМР", desc: "Официальный многоуровневый системный контроль качества и соблюдения СНиП, ГОСТ." },
  { id: "adv-5", icon: "precision_manufacturing", title: "Технологический парк", desc: "Собственный комплекс производительной спецтехники, кранов и мобильного оборудования." },
  { id: "adv-6", icon: "gavel", title: "Юридические гарантии", desc: "Проведение работ со строгим следованием положениям подписанного контракта." },
  { id: "adv-7", icon: "apartment", title: "Проверенное доверие", desc: "Офисы, базы и отличная историческая репутация среди десятков крупных заводов и регионов." },
  { id: "adv-8", icon: "support_agent", title: "Бесплатный расчет сметы", desc: "Наш сметчик выедет к вам для экспертной оценки сложности и составления расчетов." },
];

export const documentsData: DocumentLicense[] = [
  { id: "doc-1", icon: "description", title: "Свидетельство СРО", desc: "Рег. номер 478 от 26.07.2023. Допуск к работам по строительству, реконструкции и капитальному ремонту." },
  { id: "doc-2", icon: "local_fire_department", title: "Лицензия МЧС РФ", desc: "№ 6-Б/00301. Деятельность по монтажу, техническому обслуживанию и ремонту средств обеспечения пожарной безопасности зданий и сооружений." },
  { id: "doc-3", icon: "construction", title: "Свидетельство НАКС (КО, ГО, СК)", desc: "№ АЦСТ-90-01412. Аттестация технологии сварки котельного и газового оборудования, а также металлических трубопроводов." },
  { id: "doc-4", icon: "engineering", title: "Свидетельство НАКС (СК)", desc: "№ АЦСТ-90-01667. Аттестация технологии сварки металлических строительных конструкций." },
  { id: "doc-5", icon: "storage", title: "Свидетельство НАКС (НГДО)", desc: "№ АЦСТ-90-01427. Нефтегазодобывающее оборудование: сварка резервуаров для нефти, нефтепродуктов и газгольдеров." },
  { id: "doc-6", icon: "settings_input_component", title: "Свидетельство НАКС (НГДО — объекты технологических трасс)", desc: "№ АЦСТ-90-01428. Сварка технологических трубопроводов в пределах УКПГ, КС, НПС и сопутствующего оборудования." },
];

export const partnersData: string[] = [
  "АО «Регионстрой»",
  "Минстрой Кузбасса",
  "УГ адм. г. Новокузнецка",
  "ГУ МВД по КО",
  "АО \"ЕВРАЗ ЗСМК\"",
  "АО «РУСАЛ Новокузнецк»",
  "АО \"Органика\"",
  "ООО «УК «Колмар»"
];

export const soutData: SoutGroup[] = [
  {
    year: 2024,
    documents: [
      { title: "Сводная ведомость результатов СОУТ", file: "/sout/sout-2024-summary.pdf" }
    ]
  },
  {
    year: 2023,
    documents: [
      { title: "Сводная ведомость результатов СОУТ", file: "/sout/sout-2023-summary.pdf" },
      { title: "Перечень рекомендуемых мероприятий СОУТ", file: "/sout/sout-2023-measures.pdf" }
    ]
  },
  {
    year: 2022,
    documents: [
      { title: "Сводная ведомость результатов СОУТ", file: "/sout/sout-2022-summary.pdf" },
      { title: "Перечень рекомендуемых мероприятий СОУТ", file: "/sout/sout-2022-measures.pdf" }
    ]
  },
  {
    year: 2021,
    documents: [
      { title: "Сводная ведомость результатов СОУТ", file: "/sout/sout-2021-summary.pdf" },
      { title: "Перечень рекомендуемых мероприятий СОУТ", file: "/sout/sout-2021-measures.pdf" }
    ]
  },
  {
    year: 2019,
    documents: [
      { title: "Сводная ведомость результатов СОУТ", file: "/sout/sout-2019-summary.pdf" },
      { title: "Перечень рекомендуемых мероприятий СОУТ", file: "/sout/sout-2019-measures.pdf" }
    ]
  },
  {
    year: 2015,
    documents: [
      { title: "Сводная ведомость результатов СОУТ", file: "/sout/sout-2015-summary.pdf" },
      { title: "Перечень рекомендуемых мероприятий СОУТ", file: "/sout/sout-2015-measures.pdf" }
    ]
  }
];

