(() => {
  'use strict';

  const CONFIG = {
    bottom: 16,
    sideGap: 24,
    maxWidth: '48rem',
    extraBottomSpace: 140,
    debug: false
  };

  const HOST_CLASS = 'typebar-fixed-composer-host';
  const STYLE_ID = 'typebar-fixed-composer-style';
  const LEGACY_CLASSES = [
    'cgpt-native-always-fixed-host',
    'cgpt-native-composer-fixed-bottom',
    'cgpt-native-sticky-host',
    'cgpt-native-composer-floating'
  ];

  let currentHost = null;
  let observedHost = null;
  let resizeObserver = null;
  let raf = 0;

  function installStyle() {
    if (document.getElementById(STYLE_ID)) {
      return;
    }

    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = `
      :root {
        --typebar-bottom: 16px;
        --typebar-side-gap: 24px;
        --typebar-max-width: 48rem;
        --typebar-extra-bottom-space: 140px;
        --typebar-composer-height: 120px;
      }

      .typebar-fixed-composer-host {
        position: fixed !important;
        left: 50% !important;
        right: auto !important;
        top: auto !important;
        bottom: var(--typebar-bottom) !important;

        width: min(
          var(--typebar-max-width),
          calc(100vw - (var(--typebar-side-gap) * 2))
        ) !important;
        max-width: calc(100vw - (var(--typebar-side-gap) * 2)) !important;
        min-width: 0 !important;

        height: auto !important;
        max-height: none !important;

        transform: translateX(-50%) !important;
        margin: 0 !important;

        z-index: 2147483647 !important;
        pointer-events: auto !important;
        visibility: visible !important;
        opacity: 1 !important;
        isolation: isolate !important;
      }

      .typebar-fixed-composer-host [data-composer-surface="true"] {
        box-shadow:
          0 18px 56px rgb(0 0 0 / 42%),
          0 0 0 1px rgb(255 255 255 / 8%) !important;
        backdrop-filter: blur(16px) !important;
      }

      #thread-bottom {
        padding-bottom: calc(
          var(--typebar-composer-height, 120px) + var(--typebar-extra-bottom-space)
        ) !important;
      }

      #study-composer-box,
      #cgpt-study-box,
      #cgpt-native-composer-placeholder,
      #cgpt-native-composer-end-spacer {
        display: none !important;
      }
    `;

    document.head.appendChild(style);
  }

  function log(...args) {
    if (CONFIG.debug) {
      console.log('[Typebar]', ...args);
    }
  }

  function setRootVars() {
    const root = document.documentElement;

    root.style.setProperty('--typebar-bottom', `${CONFIG.bottom}px`);
    root.style.setProperty('--typebar-side-gap', `${CONFIG.sideGap}px`);
    root.style.setProperty('--typebar-max-width', CONFIG.maxWidth);
    root.style.setProperty(
      '--typebar-extra-bottom-space',
      `${CONFIG.extraBottomSpace}px`
    );
  }

  function findComposerForm() {
    return (
      document.querySelector('form[data-type="unified-composer"]') ||
      document.querySelector('form[data-testid="composer-form"]') ||
      document.querySelector('form:has(#prompt-textarea)')
    );
  }

  function findComposerHost() {
    const form = findComposerForm();

    if (!form) {
      return null;
    }

    let cur = form.parentElement;

    for (let i = 0; i < 8 && cur; i += 1) {
      if (
        cur.classList &&
        cur.classList.contains('pointer-events-auto') &&
        cur.querySelector('form[data-type="unified-composer"], form[data-testid="composer-form"]')
      ) {
        return cur;
      }

      cur = cur.parentElement;
    }

    return form;
  }

  function cleanupOldClasses() {
    const selectors = [
      `.${HOST_CLASS}`,
      ...LEGACY_CLASSES.map(className => `.${className}`)
    ].join(',');

    document.querySelectorAll(selectors).forEach(element => {
      if (element === currentHost) {
        return;
      }

      element.classList.remove(HOST_CLASS, ...LEGACY_CLASSES);
    });
  }

  function updateComposerHeight(host) {
    if (!host) {
      return;
    }

    const rect = host.getBoundingClientRect();
    const height = Math.ceil(rect.height || host.offsetHeight || 120);

    document.documentElement.style.setProperty(
      '--typebar-composer-height',
      `${height}px`
    );
  }

  function observeComposer(host) {
    if (observedHost === host) {
      return;
    }

    if (resizeObserver) {
      resizeObserver.disconnect();
    }

    observedHost = host;
    resizeObserver = new ResizeObserver(() => {
      updateComposerHeight(host);
    });
    resizeObserver.observe(host);
  }

  function apply() {
    installStyle();
    setRootVars();
    cleanupOldClasses();

    const host = findComposerHost();

    if (!host) {
      log('composer host not found');
      return;
    }

    if (currentHost && currentHost !== host) {
      currentHost.classList.remove(HOST_CLASS, ...LEGACY_CLASSES);
    }

    currentHost = host;
    currentHost.classList.add(HOST_CLASS);
    updateComposerHeight(currentHost);
    observeComposer(currentHost);

    log('fixed composer applied', currentHost);
  }

  function scheduleApply() {
    if (raf) {
      return;
    }

    raf = requestAnimationFrame(() => {
      raf = 0;
      apply();
    });
  }

  function focusComposer() {
    apply();

    const editor =
      document.querySelector('div#prompt-textarea[contenteditable="true"]') ||
      document.querySelector('#prompt-textarea.ProseMirror') ||
      document.querySelector('textarea[name="prompt-textarea"]') ||
      document.querySelector('[data-testid="prompt-textarea"]');

    if (!editor) {
      return;
    }

    editor.focus();

    if (!editor.isContentEditable) {
      return;
    }

    try {
      const range = document.createRange();
      const selection = window.getSelection();

      range.selectNodeContents(editor);
      range.collapse(false);

      selection.removeAllRanges();
      selection.addRange(range);
    } catch (error) {
      log('failed to move caret', error);
    }
  }

  function boot() {
    apply();

    const observer = new MutationObserver(scheduleApply);
    observer.observe(document.documentElement, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['class', 'style']
    });

    window.addEventListener('resize', scheduleApply, { passive: true });
    window.addEventListener('scroll', scheduleApply, { passive: true });
    document.addEventListener('scroll', scheduleApply, true);

    window.addEventListener('keydown', event => {
      if (event.altKey && event.key.toLowerCase() === 'q') {
        event.preventDefault();
        focusComposer();
      }
    });

    setTimeout(apply, 500);
    setTimeout(apply, 1500);
    setTimeout(apply, 3000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
})();
