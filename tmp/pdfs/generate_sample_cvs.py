from pathlib import Path
from shutil import copy2

from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen.canvas import Canvas


ROOT = Path(__file__).resolve().parents[2]
OUTPUT_DIR = ROOT / "output" / "pdf"
PUBLIC_DIR = ROOT / "public" / "cv"

FONT_REGULAR = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
FONT_BOLD = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"

INK = HexColor("#111215")
PAPER = HexColor("#F4F3F1")
MUTED = HexColor("#66686D")
LINE = HexColor("#D7D6D2")
LIGHT = HexColor("#B9BABD")
WHITE = HexColor("#FFFFFF")

PAGE_WIDTH, PAGE_HEIGHT = A4
SIDEBAR_WIDTH = 176
MAIN_X = 210
MAIN_WIDTH = PAGE_WIDTH - MAIN_X - 42


DATA = {
    "en": {
        "filename": "oleg-slepov-cv-en.pdf",
        "name": "Oleg Slepov",
        "role": "Senior Software Engineer",
        "badge": "SAMPLE CV / DEMO CONTENT",
        "summary_title": "PROFILE",
        "summary": (
            "I turn complex ideas into simple, fast, and thoughtfully crafted "
            "digital products, combining product thinking, interface design, "
            "and reliable engineering."
        ),
        "portfolio_title": "SELECTED PORTFOLIO",
        "projects": [
            {
                "title": "Shopify Theme",
                "meta": "2025-2026 / Frontend engineering",
                "body": (
                    "A responsive theme system with reusable sections and "
                    "Bricks and Tiles storefront presets."
                ),
            },
            {
                "title": "Vision VPN",
                "meta": "2025 / Product design and full-stack",
                "body": (
                    "A subscription experience for choosing, purchasing, and "
                    "managing secure VPN access."
                ),
            },
            {
                "title": "Range Rover HMI",
                "meta": "2018 / Frontend development",
                "body": (
                    "A production lower-screen application installed in Range "
                    "Rover Velar vehicles for climate, seat, and comfort controls."
                ),
            },
        ],
        "approach_title": "WORKING PRINCIPLES",
        "approach": [
            "Understand the problem before choosing the solution.",
            "Build clear, maintainable systems with modern tools.",
            "Measure, refine, and scale what proves useful.",
        ],
        "sidebar": [
            ("EXPERIENCE", ["12+ years", "Product-minded", "Engineering-driven"]),
            (
                "CORE STACK",
                [
                    "TypeScript / JavaScript",
                    "React / Next.js / Vue",
                    "Node.js / PostgreSQL",
                    "Docker / Git / Playwright",
                    "Figma / accessible UI",
                ],
            ),
            ("CONTACT", ["Omitted in demo CV", "Replace before publishing"]),
        ],
        "notice": (
            "This sample CV is generated for the portfolio demo. It is not a "
            "verified employment record and intentionally omits personal contacts."
        ),
        "footer": "SAMPLE DOCUMENT  /  PORTFOLIO DEMO  /  1 OF 1",
    },
    "ru": {
        "filename": "oleg-slepov-cv-ru.pdf",
        "public_filename": "oleg-slepov-resume-ru.pdf",
        "name": "Олег Слепов",
        "role": "Старший инженер-программист",
        "badge": "ОБРАЗЕЦ CV / ДЕМО-КОНТЕНТ",
        "summary_title": "ПРОФИЛЬ",
        "summary": (
            "Превращаю сложные идеи в простые, быстрые и продуманные цифровые "
            "продукты, объединяя продуктовое мышление, дизайн интерфейсов и "
            "надёжную инженерную основу."
        ),
        "portfolio_title": "ИЗБРАННЫЕ ПРОЕКТЫ",
        "projects": [
            {
                "title": "Shopify Theme",
                "meta": "2025-2026 / Frontend-разработка",
                "body": (
                    "Адаптивная система темы с переиспользуемыми секциями и "
                    "пресетами витрин Bricks и Tiles."
                ),
            },
            {
                "title": "Vision VPN",
                "meta": "2025 / Продуктовый дизайн и full-stack",
                "body": (
                    "Сервис для выбора, покупки и управления безопасным "
                    "VPN-доступом по подписке."
                ),
            },
            {
                "title": "Range Rover HMI",
                "meta": "2018 / Фронтенд-разработка",
                "body": (
                    "Серийное приложение нижнего экрана для климата, сидений и "
                    "настроек комфорта в автомобилях Range Rover Velar."
                ),
            },
        ],
        "approach_title": "ПРИНЦИПЫ РАБОТЫ",
        "approach": [
            "Сначала понять задачу, затем выбирать решение.",
            "Создавать ясные и поддерживаемые системы.",
            "Измерять, улучшать и масштабировать полезное.",
        ],
        "sidebar": [
            ("ОПЫТ", ["12+ лет", "Продуктовое мышление", "Инженерный подход"]),
            (
                "СТЕК",
                [
                    "TypeScript / JavaScript",
                    "React / Next.js / Vue",
                    "Node.js / PostgreSQL",
                    "Docker / Git / Playwright",
                    "Figma / доступные UI",
                ],
            ),
            ("КОНТАКТЫ", ["Не указаны в демо-CV", "Заменить перед публикацией"]),
        ],
        "notice": (
            "Это демонстрационное CV создано для портфолио. Оно не является "
            "подтверждённой историей работы и намеренно не содержит личных контактов."
        ),
        "footer": "ДЕМОНСТРАЦИОННЫЙ ДОКУМЕНТ  /  ПОРТФОЛИО  /  1 ИЗ 1",
    },
}


def register_fonts() -> None:
    pdfmetrics.registerFont(TTFont("CVSans", FONT_REGULAR))
    pdfmetrics.registerFont(TTFont("CVSans-Bold", FONT_BOLD))


def wrap_text(text: str, font_name: str, font_size: float, max_width: float):
    words = text.split()
    lines: list[str] = []
    current = ""
    for word in words:
        candidate = f"{current} {word}".strip()
        if pdfmetrics.stringWidth(candidate, font_name, font_size) <= max_width:
            current = candidate
        else:
            if current:
                lines.append(current)
            current = word
    if current:
        lines.append(current)
    return lines


def draw_wrapped(
    canvas: Canvas,
    text: str,
    x: float,
    y: float,
    max_width: float,
    *,
    font_name: str = "CVSans",
    font_size: float = 9.5,
    leading: float = 14,
    color=MUTED,
) -> float:
    canvas.setFillColor(color)
    canvas.setFont(font_name, font_size)
    for line in wrap_text(text, font_name, font_size, max_width):
        canvas.drawString(x, y, line)
        y -= leading
    return y


def draw_section_label(canvas: Canvas, label: str, y: float) -> float:
    canvas.setFillColor(INK)
    canvas.setFont("CVSans-Bold", 8)
    canvas.drawString(MAIN_X, y, label)
    canvas.setStrokeColor(LINE)
    canvas.setLineWidth(0.7)
    canvas.line(MAIN_X + 118, y + 2, MAIN_X + MAIN_WIDTH, y + 2)
    return y - 24


def draw_sidebar(canvas: Canvas, sections) -> None:
    canvas.setFillColor(INK)
    canvas.rect(0, 0, SIDEBAR_WIDTH, PAGE_HEIGHT, stroke=0, fill=1)

    canvas.setFillColor(WHITE)
    canvas.setFont("CVSans-Bold", 22)
    canvas.drawString(38, PAGE_HEIGHT - 64, "OS")
    canvas.setStrokeColor(LIGHT)
    canvas.setLineWidth(1)
    canvas.rect(34, PAGE_HEIGHT - 78, 54, 54, stroke=1, fill=0)

    y = PAGE_HEIGHT - 150
    for heading, items in sections:
        canvas.setFillColor(LIGHT)
        canvas.setFont("CVSans-Bold", 7.5)
        canvas.drawString(34, y, heading)
        y -= 21
        for item in items:
            canvas.setFillColor(WHITE)
            canvas.circle(36.5, y + 3, 1.5, stroke=0, fill=1)
            y = draw_wrapped(
                canvas,
                item,
                46,
                y,
                105,
                font_size=8.3,
                leading=12,
                color=WHITE,
            )
            y -= 7
        y -= 18

    canvas.setStrokeColor(HexColor("#3A3B3F"))
    canvas.line(34, 62, 142, 62)
    canvas.setFillColor(LIGHT)
    canvas.setFont("CVSans", 6.8)
    canvas.drawString(34, 45, "PORTFOLIO / SAMPLE CV")


def create_cv(locale: str, content: dict) -> Path:
    output_path = OUTPUT_DIR / content["filename"]
    canvas = Canvas(str(output_path), pagesize=A4, pageCompression=1)
    canvas.setTitle(content["name"])
    canvas.setAuthor("Portfolio demo")
    canvas.setSubject("Sample CV - demo content")

    canvas.setFillColor(PAPER)
    canvas.rect(0, 0, PAGE_WIDTH, PAGE_HEIGHT, stroke=0, fill=1)
    draw_sidebar(canvas, content["sidebar"])

    canvas.setFillColor(INK)
    canvas.setFont("CVSans-Bold", 28)
    canvas.drawString(MAIN_X, PAGE_HEIGHT - 66, content["name"])
    canvas.setFont("CVSans", 11)
    canvas.setFillColor(MUTED)
    canvas.drawString(MAIN_X, PAGE_HEIGHT - 88, content["role"])

    badge_width = pdfmetrics.stringWidth(content["badge"], "CVSans-Bold", 6.6) + 20
    canvas.setFillColor(INK)
    canvas.roundRect(
        PAGE_WIDTH - badge_width - 42,
        PAGE_HEIGHT - 114,
        badge_width,
        20,
        10,
        stroke=0,
        fill=1,
    )
    canvas.setFillColor(WHITE)
    canvas.setFont("CVSans-Bold", 6.6)
    canvas.drawCentredString(
        PAGE_WIDTH - badge_width / 2 - 42,
        PAGE_HEIGHT - 107,
        content["badge"],
    )

    y = PAGE_HEIGHT - 150
    y = draw_section_label(canvas, content["summary_title"], y)
    y = draw_wrapped(
        canvas,
        content["summary"],
        MAIN_X,
        y,
        MAIN_WIDTH,
        font_size=10.4,
        leading=16,
        color=INK,
    )
    y -= 23

    y = draw_section_label(canvas, content["portfolio_title"], y)
    for project in content["projects"]:
        canvas.setFillColor(INK)
        canvas.setFont("CVSans-Bold", 11)
        canvas.drawString(MAIN_X, y, project["title"])
        canvas.setFillColor(MUTED)
        canvas.setFont("CVSans-Bold", 7.2)
        canvas.drawRightString(MAIN_X + MAIN_WIDTH, y, project["meta"])
        y -= 17
        y = draw_wrapped(
            canvas,
            project["body"],
            MAIN_X,
            y,
            MAIN_WIDTH,
            font_size=9,
            leading=13,
        )
        y -= 17

    y = draw_section_label(canvas, content["approach_title"], y)
    for item in content["approach"]:
        canvas.setFillColor(INK)
        canvas.circle(MAIN_X + 3, y + 3, 2, stroke=0, fill=1)
        y = draw_wrapped(
            canvas,
            item,
            MAIN_X + 16,
            y,
            MAIN_WIDTH - 16,
            font_size=8.8,
            leading=13,
            color=INK,
        )
        y -= 7

    notice_y = 83
    canvas.setFillColor(HexColor("#E6E4DF"))
    canvas.roundRect(MAIN_X, notice_y, MAIN_WIDTH, 54, 7, stroke=0, fill=1)
    draw_wrapped(
        canvas,
        content["notice"],
        MAIN_X + 14,
        notice_y + 36,
        MAIN_WIDTH - 28,
        font_size=7.4,
        leading=11,
        color=MUTED,
    )

    canvas.setFillColor(MUTED)
    canvas.setFont("CVSans-Bold", 6.2)
    canvas.drawString(MAIN_X, 44, content["footer"])
    canvas.save()
    return output_path


def main() -> None:
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    PUBLIC_DIR.mkdir(parents=True, exist_ok=True)
    register_fonts()
    for locale, content in DATA.items():
        output_path = create_cv(locale, content)
        public_filename = content.get("public_filename", output_path.name)
        copy2(output_path, PUBLIC_DIR / public_filename)
        print(output_path)


if __name__ == "__main__":
    main()
