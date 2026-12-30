/* Aviso de cookies e medição do site (30/12/2026).
   Medição (Pixel da Meta, dataset "ClickGo Site" 1109603448661652, e Microsoft Clarity z1xe0alk23) só liga depois de "Aceitar".
   Sem resposta ou com "Recusar", nada é carregado da Meta nem da Microsoft.
   - A escolha fica no aparelho (cg_medicao = sim | nao). Para mudar: botão [data-cookies] na página de privacidade.
   - /acompanhar, /entrar e /conectar NUNCA medem (a chave do pedido vai no endereço): só o aviso "Entendi" (cg_aviso),
     no topo da página, que não vale como resposta sobre a medição.
   Clarity: mapa de calor e gravação da navegação, mascaramento padrão; no /esboco/ os campos, a revisão, a prévia e o
   "continuar" ainda levam data-clarity-mask="true".
   Arquivo próprio porque a CSP só aceita script do próprio site (sem script inline).
   - Lead: o esboco.js chama window.cgLead(tipo) quando o pedido é aceito; nenhum dado pessoal vai junto.
   - autoConfig desligado: o pixel não varre botões nem campos do formulário sozinho.
   - A medição não roda em teste local (localhost/127.0.0.1). */
(function () {
  var ID = '1109603448661652';
  var ESCOLHA = 'cg_medicao', VISTO = 'cg_aviso';
  var SEM_MEDICAO = /^\/(acompanhar|entrar|conectar)(\/|$)/.test(location.pathname);
  var LOCAL = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  var medindo = false;
  window.cgLead = function () {};

  function le(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function grava(k, v) { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { /* aparelho sem armazenamento */ } }

  function medir() {
    if (medindo || SEM_MEDICAO || LOCAL) return;
    medindo = true;
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = [];
      t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');

    (function (c, l, a, r, i, t, y) {
      c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
      t = l.createElement(r); t.async = 1; t.src = 'https://www.clarity.ms/tag/' + i;
      y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
    })(window, document, 'clarity', 'script', 'z1xe0alk23');

    fbq('set', 'autoConfig', false, ID);
    fbq('init', ID);
    fbq('track', 'PageView');

    window.cgLead = function (tipo) {
      try { fbq('track', 'Lead', { content_category: String(tipo || 'site').slice(0, 40) }); } catch (e) { /* sem pixel */ }
    };
  }

  /* cookies que o Pixel e o Clarity deixam neste site (os dos domínios deles só o navegador apaga) */
  function apagaCookies() {
    var h = location.hostname, raiz = h.split('.').slice(-3).join('.');
    ['_fbp', '_fbc', '_clck', '_clsk'].forEach(function (n) {
      ['', '; domain=' + h, '; domain=.' + h, '; domain=.' + raiz].forEach(function (d) {
        document.cookie = n + '=; Max-Age=0; path=/' + d;
      });
    });
  }

  var CSS = '#cg-aviso{box-sizing:border-box;background:#171310;color:#f6efe4;font:400 13px/1.35 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;text-align:left;padding:10px 12px;display:flex;flex-wrap:wrap;gap:8px 16px;align-items:center;justify-content:center}'
    + '#cg-aviso.cg-pe{position:fixed;left:0;right:0;bottom:0;z-index:2147483600;padding-bottom:calc(10px + env(safe-area-inset-bottom));border-top:2px solid #f6efe4}'
    + '#cg-aviso p{margin:0;flex:1 1 240px;max-width:620px;color:inherit;font:inherit}'
    + '#cg-aviso a{color:#f6efe4;text-decoration:underline}'
    + '#cg-aviso div{display:flex;gap:8px;flex:1 1 220px;max-width:300px}'
    + '#cg-aviso button{flex:1;min-height:40px;margin:0;padding:0 10px;border:2px solid #f6efe4;border-radius:8px;background:#f6efe4;color:#171310;font:700 14px/1 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;cursor:pointer}'
    + '#cg-aviso button:focus-visible,#cg-aviso a:focus-visible{outline:3px solid #ff7a59;outline-offset:2px}'
    /* até haver resposta, os botões flutuantes somem (senão caem sobre outros botões) */
    + 'html.cg-com-aviso .zap-flut,html.cg-com-aviso .flut{visibility:hidden}'
    /* a barra do formulário só fica presa em tela estreita (esboco.css) */
    + '@media (max-width:999px){html.cg-com-aviso .wz-nav{translate:0 calc(-1 * var(--cg-aviso))}}';

  var barra = null, vao = null, olho = null;

  function medida() {
    if (!barra || !vao) return;
    var h = barra.offsetHeight;
    document.documentElement.style.setProperty('--cg-aviso', h + 'px');
    vao.style.height = h + 'px';
  }

  function fecha() {
    if (olho) { olho.disconnect(); olho = null; }
    window.removeEventListener('resize', medida);
    if (barra) barra.remove();
    if (vao) vao.remove();
    barra = vao = null;
    document.documentElement.classList.remove('cg-com-aviso');
    document.documentElement.style.removeProperty('--cg-aviso');
  }

  function botao(texto, faz) {
    var b = document.createElement('button');
    b.type = 'button'; b.textContent = texto;
    b.addEventListener('click', function () { faz(); fecha(); });
    return b;
  }

  function mostra() {
    var estilo = document.createElement('style');
    estilo.textContent = CSS;
    document.head.appendChild(estilo);
    barra = document.createElement('section');
    barra.id = 'cg-aviso';
    barra.setAttribute('aria-label', 'Aviso de cookies');
    var p = document.createElement('p'), link = document.createElement('a'), botoes = document.createElement('div');
    link.href = '/privacidade.html';
    link.textContent = 'Privacidade';
    if (SEM_MEDICAO) {
      p.textContent = 'Esta página guarda no seu aparelho só o necessário para funcionar. ';
      botoes.appendChild(botao('Entendi', function () { grava(VISTO, '1'); }));
      botoes.style.flex = '0 0 96px';
      p.style.flex = '1 1 180px';
    } else {
      p.textContent = 'Aceita cookies para medir anúncios e uso do site? (Pixel da Meta e Clarity, que grava a navegação.) ';
      botoes.appendChild(botao('Recusar', function () { grava(ESCOLHA, 'nao'); apagaCookies(); }));
      botoes.appendChild(botao('Aceitar', function () { grava(ESCOLHA, 'sim'); medir(); }));
    }
    p.appendChild(link);
    barra.appendChild(p);
    barra.appendChild(botoes);
    if (SEM_MEDICAO) {
      /* sem cabeçalho preso: entra no fluxo, no topo, e não cobre nada */
      document.body.insertBefore(barra, document.body.firstChild);
      return;
    }
    barra.className = 'cg-pe';
    vao = document.createElement('div');
    vao.setAttribute('aria-hidden', 'true');
    document.body.appendChild(vao);
    document.body.appendChild(barra);
    document.documentElement.classList.add('cg-com-aviso');
    medida();
    window.addEventListener('resize', medida);
    if (window.ResizeObserver) { olho = new ResizeObserver(medida); olho.observe(barra); }
  }

  function comeca() {
    [].forEach.call(document.querySelectorAll('[data-cookies]'), function (b) {
      b.hidden = false;
      b.addEventListener('click', function () {
        grava(ESCOLHA, null);
        apagaCookies();
        location.reload();
      });
    });
    if (SEM_MEDICAO) { if (le(VISTO) !== '1') mostra(); return; }
    var escolha = le(ESCOLHA);
    if (escolha === 'sim') medir();
    else if (escolha === 'nao') apagaCookies();
    else {
      apagaCookies(); /* quem veio antes do aviso pode ter cookies da medição: saem até haver resposta */
      mostra();
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', comeca);
  else comeca();
})();
