(function () {
  const prismScripts = [
    'https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/prism.min.js',
    'https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/components/prism-markup-templating.min.js',
    'https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/components/prism-bash.min.js',
    'https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/components/prism-batch.min.js',
    'https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/components/prism-json.min.js',
    'https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/components/prism-markdown.min.js',
    'https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/components/prism-powershell.min.js',
    'https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/components/prism-python.min.js',
    'https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/components/prism-scss.min.js',
    'https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/components/prism-twig.min.js',
    'https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/components/prism-yaml.min.js'
  ];

  const loadScript = (src) => new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${src}"]`);
    if (existing) {
      existing.addEventListener('load', resolve, { once: true });
      existing.addEventListener('error', reject, { once: true });
      return;
    }

    const script = document.createElement('script');
    script.src = src;
    script.defer = true;
    script.onload = resolve;
    script.onerror = reject;
    document.head.appendChild(script);
  });

  const codeLanguageAliases = {
    cmd: 'batch',
    htm: 'markup',
    html: 'markup',
    md: 'markdown',
    njk: 'twig',
    nunjucks: 'twig',
    pseudocode: 'text',
    ps1: 'powershell',
    sh: 'bash',
    shell: 'bash',
    svg: 'markup',
    txt: 'text',
    xml: 'markup',
    yml: 'yaml'
  };

  const normalizeCodeLanguage = (value) => {
    if (!value) return '';
    const key = String(value).trim().toLowerCase();
    return codeLanguageAliases[key] || key;
  };

  const getDeclaredCodeLanguage = (code, pre) => {
    const explicit = [
      code.getAttribute('language'),
      code.getAttribute('data-language'),
      pre ? pre.getAttribute('language') : '',
      pre ? pre.getAttribute('data-language') : ''
    ];

    for (const value of explicit) {
      if (value) return value;
    }

    const classes = [
      ...(pre ? Array.from(pre.classList) : []),
      ...Array.from(code.classList)
    ];

    for (const className of classes) {
      if (className.startsWith('language-')) {
        return className.slice('language-'.length);
      }

      if (className.startsWith('lang-')) {
        return className.slice('lang-'.length);
      }
    }

    return '';
  };

  const normalizeCodeBlocks = async () => {
    if (!document.querySelector('pre code')) return;

    window.Prism = window.Prism || {};
    window.Prism.manual = true;

    if (!window.Prism.highlightElement) {
      try {
        for (const src of prismScripts) {
          await loadScript(src);
        }
      } catch (error) {
        console.warn('Syntax highlighting failed to load:', error);
        return;
      }
    }

    if (!window.Prism || typeof window.Prism.highlightElement !== 'function') return;

    document.querySelectorAll('pre code').forEach((code) => {
      const pre = code.parentElement;
      const normalized = normalizeCodeLanguage(getDeclaredCodeLanguage(code, pre));

      if (normalized) {
        code.classList.add(`language-${normalized}`);
        if (pre) pre.classList.add(`language-${normalized}`);
        code.dataset.language = normalized;
      }

      if (!code.querySelector('.token')) {
        window.Prism.highlightElement(code);
      }
    });
  };

  const bar = document.getElementById('progress-bar');
  let progressFrame;

  const updateProgress = () => {
    if (!bar) return;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? window.scrollY / docHeight : 0;
    bar.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
    progressFrame = null;
  };

  const scheduleProgressUpdate = () => {
    if (!bar || progressFrame) return;
    progressFrame = requestAnimationFrame(updateProgress);
  };

  window.addEventListener('scroll', scheduleProgressUpdate, { passive: true });
  window.addEventListener('resize', scheduleProgressUpdate, { passive: true });

  // Allow the controls to work for this page even if browser storage is blocked.
  const temporary = new Map();
  const getPreference = key => {
    if (temporary.has(key)) return temporary.get(key);
    try { return localStorage.getItem(key); } catch { return null; }
  };
  const savePreference = (key, value) => {
    temporary.set(key, value);
    try { localStorage.setItem(key, value); } catch { /* session only */ }
  };

  const darkToggle = document.getElementById('dark-toggle');

  const setToggleUI = (isDark) => {
    if (!darkToggle) return;
    darkToggle.textContent = isDark ? '\u2600\uFE0F' : '\uD83C\uDF19';
    darkToggle.setAttribute('aria-pressed', isDark ? 'true' : 'false');
    darkToggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
  };

  const applyTheme = (isDark) => {
    document.documentElement.classList.toggle('dark', isDark);
    document.documentElement.classList.toggle('light', !isDark);
    setToggleUI(isDark);
  };

  const designs = document.querySelectorAll('[data-design-choice]');
  const applyDesign = design => {
    document.documentElement.dataset.design = design;
    // Only the home variants have a corresponding static URL for each design.
    // Keep article URLs and their content-selected previews unchanged.
    if (document.documentElement.dataset.homeVariant) {
      const url = new URL(location.href);
      url.pathname = design === 'after-hours' ? '/' : `/themes/${design}/`;
      if (url.href !== location.href) history.replaceState(history.state, '', url);
      const ogUrl = document.querySelector('meta[property="og:url"]');
      const href = new URL(url.pathname, ogUrl.content).href;
      ogUrl.content = href;
      for (const tag of document.querySelectorAll('meta[property="og:image"],meta[name="twitter:image"]')) {
        tag.content = new URL(`/assets/og-images/site-${design}.jpeg`, href).href;
      }
    }
    designs.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.designChoice === design)));
    // Keep the pre-paint decision in base.njk in sync. Only the mode button saves a color choice.
    const saved = getPreference('theme');
    applyTheme(saved ? saved === 'dark' : design === 'after-hours');
  };

  applyDesign(document.documentElement.dataset.design);
  designs.forEach(button => button.addEventListener('click', () => {
    const design = button.dataset.designChoice;
    savePreference('design', design);
    applyDesign(design);
  }));

  darkToggle?.addEventListener('click', () => {
    const dark = !document.documentElement.classList.contains('dark');
    savePreference('theme', dark ? 'dark' : 'light');
    applyTheme(dark);
  });

  const archive = document.querySelector('[data-archive]');
  if (archive) {
    const picks = JSON.parse(archive.dataset.archive);
    const link = archive.querySelector('a');
    const time = archive.querySelector('time');
    const next = archive.querySelector('button');
    // Calculate from the Chicago calendar date so DST never moves the Monday rollover.
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Chicago', year: 'numeric', month: 'numeric', day: 'numeric'
    }).formatToParts(new Date());
    const date = Object.fromEntries(parts.map(part => [part.type, Number(part.value)]));
    const monday = Date.UTC(1970, 0, 5);
    let index = Math.floor((Date.UTC(date.year, date.month - 1, date.day) - monday) / 604800000);
    const showPick = () => {
      const pick = picks[index % picks.length];
      link.textContent = pick.title;
      link.href = pick.url;
      time.dateTime = pick.date;
      time.textContent = pick.label;
    };
    showPick();
    next.hidden = picks.length < 2;
    next.addEventListener('click', () => {
      index++;
      showPick();
    });
  }

  const fontInc = document.getElementById('font-inc');
  const fontDec = document.getElementById('font-dec');
  const contrastToggle = document.getElementById('contrast-toggle');
  const motionToggle = document.getElementById('motion-toggle');

  const setPressedState = (button, enabled, label) => {
    if (!button) return;
    button.setAttribute('aria-pressed', enabled ? 'true' : 'false');
    button.setAttribute('title', enabled ? `${label} enabled` : `${label} disabled`);
    button.classList.toggle('bg-purple-600', enabled);
    button.classList.toggle('border-purple-600', enabled);
    button.classList.toggle('text-white', enabled);
  };

  const applyA11y = () => {
    const size = parseFloat(getPreference('fontScale') || '1');
    const highContrast = getPreference('highContrast') === '1';
    const reduceMotion = getPreference('reduceMotion') === '1';

    requestAnimationFrame(() => {
      document.documentElement.style.setProperty('font-size', `${size * 100}%`);
      document.documentElement.classList.toggle('contrast', highContrast);
      document.documentElement.classList.toggle('reduce-motion', reduceMotion);

      setPressedState(contrastToggle, highContrast, 'Contrast');
      setPressedState(motionToggle, reduceMotion, 'Reduce motion');
    });
  };

  applyA11y();

  if (fontInc) {
    fontInc.addEventListener('click', () => {
      const size = Math.min(1.5, parseFloat(getPreference('fontScale') || '1') + 0.1);
      savePreference('fontScale', String(size));
      applyA11y();
    });
  }

  if (fontDec) {
    fontDec.addEventListener('click', () => {
      const size = Math.max(0.8, parseFloat(getPreference('fontScale') || '1') - 0.1);
      savePreference('fontScale', String(size));
      applyA11y();
    });
  }

  if (contrastToggle) {
    contrastToggle.addEventListener('click', () => {
      const next = getPreference('highContrast') === '1' ? '0' : '1';
      savePreference('highContrast', next);
      applyA11y();
    });
  }

  if (motionToggle) {
    motionToggle.addEventListener('click', () => {
      const next = getPreference('reduceMotion') === '1' ? '0' : '1';
      savePreference('reduceMotion', next);
      applyA11y();
    });
  }

  const hamburger = document.getElementById('hamburger');
  const primaryNav = document.getElementById('primary-nav');

  if (hamburger && primaryNav) {
    hamburger.setAttribute('aria-expanded', primaryNav.classList.contains('hidden') ? 'false' : 'true');
    hamburger.addEventListener('click', () => {
      const isHidden = primaryNav.classList.toggle('hidden');
      hamburger.classList.toggle('open', !isHidden);
      hamburger.setAttribute('aria-expanded', isHidden ? 'false' : 'true');
    });

    window.matchMedia('(min-width: 48rem)').addEventListener('change', (event) => {
      if (!event.matches) return;
      primaryNav.classList.add('hidden');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  }

  const a11yToggle = document.getElementById('a11y-toggle');
  const a11yMenu = document.getElementById('a11y-menu');

  if (a11yToggle && a11yMenu) {
    const closeMenu = () => {
      a11yMenu.classList.add('hidden');
      a11yToggle.setAttribute('aria-expanded', 'false');
    };

    const openMenu = () => {
      a11yMenu.classList.remove('hidden');
      a11yToggle.setAttribute('aria-expanded', 'true');
    };

    a11yToggle.addEventListener('click', (event) => {
      event.stopPropagation();
      if (a11yMenu.classList.contains('hidden')) {
        openMenu();
      } else {
        closeMenu();
      }
    });

    document.addEventListener('click', (event) => {
      if (a11yMenu.classList.contains('hidden')) return;
      const within = a11yMenu.contains(event.target) || a11yToggle.contains(event.target);
      if (!within) closeMenu();
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMenu();
    });
  }

  const fontToggle = document.getElementById('font-toggle');

  if (fontToggle) {
    const applyFontPref = (enabled) => {
      document.documentElement.classList.toggle('system-fonts', enabled);
      fontToggle.textContent = enabled ? 'Web Fonts' : 'System Fonts';
      fontToggle.setAttribute('aria-pressed', enabled ? 'true' : 'false');
      fontToggle.setAttribute('aria-label', enabled ? 'Switch to web fonts' : 'Switch to system fonts');
      fontToggle.setAttribute('title', enabled ? 'Switch to web fonts' : 'Switch to system fonts');
    };

    fontToggle.addEventListener('click', () => {
      const next = !document.documentElement.classList.contains('system-fonts');
      applyFontPref(next);
      savePreference('systemFonts', next ? '1' : '0');
    });

    applyFontPref(getPreference('systemFonts') === '1');
  }

  normalizeCodeBlocks();
})();
