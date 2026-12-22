(() => {
  'use strict';

  const HIDDEN_ATTR = 'data-no-ai-hidden';
  const AI_LABELS = ['Notion AI', 'AI'];
  const NORMALIZED_LABELS = new Set(AI_LABELS.map((label) => label.trim().toLowerCase()));
  const FALLBACK_XPATH = '//*[@id="notion-app"]/div/div/div[1]/div/div[6]/div/div/div/div';

  let rafId = null;

  function normalizeText(value) {
    return (value || '').replace(/\s+/g, ' ').trim().toLowerCase();
  }

  function isExactAiLabel(value) {
    const normalized = normalizeText(value);
    return normalized.length > 0 && NORMALIZED_LABELS.has(normalized);
  }

  function isAiRelatedText(value) {
    const normalized = normalizeText(value);
    if (!normalized) return false;
    if (NORMALIZED_LABELS.has(normalized)) return true;
    return /\bnotion\s*ai\b/.test(normalized);
  }

  function getSidebarRoots() {
    const appRoot = document.getElementById('notion-app');
    if (!appRoot) return [];

    const sidebarSelectors = [
      '.notion-sidebar-container',
      '.notion-sidebar',
      'nav',
      'aside',
    ];

    const roots = [];
    for (const selector of sidebarSelectors) {
      const found = appRoot.querySelectorAll(selector);
      for (const el of found) {
        if (!roots.includes(el)) {
          roots.push(el);
        }
      }
    }

    return roots.length > 0 ? roots : [appRoot];
  }

  function getHideTarget(el) {
    if (!el || el.nodeType !== Node.ELEMENT_NODE) return null;
    return el.closest('[role="button"], a') || el;
  }

  function findBySemanticMatch() {
    const matches = new Set();
    const roots = getSidebarRoots();

    for (const root of roots) {
      const candidates = root.querySelectorAll('[role="button"], a');
      for (const candidate of candidates) {
        // 사용자 페이지 트리 항목(예: 제목이 "AI"인 일반 페이지)은 제외
        if (candidate.closest('[role="treeitem"]')) continue;

        const ariaLabel = candidate.getAttribute('aria-label');
        const text = candidate.textContent;
        const href = candidate.tagName === 'A' ? candidate.getAttribute('href') || '' : '';

        const matchesHref = /(?:^|\/)ai(?:[/?#]|$)/i.test(href);
        if (matchesHref || isExactAiLabel(ariaLabel) || isExactAiLabel(text)) {
          const target = getHideTarget(candidate);
          if (target) {
            matches.add(target);
          }
        }
      }
    }

    return Array.from(matches);
  }

  function findByXPathFallback() {
    try {
      const result = document.evaluate(
        FALLBACK_XPATH,
        document,
        null,
        XPathResult.FIRST_ORDERED_NODE_TYPE,
        null
      );
      const node = result.singleNodeValue;
      if (!node || node.nodeType !== Node.ELEMENT_NODE) return [];

      const target = getHideTarget(node);
      if (!target) return [];

      const ariaLabel = target.getAttribute('aria-label') || node.getAttribute('aria-label');
      const text = target.textContent || node.textContent;

      // XPath가 다른 사이드바 항목을 가리키는 경우 오탐 방지
      if (isAiRelatedText(ariaLabel) || isAiRelatedText(text)) {
        return [target];
      }
    } catch (err) {
      console.debug('[notion-no-ai] XPath fallback skipped:', err);
    }

    return [];
  }

  function hideElement(el) {
    if (!el || el.getAttribute(HIDDEN_ATTR) === '1') return;
    el.setAttribute(HIDDEN_ATTR, '1');
    console.debug('[notion-no-ai] hidden', el);
  }

  function scanAndHide() {
    try {
      let targets = findBySemanticMatch();
      if (targets.length === 0) {
        targets = findByXPathFallback();
      }
      for (const target of targets) {
        hideElement(target);
      }
    } catch (err) {
      console.debug('[notion-no-ai] scan error:', err);
    }
  }

  function scheduleScan() {
    if (rafId !== null) return;
    rafId = requestAnimationFrame(() => {
      rafId = null;
      scanAndHide();
    });
  }

  function init() {
    scanAndHide();

    const observeTarget = document.getElementById('notion-app') || document.body;
    if (!observeTarget) return;

    const observer = new MutationObserver(() => {
      scheduleScan();
    });

    observer.observe(observeTarget, {
      childList: true,
      subtree: true,
    });
  }

  init();
})();
