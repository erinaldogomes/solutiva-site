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

  var FONTE = 'system-ui,-apple-system,"Segoe UI",Roboto,sans-serif';
  /* o mesmo desenho do aviso dos outros endereços: cor cheia, texto em cima, "Privacidade" e os botões na linha de baixo */
  var CSS = '#cg-aviso{box-sizing:border-box;margin:0;background:#14272a;color:#fbf1dd;font:500 15px/1.35 ' + FONTE + ';text-align:left;padding:12px 14px;border-bottom:2px solid #5f8184}'
    + '#cg-aviso.cg-pe{position:fixed;left:0;right:0;top:0;z-index:2147483600;padding-top:calc(12px + env(safe-area-inset-top))}'
    + '#cg-aviso>div{max-width:560px;margin:0 auto}'
    + '#cg-aviso p{margin:0;color:inherit;font:inherit}'
    + '#cg-aviso>div>div{display:flex;gap:10px;align-items:center;margin-top:8px}'
    + '#cg-aviso a{display:inline-flex;align-items:center;min-height:44px;color:#fbf1dd;text-decoration:underline;text-underline-offset:3px}'
    + '#cg-aviso button{flex:1 1 0;min-width:0;min-height:44px;margin:0;padding:8px 14px;border:2px solid #fbf1dd;border-radius:12px;background:#fbf1dd;color:#14272a;font:700 16px/1.2 ' + FONTE + ';cursor:pointer;touch-action:manipulation}'
    + '@media (max-width:359px),(max-height:620px){#cg-aviso{font-size:13.5px;line-height:1.3;padding:8px 12px}#cg-aviso>div>div{gap:8px;margin-top:6px}#cg-aviso button{font-size:15px;padding:6px 8px}}'
    + '#cg-aviso button:focus-visible,#cg-aviso a:focus-visible{outline:3px solid #ff7a59;outline-offset:2px}'
    /* o aviso fica no topo e a página começa depois dele: nada fica por baixo. O que é preso no topo desce junto;
       o que mora no rodapé da tela (botões flutuantes, barra do formulário) não muda. */
    + 'html.cg-com-aviso{scroll-padding-top:var(--cg-aviso)}'
    + 'html.cg-com-aviso .topo,html.cg-com-aviso .abre,html.cg-com-aviso .mt{top:var(--cg-aviso)!important}'
    + 'html.cg-com-aviso .wz .prev,html.cg-com-aviso body.prev-on .prev{max-height:calc(92vh - var(--cg-aviso))}'
    + 'html.cg-com-aviso .abre{height:calc(100vh - var(--cg-aviso))!important;height:calc(100svh - var(--cg-aviso))!important}'
    + '@media (min-width:1000px){html.cg-com-aviso .palco .prev{top:calc(var(--cg-aviso) + 16px)!important}html.cg-com-aviso .indice-fixo,html.cg-com-aviso .port-vis{top:calc(120px + var(--cg-aviso))!important}}';

  var barra = null, olho = null, recuo = 0, recuoAntes = '';

  function medida() {
    if (!barra || !barra.classList.contains('cg-pe')) return;
    var h = barra.offsetHeight;
    document.documentElement.style.setProperty('--cg-aviso', h + 'px');
    document.body.style.paddingTop = (recuo + h) + 'px';
  }

  function fecha() {
    if (olho) { olho.disconnect(); olho = null; }
    window.removeEventListener('resize', medida);
    if (document.documentElement.classList.contains('cg-com-aviso')) document.body.style.paddingTop = recuoAntes;
    if (barra) barra.remove();
    barra = null;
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
    var caixa = document.createElement('div'), p = document.createElement('p'), link = document.createElement('a'), botoes = document.createElement('div');
    link.href = '/privacidade.html';
    link.textContent = 'Privacidade';
    if (SEM_MEDICAO) {
      p.textContent = 'Esta página guarda no seu aparelho só o necessário para funcionar.';
      botoes.appendChild(botao('Entendi', function () { grava(VISTO, '1'); }));
    } else {
      p.textContent = 'Aceita cookies para medir anúncios e uso do site? (Pixel da Meta e Clarity, que grava a navegação.)';
      botoes.appendChild(botao('Recusar', function () { grava(ESCOLHA, 'nao'); apagaCookies(); }));
      botoes.appendChild(botao('Aceitar', function () { grava(ESCOLHA, 'sim'); medir(); }));
    }
    botoes.insertBefore(link, botoes.firstChild);
    caixa.appendChild(p);
    caixa.appendChild(botoes);
    barra.appendChild(caixa);
    if (SEM_MEDICAO) {
      /* sem cabeçalho preso: entra no fluxo, no topo, e não cobre nada */
      document.body.insertBefore(barra, document.body.firstChild);
      return;
    }
    barra.className = 'cg-pe';
    recuoAntes = document.body.style.paddingTop;
    recuo = parseFloat(getComputedStyle(document.body).paddingTop) || 0;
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
