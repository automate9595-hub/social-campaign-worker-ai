// Panel web. Sin librerías ni fuentes externas: HTML + CSS + JS puro (liviano).
// IMPORTANTE: dentro de este bloque no usar acentos graves ni la secuencia dólar-llave.
export const HTML = String.raw`<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Social Campaign</title>
<style>
:root{color-scheme:dark;
  --bg:#0c111c;--panel:#141b2b;--soft:#19223a;--line:#25304a;
  --ink:#e8edf8;--muted:#93a1bf;--accent:#6b8bff;--accent-ink:#0b1220;--accent-soft:#1d2a52;
  --ok:#4fd3a0;--ok-soft:#133a2e;--warn:#f3b84b;--warn-soft:#3a2d12;--bad:#ff7d92;--bad-soft:#431a25;
  --radius:14px;
 --font:ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;
}
:root[data-theme=light]{color-scheme:light;
 --bg:#eef1f6;--panel:#ffffff;--soft:#f4f6fb;--line:#dde3ee;
 --ink:#12203a;--muted:#5d6b85;--accent:#2b59ff;--accent-ink:#ffffff;--accent-soft:#e3eaff;
 --ok:#0f8a5f;--ok-soft:#dcf5ea;--warn:#a86400;--warn-soft:#fdf0d4;--bad:#c4314b;--bad-soft:#fde5ea;
}
.item.done{background:var(--ok-soft);border-color:var(--ok)}
.item.running{border-color:var(--warn)}
*{box-sizing:border-box}
html{-webkit-text-size-adjust:100%}
body{margin:0;background:var(--bg);color:var(--ink);font:15px/1.5 var(--font);min-height:100vh}
button,input,textarea,select{font:inherit;color:inherit}
:focus-visible{outline:2px solid var(--accent);outline-offset:2px}

/* Estructura */
.app{display:grid;grid-template-columns:232px 1fr;min-height:100vh}
.side{position:sticky;top:0;height:100vh;padding:22px 14px;border-right:1px solid var(--line);background:var(--panel);display:flex;flex-direction:column;gap:18px}
.brand{display:flex;align-items:center;gap:10px;padding:0 8px;font-weight:700;font-size:17px;letter-spacing:-.01em}
.logo{width:30px;height:30px;border-radius:9px;background:var(--accent);position:relative;flex:none}
.logo:before,.logo:after{content:"";position:absolute;left:7px;right:7px;height:3px;border-radius:2px;background:var(--accent-ink)}
.logo:before{top:10px}.logo:after{top:17px;right:12px}
nav{display:flex;flex-direction:column;gap:2px}
.tab{display:flex;align-items:center;gap:10px;padding:10px 12px;border:0;background:none;border-radius:10px;cursor:pointer;color:var(--muted);font-weight:600;text-align:left}
.tab:hover{background:var(--soft);color:var(--ink)}
.tab[aria-selected=true]{background:var(--accent-soft);color:var(--accent)}
.tab svg{width:18px;height:18px;flex:none;stroke:currentColor;fill:none;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
.tab .n{margin-left:auto;font-size:12px;background:var(--soft);color:var(--muted);border-radius:99px;padding:1px 8px}
.tab[aria-selected=true] .n{background:var(--accent);color:var(--accent-ink)}
.runner{margin-top:auto;border:1px solid var(--line);border-radius:12px;padding:12px;font-size:13px;background:var(--soft)}
.runner b{display:flex;align-items:center;gap:8px;font-size:13px}
.dot{width:9px;height:9px;border-radius:50%;background:var(--muted);flex:none}
.dot.on{background:var(--ok);box-shadow:0 0 0 0 var(--ok);animation:pulse 2s infinite}
.dot.warn{background:var(--warn)}
@keyframes pulse{70%{box-shadow:0 0 0 7px transparent}100%{box-shadow:0 0 0 0 transparent}}
.runner span{color:var(--muted);display:block;margin-top:4px;overflow-wrap:anywhere}

main{padding:28px clamp(16px,4vw,44px) 60px;max-width:980px;width:100%}
h1{margin:0 0 4px;font-size:26px;letter-spacing:-.02em}
.lead{margin:0 0 22px;color:var(--muted);max-width:60ch}
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-bottom:22px}
.stat{background:var(--panel);border:1px solid var(--line);border-radius:var(--radius);padding:12px 14px}
.stat b{display:block;font-size:24px;letter-spacing:-.02em;line-height:1.1}
.stat span{font-size:13px;color:var(--muted)}

.card{background:var(--panel);border:1px solid var(--line);border-radius:var(--radius);padding:18px;margin-bottom:16px}
.card h2{margin:0 0 12px;font-size:16px}
label.f{display:block;font-size:13px;font-weight:600;color:var(--muted);margin:12px 0 5px}
input[type=text],input[type=url],input[type=date],input[type=time],input[type=password],input[type=number],textarea,select{width:100%;padding:10px 12px;border:1px solid var(--line);border-radius:10px;background:var(--soft)}
input:focus,textarea:focus,select:focus{border-color:var(--accent);outline:none;box-shadow:0 0 0 3px var(--accent-soft)}
textarea{min-height:130px;resize:vertical}
.row{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}
.btn{border:1px solid transparent;border-radius:10px;padding:9px 16px;font-weight:650;cursor:pointer;background:var(--accent);color:var(--accent-ink)}
.btn:hover{filter:brightness(1.07)}
.btn:disabled{opacity:.55;cursor:default}
.btn.ghost{background:transparent;border-color:var(--line);color:var(--ink)}
.btn.ghost:hover{background:var(--soft)}
.btn.sm{padding:5px 11px;font-size:13px;border-radius:8px}
.btn.del{background:transparent;border-color:var(--line);color:var(--bad)}
.btn.del:hover{background:var(--bad-soft)}

.list{display:flex;flex-direction:column;gap:8px}
.item{display:flex;gap:12px;align-items:flex-start;justify-content:space-between;border:1px solid var(--line);border-radius:12px;padding:12px 14px;background:var(--soft)}
.item .t{min-width:0}
.item .t b{display:block;overflow-wrap:anywhere}
.item .t small{display:block;color:var(--muted);overflow-wrap:anywhere}
.item .t p{margin:6px 0 0;white-space:pre-wrap;overflow-wrap:anywhere;color:var(--muted);font-size:14px;max-height:5.2em;overflow:hidden}
.item .b{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end;flex:none}
.empty{border:1px dashed var(--line);border-radius:12px;padding:22px;text-align:center;color:var(--muted)}
.badge{display:inline-block;font-size:12px;font-weight:700;padding:2px 9px;border-radius:99px;background:var(--soft);color:var(--muted);margin-left:6px;vertical-align:1px}
.badge.pending{background:var(--accent-soft);color:var(--accent)}
.badge.ready,.badge.running{background:var(--warn-soft);color:var(--warn)}
.badge.done{background:var(--ok-soft);color:var(--ok)}
.badge.failed{background:var(--bad-soft);color:var(--bad)}
.err{color:var(--bad);font-size:13px;margin-top:4px;overflow-wrap:anywhere}

.thumbs{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
.th{position:relative;width:64px;height:64px;border-radius:10px;overflow:hidden;border:1px solid var(--line);background:var(--soft)}
.th img{width:100%;height:100%;object-fit:cover;display:block}
.th button{position:absolute;top:2px;right:2px;width:20px;height:20px;border:0;border-radius:50%;background:rgba(10,14,25,.75);color:#fff;font-size:13px;line-height:20px;padding:0;cursor:pointer}
.drop{display:flex;align-items:center;justify-content:center;gap:8px;border:1.5px dashed var(--line);border-radius:12px;padding:14px;color:var(--muted);cursor:pointer;margin-top:12px;font-weight:600}
.drop:hover{border-color:var(--accent);color:var(--accent)}
.drop input{display:none}

.pick{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:8px;margin-top:6px}
.pick label{display:flex;gap:8px;align-items:center;border:1px solid var(--line);border-radius:10px;padding:8px 10px;background:var(--soft);cursor:pointer;overflow-wrap:anywhere}
.pick input{width:auto;accent-color:var(--accent)}
.seg{display:inline-flex;border:1px solid var(--line);border-radius:10px;overflow:hidden;margin:2px 0 4px}
.seg button{border:0;background:var(--soft);padding:8px 14px;cursor:pointer;font-weight:600;color:var(--muted)}
.seg button[aria-pressed=true]{background:var(--accent);color:var(--accent-ink)}

#toast{position:fixed;left:50%;bottom:22px;transform:translate(-50%,20px);opacity:0;pointer-events:none;background:var(--ink);color:var(--bg);padding:10px 16px;border-radius:10px;font-weight:600;max-width:calc(100vw - 32px);transition:opacity .2s,transform .2s;z-index:9}
#toast.show{opacity:1;transform:translate(-50%,0)}
#toast.bad{background:var(--bad);color:#fff}
[hidden]{display:none!important}
.cal{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px;text-align:center}
.cal button{min-height:50px;border:1px solid var(--line);border-radius:8px;background:var(--soft);cursor:pointer;padding:2px}
.cal button small{display:block;color:var(--accent);font-weight:700;min-height:1.4em}
.cal button.sel{border:2px solid var(--accent);background:var(--accent-soft)}
.cal button.ok{background:var(--ok-soft)}
.chips{display:flex;flex-wrap:wrap;gap:6px}
.chips label{border:1px solid var(--line);border-radius:8px;padding:5px 9px;background:var(--soft);cursor:pointer}

#mbar{display:none;align-items:center;gap:8px;font-size:13px;color:var(--muted);margin:-10px 0 14px}
@media (max-width:820px){
 .app{display:block}
 .side{position:fixed;inset:auto 0 0 0;height:auto;z-index:5;flex-direction:row;padding:6px 8px;border-right:0;border-top:1px solid var(--line);gap:0}
 .brand,.runner{display:none}
 nav{flex-direction:row;width:100%;justify-content:space-between}
 .tab{flex-direction:column;gap:2px;font-size:11px;padding:6px 4px;flex:1;align-items:center;text-align:center}
 .tab .n{display:none}
 main{padding:18px 16px 96px}
 .stats{grid-template-columns:repeat(2,1fr)}
 .row{grid-template-columns:1fr}
 .item{flex-direction:column}.item .b{justify-content:flex-start}
 #mbar{display:flex}
}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
/* ===== Estilo: negro y dorado (por defecto) / blanco, rosa y celeste. Sin imágenes ni fuentes externas. ===== */
:root,:root[data-theme=dark]{color-scheme:dark;--bg:#070a15;--panel:rgba(20,26,48,.74);--soft:rgba(150,165,255,.065);--line:rgba(130,150,255,.17);
 --ink:#eaf0ff;--muted:#97a3c8;--accent:#9d8cff;--accent-ink:#0b0f24;--accent-soft:rgba(124,108,255,.17);
 --grad:linear-gradient(135deg,#7c6cff,#3dd6f5);--glow1:rgba(124,108,255,.22);--glow2:rgba(61,214,245,.13);--shadow:0 8px 26px rgba(2,4,16,.5);--shine:rgba(190,200,255,.10);
 --ok:#3ddc97;--ok-soft:rgba(61,220,151,.13);--warn:#ffb84d;--bad:#ff6b7d;--radius:16px}
:root[data-theme=light]{color-scheme:light;--bg:#f4f6ff;--panel:rgba(255,255,255,.82);--soft:rgba(99,102,241,.055);--line:rgba(90,105,200,.20);
 --ink:#1b2140;--muted:#5f688f;--accent:#4f46e5;--accent-ink:#ffffff;--accent-soft:rgba(99,102,241,.12);
 --grad:linear-gradient(135deg,#5b50f0,#1fa2ff);--glow1:rgba(124,108,255,.20);--glow2:rgba(61,200,245,.20);--shadow:0 8px 24px rgba(70,80,170,.13);--shine:#ffffff;
 --ok:#0f9d6b;--ok-soft:rgba(16,170,115,.11);--warn:#c77a00;--bad:#d6334b;--radius:16px}
body{background:radial-gradient(circle at 12% 0,var(--glow1),transparent 45%),radial-gradient(circle at 100% 100%,var(--glow2),transparent 50%),var(--bg);background-attachment:fixed}
h1{font-weight:780;font-size:30px;letter-spacing:-.025em}
h1:after{content:"";display:block;width:54px;height:3px;border-radius:3px;background:var(--grad);margin:6px 0 4px}
.side,.card,.stat,.runner{background:var(--panel);border-color:var(--line);box-shadow:var(--shadow),inset 0 1px 0 var(--shine)}
.card,.stat{border-radius:18px}
.stat b{color:var(--accent);font-weight:800}
.logo{background:var(--grad)}
.tab{border:1px solid transparent}
.tab[aria-selected=true]{background:var(--accent-soft);border-color:var(--line);box-shadow:inset 3px 0 0 var(--accent)}
.tab[aria-selected=true] .n,.btn,.seg button[aria-pressed=true]{background:var(--grad);color:var(--accent-ink)}
.btn{box-shadow:0 3px 10px var(--glow1);transition:transform .12s}
.btn:hover{transform:translateY(-1px)}
.btn.ghost,.btn.del{background:var(--soft);box-shadow:none;border-color:var(--line)}
.btn.ghost{color:var(--ink)}.btn.del{color:var(--bad)}
select option{background:var(--bg);color:var(--ink)}
.item{border-radius:14px;box-shadow:inset 0 1px 0 var(--shine)}
.item:hover{border-color:var(--accent)}
.item.done{background:var(--ok-soft);border-color:var(--ok)}
.item.failed{box-shadow:inset 4px 0 0 var(--bad)}
.item.running{border-color:var(--warn);box-shadow:inset 4px 0 0 var(--warn)}
/* Grupos guardados */
#destinations{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:12px}
#destinations .item{flex-direction:column;justify-content:space-between;background:var(--panel)}
#destinations .item[data-i]:before{content:attr(data-i);display:flex;align-items:center;justify-content:center;width:42px;height:42px;flex:none;border-radius:13px;background:var(--grad);color:var(--accent-ink);font:800 18px var(--font)}
#destinations .t{width:100%}
#destinations .t small{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:12px}
#destinations .b{justify-content:flex-start}
#destinations .empty{grid-column:1/-1}
.pick label{border-radius:13px;padding:11px 12px}
.pick label:hover{border-color:var(--accent)}
.pick label:has(input:checked),.chips label:has(input:checked){border-color:var(--accent);background:var(--accent-soft);box-shadow:inset 0 0 0 1px var(--accent)}
.cal button{border-radius:11px}
/* Avisos */
#toast{left:auto;right:18px;top:18px;bottom:auto;transform:translateX(24px);background:var(--panel);color:var(--ink);border:1px solid var(--line);border-left:4px solid var(--accent);border-radius:14px;padding:14px 18px;box-shadow:var(--shadow);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);visibility:hidden;transition:opacity .2s,transform .2s,visibility .2s}
#toast.show{transform:none;visibility:visible}
#toast:before{content:"✓";margin-right:9px;color:var(--accent)}
#toast.bad{background:var(--panel);color:var(--ink);border-left-color:var(--bad)}
#toast.bad:before{content:"!";color:var(--bad);font-weight:800}
.dot.on{animation:none;box-shadow:0 0 8px var(--ok)}
@media (max-width:820px){.side{box-shadow:var(--shadow);background:var(--bg)}#toast{left:16px;right:16px}}
.checks{display:flex;flex-direction:column;gap:8px}
.checks div{display:flex;gap:10px;align-items:flex-start;padding:9px 12px;border-radius:12px;background:var(--soft);border:1px solid var(--line)}
.checks i{font-style:normal;font-weight:800;width:22px;height:22px;flex:none;display:flex;align-items:center;justify-content:center;border-radius:50%}
.chk-ok i{background:var(--ok-soft);color:var(--ok)}.chk-warn i{background:rgba(224,170,60,.2);color:var(--warn)}.chk-bad i{background:rgba(220,70,90,.2);color:var(--bad)}
.quick{border-color:var(--accent);background:linear-gradient(135deg,var(--accent-soft),var(--panel))}
.quick .btn{font-size:16px;padding:13px 22px}
.chk{display:flex;gap:8px;align-items:center;margin:10px 0}.hint{color:var(--muted);font-size:13px;margin:10px 0 0}
.stats{grid-template-columns:repeat(4,1fr)}
@media (max-width:820px){.stats{grid-template-columns:repeat(2,1fr)}.side{overflow-x:auto;justify-content:flex-start}.tab{flex:none;min-width:66px}}
/* ===== Retoque visual: Aurora (oscuro) y Brisa (claro) ===== */
.card,.stat,.side,.runner{position:relative}
.card:before,.stat:before{content:"";position:absolute;left:18px;right:18px;top:0;height:1px;background:linear-gradient(90deg,transparent,var(--accent),transparent);opacity:.55;pointer-events:none}
.card h2{font-size:17px;font-weight:700;letter-spacing:-.01em;display:flex;align-items:center;gap:9px}
.card h2:before{content:"";width:4px;height:16px;border-radius:3px;background:var(--grad)}
.stat b{background:var(--grad);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;font-size:28px}
.logo{box-shadow:0 4px 14px var(--glow1)}
.brand{font-weight:800;letter-spacing:-.02em}
.tab{border-radius:12px;font-weight:600}
.tab:hover{background:var(--soft)}
.tab[aria-selected=true]{background:linear-gradient(90deg,var(--accent-soft),transparent);box-shadow:inset 3px 0 0 var(--accent);color:var(--ink)}
.tab[aria-selected=true] svg{stroke:var(--accent)}
.tab .n{border-radius:99px;font-weight:700;background:var(--soft);color:var(--muted)}
.btn{border-radius:12px;font-weight:700;letter-spacing:.01em;box-shadow:0 6px 18px var(--glow1)}
.btn.ghost,.btn.del,.btn.sm{box-shadow:none}
.btn.ghost:hover{border-color:var(--accent);color:var(--accent)}
.btn.del:hover{border-color:var(--bad)}
input[type=text],input[type=url],input[type=number],input[type=password],input[type=time],input[type=date],textarea,select{border-radius:12px;border:1px solid var(--line);background:var(--soft);color:var(--ink);transition:border-color .15s,box-shadow .15s}
input:focus,textarea:focus,select:focus{outline:0;border-color:var(--accent);box-shadow:0 0 0 3px var(--accent-soft)}
::placeholder{color:var(--muted);opacity:.7}
.f{font-size:12.5px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:var(--muted)}
.item{border-radius:16px}
.item .t b{font-weight:700}
.item:hover{border-color:var(--accent);box-shadow:0 8px 22px var(--glow1)}
.tag{border-radius:99px;font-weight:700}
.item.done .t span:first-of-type,.item.done b+span{color:var(--ok)}
.pick label{border-radius:14px}
.pick label:has(input:checked),.chips label:has(input:checked){background:var(--accent-soft);border-color:var(--accent);box-shadow:inset 0 0 0 1px var(--accent)}
input[type=checkbox]{accent-color:var(--accent);width:17px;height:17px}
.seg button[aria-pressed=true]{background:var(--grad);color:var(--accent-ink)}
.cal button{border-radius:12px}
.cal button.sel{border-color:var(--accent);background:var(--accent-soft)}
.cal button small{color:var(--accent)}
.quick{border:1px solid var(--accent);background:linear-gradient(135deg,var(--accent-soft),transparent 70%),var(--panel)}
.quick .btn{font-size:16px;padding:14px 26px}
.dot.on{background:var(--ok);box-shadow:0 0 10px var(--ok)}
.dot.warn{background:var(--warn)}
#toast{border-left-color:var(--accent);border-radius:14px}
#toast:before{color:var(--accent)}
.checks div{border-radius:14px}
#login{background:radial-gradient(circle at 20% 10%,var(--glow1),transparent 45%),radial-gradient(circle at 90% 90%,var(--glow2),transparent 50%),var(--bg)}
#login .card{padding:26px;box-shadow:var(--shadow)}
#login h2{font-size:21px}
*{scrollbar-width:thin;scrollbar-color:var(--line) transparent}
#destinations{margin-top:14px}
/* Contador y pausa: siempre arriba a la derecha, en todas las pestañas */
#pill{position:fixed;top:10px;right:14px;z-index:60;display:flex;align-items:center;gap:7px;padding:4px 5px 4px 11px;border-radius:999px;background:var(--panel);border:1px solid var(--line);color:var(--muted);font:600 12px var(--font);box-shadow:0 2px 10px rgba(0,0,0,.18);opacity:.82;transition:opacity .15s}
#pill:hover{opacity:1}
#pill b{font-variant-numeric:tabular-nums;color:var(--ink);font-size:13px;letter-spacing:.01em}
#pill i{width:7px;height:7px;border-radius:50%;background:var(--muted)}
#pill.run i{background:var(--ok);box-shadow:0 0 7px var(--ok)}
#pill.off i{background:var(--warn)}
#pill button{border:0;background:var(--soft);color:var(--ink);width:26px;height:26px;border-radius:50%;cursor:pointer;font-size:12px;line-height:1;padding:0}
#pill button:hover{background:var(--accent-soft)}
#toast{top:52px!important}
@media (max-width:820px){#pill{top:auto;bottom:12px;right:10px}#toast{top:12px!important}}
</style>
</head>
<body>
<div class="app">
 <aside class="side">
  <div class="brand"><i class="logo"></i>Social Campaign</div>
  <nav id="tabs" role="tablist">
   <button class="tab" role="tab" data-tab="home"><svg viewBox="0 0 24 24"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>Inicio</button>
   <button class="tab" role="tab" data-tab="groups"><svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"/><path d="M16 5.2a3.2 3.2 0 0 1 0 5.6M18 14.8c1.7.7 3 2.4 3 5.2"/></svg>Grupos<span class="n" id="nGroups">0</span></button>
   <button class="tab" role="tab" data-tab="campaigns"><svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M7 9h10M7 13h6"/></svg>Campañas<span class="n" id="nCamps">0</span></button>
   <button class="tab" role="tab" data-tab="schedule"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>Publicar<span class="n" id="nQueue">0</span></button>
   <button class="tab" role="tab" data-tab="calendar"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>Calendario</button>
   <button class="tab" role="tab" data-tab="activity"><svg viewBox="0 0 24 24"><path d="M3 12h4l3-7 4 14 3-7h4"/></svg>Actividad</button>
   <button class="tab" role="tab" data-tab="capture"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3"/></svg>Capturador</button>
   <button class="tab" role="tab" data-tab="account"><svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6"/></svg>Cuenta</button>
  </nav>
  <div class="runner"><b><i class="dot" id="rDot"></i><span id="rTitle" style="margin:0;color:inherit">Worker de Windows</span></b><span id="rInfo">Sin conexión todavía</span></div>
 </aside>

 <main>
  <div id="mbar"><i class="dot" id="rDot2"></i><span id="rInfo2">Worker de Windows: sin conexión</span></div>
  <section id="tab-home" hidden>
   <h1>Inicio</h1>
   <p class="lead">Todo lo importante en una pantalla.</p>
  <div class="card"><b>Próxima publicación: </b><span id="timer" style="font-size:22px;font-weight:700;font-variant-numeric:tabular-nums">sin cola</span></div>
  <div class="stats">
   <div class="stat"><b id="sGroups">0</b><span>Grupos</span></div>
   <div class="stat"><b id="sCamps">0</b><span>Campañas</span></div>
   <div class="stat"><b id="sQueue">0</b><span>En cola</span></div>
   <div class="stat"><b id="sDone">0</b><span>Publicadas</span></div>
  </div>


   <div class="card quick">
    <h2>Publicar en todos los grupos</h2>
    <label class="f" for="qCamp">Campaña</label><select id="qCamp"></select>
    <label class="chk"><input type="checkbox" id="qSkip" checked> Saltar los grupos que ya recibieron esta campaña hoy</label>
    <div class="actions"><button class="btn" data-act="publishAll">Publicar en todos ahora</button></div>
    <p id="qInfo" class="hint">El worker publica de a un grupo, con pausa entre uno y otro, para cuidar tu cuenta.</p>
   </div>
  <div class="card" role="status"><h2>Control del worker</h2><b>Estado: </b><span id="extText">no detectada. Instalala o recargala y apretá F5.</span>
   <label class="f" for="fLimit">Máximo de publicaciones por día en esta PC (0 = sin máximo)</label>
   <input type="number" id="fLimit" min="0" value="0" style="width:110px">
   <div class="actions"><button class="btn sm" data-act="pauseW" id="bPause">Pausar worker</button><button class="btn sm" data-act="resumeW" id="bResume" hidden>Reanudar worker</button><button class="btn del sm" data-act="stopW">Detener ahora</button></div>
   </div>

   <div class="card">
    <h2>Revisión de funcionamiento</h2>
    <div id="checks" class="checks"></div>
    <div class="actions"><button class="btn ghost sm" data-act="runChecks">Revisar ahora</button></div>
   </div>
  </section>

  <section id="tab-account" hidden>
   <h1>Cuenta</h1>
   <p class="lead">Tu usuario, los ajustes y las cuentas de otras personas.</p>
   <div id="accountBox"></div>
   <div class="card"><h2>Ajustes</h2><div class="actions"><button class="btn ghost" data-act="theme">Cambiar tema</button><button class="btn ghost" data-act="sound">Probar sonidos</button></div></div>
  </section>

  <section id="tab-groups" hidden>
   <h1>Grupos</h1>
   <p class="lead">Los grupos de Facebook donde el worker va a publicar.</p>
   <div class="card">
    <h2>Agregar grupo</h2>
    <label class="f" for="destName">Nombre</label>
    <input type="text" id="destName" placeholder="Ej: Ventas Zona Norte">
    <label class="f" for="destUrl">Enlace del grupo</label>
    <input type="url" id="destUrl" placeholder="https://www.facebook.com/groups/...">
    <div class="actions"><button class="btn" data-act="addDest">Guardar grupo</button></div>
   </div>
   <div class="card">
    <h2>Agregar muchos a la vez</h2>
    <label class="f" for="bulk">Un grupo por línea: Nombre | enlace</label>
    <textarea id="bulk" placeholder="Ventas Zona Norte | https://www.facebook.com/groups/123"></textarea>
    <div class="actions"><button class="btn ghost" data-act="addBulk">Importar lista</button></div>
   </div>
   <div class="card" id="destBackupBar" hidden>
    <h2>Tus grupos no están en el panel</h2>
    <p id="destBackupText" class="lead" style="margin:0 0 4px"></p>
    <div class="actions"><button class="btn" data-act="restoreSrv" id="btnRestoreSrv" hidden>Restaurar copia del servidor</button><button class="btn" data-act="restoreLocal" id="btnRestoreLocal" hidden>Restaurar copia de este navegador</button></div>
   </div>
   <div class="card">
    <h2>Exportar e importar la lista</h2>
    <p class="lead" style="margin:0 0 4px">Bajá la lista a un archivo para tenerla a salvo, o cargá un archivo (.json o .txt). Los grupos que ya están no se duplican.</p>
    <div class="actions"><button class="btn ghost" data-act="expJson">Exportar (.json)</button><button class="btn ghost" data-act="expTxt">Exportar (.txt)</button><label class="btn ghost" style="cursor:pointer">Importar archivo<input type="file" id="impFile" accept=".json,.txt,.csv,text/plain,application/json" hidden></label></div>
   </div>
   <div class="actions"><button class="btn del" data-act="delAll">Eliminar todos los grupos</button></div>
   <div class="list" id="destinations"></div>
  </section>

  <section id="tab-campaigns" hidden>
   <h1>Campañas</h1>
   <p class="lead">El texto y las fotos que se publican. Cada campaña puede tener hasta 6 fotos.</p>
   <div class="card">
    <h2>Nueva campaña</h2>
    <label class="f" for="campName">Nombre interno</label>
    <input type="text" id="campName" placeholder="Ej: Oferta de noviembre">
    <label class="f" for="campContent">Texto de la publicación</label>
    <textarea id="campContent" placeholder="Lo que va a decir la publicación"></textarea>
    <label class="drop"><input type="file" id="campFiles" accept="image/*" multiple>+ Agregar fotos</label>
    <div class="thumbs" id="newThumbs"></div>
    <div class="actions">
     <button class="btn" data-act="addCamp" id="btnAddCamp">Guardar campaña</button>
     <button class="btn ghost" data-act="rewrite">Mejorar texto con Gemini</button>
    </div>
   </div>
   <div class="list" id="campaigns"></div>
  </section>

  <section id="tab-schedule" hidden>
   <h1>Publicar</h1>
   <p class="lead">Elegí una campaña y los grupos. El worker de Windows las publica de a una, con pausas entre cada grupo.</p>
   <div class="actions" style="margin:0 0 14px"><button class="btn del" data-act="clearQueue">Cancelar todas las publicaciones en cola</button></div>
   <div class="card">
    <h2>Nueva publicación</h2>
    <label class="f" for="jobCampaign">Campaña</label>
    <select id="jobCampaign"></select>
    <label class="f" for="fLetter">Empiezan con (una o varias letras: A, V)</label>
    <input type="text" id="fLetter" placeholder="Todas">
    <div class="row">
     <div><label class="f" for="fText">El nombre contiene</label><input type="text" id="fText"></div>
     <div><label class="f" for="fHist">Historial</label><select id="fHist"><option value="">Todos</option><option value="never">Nunca publicados</option><option value="notoday">Sin publicación hoy</option></select></div>
    </div>
    <div class="actions">
     <button class="btn ghost sm" data-act="selFiltered">Marcar los filtrados</button>
     <button class="btn ghost sm" data-act="selRandom">Marcar al azar</button>
     <input type="number" id="fCount" min="1" value="5" aria-label="Cantidad al azar" style="width:70px">
     <button class="btn ghost sm" data-act="allGroups">Todos</button>
     <button class="btn ghost sm" data-act="selNone">Ninguno</button>
     <button class="btn ghost sm" data-act="selInvert">Invertir</button>
    </div>
    <label class="f" id="selInfo">Grupos</label>
    <div class="pick" id="jobGroups"></div>
    <label class="f">Cuándo</label>
    <div class="seg"><button data-when="now" aria-pressed="true">Ahora</button><button data-when="later" aria-pressed="false">Elegir fecha y hora</button></div>
    <div class="row" id="whenRow" hidden>
     <div><label class="f" for="jobDate">Fecha</label><input type="date" id="jobDate"></div>
     <div><label class="f" for="jobTime">Hora</label><input type="time" id="jobTime"></div>
    </div>
    <label class="f" for="fGap">Minutos entre un grupo y otro</label>
    <input type="number" id="fGap" min="0" value="0" style="width:100px">
    <div class="actions"><button class="btn" data-act="schedule">Programar</button></div>
   </div>
   <h2 style="font-size:16px;margin:22px 0 10px">En cola y publicaciones de hoy</h2>
   <div class="actions" style="margin:0 0 10px"><button class="btn del sm" data-act="clearQueue">Cancelar toda la cola</button></div>
   <div class="list" id="queue"></div>
  </section>

  <section id="tab-calendar" hidden>
   <h1>Calendario</h1>
   <p class="lead">Tocá un día para ver qué sale. La PC tiene que quedar encendida, sin suspenderse y con Chrome abierto.</p>
   <div class="card">
    <div class="actions" style="margin:0 0 10px;align-items:center"><button class="btn ghost sm" data-act="prevMonth">Anterior</button><b id="calTitle"></b><button class="btn ghost sm" data-act="nextMonth">Siguiente</button></div>
    <div id="calGrid" class="cal"></div>
    <div class="list" id="calDay" style="margin-top:12px"></div>
   </div>
   <div class="card">
    <h2>Programar por mes o por año</h2>
    <label class="f" for="pCamp">Campaña</label><select id="pCamp"></select>
    <div class="row">
     <div><label class="f" for="pMode">Qué días</label><select id="pMode"><option value="months">Meses marcados</option><option value="days">Días que toco en el calendario</option></select></div>
     <div><label class="f" for="pYear">Año</label><select id="pYear"></select></div>
    </div>
    <div id="pMonthsBox">
     <label class="f">Meses <button class="btn ghost sm" data-act="allMonths">Enero a diciembre</button></label><div class="chips" id="pMonths"></div>
     <label class="f">Días de la semana</label><div class="chips" id="pWeek"></div>
    </div>
    <label class="f">Grupos <button class="btn ghost sm" data-act="pAll">Todos</button> <button class="btn ghost sm" data-act="pNone">Ninguno</button></label>
    <input type="text" id="pLetter" placeholder="Marcar los que empiezan con (ej: A, V)">
    <div class="pick" id="pGroups" style="max-height:220px;overflow:auto"></div>
    <label class="f" for="pDist">Cómo repartir</label>
    <select id="pDist"><option value="rotate">En orden, rotando los grupos</option><option value="random">Grupos al azar</option><option value="all">Todos los marcados, cada día</option></select>
    <div class="row">
     <div><label class="f" for="pTimes">Publicaciones por día (si rota o es al azar)</label><input type="number" id="pTimes" min="1" value="3"></div>
     <div><label class="f" for="pHour">Horario</label><select id="pHour"><option value="even">Repartido parejo</option><option value="random">Horas al azar</option></select></div>
     <div><label class="f" for="pFrom">Desde</label><input type="time" id="pFrom" value="09:00"></div>
     <div><label class="f" for="pTo">Hasta</label><input type="time" id="pTo" value="21:00"></div>
    </div>
    <div class="actions"><button class="btn" data-act="savePlan">Programar plan</button></div>
   </div>
  </section>

  <section id="tab-capture" hidden>
   <h1>Capturador de grupos</h1>
   <p class="lead">Activalo, andá a Facebook en este Chrome y entrá a tus grupos de a uno, unos 5 segundos en cada uno. Se guardan solos en Grupos. Lo que ya capturaste se conserva aunque lo vuelvas a activar.</p>
   <div class="card">
    <div class="actions" style="margin:0"><button class="btn" data-act="capStart" id="capStart">Activar capturador</button><button class="btn del" data-act="capStop" id="capStop" disabled>Stop</button></div>
    <div class="actions"><button class="btn" data-act="capScan" id="capScan">Capturar todos mis grupos (automático)</button></div>
    <p class="lead" style="margin:8px 0 0">El automático abre Facebook en una pestaña nueva, empieza en «Grupos a los que te has unido» y va bajando la lista de a uno, hasta el último. No cierres esa pestaña hasta que diga «Listo».</p>
    <div class="actions"><button class="btn ghost" data-act="capFlush" id="capFlush" disabled>Guardar pendientes ahora</button><button class="btn ghost" data-act="capExport">Exportar capturados</button></div>
    <p id="capInfo">Detenido.</p>
   </div>
   <div class="list" id="capList"></div>
  </section>

  <section id="tab-activity" hidden>
   <h1>Actividad</h1>
   <p class="lead">Publicaciones ya hechas y las que fallaron.</p>
   <div class="actions" style="margin:0 0 12px"><button class="btn ghost" data-act="refresh">Actualizar</button><button class="btn ghost" data-act="retryAll">Reintentar todas las fallidas</button></div>
   <div class="list" id="history"></div>
  </section>
 </main>
</div>
<div id="pill" title="Próxima publicación"><i></i><span>Próxima</span><b id="pillTime">--</b><button data-act="testSound" title="Probar sonido (hay que tocarlo una vez para activarlo)" id="pillSnd">&#128266;</button><button data-act="pillToggle" id="pillBtn" title="Pausar todo">&#10074;&#10074;</button></div>
<div id="toast" role="status" aria-live="polite"></div>

<script>
var TOKEN = "";
try{TOKEN=localStorage.getItem("sc_token")||""}catch(e){}
var S = {dest:[],camp:[],jobs:[],pending:[],when:"now",busy:false};
var $ = function(id){return document.getElementById(id)};

function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
var tt;
function toast(msg,bad){var t=$("toast");t.textContent=msg;t.className="show"+(bad?" bad":"");clearTimeout(tt);tt=setTimeout(function(){t.className=""},3200)}

async function api(path,method,body){
 var h={"X-Admin-Token":TOKEN};
 if(body)h["Content-Type"]="application/json";
 var r=await fetch(path,{method:method||"GET",headers:h,body:body?JSON.stringify(body):null});
 if(r.status===401&&TOKEN){TOKEN="";try{localStorage.removeItem("sc_token")}catch(e){}showLogin()}
 var d=await r.json().catch(function(){return {error:"Respuesta inválida del servidor"}});
 if(!r.ok)throw Error(d.error||("Error "+r.status));
 return d;
}
function fail(e){toast(e.message||String(e),true)}

/* ---------- Pestañas ---------- */
function showTab(name){
 ["home","groups","campaigns","schedule","calendar","activity","capture","account"].forEach(function(t){$("tab-"+t).hidden=(t!==name)});
 var bs=document.querySelectorAll(".tab");
 for(var i=0;i<bs.length;i++)bs[i].setAttribute("aria-selected",bs[i].dataset.tab===name?"true":"false");
 try{localStorage.setItem("sc_tab",name)}catch(e){}
}

/* ---------- Fechas ---------- */
function fmt(iso){
 if(!iso)return "";
 var d=new Date(iso);if(isNaN(d))return String(iso);
 return d.toLocaleString("es-AR",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"});
}
var LABEL={pending:"Programada",ready:"Lista",running:"Publicando",done:"Publicada",failed:"Falló"};

/* ---------- Render ---------- */
function renderAll(){
 var queue=S.jobs.filter(function(j){return j.status==="pending"||j.status==="ready"||j.status==="running"});
 var done=S.jobs.filter(function(j){return j.status==="done"});
 $("sGroups").textContent=S.dest.length;$("nGroups").textContent=S.dest.length;
 $("sCamps").textContent=S.camp.length;$("nCamps").textContent=S.camp.length;
 $("sQueue").textContent=S.queued;$("nQueue").textContent=S.queued;
 $("sDone").textContent=done.length;

 $("destinations").innerHTML=S.dest.map(function(x){
  return '<div class="item" data-i="'+esc((Array.from(String(x.name).replace(/^[^0-9A-Za-zÀ-ÿ]+/,"")||String(x.name))[0]||"?").toUpperCase())+'"><div class="t"><b>'+esc(x.name)+'</b><small>'+esc(x.destination_url||"Sin enlace: agregalo para poder publicar")+'</small></div>'+
   '<div class="b"><button class="btn ghost sm" data-act="toggleDest" data-id="'+x.id+'">'+(x.enabled?"Desactivar":"Activar")+'</button><button class="btn del sm" data-act="delDest" data-id="'+x.id+'">Eliminar</button></div></div>';
 }).join("")||'<div class="empty">Todavía no agregaste grupos.</div>';

 $("campaigns").innerHTML=S.camp.map(function(x){
  var th=(x.media||[]).map(function(m){
   return '<span class="th"><img alt="" src="'+esc(m.thumb||"")+'"><button title="Quitar foto" data-act="delMedia" data-id="'+m.id+'">×</button></span>';
  }).join("");
  return '<div class="item"><div class="t"><b>'+esc(x.name)+'</b><p>'+esc(x.content)+'</p>'+
   '<div class="thumbs">'+th+'</div></div>'+
   '<div class="b"><label class="btn ghost sm" style="cursor:pointer">+ Foto<input type="file" accept="image/*" multiple hidden data-addmedia="'+x.id+'"></label>'+
   '<button class="btn del sm" data-act="delCamp" data-id="'+x.id+'">Eliminar</button></div></div>';
 }).join("")||'<div class="empty">Todavía no creaste campañas.</div>';

 var sel=$("jobCampaign"),prev=sel.value;
 sel.innerHTML=S.camp.map(function(x){return '<option value="'+x.id+'">'+esc(x.name)+'</option>'}).join("");
 if(prev)sel.value=prev;
 var checked={};
 var cbs=document.querySelectorAll("#jobGroups input:checked");
 for(var i=0;i<cbs.length;i++)checked[cbs[i].value]=1;
 $("jobGroups").innerHTML=active().map(function(x){
  return '<label><input type="checkbox" value="'+x.id+'"'+(checked[x.id]?" checked":"")+'>'+esc(x.name)+'</label>';
 }).join("")||'<div class="empty" style="grid-column:1/-1">Primero agregá grupos.</div>';
 applyFilter();

 var hoy=new Date().toDateString();
 var shown=S.jobs.filter(function(j){return queue.indexOf(j)>=0||(j.finished_at&&new Date(j.finished_at).toDateString()===hoy)});
 $("queue").innerHTML=shown.map(jobHtml).join("")||'<div class="empty">No hay publicaciones en cola.</div>';
 var hist=S.jobs.filter(function(j){return j.status==="done"||j.status==="failed"});
 $("history").innerHTML=hist.map(jobHtml).join("")||'<div class="empty">Todavía no hay actividad.</div>';
}
function active(){
 return S.dest.filter(function(x){return x.enabled}).sort(function(a,b){return a.name.localeCompare(b.name,"es")});
}
/* ---------- Selección de grupos ---------- */
function norm(s){return String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()}
function matches(x){
 var letters=norm($("fLetter").value).split(/[\s,;]+/).filter(Boolean);
 var name=norm(x.name).replace(/^[^a-z0-9]+/,""),text=norm($("fText").value).trim(),h=$("fHist").value;
 if(letters.length&&!letters.some(function(l){return name.indexOf(l)===0}))return false;
 if(text&&norm(x.name).indexOf(text)<0)return false;
 var today=new Date().toDateString();
 if(h&&S.jobs.some(function(j){
  if(j.destination_id!==x.id||j.status==="failed")return false;
  if(h==="never")return j.status==="done";
  return new Date(j.finished_at||j.scheduled_at).toDateString()===today;
 }))return false;
 return true;
}
function boxes(){return Array.prototype.slice.call(document.querySelectorAll("#jobGroups input"))}
function visibleBoxes(){return boxes().filter(function(c){return !c.parentNode.hidden})}
function count(){
 $("selInfo").textContent="Grupos: "+boxes().filter(function(c){return c.checked}).length+" marcados, "+visibleBoxes().length+" a la vista";
}
function applyFilter(){
 var map={};S.dest.forEach(function(x){map[x.id]=x});
 boxes().forEach(function(c){var ok=matches(map[c.value]);c.parentNode.hidden=!ok;c.parentNode.style.display=ok?"":"none"});
 count();
}
function mark(fn){boxes().forEach(function(c){c.checked=fn(c)});count()}
function jobHtml(j){
 var run=(j.status==="pending"||j.status==="ready"||j.status==="failed");
 return '<div class="item '+esc(j.status)+'"><div class="t"><b>'+esc(j.campaign_name||"Campaña")+' <span class="badge '+esc(j.status)+'">'+(LABEL[j.status]||esc(j.status))+'</span></b>'+
  '<small>'+esc(j.destination_name||"Grupo eliminado")+' · '+esc(fmt(j.status==="done"||j.status==="failed"?(j.finished_at||j.scheduled_at):j.scheduled_at))+'</small>'+
  (j.post_note?'<small>'+esc(j.post_note)+'</small>':'')+
  (j.last_error?'<div class="err">'+esc(j.last_error)+'</div>':'')+'</div>'+
  '<div class="b">'+(run?'<button class="btn ghost sm" data-act="runJob" data-id="'+j.id+'">'+(j.status==="failed"?"Reintentar":"Publicar ya")+'</button>':'')+
  (j.status!=="running"?'<button class="btn del sm" data-act="delJob" data-id="'+j.id+'">'+(j.status==="done"||j.status==="failed"?"Quitar":"Cancelar")+'</button>':'')+'</div></div>';
}

async function refresh(quiet){
 try{
  var r=await Promise.all([api("/api/destinations"),api("/api/campaigns"),api("/api/jobs"),api("/api/runner")]);
  S.dest=r[0].items||[];S.camp=r[1].items||[];S.jobs=r[2].items||[];S.queued=r[2].queued||0;
  S.srvBk=null;
  if(!S.dest.length){try{S.srvBk=(await api("/api/destinations/backup")).backup}catch(e){}}
  backupLocal();drawBackupBar();
  renderAll();renderRunner(r[3]);planForm();homeForm();await loadCal();
  if(!quiet)toast("Datos actualizados");
 }catch(e){if(!quiet)fail(e)}
}
function renderRunner(r){
 var on=r&&r.runner&&r.age_seconds!=null&&r.age_seconds<120;
 var txt=on?("En línea"+(r.runner.state?" · "+r.runner.state:"")):(r&&r.runner?"Sin señal desde "+fmt(r.runner.at):"Sin conexión todavía");
 $("rDot").className="dot"+(on?" on":(r&&r.runner?" warn":""));
 $("rDot2").className=$("rDot").className;
 if(!on)txt+=". Abrí Chrome, tocá el ícono de la extensión, revisá URL y clave, y tocá Buscar tareas ya";
 $("rInfo").textContent=on?txt+(r.runner.host?" ("+r.runner.host+")":""):txt;
 $("rInfo2").textContent="Worker de Windows: "+txt;
}

/* ---------- Fotos (se reducen en el navegador antes de subir) ---------- */
function loadImg(file){return new Promise(function(ok,no){var u=URL.createObjectURL(file),i=new Image();i.onload=function(){URL.revokeObjectURL(u);ok(i)};i.onerror=function(){URL.revokeObjectURL(u);no(Error("No se pudo leer la foto"))};i.src=u})}
function draw(img,max,q){
 var s=Math.min(1,max/Math.max(img.width,img.height)),c=document.createElement("canvas");
 c.width=Math.max(1,Math.round(img.width*s));c.height=Math.max(1,Math.round(img.height*s));
 var x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);x.drawImage(img,0,0,c.width,c.height);
 return c.toDataURL("image/jpeg",q);
}
async function prepare(file){
 var img=await loadImg(file),q=0.82,d=draw(img,1280,q);
 while(d.length>1300000&&q>0.4){q-=0.12;d=draw(img,1280,q)}
 return {mime:"image/jpeg",data:d.split(",")[1],thumb:draw(img,160,0.7)};
}
async function pickFiles(files){
 var out=[];
 for(var i=0;i<files.length;i++){try{out.push(await prepare(files[i]))}catch(e){fail(e)}}
 return out;
}
function renderNewThumbs(){
 $("newThumbs").innerHTML=S.pending.map(function(p,i){
  return '<span class="th"><img alt="" src="'+p.thumb+'"><button title="Quitar" data-act="rmPending" data-i="'+i+'">×</button></span>';
 }).join("");
}

/* ---------- Acciones ---------- */
/* ---------- Extensión ---------- */
function ext(action,id){if(!TOKEN&&action!=="logout")return;window.postMessage({sc:"panel",action:action,token:TOKEN,user:store("sc_user"),id:id},location.origin)}
window.addEventListener("message",function(e){
 if(e.source!==window||!e.data)return;
 if(e.data.sc==="ready")ext("hello");
 if(e.data.sc==="ext"){var t=e.data.text;$("extText").textContent=t;
  if(t.indexOf("Publicando en ")===0)beep("start");
  refresh(true)}
 // Aviso de la extensión: publicada bien (sonido + cartel) o con error.
 if(e.data.sc==="ev"&&e.data.at!==lastEv){lastEv=e.data.at;
  if(e.data.kind==="done"){beep("done");toast("Se publicó bien en "+e.data.name)}
  else if(e.data.kind==="error"){beep("error");toast("No se pudo publicar en "+e.data.name+": "+String(e.data.text||"").slice(0,90),true)}
  refresh(true)}
});
var lastEv=0;
ext("hello");

/* ---------- Sonidos: inicio (sube), publicado (tres notas), error (grave) ---------- */
var audio;
function unlock(){try{audio=audio||new (window.AudioContext||window.webkitAudioContext)();audio.resume()}catch(e){}}
function beep(kind){
 unlock();if(!audio)return;
 var notes={start:[440,660],done:[660,880,1320],error:[220,160]}[kind];
 notes.forEach(function(f,i){
  var o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime+i*0.18;
  o.frequency.value=f;g.gain.setValueAtTime(0.25,t);g.gain.exponentialRampToValueAtTime(0.001,t+0.16);
  o.connect(g);g.connect(audio.destination);o.start(t);o.stop(t+0.17);
 });
 window.lastSounds=(window.lastSounds||[]).concat(kind);
}
document.addEventListener("click",unlock);
function theme(t){document.documentElement.setAttribute("data-theme",t);try{localStorage.setItem("sc_theme",t)}catch(e){}}
try{theme(localStorage.getItem("sc_theme")||"dark")}catch(e){theme("dark")}

/* ---------- Cronómetro ---------- */
var nextAt=0;
window.addEventListener("message",function(e){if(e.source===window&&e.data&&e.data.sc==="next"){nextAt=e.data.at;tickTimer()}});
var POWER=true;
function timerText(){
 if(!POWER)return "En pausa";
 if(S.jobs.some(function(j){return j.status==="running"}))return "publicando ahora";
 var times=S.jobs.filter(function(j){return j.status==="pending"||j.status==="ready"}).map(function(j){return Date.parse(j.scheduled_at)});
 if(!times.length)return "sin cola";
 var s=Math.ceil((Math.max(nextAt,Math.min.apply(null,times))-Date.now())/1000);
 if(s<=0)return "en instantes";
 var h=Math.floor(s/3600),m=Math.floor(s%3600/60);
 return (h?h+":":"")+String(m).padStart(2,"0")+":"+String(s%60).padStart(2,"0");
}
function tickTimer(){
 var t=timerText(),el=$("timer"),p=$("pill");
 if(el)el.textContent=t;
 $("pillTime").textContent=t;
 p.className=POWER?(t==="publicando ahora"?"run":""):"off";
 $("pillBtn").innerHTML=POWER?"&#10074;&#10074;":"&#9654;";
 $("pillBtn").title=POWER?"Pausar todo (termina la publicación en curso y no sigue)":"Reanudar";
}
setInterval(tickTimer,1000);

/* ---------- Calendario ---------- */
var C={month:new Date(new Date().getFullYear(),new Date().getMonth(),1),jobs:[],day:"",days:{}};
function key(d){return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
function checks(id,names,values,on){$(id).innerHTML=names.map(function(n,i){return '<label><input type="checkbox" value="'+values[i]+'"'+(on(values[i])?" checked":"")+'> '+n+'</label>'}).join("")}
function picked(id){return Array.prototype.map.call(document.querySelectorAll("#"+id+" input:checked"),function(c){return Number(c.value)})}
function drawCal(){
 var y=C.month.getFullYear(),m=C.month.getMonth(),lead=(C.month.getDay()+6)%7,total=new Date(y,m+1,0).getDate();
 $("calTitle").textContent=C.month.toLocaleDateString("es-AR",{month:"long",year:"numeric"});
 var h=["Lu","Ma","Mi","Ju","Vi","Sá","Do"].map(function(d){return "<span>"+d+"</span>"}).join("")+new Array(lead+1).join("<span></span>");
 for(var d=1;d<=total;d++){
  var k=key(new Date(y,m,d)),list=C.jobs.filter(function(j){return key(new Date(j.scheduled_at))===k});
  var ok=list.length&&list.every(function(j){return j.status==="done"});
  h+='<button data-act="pickDay" data-day="'+k+'" class="'+(ok?"ok ":"")+((C.days[k]||C.day===k)?"sel":"")+'">'+d+'<small>'+(list.length||"")+'</small></button>';
 }
 $("calGrid").innerHTML=h;
 var day=C.jobs.filter(function(j){return key(new Date(j.scheduled_at))===C.day});
 $("calDay").innerHTML=C.day?("<b>"+C.day.split("-").reverse().join("/")+": "+day.length+" publicaciones</b>"+day.map(jobHtml).join("")):"";
}
async function loadCal(){
 var y=C.month.getFullYear(),m=C.month.getMonth();
 var r=await api("/api/calendar?from="+new Date(y,m,1).toISOString()+"&to="+new Date(y,m+1,1).toISOString());
 C.jobs=r.items||[];drawCal();
}
function planForm(){
 var s=$("pCamp"),v=s.value;s.innerHTML=$("jobCampaign").innerHTML;if(v)s.value=v;
 var on=picked("pGroups");
 checks("pGroups",active().map(function(x){return esc(x.name)}),active().map(function(x){return x.id}),function(i){return on.indexOf(i)>=0});
}
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function buildPlan(){
 var groups=picked("pGroups"),dates=[],now=Date.now();
 if($("pMode").value==="days")dates=Object.keys(C.days).sort().map(function(k){return new Date(k+"T00:00")});
 else{
  var year=Number($("pYear").value),week=picked("pWeek");
  picked("pMonths").forEach(function(m){for(var d=new Date(year,m,1);d.getMonth()===m;d.setDate(d.getDate()+1))if(week.indexOf(d.getDay())>=0)dates.push(new Date(d))});
 }
 function mins(id){var p=$(id).value.split(":");return Number(p[0])*60+Number(p[1])}
 var from=mins("pFrom"),span=mins("pTo")-from,dist=$("pDist").value,items=[],turn=0,over=false;
 if(!(span>0))throw Error("La hora Hasta tiene que ser mayor que Desde");
 dates.forEach(function(date){
  var n=dist==="all"?groups.length:Math.max(1,Number($("pTimes").value)||1);
  if(LIMIT&&n>LIMIT)over=true;
  var pool=shuffle(groups.slice());
  var times=[];for(var i=0;i<n;i++)times.push(from+($("pHour").value==="random"?Math.floor(Math.random()*span):Math.floor(span*i/n)));
  times.sort(function(a,b){return a-b}).forEach(function(t,i){
   var g=dist==="rotate"?groups[turn++%groups.length]:pool[i%pool.length];
   var at=new Date(date.getFullYear(),date.getMonth(),date.getDate(),0,t);
   if(at.getTime()>now&&g)items.push([g,at.toISOString()]);
  });
 });
 if(over)throw Error("Son más de "+LIMIT+" por día, el máximo que elegiste. Marcá menos grupos o veces, o subí el máximo.");
 return items;
}
var MONTHS=["Ene","Feb","Mar","Abr","May","Jun","Jul","Ago","Sep","Oct","Nov","Dic"],thisYear=new Date().getFullYear();
checks("pMonths",MONTHS,MONTHS.map(function(x,i){return i}),function(i){return i===new Date().getMonth()});
checks("pWeek",["Lu","Ma","Mi","Ju","Vi","Sá","Do"],[1,2,3,4,5,6,0],function(){return true});
$("pYear").innerHTML=[thisYear,thisYear+1].map(function(y){return "<option>"+y+"</option>"}).join("");
document.addEventListener("change",function(e){if(e.target.id==="pMode"){$("pMonthsBox").hidden=e.target.value==="days";C.days={};drawCal()}});
document.addEventListener("input",function(e){
 if(e.target.id!=="pLetter")return;
 var l=norm(e.target.value).split(/[\s,;]+/).filter(Boolean);
 Array.prototype.forEach.call(document.querySelectorAll("#pGroups input"),function(c){var n=norm(c.parentNode.textContent).replace(/^[^a-z0-9]+/,"");c.checked=l.some(function(x){return n.indexOf(x)===0})});
});

/* ---------- Exportar / importar / copia de seguridad de grupos ---------- */
function download(name,text,type){
 var b=new Blob([text],{type:type||"text/plain"}),a=document.createElement("a");
 a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();
 setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},1000);
}
function stamp(){return new Date().toLocaleDateString("en-CA")}
function destRows(){return S.dest.slice().reverse().map(function(x){return {name:x.name,url:x.destination_url||"",enabled:!!x.enabled}})}
function toTxt(rows){return rows.map(function(g){return String(g.name||"").replace(/[|\r\n]+/g," - ")+" | "+g.url}).join("\n")+"\n"}
function parseLine(line){
 var m=String(line||"").match(/https?:\/\/[^\s"',;|]+/);
 if(!m)return null;
 var parts=String(line).replace(m[0],"").split(/[|;\t,]/).map(function(x){return x.replace(/^[\s"']+|[\s"']+$/g,"")}).filter(function(x){return x&&!/^(0|1|true|false)$/i.test(x)});
 return {name:parts[0]||"",url:m[0].replace(/^http:/i,"https:"),enabled:true};
}
function parseGroups(text){
 text=String(text||"").replace(/^\uFEFF/,"");
 var t=text.trim(),out=[];
 if(t.charAt(0)==="["||t.charAt(0)==="{"){
  try{
   var j=JSON.parse(t),arr=Array.isArray(j)?j:(j.groups||j.items||[]);
   arr.forEach(function(x){var u=x.url||x.destination_url||"";if(u)out.push({name:String(x.name||"").trim(),url:String(u),enabled:!(x.enabled===false||x.enabled===0)})});
   return {items:out,bad:[]};
  }catch(e){}
 }
 var bad=[];
 text.split(/\r?\n/).forEach(function(l){l=l.trim();if(!l)return;var g=parseLine(l);if(g)out.push(g);else bad.push(l)});
 return {items:out,bad:bad};
}
async function sendGroups(items){
 var add=0,had=0,bad=0;
 for(var i=0;i<items.length;i+=500){
  var r=await api("/api/destinations/bulk","POST",{items:items.slice(i,i+500)});
  add+=r.added;had+=r.existing;bad+=r.bad;
 }
 return {added:add,existing:had,bad:bad};
}
function sayImport(r,extraBad){
 var bad=r.bad+(extraBad||0);
 toast(r.added+" grupos nuevos, "+r.existing+" ya estaban"+(bad?", "+bad+" con error":""),bad>0&&!r.added);
}
var lastBk="";
function backupLocal(){
 if(!S.dest.length)return;
 var v=JSON.stringify({at:Date.now(),items:destRows()});
 if(v===lastBk)return;
 lastBk=v;store("sc_dest_bk_"+store("sc_user"),v);
}
function localBackup(){try{return JSON.parse(store("sc_dest_bk_"+store("sc_user"))||"null")}catch(e){return null}}
function drawBackupBar(){
 var bar=$("destBackupBar");
 if(S.dest.length){bar.hidden=true;return}
 var lb=localBackup(),sb=S.srvBk,txt=[];
 if(sb)txt.push("Copia del servidor: "+sb.count+" grupos ("+fmt(sb.at)+").");
 if(lb&&lb.items&&lb.items.length)txt.push("Copia de este navegador: "+lb.items.length+" grupos ("+fmt(lb.at)+").");
 $("btnRestoreSrv").hidden=!sb;$("btnRestoreLocal").hidden=!(lb&&lb.items&&lb.items.length);
 $("destBackupText").textContent=txt.join(" ");
 bar.hidden=!txt.length;
}

/* ---------- Capturador ---------- */
window.addEventListener("message",function(e){
 if(e.source!==window||!e.data||e.data.sc!=="capture")return;
 var d=e.data;$("capStart").disabled=d.on;$("capStop").disabled=!d.on;
 S.cap=d.list;var pend=d.list.filter(function(g){return g.saved===false}).length;
 var sc=d.scan&&d.scan.state==="running";$("capScan").disabled=!!sc;
 $("capFlush").disabled=!pend;
 $("capInfo").textContent=(d.on?"Capturando. ":"Detenido. ")+d.list.length+" grupos capturados"+(pend?", "+pend+" pendientes de guardar en el panel (se reintenta solo; podés tocar Guardar pendientes ahora).":". Todos guardados en el panel.")+(d.scan&&d.scan.text?" "+d.scan.text:"");
 $("capList").innerHTML=d.list.map(function(g){return '<div class="item"><div class="t"><b>'+esc(g.name)+'</b><small>'+(g.saved===false?"Pendiente de guardar…":(g.old?"Ya estaba guardado":"Guardado"))+'</small></div></div>'}).join("");
 refresh(true);
});

var LIMIT=0;
document.addEventListener("change",function(e){if(e.target.id==="fLimit")ext("limit",Number(e.target.value)||0)});
window.addEventListener("message",function(e){
 if(e.source!==window||!e.data||e.data.sc!=="power")return;
 $("bPause").hidden=!e.data.on;$("bResume").hidden=e.data.on;POWER=!!e.data.on;tickTimer();
 LIMIT=e.data.limit||0;if(document.activeElement!==$("fLimit"))$("fLimit").value=LIMIT;
});

/* ---------- Inicio: publicar en todos y revisión ---------- */
function today0(){return new Date().toDateString()}
function gotToday(campId,destId){
 return S.jobs.some(function(j){
  return j.campaign_id===campId&&j.destination_id===destId&&(j.status==="pending"||j.status==="ready"||j.status==="running"||(j.status==="done"&&new Date(j.finished_at||j.scheduled_at).toDateString()===today0()));
 });
}
function etaText(n){var m=Math.round(n*3.4);return m<60?m+" minutos":Math.floor(m/60)+" h "+(m%60)+" min"}
function drawChecks(){
 var out=[],add=function(l,t){out.push('<div class="chk-'+l+'"><i>'+({ok:"✓",warn:"!",bad:"✕"})[l]+'</i><span>'+t+'</span></div>')};
 var on=$("rDot").className.indexOf("on")>=0;
 add(on?"ok":"bad",on?"Extensión conectada y enviando señal.":"La extensión no responde. Abrí Chrome en la PC que publica, revisá que la extensión esté activa y apretá F5 acá.");
 var act=active();
 add(act.length?"ok":"bad",act.length+(act.length===1?" grupo activo":" grupos activos")+""+(S.dest.length>act.length?" ("+(S.dest.length-act.length)+" desactivados)":"")+".");
 var noUrl=S.dest.filter(function(x){return !/facebook\.com\/groups\//.test(x.destination_url||"")});
 if(noUrl.length)add("bad",noUrl.length+" grupos con enlace inválido: "+esc(noUrl.slice(0,3).map(function(x){return x.name}).join(", "))+(noUrl.length>3?"…":""));
 var seen={},dup=0;S.dest.forEach(function(x){var m=(x.destination_url||"").match(/groups\/([^\/?#]+)/);if(m){if(seen[m[1]])dup++;seen[m[1]]=1}});
 if(dup)add("warn",dup+" grupos repetidos: se publicaría dos veces en el mismo.");
 add(S.camp.length?"ok":"bad",S.camp.length?S.camp.length+(S.camp.length===1?" campaña.":" campañas."):"Todavía no creaste ninguna campaña.");
 var id=Number($("qCamp").value),c=S.camp.filter(function(x){return x.id===id})[0];
 if(c){
  if(!(c.content||"").trim())add("bad","La campaña elegida no tiene texto.");
  if(!(c.media&&c.media.length))add("warn","Verificá que la campaña tenga fotos: los grupos de compraventa las exigen.");
 }
 var run=S.jobs.filter(function(j){return j.status==="running"&&Date.now()-Date.parse(j.started_at||j.scheduled_at)>480000});
 if(run.length)add("warn",run.length+" publicación(es) trabadas hace más de 8 minutos.");
 var fails=S.jobs.filter(function(j){return j.status==="failed"&&new Date(j.finished_at||j.scheduled_at).toDateString()===today0()});
 if(fails.length){var m={};fails.forEach(function(j){m[j.last_error]=(m[j.last_error]||0)+1});var top=Object.keys(m).sort(function(a,b){return m[b]-m[a]})[0];add("warn",fails.length+" fallaron hoy. Motivo más común: "+esc(top||"sin detalle"))}
 else add("ok","Sin errores hoy.");
 add("ok",S.queued+" en cola. Facebook tiene que estar con tu sesión iniciada en el Chrome que publica.");
 $("checks").innerHTML=out.join("");
}
function homeForm(){
 var q=$("qCamp"),v=q.value;q.innerHTML=S.camp.map(function(c){return '<option value="'+c.id+'">'+esc(c.name)+'</option>'}).join("");if(v)q.value=v;
 drawChecks();
}

/* ---------- Cuentas ---------- */
function store(k,v){try{if(v===undefined)return localStorage.getItem(k)||"";localStorage.setItem(k,v)}catch(e){return ""}}
function showLogin(){
 if($("login"))return;
 var d=document.createElement("div");d.id="login";
 d.style.cssText="position:fixed;inset:0;z-index:50;display:flex;align-items:center;justify-content:center;padding:16px;background:var(--bg)";
 d.innerHTML='<form class="card" style="width:100%;max-width:360px"><h2 id="lTitle">Iniciar sesión</h2><label class="f">Usuario</label><input type="text" id="lUser" autocomplete="username"><label class="f">Contraseña</label><input type="password" id="lPass" autocomplete="current-password" style="width:100%"><p id="lMsg" role="alert"></p><button class="btn" type="submit">Entrar</button></form>';
 document.body.appendChild(d);
 var setup=false;
 fetch("/api/auth/state").then(function(r){return r.json()}).then(function(s){setup=s.setup;if(setup){$("lTitle").textContent="Crear tu cuenta de administrador";$("lMsg").textContent="Elegí usuario y contraseña (8 o más caracteres)."}});
 d.querySelector("form").onsubmit=async function(e){
  e.preventDefault();
  var r=await fetch(setup?"/api/auth/setup":"/api/auth/login",{method:"POST",body:JSON.stringify({username:$("lUser").value,password:$("lPass").value})});
  var x=await r.json();
  if(!r.ok){$("lMsg").textContent=x.error;return}
  store("sc_token",x.token);store("sc_user",x.username);store("sc_admin",x.admin?"1":"");location.reload();
 };
}
function account(){
 if(!TOKEN)return showLogin();
 var box=document.createElement("div");box.className="card";
 box.innerHTML='<b>Cuenta: '+esc(store("sc_user"))+'</b> <button class="btn ghost sm" data-act="logout">Cerrar sesión</button>'+(store("sc_admin")?'<div class="row"><div><label class="f">Usuario nuevo (o existente para cambiar su clave)</label><input type="text" id="nUser" autocomplete="off"></div><div><label class="f">Contraseña</label><input type="password" id="nPass" autocomplete="new-password" style="width:100%"></div></div><div class="actions"><button class="btn sm" data-act="addUser">Guardar usuario</button></div><div id="users"></div>':'');
 $("accountBox").appendChild(box);
 if(store("sc_admin"))listUsers();
}
async function listUsers(){
 var r=await api("/api/users");
 $("users").innerHTML=r.items.map(function(u){return '<p>'+esc(u.username)+(u.is_admin?" (administrador)":' <button class="btn del sm" data-act="delUser" data-id="'+u.id+'">Quitar</button>')+'</p>'}).join("");
}
account();

var ACT={
 async logout(){ext("logout");try{await api("/api/auth/logout","POST")}catch(e){}store("sc_token","");setTimeout(function(){location.reload()},800)},
 async addUser(){var r=await api("/api/users","POST",{username:$("nUser").value,password:$("nPass").value});$("nUser").value="";$("nPass").value="";toast(r.changed?"Contraseña cambiada":"Usuario creado");listUsers()},
 async delUser(el){if(!confirm("¿Quitar este usuario? No podrá entrar ni publicar."))return;await api("/api/users/"+el.dataset.id,"DELETE");listUsers()},

 async publishAll(){
  var camp=Number($("qCamp").value),list=active();
  if(!camp)return toast("Primero creá una campaña",true);
  if(!list.length)return toast("No hay grupos activos",true);
  var ids=list.filter(function(x){return !($("qSkip").checked&&gotToday(camp,x.id))}).map(function(x){return x.id});
  if(!ids.length)return toast("Todos los grupos ya recibieron esta campaña hoy");
  var bad=list.filter(function(x){return ids.indexOf(x.id)>=0&&!/facebook\.com\/groups\//.test(x.destination_url||"")});
  if(bad.length)return toast(bad.length+" grupos tienen el enlace inválido. Corregilos o eliminalos.",true);
  if(!confirm("Se publica esta campaña en "+ids.length+" grupos, de a uno. Tarda unos "+etaText(ids.length)+". ¿Empezar?"))return;
  await api("/api/jobs","POST",{campaign_id:camp,destination_ids:ids,when:new Date().toISOString(),now:true,interval_minutes:0});
  ext("run");await refresh(true);toast(ids.length+" publicaciones en cola");showTab("schedule");
 },
 runChecks(){drawChecks();toast("Revisión actualizada")},
 async delAll(){
  if(!S.dest.length)return toast("No hay grupos");
  if(!confirm("¿Eliminar los "+S.dest.length+" grupos y sus publicaciones pendientes? No se puede deshacer."))return;
  var ok=prompt("Se va a bajar una copia de seguridad y después se eliminan los grupos.\nPara confirmar escribí ELIMINAR (en mayúsculas):");
  if(ok!=="ELIMINAR")return toast("No se eliminó nada");
  download("grupos-copia-"+stamp()+".json",JSON.stringify(destRows(),null,1),"application/json");
  var r=await api("/api/destinations","DELETE",{confirm:"ELIMINAR"});await refresh(true);toast(r.deleted+" grupos eliminados. Podés restaurarlos desde esta pestaña.");
 },
 expJson(){if(!S.dest.length)return toast("No hay grupos para exportar",true);download("grupos-"+stamp()+".json",JSON.stringify(destRows(),null,1),"application/json");toast(S.dest.length+" grupos exportados")},
 expTxt(){if(!S.dest.length)return toast("No hay grupos para exportar",true);download("grupos-"+stamp()+".txt",toTxt(destRows()));toast(S.dest.length+" grupos exportados")},
 async restoreSrv(){
  var r=await api("/api/destinations/restore","POST");await refresh(true);toast(r.added+" grupos restaurados");
 },
 async restoreLocal(){
  var lb=localBackup();if(!lb||!lb.items||!lb.items.length)return toast("No hay copia en este navegador",true);
  sayImport(await sendGroups(lb.items));await refresh(true);
 },
 capScan(){ext("scanStart");toast("Abriendo Facebook...")},
 capFlush(){ext("captureFlush");toast("Guardando pendientes...")},
 capExport(){
  var l=(S.cap||[]).map(function(g){return {name:g.name,url:"https://www.facebook.com/groups/"+g.slug,enabled:true}});
  if(!l.length)return toast("Todavía no hay grupos capturados",true);
  download("capturados-"+stamp()+".json",JSON.stringify(l,null,1),"application/json");toast(l.length+" grupos exportados");
 },
 async retryAll(){
  var r=await api("/api/jobs/retry-failed","POST");ext("run");await refresh(true);toast(r.retried+" publicaciones reintentando");
 },
 pauseW(){ext("pause")},
 pillToggle(){ext(POWER?"pause":"resume");toast(POWER?"Pausando: termina la publicación en curso y no sigue":"Reanudado")},
 testSound(){beep("done");toast("Sonido activado")},
 resumeW(){ext("resume")},
 stopW(){if(confirm("¿Detener ya? Se cierra la publicación en curso y no sale nada más."))ext("stop")},
 capStart(){ext("captureStart");toast("Activando... mirá el estado arriba, en Extensión")},
 capStop(){ext("captureStop")},
 prevMonth(){C.month.setMonth(C.month.getMonth()-1);C.day="";return loadCal()},
 nextMonth(){C.month.setMonth(C.month.getMonth()+1);C.day="";return loadCal()},
 pickDay(el){var k=el.dataset.day;C.day=k;if($("pMode").value==="days"){if(C.days[k])delete C.days[k];else C.days[k]=1}drawCal()},
 allMonths(){Array.prototype.forEach.call(document.querySelectorAll("#pMonths input"),function(c){c.checked=true})},
 pAll(){Array.prototype.forEach.call(document.querySelectorAll("#pGroups input"),function(c){c.checked=true})},
 pNone(){Array.prototype.forEach.call(document.querySelectorAll("#pGroups input"),function(c){c.checked=false})},
 async savePlan(){
  var camp=Number($("pCamp").value);
  if(!camp)return toast("Elegí una campaña",true);
  if(!picked("pGroups").length)return toast("Marcá al menos un grupo",true);
  var items=buildPlan();
  if(!items.length)return toast("No quedan fechas futuras con esa selección",true);
  if(items.length>6000)return toast("Son más de 6000. Elegí menos meses.",true);
  if(!confirm("Se van a programar "+items.length+" publicaciones. ¿Confirmás?"))return;
  await api("/api/plans","POST",{campaign_id:camp,items:items});
  C.days={};await refresh(true);toast(items.length+" publicaciones programadas");
 },
 theme(){theme(document.documentElement.getAttribute("data-theme")==="light"?"dark":"light")},
 sound(){beep("start");setTimeout(function(){beep("done")},700)},
 async addDest(){
  var name=$("destName").value.trim(),url=$("destUrl").value.trim();
  if(!name)return toast("Escribí un nombre",true);
  if(!url)return toast("Pegá el enlace del grupo",true);
  await api("/api/destinations","POST",{name:name,url:url});
  $("destName").value="";$("destUrl").value="";
  await refresh(true);toast("Grupo guardado");
 },
 async delDest(el){if(!confirm("¿Eliminar este grupo?"))return;await api("/api/destinations/"+el.dataset.id,"DELETE");await refresh(true);toast("Grupo eliminado")},
 async addCamp(){
  var name=$("campName").value.trim(),content=$("campContent").value.trim();
  if(!name||!content)return toast("Completá el nombre y el texto",true);
  $("btnAddCamp").disabled=true;
  try{
   var r=await api("/api/campaigns","POST",{name:name,content:content});
   for(var i=0;i<S.pending.length;i++){var p=S.pending[i];await api("/api/media","POST",{campaign_id:r.id,mime:p.mime,data:p.data,thumb:p.thumb})}
   $("campName").value="";$("campContent").value="";S.pending=[];renderNewThumbs();
   await refresh(true);toast("Campaña guardada");
  }finally{$("btnAddCamp").disabled=false}
 },
 async delCamp(el){if(!confirm("¿Eliminar esta campaña con sus fotos?"))return;await api("/api/campaigns/"+el.dataset.id,"DELETE");await refresh(true);toast("Campaña eliminada")},
 async delMedia(el){await api("/api/media/"+el.dataset.id,"DELETE");await refresh(true);toast("Foto quitada")},
 rmPending(el){S.pending.splice(Number(el.dataset.i),1);renderNewThumbs()},
 async rewrite(){
  var c=$("campContent").value.trim();
  if(!c)return toast("Escribí primero el texto",true);
  toast("Gemini está trabajando...");
  var r=await api("/api/rewrite","POST",{content:c});
  $("campContent").value=r.content;toast("Texto mejorado");
 },
 allGroups(){$("fLetter").value="";$("fText").value="";$("fHist").value="";applyFilter();mark(function(){return true})},
 selNone(){mark(function(){return false})},
 selInvert(){var v=visibleBoxes();mark(function(c){return v.indexOf(c)>=0&&!c.checked})},
 selFiltered(){var v=visibleBoxes();mark(function(c){return v.indexOf(c)>=0});if(!v.length)toast("Ningún grupo coincide",true)},
 selRandom(){
  var v=visibleBoxes(),n=Math.max(1,Number($("fCount").value)||1);
  for(var i=v.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=v[i];v[i]=v[j];v[j]=t}
  var pick=v.slice(0,n);
  mark(function(c){return pick.indexOf(c)>=0});
  toast(pick.length+" grupos elegidos al azar");
 },
 async addBulk(){
  var lines=$("bulk").value.split(/\n/),items=[],bad=[];
  lines.forEach(function(l){l=l.trim();if(!l)return;var g=parseLine(l);if(g)items.push(g);else bad.push(l)});
  if(!items.length&&!bad.length)return toast("Pegá al menos un grupo",true);
  var r=items.length?await sendGroups(items):{added:0,existing:0,bad:0};
  $("bulk").value=bad.join("\n");await refresh(true);sayImport(r,bad.length);
 },
 async toggleDest(el){
  var x=S.dest.filter(function(d){return d.id===Number(el.dataset.id)})[0];
  await api("/api/destinations/"+x.id,"PATCH",{enabled:!x.enabled});await refresh(true);
  toast(x.enabled?"Grupo desactivado":"Grupo activado");
 },
 async clearQueue(){if(!confirm("¿Cancelar TODAS las publicaciones en cola, incluidas las del calendario?"))return;await api("/api/jobs/pending","DELETE");await refresh(true);toast("Cola vaciada")},
 async schedule(){
  var camp=Number($("jobCampaign").value),ids=[],cbs=document.querySelectorAll("#jobGroups input:checked");
  for(var i=0;i<cbs.length;i++)ids.push(Number(cbs[i].value));
  if(!camp)return toast("Elegí una campaña",true);
  if(!ids.length)return toast("Marcá al menos un grupo",true);
  var body={campaign_id:camp,destination_ids:ids,interval_minutes:Number($("fGap").value)||0};
  if(S.when==="now")body.now=true;
  else{
   var d=$("jobDate").value,t=$("jobTime").value;
   if(!d||!t)return toast("Elegí fecha y hora",true);
   body.scheduled_at=new Date(d+"T"+t).toISOString();
  }
  var r=await api("/api/jobs","POST",body);
  if(body.now)ext("run");
  await refresh(true);
  toast(r.created+(r.created===1?" publicación en cola":" publicaciones en cola"));
 },
 async runJob(el){await api("/api/jobs/"+el.dataset.id+"/run","POST");ext("run",Number(el.dataset.id));await refresh(true);toast("Enviada al worker")},
 async delJob(el){await api("/api/jobs/"+el.dataset.id,"DELETE");await refresh(true);toast("Quitada")},
 refresh(){return refresh(false)}
};

document.addEventListener("click",async function(ev){
 var tab=ev.target.closest(".tab");
 if(tab){showTab(tab.dataset.tab);return}
 var w=ev.target.closest("[data-when]");
 if(w){
  S.when=w.dataset.when;
  var bs=document.querySelectorAll("[data-when]");
  for(var i=0;i<bs.length;i++)bs[i].setAttribute("aria-pressed",bs[i]===w?"true":"false");
  $("whenRow").hidden=S.when==="now";
  if(S.when==="later"&&!$("jobDate").value){
   var n=new Date(Date.now()+3600000);
   $("jobDate").value=n.getFullYear()+"-"+String(n.getMonth()+1).padStart(2,"0")+"-"+String(n.getDate()).padStart(2,"0");
   $("jobTime").value=String(n.getHours()).padStart(2,"0")+":00";
  }
  return;
 }
 var el=ev.target.closest("[data-act]");
 if(!el||!ACT[el.dataset.act])return;
 try{await ACT[el.dataset.act](el)}catch(e){fail(e)}
});
document.addEventListener("change",async function(ev){
 if(ev.target.id!=="impFile")return;
 var f=ev.target.files&&ev.target.files[0];ev.target.value="";
 if(!f)return;
 try{
  var g=parseGroups(await f.text());
  if(!g.items.length)return toast("No encontré grupos en ese archivo",true);
  var r=await sendGroups(g.items);await refresh(true);sayImport(r,g.bad.length);
 }catch(e){fail(e)}
});
document.addEventListener("input",function(ev){if(ev.target.id==="fLetter"||ev.target.id==="fText")applyFilter()});
document.addEventListener("change",async function(ev){
 var t=ev.target;
 if(t.id==="fHist")return applyFilter();
 if(t.closest("#jobGroups"))return count();
 try{
  if(t.id==="campFiles"){
   var room=6-S.pending.length,files=Array.prototype.slice.call(t.files,0,Math.max(room,0));
   var got=await pickFiles(files);S.pending=S.pending.concat(got);renderNewThumbs();t.value="";
  }else if(t.dataset&&t.dataset.addmedia){
   var got2=await pickFiles(Array.prototype.slice.call(t.files));
   for(var i=0;i<got2.length;i++)await api("/api/media","POST",{campaign_id:Number(t.dataset.addmedia),mime:got2[i].mime,data:got2[i].data,thumb:got2[i].thumb});
   t.value="";await refresh(true);toast("Fotos agregadas");
  }
 }catch(e){fail(e)}
});

var start="home";try{start=localStorage.getItem("sc_tab")||"home"}catch(e){}
showTab(start);
refresh(true);
setInterval(function(){if(!document.hidden)refresh(true)},45000);
</script>
</body>
</html>`;
