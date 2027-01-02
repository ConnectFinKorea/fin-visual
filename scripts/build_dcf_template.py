"""
FinVisual Income Approach(약식 DCF) 엑셀 입력 템플릿 생성.

출력: templates/FinVisual_DCF_Template.xlsx  (사이트 '템플릿 받기' 버튼이 내려받는 파일)

구조 ('DCF 입력' 시트):
  A열 = 코드 (사이트 파서가 이 코드로 행을 찾음 — 행 순서·추가 행에 영향받지 않음)
  B열 = 항목명 (기타 운전자산·부채는 계정명을 직접 입력)
  C열~ = 값. 기본정보·순차입금은 C열, 연도별 항목은 연도 열(C~L, 최대 10개 연도)
  파란 글자 = 입력 칸 (예시 값을 회사 자료로 덮어씀)
  회색 칸 = 자동 계산(참고용). 사이트는 입력 칸 값만 읽고 합계는 직접 다시 계산.

예시 값(A사)은 사이트 예시 데이터(app.js DCF_SAMPLE)와 같다.

사용: python scripts/build_dcf_template.py
"""
from datetime import date
from pathlib import Path

from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.datavalidation import DataValidation

OUT = Path(__file__).resolve().parent.parent / "templates" / "FinVisual_DCF_Template.xlsx"

FONT = "맑은 고딕"
GRAY = PatternFill("solid", fgColor="F2F2F2")
LINE = Side(style="thin", color="D9D9D9")
BOX = Border(left=LINE, right=LINE, top=LINE, bottom=LINE)
NUM = "#,##0;-#,##0;0"
PCT = "0.0%"
INPUT = "0000FF"                            # 입력 칸 글자색 (파란색) — 회사 자료로 바꿔 넣을 값

YEARS = [2024, 2025, 2026, 2027, 2028, 2029, 2030, 2031]
NCOL = 10                                   # 연도 열 수 (C~L)
FIRST_COL = 3
NOTE_COL = FIRST_COL + NCOL                 # M열: 설명

EX = {                                      # 예시 값 (app.js DCF_SAMPLE 과 동일)
    "rev":   [82000, 90500, 98700, 107600, 116200, 124300, 130500, 135700],
    "op":    [6640, 7780, 8880, 10220, 11620, 12800, 13700, 14250],
    "ni":    [4400, 5330, 6210, 7270, 8390, 9360, 10110, 10580],
    "da":    [2870, 3170, 3450, 3760, 4070, 4350, 4570, 4750],
    "capex": [3900, 4600, 4300, 4840, 4990, 5100, 5090, 5000],
    "tax":   [0.22] * 8,
    "ar":    [11480, 12670, 13818, 15064, 16268, 17402, 18270, 18998],
    "inv":   [8200, 9050, 9870, 10760, 11620, 12430, 13050, 13570],
    "oca1":  [820, 905, 987, 1076, 1162, 1243, 1305, 1357],
    "ap":    [7380, 8145, 8883, 9684, 10458, 11187, 11745, 12213],
    "ocl1":  [984, 1086, 1184, 1291, 1394, 1492, 1566, 1628],
}


def font(**kw):
    kw.setdefault("name", FONT)
    kw.setdefault("size", 10)
    return Font(**kw)


def build():
    wb = Workbook()
    ws = wb.active
    ws.title = "DCF 입력"
    ws.sheet_view.showGridLines = False
    ws.column_dimensions["A"].width = 7
    ws.column_dimensions["B"].width = 30
    for i in range(NCOL):
        ws.column_dimensions[get_column_letter(FIRST_COL + i)].width = 11.5
    ws.column_dimensions[get_column_letter(NOTE_COL)].width = 58

    def code(r, k):
        c = ws.cell(r, 1, k)
        c.font = font(size=8, color="A6A6A6")
        c.alignment = Alignment(vertical="center")

    def label(r, text, bold=False, fill=None):
        c = ws.cell(r, 2, text)
        c.font = font(bold=bold)
        c.alignment = Alignment(vertical="center")
        c.border = BOX
        if fill:
            c.fill = fill
        return c

    def note(r, text, col=NOTE_COL):
        c = ws.cell(r, col, text)
        c.font = font(size=9, color="808080")
        c.alignment = Alignment(vertical="center")

    def val(r, col, v, fmt=None, calc=False, align="right"):
        c = ws.cell(r, col, v)
        c.font = font() if calc else font(color=INPUT)   # 입력 칸은 빈 칸도 파란색 (새로 입력해도 파란 글자)
        c.border = BOX
        c.alignment = Alignment(horizontal=align, vertical="center")
        if fmt:
            c.number_format = fmt
        if calc:
            c.fill = GRAY
        return c

    def section(r, text):
        c = ws.cell(r, 2, text)
        c.font = font(bold=True, size=11)

    # 제목
    ws["B1"] = "FinVisual 약식 DCF 입력 템플릿"
    ws["B1"].font = font(bold=True, size=14)
    ws["B2"] = ("파란 글자 칸에 입력하고 저장한 뒤 FinVisual Valuation > Income 페이지에서 업로드하세요. "
                "회색 칸은 자동 계산(참고용), A열 코드는 수정하지 마세요. 파란 글자의 예시 값(A사)은 회사 자료로 덮어쓰세요.")
    ws["B2"].font = font(size=9, color="808080")
    ws.cell(3, 1, "코드").font = font(size=8, color="A6A6A6")

    # 1. 기본 정보 (값은 C열, 설명은 D열)
    section(4, "1. 기본 정보")
    info = [
        ("name", "회사명", "A사 (예시)", None, "화면 제목에 표시"),
        ("industry", "업종", "전자부품 제조업", None, "선택 입력"),
        ("date", "평가기준일", date(2026, 12, 31), "yyyy-mm-dd", "이 날짜 이후 추정 현금흐름을 현재가치로 할인"),
        ("fye", "결산월", 12, "0", "1~12 (12월 결산이면 12)"),
        ("unit", "금액 단위", "백만원", None, "원 · 천원 · 백만원 · 억원 중 선택. 모든 금액을 이 단위로 입력"),
        ("mid", "중간연도 가정", "Y", None, "Y: 현금흐름이 연중 고르게 발생(연도 중간 시점 할인) · N: 연도 말 할인"),
        ("wacc", "WACC (할인율)", 0.127, "0.00%", "직접 입력"),
        ("g", "영구성장률", 0.01, "0.00%", "추정 마지막 연도 이후 FCFF 성장률"),
    ]
    r = 5
    rows_at = {}
    for k, lb, v, fmt, nt in info:
        code(r, k)
        label(r, lb)
        val(r, FIRST_COL, v, fmt, align="left" if isinstance(v, str) else "right")
        note(r, nt, col=FIRST_COL + 2)             # 값(C)이 길면 D열로 넘쳐 보이도록 설명은 E열
        rows_at[k] = r
        r += 1
    dv_unit = DataValidation(type="list", formula1='"원,천원,백만원,억원"', allow_blank=False)
    dv_mid = DataValidation(type="list", formula1='"Y,N"', allow_blank=False)
    ws.add_data_validation(dv_unit)
    ws.add_data_validation(dv_mid)
    dv_unit.add(ws.cell(rows_at["unit"], FIRST_COL))
    dv_mid.add(ws.cell(rows_at["mid"], FIRST_COL))

    # 2. 연도별 실적·추정 (연도 열 C~L)
    r += 1
    section(r, "2. 연도별 실적·추정")
    note(r, "한 열 = 한 연도. 실적(A) 최소 1개 연도 필요(첫 추정연도 순운전자본 증가 계산용). 연도가 빈 열은 무시", col=FIRST_COL + 1)
    r += 1
    code(r, "year"); label(r, "연도", bold=True, fill=GRAY)
    for i in range(NCOL):
        val(r, FIRST_COL + i, YEARS[i] if i < len(YEARS) else None, "0", align="center").font = font(bold=True, color=INPUT)
    note(r, "연속된 연도로 입력 (예: 2024, 2025, …)")
    r += 1
    code(r, "type"); label(r, "구분 (A: 실적, E: 추정)", bold=True, fill=GRAY)
    dv_type = DataValidation(type="list", formula1='"A,E"', allow_blank=True)
    ws.add_data_validation(dv_type)
    for i in range(NCOL):
        c = val(r, FIRST_COL + i, ("A" if YEARS[i] <= 2026 else "E") if i < len(YEARS) else None, align="center")
        dv_type.add(c)
    note(r, "실적 연도를 앞에, 추정 연도를 뒤에 배치")
    r += 1

    def yrow(k, lb, fmt=NUM, nt=""):
        nonlocal r
        code(r, k)
        label(r, lb)
        ex = EX.get(k, [])
        for i in range(NCOL):
            val(r, FIRST_COL + i, ex[i] if i < len(ex) else None, fmt)
        if nt:
            note(r, nt)
        rows_at[k] = r
        r += 1

    label(r, "손익 · 투자", bold=True, fill=GRAY); r += 1
    yrow("rev", "매출액")
    yrow("op", "영업이익")
    yrow("ni", "당기순이익 (지배주주)", nt="PER 산출용. 비지배지분이 있으면 지배주주 귀속분. 비워 두면 PER 표시 안 함")
    yrow("da", "감가상각비 (무형자산상각비 포함)")
    yrow("capex", "자본적지출 (CAPEX)", nt="양수로 입력 (유형·무형자산 취득)")
    yrow("tax", "법인세율", PCT, "영업이익에 곱하는 세율 (지방소득세 포함 유효세율 권장)")

    label(r, "운전자본 (기말 잔액)", bold=True, fill=GRAY)
    note(r, "순운전자본 = 운전자산 합계 - 운전부채 합계. 기타 계정은 B열에 계정명 입력, 안 쓰는 행은 비워 두기")
    r += 1
    wc_first = r
    yrow("ar", "매출채권")
    yrow("inv", "재고자산")
    yrow("oca1", "선급금", nt="기타 운전자산 1 — 계정명 수정 가능 (예: 미수금, 선급금, 계약자산)")
    yrow("oca2", "기타 운전자산 2", nt="기타 운전자산 2 — 계정명 수정 가능")
    yrow("oca3", "기타 운전자산 3", nt="기타 운전자산 3 — 계정명 수정 가능")
    asset_last = r - 1
    yrow("ap", "매입채무")
    yrow("ocl1", "선수금", nt="기타 운전부채 1 — 계정명 수정 가능 (예: 미지급금, 선수금, 계약부채)")
    yrow("ocl2", "기타 운전부채 2", nt="기타 운전부채 2 — 계정명 수정 가능")
    yrow("ocl3", "기타 운전부채 3", nt="기타 운전부채 3 — 계정명 수정 가능")
    liab_last = r - 1
    code(r, "nwc")
    label(r, "순운전자본", bold=True)
    for i in range(NCOL):
        col = get_column_letter(FIRST_COL + i)
        f = f"=IF({col}{rows_at['rev']}=\"\",\"\",SUM({col}{wc_first}:{col}{asset_last})-SUM({col}{rows_at['ap']}:{col}{liab_last}))"
        val(r, FIRST_COL + i, f, NUM, calc=True).font = font(bold=True)
    note(r, "자동 계산 (참고용). 행을 더 넣으려면 기타 행 사이에 삽입하고 A열에 oca4 / ocl4 … 코드 입력")
    r += 2

    # 3. 순차입금 등 (평가기준일 기준, C열)
    section(r, "3. 순차입금 등 (평가기준일 기준)")
    r += 1
    bridge = [
        ("cash", "현금및현금성자산", 6500, ""),
        ("sti", "단기금융상품", 2000, ""),
        ("nonop", "비영업자산", 1500, "투자부동산·관계기업투자 등 영업에 쓰지 않는 자산"),
        ("borrow", "차입금", 18000, "단기·장기 차입금 합계 (유동성장기부채 포함)"),
        ("bond", "사채", 0, ""),
        ("lease", "리스부채", 1200, ""),
        ("other", "기타 부채성 항목", 800, "미지급 배당금, 퇴직급여 미적립분 등"),
        ("nci", "비지배지분", 0, "연결 기준일 때만"),
    ]
    for k, lb, v, nt in bridge:
        code(r, k)
        label(r, lb)
        val(r, FIRST_COL, v, NUM)
        if nt:
            note(r, nt, col=FIRST_COL + 1)
        r += 1

    ws.freeze_panes = "C1"
    ws.page_setup.orientation = "landscape"            # 인쇄: 가로 1페이지 폭
    ws.page_setup.paperSize = ws.PAPERSIZE_A4
    ws.sheet_properties.pageSetUpPr.fitToPage = True
    ws.page_setup.fitToWidth = 1
    ws.page_setup.fitToHeight = 0

    # 작성 안내 시트
    g = wb.create_sheet("작성 안내")
    g.sheet_view.showGridLines = False
    g.column_dimensions["A"].width = 3
    g.column_dimensions["B"].width = 110
    g.page_setup.orientation = "landscape"
    g.sheet_properties.pageSetUpPr.fitToPage = True
    g.page_setup.fitToWidth = 1
    g.page_setup.fitToHeight = 0
    lines = [
        ("FinVisual 약식 DCF 템플릿 작성 안내", "title"),
        ("", None),
        ("사용 순서", "head"),
        ("1. 'DCF 입력' 시트의 파란 글자 칸(예시 값)을 회사 자료로 입력하고 저장합니다.", None),
        ("2. FinVisual > Valuation > Equity > Income 페이지에서 파일을 업로드합니다. 파일은 브라우저 안에서만 읽고 서버로 전송하지 않습니다.", None),
        ("3. '실행'을 누르면 Enterprise Value·Equity Value, FCFF 추정, 민감도가 표시됩니다. WACC·영구성장률은 화면에서 바꿔 볼 수 있습니다.", None),
        ("", None),
        ("계산 방식", "head"),
        ("FCFF = 영업이익 × (1 - 법인세율) + 감가상각비 - 자본적지출 - 순운전자본 증가 (영업손실 연도 법인세 0)", None),
        ("순운전자본 = 매출채권 + 재고자산 + 기타 운전자산 - 매입채무 - 기타 운전부채 (기말 잔액), 증가 = 당기말 - 전기말", None),
        ("영구가치 = 최종연도 FCFF × (1 + 영구성장률) ÷ (WACC - 영구성장률)", None),
        ("Equity Value = Enterprise Value + 현금성자산 + 비영업자산 - 차입금·사채·리스부채·기타 부채성 항목 - 비지배지분", None),
        ("EV/EBITDA (E)·PER (E) = 평가기준일 이후 첫 추정연도 EBITDA(영업이익 + 감가상각비)·당기순이익 기준", None),
        ("", None),
        ("입력 규칙", "head"),
        ("· 금액은 모두 '금액 단위'로 입력합니다. 자본적지출은 양수로 입력합니다.", None),
        ("· 비율(WACC·영구성장률·법인세율)은 12.7% 형태로 입력합니다. 12.7처럼 숫자만 넣어도 %로 인식합니다.", None),
        ("· 연도는 연속되어야 하며 실적(A) 연도를 앞에, 추정(E) 연도를 뒤에 둡니다. 실적은 최소 1개 연도가 필요합니다.", None),
        ("· 평가기준일이 첫 추정연도 중간이면 그 연도 FCFF는 기준일 이후 기간 비율만 반영합니다.", None),
        ("· 기타 운전자산·부채는 B열 계정명을 바꿔 사용합니다. 행이 더 필요하면 기타 행 사이에 행을 삽입하고 A열에 oca4, ocl4 … 코드를 넣습니다.", None),
        ("· A열 코드를 지우거나 바꾸면 해당 행을 인식하지 못합니다. 시트 이름 'DCF 입력'도 바꾸지 마세요.", None),
        ("", None),
        ("반영하지 않는 항목 (약식 모형)", "head"),
        ("이월결손금 등 세무 효과, 영업외손익", None),
    ]
    for i, (t, kind) in enumerate(lines, start=1):
        c = g.cell(i, 2, t)
        c.font = font(bold=kind in ("title", "head"), size=14 if kind == "title" else 10)
        c.alignment = Alignment(wrap_text=True, vertical="top")

    OUT.parent.mkdir(parents=True, exist_ok=True)
    wb.active = 0
    wb.save(OUT)
    print(f"saved: {OUT}")


if __name__ == "__main__":
    build()
