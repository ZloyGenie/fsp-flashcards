(function () {
  window.FSP_APP = window.FSP_APP || {};

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderLatex(tex, displayMode) {
    if (window.katex && typeof window.katex.renderToString === 'function') {
      try {
        return window.katex.renderToString(tex.trim(), {
          displayMode: !!displayMode,
          throwOnError: false,
          strict: false
        });
      } catch (e) {
        // fallback below
      }
    }
    const cls = displayMode ? 'tex-fallback tex-display' : 'tex-fallback';
    return `<code class="${cls}">${escapeHtml(tex.trim())}</code>`;
  }

  function formatInlineMarkdown(text) {
    // Bold **...**, italic *...*, inline code `...`
    let html = escapeHtml(text);
    html = html.replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');
    html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    html = html.replace(/(^|[^*])\*([^*]+)\*/g, '$1<em>$2</em>');
    return html;
  }

  /**
   * Renders mixed Markdown + $$display$$ + $inline$ LaTeX safely to HTML.
   */
  function renderMath(input) {
    if (input === null || input === undefined) return '';
    const src = String(input);

    // Tokenize display math $$...$$ and inline math $...$
    const tokens = [];
    let i = 0;
    let buf = '';

    while (i < src.length) {
      if (src[i] === '\\' && src[i + 1] === '$') {
        buf += '$';
        i += 2;
        continue;
      }
      if (src[i] === '$' && src[i + 1] === '$') {
        const end = src.indexOf('$$', i + 2);
        if (end !== -1) {
          if (buf) { tokens.push({ type: 'text', value: buf }); buf = ''; }
          tokens.push({ type: 'display', value: src.slice(i + 2, end) });
          i = end + 2;
          continue;
        }
      }
      if (src[i] === '$') {
        let end = i + 1;
        while (end < src.length) {
          if (src[end] === '\\' && src[end + 1] === '$') { end += 2; continue; }
          if (src[end] === '$' && src[end + 1] !== '$') break;
          if (src[end] === '\n') { end = -1; break; }
          end++;
        }
        if (end > i + 1 && end < src.length && src[end] === '$') {
          if (buf) { tokens.push({ type: 'text', value: buf }); buf = ''; }
          tokens.push({ type: 'inline', value: src.slice(i + 1, end) });
          i = end + 1;
          continue;
        }
      }
      buf += src[i];
      i++;
    }
    if (buf) tokens.push({ type: 'text', value: buf });

    const mathHtml = [];
    let combined = '';
    for (const tok of tokens) {
      if (tok.type === 'display' || tok.type === 'inline') {
        const idx = mathHtml.length;
        mathHtml.push(
          tok.type === 'display'
            ? `<div class="math-block">${renderLatex(tok.value, true)}</div>`
            : `<span class="math-inline">${renderLatex(tok.value, false)}</span>`
        );
        combined += `\u0001MATH${idx}\u0001`;
      } else {
        combined += tok.value;
      }
    }

    const blocks = [];
    let listType = null;
    let listItems = [];

    function flushList() {
      if (!listType) return;
      blocks.push(`<${listType} class="md-list">${listItems.join('')}</${listType}>`);
      listType = null;
      listItems = [];
    }

    const lines = combined.split('\n');
    for (const rawLine of lines) {
      const ulMatch = rawLine.match(/^\s*-\s+(.*)$/);
      const olMatch = rawLine.match(/^\s*\d+\.\s+(.*)$/);
      if (ulMatch) {
        if (listType && listType !== 'ul') flushList();
        listType = 'ul';
        listItems.push(`<li>${formatInlineMarkdown(ulMatch[1])}</li>`);
      } else if (olMatch) {
        if (listType && listType !== 'ol') flushList();
        listType = 'ol';
        listItems.push(`<li>${formatInlineMarkdown(olMatch[1])}</li>`);
      } else {
        flushList();
        const trimmed = rawLine.trim();
        if (!trimmed) {
          blocks.push('<div class="md-spacer"></div>');
        } else if (/^\u0001MATH\d+\u0001$/.test(trimmed)) {
          blocks.push(trimmed);
        } else {
          blocks.push(`<div class="md-line">${formatInlineMarkdown(rawLine)}</div>`);
        }
      }
    }
    flushList();

    let out = blocks.join('');
    out = out.replace(/\u0001MATH(\d+)\u0001/g, (_, idx) => mathHtml[Number(idx)] || '');
    return out;
  }

  function stripMathForTextCheck(str) {
    return String(str || '')
      .replace(/\$\$?/g, '')
      .replace(/\\text\{([^}]*)\}/g, '$1')
      .replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g, '($1)/($2)')
      .replace(/\\sqrt\{([^}]*)\}/g, 'sqrt($1)')
      .replace(/\\cdot/g, '*')
      .replace(/\\times/g, 'x')
      .replace(/\\varphi/g, 'phi')
      .replace(/\\omega/g, 'omega')
      .replace(/\\alpha/g, 'alpha')
      .replace(/\\pi/g, 'pi')
      .replace(/[{}]/g, '')
      .replace(/\s+/g, ' ')
      .trim()
      .toLowerCase();
  }

  window.FSP_APP.escapeHtml = escapeHtml;
  window.FSP_APP.renderMath = renderMath;
  window.FSP_APP.stripMathForTextCheck = stripMathForTextCheck;
})();
