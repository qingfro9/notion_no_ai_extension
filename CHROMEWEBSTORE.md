# Chrome Web Store Listing — Notion No AI

> Last Updated: 2026-12-22

## Store Listing

**Extension Name** [REQUIRED]
Notion No AI
<!-- 참고: manifest.json의 "name"과 정확히 일치해야 합니다. 상표권 심사 리스크를 줄이려면 "Hide AI Tab for Notion"처럼 "for Notion" 형태로 바꾸는 것을 권장합니다. -->

**Short Description** [REQUIRED]
Notion 웹 사이드바의 Notion AI 탭을 자동으로 숨겨 깔끔한 작업 환경을 유지합니다.

**Detailed Description** [REQUIRED]
Notion 웹 앱을 사용할 때 사이드바에 표시되는 Notion AI 탭을 자동으로 숨겨주는 가벼운 확장 프로그램입니다.

주요 기능:
Notion 웹 페이지(notion.so, notion.com)를 열면 사이드바의 AI 탭을 자동으로 숨깁니다.
다른 페이지로 이동하거나 사이드바를 접고 펼 때, 워크스페이스를 전환할 때도 숨김 상태가 유지됩니다.
검색, 홈, 받은편지함 및 내 페이지 목록 등 다른 사이드바 메뉴에는 영향을 주지 않습니다.

사용 방법:
1. 확장 프로그램을 설치합니다.
2. Notion 웹 페이지를 열거나 새로고침하면 별도 설정 없이 바로 적용됩니다.
3. AI 탭을 다시 보고 싶다면 Chrome 확장 프로그램 관리에서 잠시 비활성화하세요.

개인정보 보호:
이 확장 프로그램은 사용자의 데이터를 수집, 저장, 외부 전송하지 않습니다. Notion 웹 페이지 화면에서만 동작합니다.

면책 조항:
이 확장 프로그램은 독립적으로 제작된 비공식 도구이며 Notion Labs, Inc.와 제휴하거나 공식 승인된 제품이 아닙니다.

**Category** [REQUIRED]
Productivity

**Single Purpose** [REQUIRED]
Hides the AI tab from the Notion web app sidebar for a cleaner workspace.

**Primary Language** [REQUIRED]
Korean (한국어)

## Graphics & Assets

| Asset | Dimensions | Status | Filename |
|-------|-----------|--------|----------|
| Store Icon [REQUIRED] | 128×128 PNG | ⬜ Not created | |
| Screenshot 1 [REQUIRED] | 1280×800 or 640×400 | ⬜ Not created | |
| Screenshot 2 [RECOMMENDED] | 1280×800 or 640×400 | ⬜ Not created | |
| Small Promo Tile [RECOMMENDED] | 440×280 | ⬜ Not created | |
| Marquee Promo Tile | 1400×560 | ⬜ Not created | |

### Screenshot Notes
- **Screenshot 1 (필수)**: 적용 전/후 비교 이미지 (1280×800 권장) — 사이드바에서 AI 탭이 숨겨진 깔끔한 Notion 화면. 민감한 개인 문서 제목은 가리고 촬영하세요.

## Permissions Justification

| Permission | Type | Justification |
|------------|------|---------------|
| `https://www.notion.so/*`, `https://*.notion.so/*`, `https://www.notion.com/*`, `https://*.notion.com/*` | content_scripts matches (host access) | Required to locate and hide the AI navigation tab inside the Notion web application sidebar. The extension does not run on any other websites. |

## Privacy & Data Use

### Data Collection

**Does the extension collect user data?** No

### Data Use Certification
- [x] Data is NOT sold to third parties
- [x] Data is NOT used for purposes unrelated to the extension's core functionality
- [x] Data is NOT used for creditworthiness or lending purposes

## Privacy Policy

**Privacy Policy URL** [REQUIRED]
<!-- GitHub Pages 또는 공개 웹페이지 URL을 입력하세요. 데이터 수집이 없어도 등록해 두는 것을 권장합니다. -->
[URL 입력 필요]

## Distribution

**Visibility**: Public (또는 링크 공유만 원하면 Unlisted)
**Regions**: All regions

## Developer Info

**Publisher Name** [REQUIRED]
[개발자 이름 또는 닉네임]

**Contact Email** [REQUIRED]
[공개 연락용 이메일]

**Support URL / Email** [RECOMMENDED]
[GitHub Issues URL 또는 이메일]

**Homepage URL** [RECOMMENDED]
[GitHub 저장소 URL]

## Version History

| Version | Date | Changes | Status |
|---------|------|---------|--------|
| 0.1.0 | 2026-12-22 | Initial release: hides the AI tab in the Notion web sidebar. | Draft |

## Review Notes

### Known Issues / Limitations
- 상표권 심사 주의: 확장 프로그램 이름이 `"Notion ..."`으로 시작하면 심사에서 상표권 사유로 반려될 수 있습니다. 제출 전 `manifest.json`의 `name`을 `"Hide AI Tab for Notion"` 등 `"for Notion"` 형식으로 변경하는 것을 권장합니다.
- 현재 `manifest.json`에 아이콘이 생략되어 있습니다. 스토어 제출 전 16×16, 48×48, 128×128 PNG 아이콘을 만들고 `manifest.json`에 `"icons"` 항목을 추가하는 것이 좋습니다.
