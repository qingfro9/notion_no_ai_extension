# Notion No AI

Notion 웹 앱(`notion.so`, `notion.com`) 사이드바의 **Notion AI** 탭을 자동으로 숨기는 Chrome 확장 프로그램(Manifest V3)입니다.

## 주요 동작 방식

- **의미 기반 탐색(우선)**: 사이드바의 `[role="button"]`, `<a>` 요소 중 텍스트/`aria-label`이 `Notion AI` 또는 `AI`이거나 `/ai` 경로를 가리키는 항목을 찾습니다. (일반 사용자 페이지 트리 `[role="treeitem"]`는 제외해 오탐을 줄입니다.)
- **XPath 안전 폴백**: 의미 기반 탐색으로 찾지 못할 때만 지정된 XPath를 검사하며, 해당 노드가 실제로 AI 관련 텍스트를 포함할 때만 숨깁니다.
- **React 안전한 숨김 처리**: DOM 노드를 `remove()`로 삭제하지 않고 `data-no-ai-hidden="1"` 속성과 CSS(`display: none !important`)로 숨겨 React 렌더링 오류를 방지합니다.
- **SPA 대응**: `MutationObserver`와 `requestAnimationFrame` 디바운스로 페이지 이동, 사이드바 토글, 워크스페이스 전환 시에도 계속 적용됩니다.
- **최소 권한**: 별도의 Chrome API 권한(`permissions`)을 요청하지 않습니다.

## 설치 방법 (개발자 모드)

1. Chrome 주소창에 `chrome://extensions`를 입력해 이동합니다.
2. 오른쪽 상단의 **개발자 모드(Developer mode)**를 켭니다.
3. **압축해제된 확장 프로그램을 로드합니다(Load unpacked)**를 클릭하고 이 프로젝트 폴더(`notion_no_ai_extension`)를 선택합니다.
4. Notion 웹 페이지를 새로고침합니다.

## 검증 체크리스트

- [ ] Notion 새로고침 후 사이드바에서 AI 탭이 숨겨지는지 확인
- [ ] 다른 페이지 이동, 사이드바 접기/펴기, 워크스페이스 전환 후에도 유지되는지 확인
- [ ] DevTools 콘솔에 React 오류나 스크립트 오류가 없는지 확인 (숨김 적용 시 `console.debug` 로그 출력)
- [ ] 검색/홈/받은편지함 등 다른 사이드바 항목이 정상 표시되는지 확인
- [ ] 확장 프로그램을 비활성화하면 AI 탭이 다시 나타나는지 확인

## 커스터마이징

Notion UI 언어나 레이블이 다를 경우 `content.js` 상단의 `AI_LABELS` 배열에 해당 텍스트를 추가한 뒤 `chrome://extensions`에서 확장 프로그램을 새로고침하세요.
