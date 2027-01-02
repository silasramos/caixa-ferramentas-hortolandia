#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Painel local de banners Shopee — Base Útil (100% biblioteca padrão do Python).
Executa em http://127.0.0.1:8765, salva src/data/banners_baseutil.json e gera
automaticamente src/data/shopeeResultBanners.ts tipado para o Astro.
"""

from __future__ import annotations

import datetime as dt
import http.server
import json
import os
import re
import socketserver
import threading
import urllib.parse
import webbrowser
from pathlib import Path

HOST = "127.0.0.1"
PORT = 8765

ROOT = Path(__file__).resolve().parent.parent
PAGES_DIR = ROOT / "src" / "pages"
JSON_PATH = ROOT / "src" / "data" / "banners_baseutil.json"
TS_PATH = ROOT / "src" / "data" / "shopeeResultBanners.ts"

CATEGORIES = [
    ("reforma_pintura", "Reforma, Pintura e Construção"),
    ("churrasco", "Churrasco"),
    ("embalagens_mudanca", "Frete, Embalagens e Mudança"),
    ("comercio_lojista", "MEI, Vendas e Lojista"),
    ("papelaria_escritorio", "Papelaria e Escritório"),
    ("financas_organizacao", "Finanças, CLT e Organização"),
    ("automotivo_energia", "Automotivo e Energia"),
    ("geral", "Geral / Utilidades"),
]


def default_fallback() -> dict:
    return {
        "url": "https://shopee.com.br/search?keyword=organizacao%20utilidades%20casa%20escritorio",
        "title": "Utilidades para Casa, Trabalho e Dia a Dia na Shopee",
        "badge": "Seleção fixa • Shopee",
        "cta": "Ver categoria na Shopee",
        "fallbackCategory": "geral",
    }


def extract_page_title(file_path: Path) -> str:
    try:
        text = file_path.read_text(encoding="utf-8")
    except Exception:
        return file_path.stem.replace("-", " ").title()

    m = re.search(r"<h1[^>]*>(.*?)</h1>", text, flags=re.S | re.I)
    if m:
        clean = re.sub(r"<[^>]+>", " ", m.group(1))
        clean = re.sub(r"\{[^}]*\}", "", clean)
        clean = re.sub(r"\s+", " ", clean).strip()
        if clean:
            return clean

    m2 = re.search(r"title\s*=\s*['\"]([^'\"]+)['\"]", text)
    if m2:
        return m2.group(1).strip()

    return file_path.stem.replace("-", " ").title()


def scan_project_tool_routes() -> list[dict]:
    """Encontra todas as páginas .astro em src/pages que usam ToolShell ou ResultShopeeBanner."""
    found: list[dict] = []
    if not PAGES_DIR.exists():
        return found

    for astro_file in sorted(PAGES_DIR.rglob("*.astro")):
        rel = astro_file.relative_to(PAGES_DIR).as_posix()
        if rel in {"404.astro", "index.astro"}:
            continue
        try:
            content = astro_file.read_text(encoding="utf-8")
        except Exception:
            continue
        if "ToolShell" not in content and "ResultShopeeBanner" not in content:
            continue

        if rel == "[cidade]/frete.astro":
            for slug, label in [
                ("campinas", "Campinas-SP"),
                ("hortolandia", "Hortolândia-SP"),
                ("sumare", "Sumaré-SP"),
            ]:
                found.append({
                    "rota": f"/{slug}/frete",
                    "nome": f"Calculadora de Frete em {label}",
                })
            continue
        if "[" in rel:
            continue

        route = "/" + re.sub(r"(/index)?\.astro$", "", rel)
        route = route.rstrip("/") or "/"
        found.append({
            "rota": route,
            "nome": extract_page_title(astro_file),
        })
    return found


def load_data() -> dict:
    if JSON_PATH.exists():
        data = json.loads(JSON_PATH.read_text(encoding="utf-8"))
    else:
        data = {
            "versao": 1,
            "atualizadoEm": dt.date.today().isoformat(),
            "fallback": default_fallback(),
            "banners": [],
        }

    data.setdefault("versao", 1)
    data.setdefault("fallback", default_fallback())
    data.setdefault("banners", [])
    return data


def merge_project_routes(data: dict) -> tuple[dict, int]:
    """Adiciona rotas novas de src/pages sem apagar nenhum link já preenchido."""
    existing = {item["rota"]: item for item in data.get("banners", [])}
    scanned = scan_project_tool_routes()
    added = 0

    for info in scanned:
        rota = info["rota"]
        if rota not in existing:
            existing[rota] = {
                "rota": rota,
                "nome": info["nome"],
                "fallbackCategory": "geral",
                "badge": "Seleção fixa • Shopee",
                "title": "Utilidades recomendadas na Shopee",
                "cta": "Ver categoria na Shopee",
                "url": "",
            }
            added += 1
        elif not existing[rota].get("nome"):
            existing[rota]["nome"] = info["nome"]

    data["banners"] = sorted(existing.values(), key=lambda x: x["rota"])
    return data, added


def ts_escape(value: str) -> str:
    return (
        value.replace("\\", "\\\\")
        .replace("'", "\\'")
        .replace("\r", " ")
        .replace("\n", " ")
        .strip()
    )


def generate_ts(data: dict) -> str:
    valid_cats = {c[0] for c in CATEGORIES}
    fb = data.get("fallback") or default_fallback()
    fb_cat = fb.get("fallbackCategory", "geral")
    if fb_cat not in valid_cats:
        fb_cat = "geral"

    lines = [
        "// ARQUIVO GERADO AUTOMATICAMENTE PELO PAINEL LOCAL:",
        "// ferramentas_banners/painel_banners.py",
        "// Fonte de verdade editável: src/data/banners_baseutil.json",
        "",
        "export type ShopeeFallbackCategory =",
    ]
    for i, (cat_id, _) in enumerate(CATEGORIES):
        sep = ";" if i == len(CATEGORIES) - 1 else ""
        lines.append(f"  | '{cat_id}'{sep}")

    lines.extend([
        "",
        "export interface ShopeeResultBannerConfig {",
        "  url: string;",
        "  title: string;",
        "  badge: string;",
        "  cta: string;",
        "  fallbackCategory: ShopeeFallbackCategory;",
        "}",
        "",
        "export const shopeeResultBannerFallback: ShopeeResultBannerConfig = {",
        f"  url: '{ts_escape(str(fb.get('url', '')))}',",
        f"  title: '{ts_escape(str(fb.get('title', 'Utilidades na Shopee')))}',",
        f"  badge: '{ts_escape(str(fb.get('badge', 'Seleção fixa • Shopee')))}',",
        f"  cta: '{ts_escape(str(fb.get('cta', 'Ver categoria na Shopee')))}',",
        f"  fallbackCategory: '{fb_cat}',",
        "};",
        "",
        "export const shopeeResultBannersPorRota: Record<string, ShopeeResultBannerConfig> = {",
    ])

    for item in sorted(data.get("banners", []), key=lambda x: x["rota"]):
        rota = str(item.get("rota", "")).strip().rstrip("/") or "/"
        cat = str(item.get("fallbackCategory", "geral"))
        if cat not in valid_cats:
            cat = "geral"
        lines.extend([
            f"  '{ts_escape(rota)}': {{",
            f"    url: '{ts_escape(str(item.get('url', '')))}',",
            f"    title: '{ts_escape(str(item.get('title', 'Utilidades na Shopee')))}',",
            f"    badge: '{ts_escape(str(item.get('badge', 'Seleção fixa • Shopee')))}',",
            f"    cta: '{ts_escape(str(item.get('cta', 'Ver categoria na Shopee')))}',",
            f"    fallbackCategory: '{cat}',",
            "  },",
        ])

    lines.extend([
        "};",
        "",
        "export function normalizarRotaShopee(pathname: string): string {",
        "  const limpa = pathname.split('?')[0].split('#')[0].replace(/\\/+$/, '');",
        "  return limpa || '/';",
        "}",
        "",
        "export function getShopeeResultBanner(pathname: string): {",
        "  config: ShopeeResultBannerConfig;",
        "  usouFallback: boolean;",
        "} | null {",
        "  const rota = normalizarRotaShopee(pathname);",
        "  if (Object.prototype.hasOwnProperty.call(shopeeResultBannersPorRota, rota)) {",
        "    const especifico = shopeeResultBannersPorRota[rota];",
        "    if (!especifico.url.trim()) return null;",
        "    return { config: especifico, usouFallback: false };",
        "  }",
        "  if (!shopeeResultBannerFallback.url.trim()) return null;",
        "  return { config: shopeeResultBannerFallback, usouFallback: true };",
        "}",
        "",
    ])
    return "\n".join(lines)


def save_all(data: dict) -> dict:
    data["versao"] = 1
    data["atualizadoEm"] = dt.datetime.now().strftime("%Y-%m-%d %H:%M")
    data["banners"] = sorted(data.get("banners", []), key=lambda x: x["rota"])

    JSON_PATH.parent.mkdir(parents=True, exist_ok=True)
    JSON_PATH.write_text(
        json.dumps(data, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )
    TS_PATH.write_text(generate_ts(data), encoding="utf-8")

    total = len(data["banners"])
    preenchidos = sum(1 for b in data["banners"] if str(b.get("url", "")).strip())
    return {
        "ok": True,
        "atualizadoEm": data["atualizadoEm"],
        "total": total,
        "preenchidos": preenchidos,
        "pendentes": total - preenchidos,
    }


HTML_PAGE = r"""<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Painel de Banners Shopee — Base Útil</title>
  <style>
    :root {
      --bg: #111315;
      --surface: #181c22;
      --border: #2d333b;
      --text: #f3f4f6;
      --muted: #9ca3af;
      --brand: #38bdf8;
      --green: #22c55e;
      --amber: #f59e0b;
      --shopee: #ee4d2d;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: "Segoe UI", system-ui, -apple-system, sans-serif;
      background: var(--bg);
      color: var(--text);
      line-height: 1.45;
    }
    .wrap { max-width: 1180px; margin: 0 auto; padding: 20px 16px 80px; }
    header {
      display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px;
      padding-bottom: 16px; border-bottom: 1px solid var(--border);
    }
    h1 { margin: 0; font-size: 1.4rem; }
    .sub { color: var(--muted); font-size: 0.9rem; margin: 4px 0 0; }
    .stats { display: flex; flex-wrap: wrap; gap: 8px; margin: 16px 0; }
    .stat {
      background: var(--surface); border: 1px solid var(--border); border-radius: 12px;
      padding: 10px 14px; font-size: 0.85rem;
    }
    .stat strong { font-size: 1.15rem; margin-right: 4px; }
    .stat.ok strong { color: var(--green); }
    .stat.pend strong { color: var(--amber); }
    .toolbar {
      position: sticky; top: 0; z-index: 20;
      background: rgba(17,19,21,0.95); backdrop-filter: blur(6px);
      padding: 12px 0; border-bottom: 1px solid var(--border);
      display: flex; flex-wrap: wrap; gap: 8px; align-items: center;
    }
    input[type="text"], input[type="url"], input[type="search"], select {
      background: var(--bg); color: var(--text); border: 1px solid var(--border);
      border-radius: 10px; padding: 9px 11px; font-size: 0.88rem; width: 100%;
    }
    input:focus, select:focus { outline: none; border-color: var(--brand); }
    .search { flex: 1 1 260px; }
    .btn {
      border: 1px solid var(--border); background: var(--surface); color: var(--text);
      border-radius: 10px; padding: 9px 14px; font-size: 0.85rem; font-weight: 600;
      cursor: pointer; transition: .15s; white-space: nowrap;
    }
    .btn:hover { border-color: var(--brand); }
    .btn.primary { background: var(--green); border-color: var(--green); color: #07130b; }
    .btn.primary:hover { filter: brightness(1.08); }
    .btn.active { border-color: var(--brand); background: rgba(56,189,248,0.16); color: var(--brand); }
    .btn.small { padding: 6px 10px; font-size: 0.78rem; }
    .note {
      background: var(--surface); border: 1px solid var(--border); border-left: 3px solid var(--shopee);
      border-radius: 12px; padding: 12px 14px; font-size: 0.84rem; color: var(--muted); margin: 14px 0;
    }
    .note strong { color: var(--text); }
    .list { display: grid; gap: 12px; margin-top: 14px; }
    .card {
      background: var(--surface); border: 1px solid var(--border); border-radius: 14px;
      padding: 14px; display: grid; gap: 10px;
    }
    .card.has-link { border-left: 4px solid var(--green); }
    .card.no-link { border-left: 4px solid var(--amber); }
    .card-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; }
    .route { font-family: Consolas, monospace; font-size: 0.85rem; color: var(--brand); font-weight: 700; }
    .name { font-weight: 700; font-size: 0.96rem; margin-left: 8px; }
    .pill {
      font-size: 0.72rem; font-weight: 700; border-radius: 999px; padding: 3px 9px; text-transform: uppercase;
    }
    .pill.ok { background: rgba(34,197,94,0.16); color: #86efac; border: 1px solid rgba(34,197,94,0.4); }
    .pill.pend { background: rgba(245,158,11,0.16); color: #fde68a; border: 1px solid rgba(245,158,11,0.4); }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 8px; }
    .field label { display: block; font-size: 0.74rem; color: var(--muted); margin-bottom: 3px; }
    .url-row { display: flex; gap: 6px; align-items: center; }
    .toast {
      position: fixed; right: 18px; bottom: 18px; z-index: 50;
      background: #0d2616; border: 1px solid var(--green); color: #bbf7d0;
      padding: 11px 16px; border-radius: 12px; font-size: 0.86rem; font-weight: 600;
      box-shadow: 0 12px 30px rgba(0,0,0,0.5); display: none;
    }
    .toast.err { background: #2c1010; border-color: #ef4444; color: #fecaca; }
    .fallback-box { margin-top: 22px; background: var(--surface); border: 1px dashed var(--border); border-radius: 14px; padding: 14px; }
  </style>
</head>
<body>
  <div class="wrap">
    <header>
      <div>
        <h1>Painel de Banners Shopee — Base Útil</h1>
        <p class="sub">Cole seus links fixos de afiliado da Shopee e clique em <strong>Salvar tudo</strong>.</p>
      </div>
      <div style="display:flex; gap:8px; flex-wrap:wrap;">
        <button class="btn" id="btn-import">Importar/Atualizar rotas do projeto</button>
        <button class="btn primary" id="btn-save">Salvar tudo</button>
      </div>
    </header>

    <div class="note">
      <strong>Como funciona:</strong> ao deixar uma URL vazia, o banner simplesmente <strong>não aparece</strong> naquela calculadora (nenhum link quebrado!).
      Ao clicar em <strong>Salvar tudo</strong>, o painel atualiza <code>src/data/banners_baseutil.json</code> e gera <code>src/data/shopeeResultBanners.ts</code> pronto para o Astro.
      <br /><em>Obs.: o banner animado do topo (<code>ShopeeTopBanner.astro</code>) e o Melhor Envio exclusivo de <code>/frete</code> continuam separados e não são alterados por este painel.</em>
    </div>

    <div class="stats">
      <div class="stat"><strong id="st-total">0</strong> rotas detectadas</div>
      <div class="stat ok"><strong id="st-ok">0</strong> com link</div>
      <div class="stat pend"><strong id="st-pend">0</strong> sem link (ocultos)</div>
      <div class="stat" style="color:var(--muted)">Último salvamento: <span id="st-time">—</span></div>
    </div>

    <div class="toolbar">
      <input type="search" id="busca" class="search" placeholder="Buscar por rota, nome ou título... Ex.: tinta, mei, frete" />
      <button class="btn active" data-filtro="todas">Todas</button>
      <button class="btn" data-filtro="ok">Com link</button>
      <button class="btn" data-filtro="pend">Sem link</button>
    </div>

    <div id="lista" class="list"></div>

    <div class="fallback-box">
      <h2 style="margin:0 0 10px; font-size:1rem;">Banner padrão (fallback para futuras rotas não listadas)</h2>
      <div class="grid">
        <div class="field"><label>Badge</label><input type="text" id="fb-badge" /></div>
        <div class="field"><label>Título</label><input type="text" id="fb-title" /></div>
        <div class="field"><label>Texto do botão (CTA)</label><input type="text" id="fb-cta" /></div>
      </div>
      <div class="field" style="margin-top:8px;">
        <label>URL fixa da Shopee (deixe vazio para não usar fallback)</label>
        <input type="url" id="fb-url" placeholder="https://s.shopee.com.br/... ou https://shopee.com.br/..." />
      </div>
    </div>
  </div>

  <div id="toast" class="toast"></div>

  <script>
    const CATEGORIES = __CATEGORIES_JSON__;
    let state = { fallback: {}, banners: [], atualizadoEm: '—' };
    let filtro = 'todas';

    const elLista = document.getElementById('lista');
    const elBusca = document.getElementById('busca');
    const elToast = document.getElementById('toast');

    function showToast(msg, isErr = false) {
      elToast.textContent = msg;
      elToast.className = 'toast' + (isErr ? ' err' : '');
      elToast.style.display = 'block';
      clearTimeout(window._t);
      window._t = setTimeout(() => { elToast.style.display = 'none'; }, 3500);
    }

    function esc(s) {
      return String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
    }

    function updateStats() {
      const total = state.banners.length;
      const ok = state.banners.filter(b => (b.url || '').trim().length > 0).length;
      document.getElementById('st-total').textContent = total;
      document.getElementById('st-ok').textContent = ok;
      document.getElementById('st-pend').textContent = total - ok;
      document.getElementById('st-time').textContent = state.atualizadoEm || '—';
    }

    function render() {
      updateStats();
      const q = (elBusca.value || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
      const filtered = state.banners.filter((b) => {
        const has = (b.url || '').trim().length > 0;
        if (filtro === 'ok' && !has) return false;
        if (filtro === 'pend' && has) return false;
        if (!q) return true;
        const hay = `${b.rota} ${b.nome} ${b.title} ${b.fallbackCategory}`.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
        return hay.includes(q);
      });

      elLista.innerHTML = filtered.map((b) => {
        const idx = state.banners.indexOf(b);
        const has = (b.url || '').trim().length > 0;
        const opts = CATEGORIES.map(([id, label]) =>
          `<option value="${id}" ${b.fallbackCategory === id ? 'selected' : ''}>${esc(label)}</option>`
        ).join('');
        return `
          <div class="card ${has ? 'has-link' : 'no-link'}" data-idx="${idx}">
            <div class="card-head">
              <div><span class="route">${esc(b.rota)}/</span><span class="name">${esc(b.nome)}</span></div>
              <span class="pill ${has ? 'ok' : 'pend'}">${has ? 'Com link' : 'Sem link'}</span>
            </div>
            <div class="grid">
              <div class="field"><label>Badge</label><input type="text" data-k="badge" value="${esc(b.badge)}" /></div>
              <div class="field"><label>Título do banner</label><input type="text" data-k="title" value="${esc(b.title)}" /></div>
              <div class="field"><label>Texto do botão (CTA)</label><input type="text" data-k="cta" value="${esc(b.cta)}" /></div>
              <div class="field"><label>Categoria</label><select data-k="fallbackCategory">${opts}</select></div>
            </div>
            <div class="field">
              <label>URL fixa da Shopee (cole seu link de afiliado ou de categoria)</label>
              <div class="url-row">
                <input type="url" data-k="url" placeholder="https://s.shopee.com.br/... ou https://shopee.com.br/..." value="${esc(b.url)}" />
                <button type="button" class="btn small" data-action="test">Testar ↗</button>
                <button type="button" class="btn small" data-action="clear">Limpar</button>
              </div>
            </div>
          </div>
        `;
      }).join('') || '<p style="color:var(--muted)">Nenhuma rota encontrada.</p>';

      elLista.querySelectorAll('.card').forEach((card) => {
        const idx = Number(card.dataset.idx);
        card.querySelectorAll('input, select').forEach((inp) => {
          inp.addEventListener('input', () => {
            const k = inp.dataset.k;
            state.banners[idx][k] = inp.value;
            if (k === 'url') {
              const has = inp.value.trim().length > 0;
              card.className = 'card ' + (has ? 'has-link' : 'no-link');
              const pill = card.querySelector('.pill');
              pill.className = 'pill ' + (has ? 'ok' : 'pend');
              pill.textContent = has ? 'Com link' : 'Sem link';
              updateStats();
            }
          });
        });
        card.querySelector('[data-action="clear"]').addEventListener('click', () => {
          const inp = card.querySelector('[data-k="url"]');
          inp.value = '';
          inp.dispatchEvent(new Event('input'));
        });
        card.querySelector('[data-action="test"]').addEventListener('click', () => {
          const u = (state.banners[idx].url || '').trim();
          if (!u) return showToast('Cole uma URL antes de testar.', true);
          window.open(u, '_blank', 'noopener');
        });
      });

      document.getElementById('fb-badge').value = state.fallback.badge || '';
      document.getElementById('fb-title').value = state.fallback.title || '';
      document.getElementById('fb-cta').value = state.fallback.cta || '';
      document.getElementById('fb-url').value = state.fallback.url || '';
    }

    ['badge','title','cta','url'].forEach((k) => {
      document.getElementById('fb-' + k).addEventListener('input', (e) => {
        state.fallback[k] = e.target.value;
      });
    });

    elBusca.addEventListener('input', render);
    document.querySelectorAll('[data-filtro]').forEach((btn) => {
      btn.addEventListener('click', () => {
        filtro = btn.dataset.filtro;
        document.querySelectorAll('[data-filtro]').forEach(b => b.classList.toggle('active', b === btn));
        render();
      });
    });

    async function load() {
      const r = await fetch('/api/banners');
      state = await r.json();
      render();
    }

    document.getElementById('btn-save').addEventListener('click', async () => {
      const invalid = state.banners.find(b => {
        const u = (b.url || '').trim();
        return u && !/^https?:\/\//i.test(u);
      });
      if (invalid) {
        return showToast(`URL inválida em ${invalid.rota}: precisa começar com https://`, true);
      }
      const r = await fetch('/api/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(state),
      });
      const res = await r.json();
      if (res.ok) {
        state.atualizadoEm = res.atualizadoEm;
        updateStats();
        showToast(`Salvo! ${res.preenchidos} com link e ${res.pendentes} sem link.`);
      } else {
        showToast(res.error || 'Erro ao salvar.', true);
      }
    });

    document.getElementById('btn-import').addEventListener('click', async () => {
      const r = await fetch('/api/import', { method: 'POST' });
      const res = await r.json();
      if (res.ok) {
        state = res.data;
        render();
        showToast(`Rotas atualizadas! ${res.adicionadas} nova(s) adicionada(s), links preservados.`);
      }
    });

    load();
  </script>
</body>
</html>
"""


class Handler(http.server.BaseHTTPRequestHandler):
    def log_message(self, format, *args):
        return

    def _send_json(self, obj: dict, status: int = 200):
        raw = json.dumps(obj, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(raw)))
        self.end_headers()
        self.wfile.write(raw)

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path in {"/", "/index.html"}:
            html = HTML_PAGE.replace(
                "__CATEGORIES_JSON__",
                json.dumps(CATEGORIES, ensure_ascii=False),
            ).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(len(html)))
            self.end_headers()
            self.wfile.write(html)
            return

        if parsed.path == "/api/banners":
            data = load_data()
            self._send_json(data)
            return

        self.send_response(404)
        self.end_headers()

    def do_POST(self):
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path == "/api/save":
            length = int(self.headers.get("Content-Length", "0"))
            body = self.rfile.read(length).decode("utf-8")
            try:
                payload = json.loads(body)
                result = save_all(payload)
                self._send_json(result)
            except Exception as exc:
                self._send_json({"ok": False, "error": str(exc)}, status=400)
            return

        if parsed.path == "/api/import":
            data = load_data()
            data, added = merge_project_routes(data)
            self._send_json({"ok": True, "adicionadas": added, "data": data})
            return

        self.send_response(404)
        self.end_headers()


def main():
    os.chdir(ROOT)
    # Garante sincronização inicial se o JSON ainda não existir
    if not JSON_PATH.exists():
        data, _ = merge_project_routes(load_data())
        save_all(data)

    url = f"http://{HOST}:{PORT}"
    print("=" * 56)
    print("  Painel de Banners Shopee — Base Útil")
    print(f"  Abrindo em: {url}")
    print("  Para encerrar, feche esta janela ou pressione Ctrl+C.")
    print("=" * 56)

    socketserver.TCPServer.allow_reuse_address = True
    with socketserver.TCPServer((HOST, PORT), Handler) as httpd:
        threading.Timer(0.6, lambda: webbrowser.open(url)).start()
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nPainel encerrado.")


if __name__ == "__main__":
    main()
