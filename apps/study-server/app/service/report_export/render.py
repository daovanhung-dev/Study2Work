"""Sinh nội dung CSV, XLSX và PDF từ cùng Report API #102."""

from __future__ import annotations

import csv
from collections.abc import Mapping, Sequence
from datetime import date, datetime
from decimal import Decimal
from io import BytesIO, StringIO
from pathlib import Path
from typing import Any, Literal

import xlsxwriter
from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4, landscape
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle

from app.modules.admin.api_102_admin_reports_community_impact.models import (
    AdminCommunityImpactReport,
)

ExportFormat = Literal["CSV", "XLSX", "PDF"]
_FONT_PATH = Path(__file__).parent / "assets" / "DejaVuSans.ttf"
_FONT_NAME = "StudyDejaVuSans"


def render_community_impact_export(
    report: AdminCommunityImpactReport,
    *,
    export_format: ExportFormat,
) -> tuple[bytes, str]:
    """Xuất cùng report thành bytes và MIME type đúng format được yêu cầu."""

    if export_format == "CSV":
        return _render_csv(report), "text/csv; charset=utf-8"
    if export_format == "XLSX":
        return (
            _render_xlsx(report),
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        )
    return _render_pdf(report), "application/pdf"


def _render_csv(report: AdminCommunityImpactReport) -> bytes:
    """Tạo CSV UTF-8 có BOM, thông tin kỳ và các metric đã lọc."""

    output = StringIO(newline="")
    writer = csv.writer(output)
    writer.writerow(["from", report.period.from_date.isoformat()])
    writer.writerow(["to", report.period.to_date.isoformat()])
    writer.writerow(["key", "label", "value"])
    for metric in report.metrics:
        writer.writerow([metric.key, metric.label, metric.value])
    return ("\ufeff" + output.getvalue()).encode("utf-8")


def render_admin_directory_csv(
    resource: Literal["users", "courses"],
    rows: Sequence[Mapping[str, Any]],
) -> tuple[bytes, str]:
    """Render an allowlisted users or courses CSV and neutralize spreadsheet formulas."""

    if resource == "users":
        columns = ("id", "full_name", "email", "phone", "role", "status", "created_at")
        labels = ("id", "full_name", "email", "phone", "role", "status", "created_at")
    elif resource == "courses":
        columns = (
            "id",
            "title",
            "mentor_name",
            "price",
            "status",
            "category_name",
            "created_at",
        )
        labels = columns
    else:
        raise ValueError("Unsupported directory export.")

    output = StringIO(newline="")
    writer = csv.writer(output)
    writer.writerow(labels)
    for row in rows:
        if not isinstance(row, Mapping):
            raise ValueError("Invalid export row.")
        writer.writerow([_safe_directory_cell(row.get(column)) for column in columns])
    return ("\ufeff" + output.getvalue()).encode("utf-8"), "text/csv; charset=utf-8"


def _safe_directory_cell(value: Any) -> str | int | float | bool | Decimal:
    """Serialize database values and prefix formula-like text with an apostrophe."""

    if value is None:
        return ""
    if isinstance(value, datetime | date):
        return value.isoformat()
    if isinstance(value, Decimal | int | float | bool):
        return value
    text_value = str(value)
    first = text_value.lstrip(" \t\r\n")[:1]
    if first in {"=", "+", "-", "@", "\t", "\r", "\n"}:
        return "'" + text_value
    return text_value


def _render_xlsx(report: AdminCommunityImpactReport) -> bytes:
    """Tạo workbook một sheet gồm kỳ báo cáo và metric rows."""

    output = BytesIO()
    workbook = xlsxwriter.Workbook(output, {"in_memory": True})
    worksheet = workbook.add_worksheet("Community impact")
    header = workbook.add_format({"bold": True, "bg_color": "#E8F1FF"})
    worksheet.write_row(0, 0, ["from", report.period.from_date.isoformat()])
    worksheet.write_row(1, 0, ["to", report.period.to_date.isoformat()])
    worksheet.write_row(3, 0, ["key", "label", "value"], header)
    for row_number, metric in enumerate(report.metrics, start=4):
        worksheet.write_row(row_number, 0, [metric.key, metric.label, metric.value])
    worksheet.set_column("A:A", 34)
    worksheet.set_column("B:B", 38)
    worksheet.set_column("C:C", 18)
    workbook.close()
    return output.getvalue()


def _register_pdf_font() -> None:
    """Đăng ký font nhúng có glyph tiếng Việt cho PDF độc lập với host font."""

    if _FONT_NAME not in pdfmetrics.getRegisteredFontNames():
        pdfmetrics.registerFont(TTFont(_FONT_NAME, str(_FONT_PATH)))


def _render_pdf(report: AdminCommunityImpactReport) -> bytes:
    """Tạo PDF landscape với font Unicode và bảng metric có thể đọc được."""

    _register_pdf_font()
    output = BytesIO()
    document = SimpleDocTemplate(
        output,
        pagesize=landscape(A4),
        leftMargin=18 * mm,
        rightMargin=18 * mm,
        topMargin=18 * mm,
        bottomMargin=18 * mm,
    )
    styles = getSampleStyleSheet()
    title_style = ParagraphStyle(
        "StudyExportTitle",
        parent=styles["Title"],
        fontName=_FONT_NAME,
        alignment=TA_LEFT,
    )
    body_style = ParagraphStyle(
        "StudyExportBody",
        parent=styles["BodyText"],
        fontName=_FONT_NAME,
    )
    rows = [["Key", "Chỉ số", "Giá trị"]]
    rows.extend([[item.key, item.label, item.value] for item in report.metrics])
    table = Table(rows, colWidths=[85 * mm, 105 * mm, 35 * mm], repeatRows=1)
    table.setStyle(
        TableStyle(
            [
                ("FONTNAME", (0, 0), (-1, -1), _FONT_NAME),
                ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#E8F1FF")),
                ("TEXTCOLOR", (0, 0), (-1, 0), colors.HexColor("#102A43")),
                ("GRID", (0, 0), (-1, -1), 0.4, colors.HexColor("#BCCCDC")),
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
                ("LEFTPADDING", (0, 0), (-1, -1), 8),
                ("RIGHTPADDING", (0, 0), (-1, -1), 8),
                ("TOPPADDING", (0, 0), (-1, -1), 7),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 7),
            ]
        )
    )
    document.build(
        [
            Paragraph("Báo cáo tác động cộng đồng", title_style),
            Spacer(1, 5 * mm),
            Paragraph(
                f"Kỳ báo cáo: {report.period.from_date.isoformat()} — "
                f"{report.period.to_date.isoformat()}",
                body_style,
            ),
            Spacer(1, 7 * mm),
            table,
        ]
    )
    return output.getvalue()
