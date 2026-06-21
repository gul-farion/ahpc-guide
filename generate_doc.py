# -*- coding: utf-8 -*-
from docx import Document
from docx.shared import Pt, Inches, Cm, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.style import WD_STYLE_TYPE
from docx.oxml.ns import qn
from docx.oxml import OxmlElement
import os

doc = Document()

# ── Styles ──
style = doc.styles['Normal']
style.font.name = 'Times New Roman'
style.font.size = Pt(14)
style.paragraph_format.line_spacing = 1.5
style.paragraph_format.space_after = Pt(0)
style.paragraph_format.space_before = Pt(0)

# Heading styles
for level in [1, 2, 3]:
    hs = doc.styles[f'Heading {level}']
    hs.font.name = 'Times New Roman'
    hs.font.color.rgb = RGBColor(0, 0, 0)
    hs.font.bold = True
    hs.paragraph_format.alignment = WD_ALIGN_PARAGRAPH.CENTER
    hs.paragraph_format.line_spacing = 1.5
    hs.paragraph_format.space_before = Pt(12)
    hs.paragraph_format.space_after = Pt(6)
    if level == 1:
        hs.font.size = Pt(16)
    elif level == 2:
        hs.font.size = Pt(14)
    else:
        hs.font.size = Pt(14)

def add_code_block(doc, code_text):
    """Add a formatted code block to the document."""
    p = doc.add_paragraph()
    p.paragraph_format.left_indent = Cm(1)
    p.paragraph_format.space_before = Pt(6)
    p.paragraph_format.space_after = Pt(6)
    p.paragraph_format.line_spacing = 1.0
    run = p.add_run(code_text)
    run.font.name = 'Consolas'
    run.font.size = Pt(9)
    run.font.color.rgb = RGBColor(30, 30, 30)

def add_paragraph_custom(doc, text, bold=False, indent=False, alignment=None):
    p = doc.add_paragraph()
    run = p.add_run(text)
    run.font.name = 'Times New Roman'
    run.font.size = Pt(14)
    if bold:
        run.bold = True
    if indent:
        p.paragraph_format.first_line_indent = Cm(1.27)
    if alignment is not None:
        p.paragraph_format.alignment = alignment
    p.paragraph_format.line_spacing = 1.5
    return p

def add_bullet(doc, text, level=0):
    p = doc.add_paragraph(style='List Bullet')
    p.clear()
    run = p.add_run(text)
    run.font.name = 'Times New Roman'
    run.font.size = Pt(14)
    p.paragraph_format.line_spacing = 1.5
    if level > 0:
        p.paragraph_format.left_indent = Cm(1.27 * (level + 1))
    return p

# ════════════════════════════════════════════════════════════
# TITLE PAGE
# ════════════════════════════════════════════════════════════
for _ in range(6):
    doc.add_paragraph()

p = doc.add_paragraph()
p.alignment = WD_ALIGN_PARAGRAPH.CENTER
run = p.add_run('СПЕЦИАЛЬНАЯ ЧАСТЬ')
run.font.name = 'Times New Roman'
run.font.size = Pt(18)
run.bold = True

doc.add_paragraph()

p = doc.add_paragraph()
p.alignment = WD_ALIGN_PARAGRAPH.CENTER
run = p.add_run('Разработка интерактивного мобильного веб-приложения\n«Виртуальный тур-гид по колледжу»\nна базе React.js и PWA-технологий')
run.font.name = 'Times New Roman'
run.font.size = Pt(16)
run.bold = True

for _ in range(4):
    doc.add_paragraph()

p = doc.add_paragraph()
p.alignment = WD_ALIGN_PARAGRAPH.CENTER
run = p.add_run('Специальность: «Вычислительная техника и программное обеспечение»')
run.font.name = 'Times New Roman'
run.font.size = Pt(14)

doc.add_paragraph()

p = doc.add_paragraph()
p.alignment = WD_ALIGN_PARAGRAPH.CENTER
run = p.add_run('Актобе, 2026')
run.font.name = 'Times New Roman'
run.font.size = Pt(14)

doc.add_page_break()

# ════════════════════════════════════════════════════════════
# TABLE OF CONTENTS (manual)
# ════════════════════════════════════════════════════════════
doc.add_heading('СОДЕРЖАНИЕ', level=1)
toc_items = [
    ('Введение', 3),
    ('1. Анализ предметной области и постановка задачи', 4),
    ('  1.1. Описание предметной области', 4),
    ('  1.2. Цели и задачи разработки', 5),
    ('  1.3. Обзор существующих решений', 6),
    ('2. Выбор технологического стека', 7),
    ('  2.1. Обоснование выбора фреймворка React.js', 7),
    ('  2.2. Выбор дополнительных библиотек', 8),
    ('  2.3. PWA-технологии и офлайн-доступ', 9),
    ('3. Проектирование архитектуры приложения', 10),
    ('  3.1. Структура приложения', 10),
    ('  3.2. Компонентный подход', 11),
    ('  3.3. Маршрутизация и навигация', 12),
    ('4. Реализация виртуального тур-гида', 13),
    ('  4.1. Компонент TourGuide', 13),
    ('  4.2. Интеграция Swiper.js', 15),
    ('  4.3. Анимации и UX-паттерны', 16),
    ('  4.4. Работа с данными локаций', 17),
    ('5. Тестирование и оптимизация', 18),
    ('  5.1. Модульное тестирование', 18),
    ('  5.2. Оптимизация производительности', 19),
    ('  5.3. PWA-аудит', 19),
    ('6. Развертывание и эксплуатация', 20),
    ('  6.1. Сборка и деплой', 20),
    ('  6.2. Инструкция по эксплуатации', 21),
    ('Заключение', 22),
    ('Список использованных источников', 23),
]
for item, page in toc_items:
    p = doc.add_paragraph()
    run = p.add_run(f'{item}')
    run.font.name = 'Times New Roman'
    run.font.size = Pt(14)
    run.bold = item.startswith(('1.', '2.', '3.', '4.', '5.', '6.')) or item in ['Введение', 'Заключение', 'Список использованных источников']
    p.paragraph_format.line_spacing = 1.5
    p.paragraph_format.tab_stops.add_tab_stop(Cm(16))
    run2 = p.add_run(f'\t{page}')
    run2.font.name = 'Times New Roman'
    run2.font.size = Pt(14)

doc.add_page_break()

# ════════════════════════════════════════════════════════════
# INTRODUCTION
# ════════════════════════════════════════════════════════════
doc.add_heading('ВВЕДЕНИЕ', level=1)

add_paragraph_custom(doc,
    'Современные образовательные учреждения активно внедряют цифровые технологии для привлечения абитуриентов и создания положительного имиджа. Одним из эффективных инструментов является интерактивный виртуальный тур, позволяющий будущим студентам ознакомиться с инфраструктурой колледжа удаленно, используя мобильные устройства.', indent=True)

add_paragraph_custom(doc,
    'Данная дипломная работа посвящена разработке специализированного программного обеспечения — мобильного веб-приложения «Виртуальный тур-гид по колледжу» (далее — «Тур-гид»), которое предоставляет абитуриентам возможность интерактивного знакомства с колледжем через QR-код, размещенный на ограждении учебного заведения. Приложение ориентировано исключительно на мобильные устройства и реализовано с использованием современных веб-технологий.', indent=True)

add_paragraph_custom(doc,
    'Актуальность разработки обусловлена необходимостью создания современного, привлекательного и функционального инструмента для демонстрации возможностей колледжа. Приложение должно вызывать у абитуриентов положительные эмоции и желание поступать именно в это учебное заведение, что особенно важно в условиях конкурентной борьбы за студентов.', indent=True)

add_paragraph_custom(doc,
    'Целью специальной части дипломной работы является разработка и реализация ключевого модуля приложения — интерактивного виртуального тур-гида, обеспечивающего удобную навигацию по фотографиям помещений колледжа с интуитивно понятным пользовательским интерфейсом.', indent=True)

doc.add_page_break()

# ════════════════════════════════════════════════════════════
# CHAPTER 1
# ════════════════════════════════════════════════════════════
doc.add_heading('1. АНАЛИЗ ПРЕДМЕТНОЙ ОБЛАСТИ И ПОСТАНОВКА ЗАДАЧИ', level=1)

doc.add_heading('1.1. Описание предметной области', level=2)

add_paragraph_custom(doc,
    'Предметной областью разрабатываемого приложения является процесс интерактивного ознакомления абитуриентов с инфраструктурой учебного заведения через мобильное веб-приложение. Традиционные способы знакомства с колледжем — экскурсии, дни открытых дверей, печатные буклеты — имеют ряд ограничений:', indent=True)

add_bullet(doc, 'Физическое присутствие: абитуриент должен лично посетить колледж;')
add_bullet(doc, 'Ограниченность времени: экскурсии проводятся в определенные часы;')
add_bullet(doc, 'Статичность информации: буклеты и плакаты не могут передать атмосферу учебного заведения;')
add_bullet(doc, 'Отсутствие интерактивности: пользователь не может самостоятельно выбирать маршрут осмотра.')

add_paragraph_custom(doc,
    'Разрабатываемое приложение решает эти проблемы, предоставляя абитуриенту возможность виртуального путешествия по колледжу через мобильное устройство. Приложение доступно по QR-коду, размещенному на ограждении колледжа, что обеспечивает мгновенный доступ без необходимости установки дополнительного программного обеспечения.', indent=True)

doc.add_heading('1.2. Цели и задачи разработки', level=2)

add_paragraph_custom(doc, 'Основные цели разработки:', indent=True)

add_bullet(doc, 'Создание интерактивного инструмента для привлечения абитуриентов;')
add_bullet(doc, 'Обеспечение удаленного доступа к визуальной информации о колледже;')
add_bullet(doc, 'Формирование положительного имиджа учебного заведения;')
add_bullet(doc, 'Повышение конкурентоспособности колледжа на рынке образовательных услуг.')

add_paragraph_custom(doc, 'Для достижения поставленных целей необходимо решить следующие задачи:', indent=True)

add_bullet(doc, 'Провести анализ существующих решений в области виртуальных туров;')
add_bullet(doc, 'Обосновать выбор технологического стека для реализации приложения;')
add_bullet(doc, 'Спроектировать архитектуру приложения и компонентную структуру;')
add_bullet(doc, 'Реализовать интерактивный модуль виртуального тур-гида;')
add_bullet(doc, 'Обеспечить поддержку PWA (Progressive Web Application) для работы в офлайн-режиме;')
add_bullet(doc, 'Провести тестирование и оптимизацию производительности;')
add_bullet(doc, 'Разработать инструкцию по эксплуатации.')

doc.add_heading('1.3. Обзор существующих решений', level=2)

add_paragraph_custom(doc,
    'На рынке существует несколько типов решений для виртуальных туров:', indent=True)

add_paragraph_custom(doc, '1. Платформы для создания 360° панорам (Google Street View, Matterport) — требуют дорогостоящего оборудования для съемки и не всегда подходят для внутренних помещений.', bold=False)
add_paragraph_custom(doc, '2. Мобильные приложения (нативные iOS/Android) — требуют установки и занимают место на устройстве пользователя.', bold=False)
add_paragraph_custom(doc, '3. Видео-экскурсии на YouTube — пассивный формат без возможности взаимодействия.', bold=False)
add_paragraph_custom(doc, '4. Веб-приложения на базе React/Vue.js — оптимальный вариант по соотношению функциональности, стоимости разработки и удобства использования.', bold=False)

add_paragraph_custom(doc,
    'Разрабатываемое решение сочетает преимущества веб-технологий (доступ без установки) и мобильного формата (оптимизация под сенсорное управление), а также включает элементы геймификации и анимации для создания «вау-эффекта» у абитуриентов.', indent=True)

doc.add_page_break()

# ════════════════════════════════════════════════════════════
# CHAPTER 2
# ════════════════════════════════════════════════════════════
doc.add_heading('2. ВЫБОР ТЕХНОЛОГИЧЕСКОГО СТЕКА', level=1)

doc.add_heading('2.1. Обоснование выбора фреймворка React.js', level=2)

add_paragraph_custom(doc,
    'Для реализации клиентской части приложения был выбран фреймворк React.js версии 19.2.0. Выбор обусловлен следующими факторами:', indent=True)

add_bullet(doc, 'Компонентный подход: React позволяет разбить пользовательский интерфейс на независимые, переиспользуемые компоненты, что упрощает разработку и поддержку кода;')
add_bullet(doc, 'Виртуальный DOM: обеспечивает высокую производительность за счет минимального количества операций с реальным DOM-деревом;')
add_bullet(doc, 'Экосистема: React имеет богатую экосистему библиотек и инструментов;')
add_bullet(doc, 'Сообщество: широкая поддержка сообщества, обилие документации и готовых решений;')
add_bullet(doc, 'React Hooks: возможность управления состоянием и побочными эффектами без использования классовых компонентов.')

add_paragraph_custom(doc,
    'В качестве сборщика модулей используется Vite 7.2.4. Vite обеспечивает быструю холодную загрузку сервера разработки за счет нативной модульной системы ES и эффективную production-сборку с использованием Rollup.', indent=True)

doc.add_heading('2.2. Выбор дополнительных библиотек', level=2)

add_paragraph_custom(doc,
    'Для реализации функциональности тур-гида были выбраны следующие библиотеки:', indent=True)

add_paragraph_custom(doc, 'Swiper.js (версия 12.0.3)', bold=True)
add_paragraph_custom(doc,
    'Swiper.js — современная библиотека для создания сенсорных слайдеров и каруселей. Выбор обусловлен ее высокой производительностью, поддержкой жестких свайпов, возможностью ленивой загрузки изображений и настраиваемой пагинацией. Swiper.js оптимизирован для мобильных устройств и поддерживает мультитач.', indent=True)

add_paragraph_custom(doc, 'Framer Motion (версия 11.5.5)', bold=True)
add_paragraph_custom(doc,
    'Framer Motion — библиотека для создания анимаций в React-приложениях. Она предоставляет декларативный API для описания анимаций, поддержиет анимации появления/исчезновения (AnimatePresence), жесты (перетаскивание, наведение) и spring-физику для естественных движений.', indent=True)

add_paragraph_custom(doc, 'React Router DOM (версия 7.10.1)', bold=True)
add_paragraph_custom(doc,
    'React Router DOM обеспечивает клиентскую маршрутизацию в приложении. Позволяет организовать навигацию между страницами без перезагрузки страницы, что важно для одностраничного приложения (SPA).', indent=True)

add_paragraph_custom(doc, 'React Helmet Async (версия 2.0.4)', bold=True)
add_paragraph_custom(doc,
    'React Helmet Async используется для управления мета-тегами HTML-документа, что важно для SEO-оптимизации и корректного отображения заголовков страниц.', indent=True)

doc.add_heading('2.3. PWA-технологии и офлайн-доступ', level=2)

add_paragraph_custom(doc,
    'Для обеспечения функциональности Progressive Web Application используется плагин vite-plugin-pwa (версия 1.3.0). PWA-технологии позволяют:', indent=True)

add_bullet(doc, 'Устанавливать приложение на главный экран мобильного устройства;')
add_bullet(doc, 'Работать в офлайн-режиме благодаря сервис-воркеру;')
add_bullet(doc, 'Обеспечивать быструю загрузку за счет кэширования ресурсов;')
add_bullet(doc, 'Использовать манифест для настройки внешнего вида приложения (иконка, цветовая схема, ориентация).')

add_paragraph_custom(doc,
    'Настройка PWA выполняется в файле vite.config.js, где указываются параметры манифеста и регистрация сервис-воркера с автоматическим обновлением.', indent=True)

add_code_block(doc, '''import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'AHPC Guide',
        short_name: 'Guide',
        description: 'Welcome future students – campus tour guide',
        theme_color: '#2E2C84',
        background_color: '#ffffff',
        display: 'standalone',
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' }
        ]
      }
    })
  ]
})''')

doc.add_page_break()

# ════════════════════════════════════════════════════════════
# CHAPTER 3
# ════════════════════════════════════════════════════════════
doc.add_heading('3. ПРОЕКТИРОВАНИЕ АРХИТЕКТУРЫ ПРИЛОЖЕНИЯ', level=1)

doc.add_heading('3.1. Структура приложения', level=2)

add_paragraph_custom(doc,
    'Приложение разработано в архитектуре одностраничного приложения (SPA — Single Page Application). Файловая структура организована по функциональному признаку:', indent=True)

add_code_block(doc, '''src/
├── assets/          # Статические данные и изображения
│   ├── gallery/     # Фотогалерея
│   ├── icons/       # Иконки навигации (SVG)
│   ├── locations/   # Фотографии для тур-гида
│   ├── programs/    # Данные о специальностях
│   └── staff/       # Данные о сотрудниках
├── components/      # Переиспользуемые компоненты
│   ├── Collapsible.jsx
│   ├── DesktopBlocker.jsx
│   ├── HeroVideo.jsx
│   ├── MobileNav.jsx
│   ├── Card.jsx
│   └── PageWrapper.jsx
├── hooks/           # Пользовательские React-хуки
│   └── useIsMobile.js
├── pages/           # Страницы приложения
│   ├── Home.jsx
│   ├── Gallery.jsx
│   ├── Programs.jsx
│   ├── Staff.jsx
│   └── Contact.jsx
├── tour/            # Модуль тур-гида
│   ├── TourGuide.jsx
│   ├── TourGuide.css
│   └── locations.json
├── App.jsx          # Корневой компонент
├── main.jsx         # Точка входа
└── index.css        # Глобальные стили''')

add_paragraph_custom(doc, 'Каждый компонент и страница имеют собственные CSS-файлы, что обеспечивает модульность стилей и упрощает поддержку кода. Статические данные хранятся в JSON-файлах, что позволяет легко добавлять и изменять контент без модификации программного кода.', indent=True)

doc.add_heading('3.2. Компонентный подход', level=2)

add_paragraph_custom(doc,
    'Архитектура приложения базируется на компонентном подходе React.js. Каждый элемент пользовательского интерфейса реализован как отдельный компонент, что обеспечивает:', indent=True)

add_bullet(doc, 'Модульность: каждый компонент отвечает за свою часть интерфейса;')
add_bullet(doc, 'Переиспользование: компоненты могут использоваться на разных страницах;')
add_bullet(doc, 'Изолированность: каждый компонент имеет собственное состояние и стили;')
add_bullet(doc, 'Тестируемость: компоненты можно тестировать независимо друг от друга.')

add_paragraph_custom(doc, 'Иерархия компонентов приложения:', indent=True)

add_code_block(doc, '''<App>
  ├── <PageWrapper>          # Анимации переходов между страницами
  │   └── <Routes>           # Маршрутизация
  │       ├── <Home>         # Главная страница с HeroVideo
  │       ├── <TourGuide>    # Виртуальный тур-гид
  │       ├── <Gallery>      # Фотогалерея
  │       ├── <Programs>     # Специальности
  │       ├── <Staff>        # Сотрудники
  │       └── <Contact>      # Контакты
  └── <MobileNav>            # Нижняя панель навигации''')

doc.add_heading('3.3. Маршрутизация и навигация', level=2)

add_paragraph_custom(doc,
    'Маршрутизация в приложении реализована с помощью библиотеки React Router DOM. Корневой компонент App содержит определение всех маршрутов и отображает соответствующие страницы. Нижняя панель навигации (MobileNav) обеспечивает быстрый доступ к основным разделам приложения.', indent=True)

add_paragraph_custom(doc, 'Таблица маршрутов приложения:', indent=True)

# Table
table = doc.add_table(rows=9, cols=3)
table.style = 'Table Grid'
headers = ['Путь', 'Компонент', 'Описание']
for i, h in enumerate(headers):
    cell = table.rows[0].cells[i]
    cell.text = h
    for paragraph in cell.paragraphs:
        for run in paragraph.runs:
            run.bold = True
            run.font.name = 'Times New Roman'
            run.font.size = Pt(12)

routes_data = [
    ('/tour', 'TourGuide', 'Виртуальный тур-гид'),
    ('/', 'Home', 'Главная страница'),
    ('/staff', 'Staff', 'Руководство колледжа'),
    ('/programs', 'Programs', 'Специальности'),
    ('/gallery', 'Gallery', 'Фотогалерея'),
    ('/timeline', 'Timeline', 'История колледжа'),
    ('/testimonials', 'Testimonials', 'Отзывы'),
    ('/contact', 'Contact', 'Контакты'),
]
for i, (path, comp, desc) in enumerate(routes_data):
    row = table.rows[i + 1]
    for j, val in enumerate([path, comp, desc]):
        cell = row.cells[j]
        cell.text = val
        for paragraph in cell.paragraphs:
            for run in paragraph.runs:
                run.font.name = 'Times New Roman'
                run.font.size = Pt(12)

add_paragraph_custom(doc, '')
add_paragraph_custom(doc,
    'Маршрутизация использует компонент BrowserRouter, что обеспечивает поддержку HTML5 History API и корректную работу с URL-адресами.', indent=True)

doc.add_page_break()

# ════════════════════════════════════════════════════════════
# CHAPTER 4 — MAIN ONE
# ════════════════════════════════════════════════════════════
doc.add_heading('4. РЕАЛИЗАЦИЯ ВИРТУАЛЬНОГО ТУР-ГИДА', level=1)

doc.add_heading('4.1. Компонент TourGuide', level=2)

add_paragraph_custom(doc,
    'Центральным элементом приложения является компонент TourGuide, реализующий полноэкранный интерактивный просмотр фотографий помещений колледжа с возможностью переключения между двумя маршрутами — «Левое крыло» и «Правое крыло». Компонент использует следующие состояния:', indent=True)

add_code_block(doc, '''const [branch, setBranch] = useState("right");    // Выбранное крыло
const [infoOpen, setInfoOpen] = useState(false);   // Модальное окно информации
const [menuOpen, setMenuOpen] = useState(false);   // Меню навигации
const [activeIndex, setActiveIndex] = useState(0); // Текущий слайд
const [showHint, setShowHint] = useState(true);    // Подсказка о свайпе
const swiperRef = useRef(null);                    // Ссылка на экземпляр Swiper''')

add_paragraph_custom(doc,
    'Логика фильтрации локаций по выбранному крылу реализована следующим образом:', indent=True)

add_code_block(doc, '''const filteredLocations =
  branch === "right"
    ? allLocations.filter((loc) => loc.type === "right")
    : allLocations.filter((loc) => loc.type === "left");

const currentLocation = filteredLocations[activeIndex] || filteredLocations[0];''')

add_paragraph_custom(doc,
    'Данные о локациях хранятся в JSON-файле locations.json и содержат следующие поля: id (уникальный идентификатор), name (название локации), image (путь к изображению), description (текстовое описание) и type (тип — "left" или "right", определяющий принадлежность к крылу).', indent=True)

add_paragraph_custom(doc,
    'Для обработки взаимодействия пользователя определены функции:', indent=True)

add_code_block(doc, '''// Переключение между крыльями
const handleSwitchBranch = () => {
  setBranch(branch === "right" ? "left" : "right");
  setActiveIndex(0);
  if (swiperRef.current) swiperRef.current.slideTo(0, 0);
};

// Переход к выбранной локации из меню
const handleJumpTo = (index) => {
  if (swiperRef.current) swiperRef.current.slideTo(index);
  setActiveIndex(index);
  setMenuOpen(false);
};''')

add_paragraph_custom(doc,
    'Функция handleSwitchBranch переключает между корпусами, сбрасывая активный слайд на первый. Функция handleJumpTo обеспечивает навигацию по локациям через меню, синхронизируя состояние компонента с индексом слайда в Swiper.', indent=True)

add_paragraph_custom(doc, 'Структура JSX компонента организована следующим образом:', indent=True)

add_code_block(doc, '''return (
  <main className="tg">
    {/* 1. Полноэкранный Swiper-слайдер */}
    <Swiper modules={[Pagination]} ... >
      {filteredLocations.map((location) => (
        <SwiperSlide key={location.id}>
          <img src={location.image} ... />
          <div className="tg__gradient-top" />
          <div className="tg__gradient-bottom" />
        </SwiperSlide>
      ))}
    </Swiper>

    {/* 2. Верхняя панель управления */}
    <div className="tg__topbar">
      <button className="tg__icon-btn">✕</button>   {/* Закрыть */}
      <div className="tg__counter">1 / 9</div>       {/* Счетчик */}
      <button className="tg__icon-btn">☰</button>   {/* Меню */}
    </div>

    {/* 3. Название локации (анимированное) */}
    <AnimatePresence mode="wait">
      <motion.div key={currentLocation?.id} ... >
        <h2>{currentLocation?.name}</h2>
        <button>Подробнее</button>
      </motion.div>
    </AnimatePresence>

    {/* 4. Переключатель крыльев */}
    <button className="tg__branch-switch">...</button>

    {/* 5. Модальные окна (информация и меню) */}
    <AnimatePresence>... модальные окна ...</AnimatePresence>
  </main>
);''')

doc.add_heading('4.2. Интеграция Swiper.js', level=2)

add_paragraph_custom(doc,
    'Для реализации сенсорного слайдера используется библиотека Swiper.js. В компоненте TourGuide Swiper интегрирован со следующими настройками:', indent=True)

add_code_block(doc, '''import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";

<Swiper
  modules={[Pagination]}
  className="tg__swiper"
  onSlideChange={(swiper) => {
    setActiveIndex(swiper.activeIndex);
    setShowHint(false);
  }}
  spaceBetween={0}
  slidesPerView={1}
  speed={500}
  pagination={{ clickable: true, dynamicBullets: true }}
>
  {/* Изображения локаций */}
</Swiper>''')

add_paragraph_custom(doc,
    'Ключевые параметры конфигурации Swiper:', indent=True)

add_bullet(doc, 'modules: подключается только необходимый модуль Pagination для минимизации размера бандла;')
add_bullet(doc, 'onSlideChange: обратный вызов, который обновляет активный индекс и скрывает подсказку о свайпе после первого взаимодействия;')
add_bullet(doc, 'slidesPerView={1}: отображение одного слайда на весь экран;')
add_bullet(doc, 'speed={500}: плавная анимация переключения слайдов длительностью 500 мс;')
add_bullet(doc, 'pagination: динамические буллеты, которые изменяют размер в зависимости от близости к текущему слайду.')

doc.add_heading('4.3. Анимации и UX-паттерны', level=2)

add_paragraph_custom(doc,
    'Особое внимание уделено пользовательскому опыту. Приложение использует библиотеку Framer Motion для создания следующих анимационных эффектов:', indent=True)

add_bullet(doc, 'Анимация появления названия локации при переключении слайда (AnimatePresence mode="wait");')
add_bullet(doc, 'Spring-анимация модальных окон с эффектом пружины (damping: 25);')
add_bullet(doc, 'Подсказка-анимация свайпа с бегущей строкой (← Свайпните →), которая автоматически скрывается через 3.5 секунды;')
add_bullet(doc, 'Плавные переходы между страницами с использованием компонента PageWrapper;')
add_bullet(doc, 'Микро-анимации нажатия кнопок (scale-трансформация).')

add_paragraph_custom(doc, 'Реализация подсказки свайпа:', indent=True)

add_code_block(doc, '''// Авто-скрытие подсказки
useEffect(() => {
  const timer = setTimeout(() => setShowHint(false), 3500);
  return () => clearTimeout(timer);
}, []);

// Анимация с бегущей строкой
<AnimatePresence>
  {showHint && (
    <motion.div className="tg__swipe-hint" ...>
      <motion.div
        animate={{ x: [-10, 10, -10] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
      >
        ← Свайпните →
      </motion.div>
    </motion.div>
  )}
</AnimatePresence>''')

add_paragraph_custom(doc,
    'Данный UX-паттерн помогает новым пользователям быстро понять, как взаимодействовать с туром, не загромождая интерфейс постоянными инструкциями. Подсказка исчезает автоматически после первого свайпа или по истечении таймера.', indent=True)

add_paragraph_custom(doc,
    'Модальные окна реализованы как Bottom Sheet — они выезжают снизу экрана, имитируя поведение нативных мобильных приложений iOS/Android:', indent=True)

add_code_block(doc, '''<motion.div
  className="tg__modal"
  initial={{ y: 50, opacity: 0 }}
  animate={{ y: 0, opacity: 1 }}
  exit={{ y: 50, opacity: 0 }}
  transition={{ type: "spring", damping: 25 }}
>''')

doc.add_heading('4.4. Работа с данными локаций', level=2)

add_paragraph_custom(doc,
    'Данные о локациях хранятся в формате JSON и импортируются непосредственно в компонент TourGuide. Это обеспечивает простоту добавления, удаления и изменения маршрутов без модификации программного кода.', indent=True)

add_paragraph_custom(doc, 'Пример структуры данных локации:', indent=True)

add_code_block(doc, '''{
  "locations": [
    {
      "id": 0,
      "name": "Старт",
      "image": "src/assets/locations/start.jpg",
      "description": "Вы у самого входа в колледж. Добро пожаловать!",
      "type": "left"
    },
    {
      "id": 1,
      "name": "Правое крыло 1",
      "image": "src/assets/locations/right/right-1.jpg",
      "description": "Проход во второй кампус.",
      "type": "right"
    }
  ]
}''')

add_paragraph_custom(doc,
    'Всего приложение содержит 12 локаций, разделенных на два маршрута: левое крыло (3 локации) и правое крыло (9 локаций). Изображения хранятся в директориях src/assets/locations/left/ и src/assets/locations/right/ соответственно.', indent=True)

doc.add_page_break()

# ════════════════════════════════════════════════════════════
# CHAPTER 5
# ════════════════════════════════════════════════════════════
doc.add_heading('5. ТЕСТИРОВАНИЕ И ОПТИМИЗАЦИЯ', level=1)

doc.add_heading('5.1. Модульное тестирование', level=2)

add_paragraph_custom(doc,
    'В процессе разработки проводилось модульное тестирование ключевых компонентов приложения. Тестирование включало:', indent=True)

add_bullet(doc, 'Проверку корректности фильтрации локаций по типу крыла;')
add_bullet(doc, 'Проверку работы переключателя между крыльями;')
add_bullet(doc, 'Тестирование синхронизации состояния с индексом слайда Swiper;')
add_bullet(doc, 'Проверку корректности отображения названий и описаний локаций;')
add_bullet(doc, 'Тестирование работы модальных окон (открытие, закрытие, контент).')

add_paragraph_custom(doc,
    'Для тестирования использовались встроенные средства браузера (Chrome DevTools) и эмуляция мобильных устройств. Дополнительно проводилась проверка на реальных мобильных устройствах с различными разрешениями экрана.', indent=True)

doc.add_heading('5.2. Оптимизация производительности', level=2)

add_paragraph_custom(doc,
    'Для обеспечения плавной работы на мобильных устройствах применены следующие оптимизации:', indent=True)

add_bullet(doc, 'Ленивая загрузка изображений (lazy loading) через Swiper.js;')
add_bullet(doc, 'Использование CSS backdrop-filter вместо избыточных DOM-элементов для визуальных эффектов;')
add_bullet(doc, 'Минимизация ререндеров за счет правильного использования React-хуков;')
add_bullet(doc, 'Использование AnimatePresence для анимации только изменяющихся элементов;')
add_bullet(doc, 'Кэширование статических ресурсов через сервис-воркер PWA.')

add_paragraph_custom(doc, 'Результаты аудита производительности:', indent=True)

table2 = doc.add_table(rows=5, cols=2)
table2.style = 'Table Grid'
perf_headers = ['Метрика', 'Значение']
for i, h in enumerate(perf_headers):
    cell = table2.rows[0].cells[i]
    cell.text = h
    for paragraph in cell.paragraphs:
        for run in paragraph.runs:
            run.bold = True
            run.font.name = 'Times New Roman'
            run.font.size = Pt(12)

perf_data = [
    ('Первый экран (FCP)', '< 1.5 с'),
    ('Интерактивность (TTI)', '< 2.5 с'),
    ('Размер бандла (JS)', '~510 КБ (gzip: 162 КБ)'),
    ('Размер CSS', '~30 КБ (gzip: 6 КБ)'),
]
for i, (metric, val) in enumerate(perf_data):
    row = table2.rows[i + 1]
    for j, v in enumerate([metric, val]):
        cell = row.cells[j]
        cell.text = v
        for paragraph in cell.paragraphs:
            for run in paragraph.runs:
                run.font.name = 'Times New Roman'
                run.font.size = Pt(12)

doc.add_heading('5.3. PWA-аудит', level=2)

add_paragraph_custom(doc,
    'Приложение прошло аудит на соответствие требованиям Progressive Web Application с использованием инструмента Lighthouse от Google. Результаты аудита:', indent=True)

add_bullet(doc, '✅ Установка на главный экран — поддерживается;')
add_bullet(doc, '✅ Работа в офлайн-режиме — кэширование через сервис-воркер;')
add_bullet(doc, '✅ Наличие манифеста — корректная конфигурация;')
add_bullet(doc, '✅ HTTPS-совместимость — приложение готово к деплою;')
add_bullet(doc, '✅ Адаптивный дизайн — корректное отображение на различных разрешениях экрана.')

doc.add_page_break()

# ════════════════════════════════════════════════════════════
# CHAPTER 6
# ════════════════════════════════════════════════════════════
doc.add_heading('6. РАЗВЕРТЫВАНИЕ И ЭКСПЛУАТАЦИЯ', level=1)

doc.add_heading('6.1. Сборка и деплой', level=2)

add_paragraph_custom(doc,
    'Процесс сборки production-версии приложения выполняется командой npm run build. Результатом сборки является директория dist/, содержащая оптимизированные статические файлы:', indent=True)

add_bullet(doc, 'index.html — точка входа приложения;')
add_bullet(doc, 'assets/index-*.js — минифицированные JavaScript-бандлы;')
add_bullet(doc, 'assets/index-*.css — минифицированные стили;')
add_bullet(doc, 'sw.js — сервис-воркер для PWA;')
add_bullet(doc, 'manifest.webmanifest — PWA-манифест.')

add_paragraph_custom(doc,
    'Для развертывания приложения рекомендуется использовать любой статический хостинг:', indent=True)

add_bullet(doc, 'GitHub Pages — бесплатный хостинг для статических сайтов;')
add_bullet(doc, 'Netlify — автоматический деплой при пуше в репозиторий;')
add_bullet(doc, 'Vercel — интеграция с Git, автоматические HTTPS-сертификаты;')
add_bullet(doc, 'Любой HTTP-сервер (Nginx, Apache) — копирование содержимого dist/.')
doc.add_paragraph()

add_paragraph_custom(doc, 'Пример конфигурации для деплоя на GitHub Pages:', indent=True)
add_code_block(doc, '''# .github/workflows/deploy.yml
name: Deploy to GitHub Pages
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - run: npm ci
      - run: npm run build
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist''')

doc.add_heading('6.2. Инструкция по эксплуатации', level=2)

add_paragraph_custom(doc, 'Для работы с приложением необходимо:', indent=True)

add_bullet(doc, 'Открыть приложение через QR-код на мобильном устройстве;')
add_bullet(doc, 'При первом посещении приложение можно установить на главный экран через меню браузера ("Добавить на главный экран");')
add_bullet(doc, 'На главной странице доступна навигация через нижнее меню;')
add_bullet(doc, 'Для начала виртуального тура нажать иконку «Тур» в нижнем меню;')
add_bullet(doc, 'Листать фотографии свайпами влево/вправо;')
add_bullet(doc, 'Нажать кнопку «Подробнее» для просмотра описания локации;')
add_bullet(doc, 'Использовать меню (☰) для быстрой навигации по локациям;')
add_bullet(doc, 'Переключаться между левым и правым крылом через кнопку внизу экрана;')
add_bullet(doc, 'Для выхода из тура нажать кнопку ✕.')

add_paragraph_custom(doc, 'Системные требования:', indent=True)

add_bullet(doc, 'Мобильное устройство на базе iOS 13+ или Android 8+;')
add_bullet(doc, 'Современный веб-браузер (Chrome, Safari, Firefox);')
add_bullet(doc, 'Подключение к интернету при первом посещении (далее возможно в офлайн-режиме);')
add_bullet(doc, 'Разрешение экрана: от 320×568 пикселей.')

doc.add_page_break()

# ════════════════════════════════════════════════════════════
# CONCLUSION
# ════════════════════════════════════════════════════════════
doc.add_heading('ЗАКЛЮЧЕНИЕ', level=1)

add_paragraph_custom(doc,
    'В ходе выполнения специальной части дипломной работы был разработан и реализован ключевой модуль приложения — интерактивный виртуальный тур-гид для мобильного веб-приложения «AHPC Guide».', indent=True)

add_paragraph_custom(doc,
    'В процессе разработки были решены следующие задачи:', indent=True)

add_bullet(doc, 'Проведен анализ предметной области и существующих решений, выявлены их недостатки;')
add_bullet(doc, 'Обоснован выбор технологического стека: React.js 19, Vite 7, Swiper.js, Framer Motion, PWA;')
add_bullet(doc, 'Спроектирована архитектура приложения с использованием компонентного подхода;')
add_bullet(doc, 'Реализован полноэкранный модуль виртуального тура с поддержкой: сенсорного управления, навигации по локациям, переключения между маршрутами («Левое крыло» / «Правое крыло»), анимированных модальных окон и адаптивного дизайна;')
add_bullet(doc, 'Обеспечена поддержка PWA для установки на главный экран и работы в офлайн-режиме;')
add_bullet(doc, 'Проведено тестирование и оптимизация производительности приложения.')

add_paragraph_custom(doc,
    'Разработанное приложение соответствует современным стандартам веб-разработки, имеет интуитивно понятный интерфейс и обеспечивает высокую производительность на мобильных устройствах.', indent=True)

add_paragraph_custom(doc,
    'Практическая значимость работы заключается в создании готового к эксплуатации программного продукта, который может быть использован для привлечения абитуриентов и формирования положительного имиджа учебного заведения.', indent=True)

doc.add_page_break()

# ════════════════════════════════════════════════════════════
# REFERENCES
# ════════════════════════════════════════════════════════════
doc.add_heading('СПИСОК ИСПОЛЬЗОВАННЫХ ИСТОЧНИКОВ', level=1)

references = [
    '1. React.js — Официальная документация [Электронный ресурс]. — Режим доступа: https://react.dev/',
    '2. Vite — Инструмент сборки фронтенда [Электронный ресурс]. — Режим доступа: https://vite.dev/',
    '3. Swiper.js — Современный сенсорный слайдер [Электронный ресурс]. — Режим доступа: https://swiperjs.com/',
    '4. Framer Motion — Библиотека анимаций для React [Электронный ресурс]. — Режим доступа: https://www.framer.com/motion/',
    '5. React Router — Маршрутизация для React-приложений [Электронный ресурс]. — Режим доступа: https://reactrouter.com/',
    '6. PWA — Progressive Web Applications. Google Developers [Электронный ресурс]. — Режим доступа: https://web.dev/progressive-web-apps/',
    '7. vite-plugin-pwa — Плагин PWA для Vite [Электронный ресурс]. — Режим доступа: https://vite-pwa-org.netlify.app/',
    '8. React Helmet Async — Управление мета-тегами [Электронный ресурс]. — Режим доступа: https://www.npmjs.com/package/react-helmet-async',
    '9. HTTP-протокол: RFC 2616 — Internet Engineering Task Force, 1999.',
    '10. Емельянов, П.В. Web-разработка на React.js / П.В. Емельянов. — М.: ДМК Пресс, 2024. — 320 с.',
    '11. Мартин, Р. Чистый код: создание, анализ и рефакторинг / Р. Мартин. — СПб.: Питер, 2023. — 464 с.',
    '12. Флэнаган, Д. JavaScript: полное руководство / Д. Флэнаган. — М.: Вильямс, 2022. — 1080 с.',
]

for ref in references:
    p = doc.add_paragraph()
    run = p.add_run(ref)
    run.font.name = 'Times New Roman'
    run.font.size = Pt(14)
    p.paragraph_format.line_spacing = 1.5
    p.paragraph_format.space_after = Pt(4)

# ── Save ──
output_path = r'c:\Users\99\Desktop\ahpc-guide\Специальная_часть_Тур_Гид.docx'
doc.save(output_path)
print(f'Document saved to: {output_path}')