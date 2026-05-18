/* adapteam.ai shared UI state helpers.
   Renders loading skeletons, empty states, and error states into any container.
   Usage:
     UIStates.loading(el, { rows: 3, kind: 'uc-row' });
     UIStates.empty(el, { icon: '✨', title: 'No use cases yet', body: '...', cta: { label: 'Run discovery', href: '/onboarding/chat' } });
     UIStates.error(el, { message: 'Could not load use cases', onRetry: () => load() });
*/
(function () {
  const css = `
  .us-skel{display:flex;flex-direction:column;gap:12px;padding:8px 0}
  .us-skel-row{height:88px;border-radius:14px;background:linear-gradient(90deg,#EDEEF2 0%,#F5F6F8 50%,#EDEEF2 100%);background-size:600px 100%;animation:shimmer 1.4s linear infinite}
  .us-skel-row.compact{height:56px;border-radius:10px}
  .us-skel-row.tall{height:120px}
  .us-empty,.us-error{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:48px 24px;gap:10px;animation:fadeUp .5s var(--ease) both}
  .us-empty-icon,.us-error-icon{width:56px;height:56px;border-radius:16px;display:flex;align-items:center;justify-content:center;font-size:26px;margin-bottom:6px}
  .us-empty-icon{background:var(--blue-bg);color:var(--blue)}
  .us-error-icon{background:var(--red-bg);color:var(--red)}
  .us-empty-title,.us-error-title{font-family:var(--serif,Georgia);font-size:20px;font-weight:500;color:var(--t1);letter-spacing:-0.01em}
  .us-empty-body,.us-error-body{font-size:13px;color:var(--t2);max-width:360px;line-height:1.55}
  .us-cta{display:inline-flex;align-items:center;gap:6px;padding:10px 18px;border-radius:10px;background:var(--blue);color:#fff;font-weight:600;font-size:13px;text-decoration:none;border:none;cursor:pointer;margin-top:8px;transition:transform .2s var(--ease),box-shadow .2s var(--ease)}
  .us-cta:hover{transform:translateY(-1px);box-shadow:0 8px 20px rgba(1,67,255,0.25)}
  .us-cta.ghost{background:transparent;color:var(--t2);border:1px solid var(--border)}
  .us-cta.ghost:hover{background:var(--muted);color:var(--t1);box-shadow:none}
  `;
  if (!document.getElementById('us-styles')) {
    const s = document.createElement('style');
    s.id = 'us-styles';
    s.textContent = css;
    document.head.appendChild(s);
  }

  function esc(str) {
    return String(str == null ? '' : str).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  const UIStates = {
    loading(el, opts = {}) {
      if (!el) return;
      const rows = opts.rows || 3;
      const variant = opts.variant || '';
      const frag = [];
      for (let i = 0; i < rows; i++) {
        frag.push(`<div class="us-skel-row ${variant}" style="animation-delay:${i * 0.08}s"></div>`);
      }
      el.innerHTML = `<div class="us-skel">${frag.join('')}</div>`;
    },

    empty(el, opts = {}) {
      if (!el) return;
      const icon = esc(opts.icon || '✨');
      const title = esc(opts.title || 'Nothing here yet');
      const body = esc(opts.body || '');
      const cta = opts.cta;
      const ctaHtml = cta
        ? (cta.href
            ? `<a class="us-cta" href="${esc(cta.href)}">${esc(cta.label)} →</a>`
            : `<button class="us-cta" data-us-cta>${esc(cta.label)} →</button>`)
        : '';
      el.innerHTML = `
        <div class="us-empty">
          <div class="us-empty-icon">${icon}</div>
          <div class="us-empty-title">${title}</div>
          ${body ? `<div class="us-empty-body">${body}</div>` : ''}
          ${ctaHtml}
        </div>`;
      if (cta && !cta.href && typeof cta.onClick === 'function') {
        el.querySelector('[data-us-cta]')?.addEventListener('click', cta.onClick);
      }
    },

    error(el, opts = {}) {
      if (!el) return;
      const title = esc(opts.title || 'Something went wrong');
      const body = esc(opts.message || opts.body || 'We couldn\u2019t load this data. Please try again.');
      const retryLabel = esc(opts.retryLabel || 'Retry');
      el.innerHTML = `
        <div class="us-error">
          <div class="us-error-icon">!</div>
          <div class="us-error-title">${title}</div>
          <div class="us-error-body">${body}</div>
          ${opts.onRetry ? `<button class="us-cta" data-us-retry>${retryLabel} →</button>` : ''}
        </div>`;
      if (typeof opts.onRetry === 'function') {
        el.querySelector('[data-us-retry]')?.addEventListener('click', opts.onRetry);
      }
    },
  };

  window.UIStates = UIStates;
})();
