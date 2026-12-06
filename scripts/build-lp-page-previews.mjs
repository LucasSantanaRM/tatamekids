import { chromium } from 'playwright'
import { readFileSync, mkdirSync } from 'node:fs'
import { resolve } from 'node:path'

// Prévia visual da LP. Os PDFs de entrega continuam sendo gerados exclusivamente
// por tatame_kids_pdf.py; estas imagens não são páginas dos PDFs.
const root = resolve(import.meta.dirname, '..')
const out = resolve(root, 'public/assets/tatame/v2')
mkdirSync(out, { recursive: true })
const lesson = (n) => JSON.parse(readFileSync(resolve(root, `entregaveis-gpt/trilha-kids/ciclo-1/aula-${String(n).padStart(2, '0')}.json`), 'utf8'))
const a3 = lesson(3), a7 = lesson(7), a11 = lesson(11)
const h = (value) => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
const photo = (name) => `data:image/png;base64,${readFileSync(resolve(root, `scripts/lp-photo-source/${name}.png`)).toString('base64')}`

const css = `
*{box-sizing:border-box}html,body{margin:0;width:800px;height:1132px}body{font-family:Arial,Helvetica,sans-serif;color:#102958;background:#fff}
.page{position:relative;width:800px;height:1132px;padding:30px 38px 28px;overflow:hidden;background:#fff}
.brand{display:flex;align-items:center;justify-content:space-between;border-bottom:2px solid #dbe5f2;padding-bottom:10px;font-size:12px;font-weight:800;letter-spacing:.08em;color:#395377}
.brand b{color:#0b2a62;font-size:15px}.eyebrow{display:inline-flex;align-items:center;gap:12px;background:#092657;color:#fff;border-radius:5px;padding:10px 16px;margin:27px 0 15px;font-size:15px;font-weight:900;letter-spacing:.08em}
.eyebrow i{display:block;width:7px;height:17px;background:#f5bf12;border-radius:3px}.title{margin:0;color:#0a275e;font-size:47px;line-height:.98;letter-spacing:-.04em;font-weight:900;text-transform:uppercase}.title.small{font-size:42px}
.deck{margin:14px 0 20px;font-size:16px;line-height:1.42;color:#39526d;max-width:670px}.rule{width:75px;height:5px;background:#f5bf12;border-radius:4px;margin:18px 0}
.photo{width:100%;height:265px;object-fit:cover;border-radius:14px;display:block}.photo.contain{object-fit:contain;background:#fff;border:1px solid #e3e9f2}
.photo-label{display:flex;gap:8px;align-items:center;margin:9px 0 19px;font-size:12px;color:#5a7190;font-weight:700}
.photo-label span{width:9px;height:9px;background:#f5bf12;border-radius:50%}
.grid2{display:grid;grid-template-columns:1fr 1fr;gap:12px}.grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:11px}
.card{border:1.5px solid #c7d5e9;border-radius:12px;padding:16px 17px;background:#fff}.card.soft{background:#f2f6fc}.card.gold{border-color:#efbf34;background:#fffaf0}.card h2,.card h3{margin:0 0 8px;font-size:17px;line-height:1.13;color:#0c3478}.card p{margin:0;font-size:13px;line-height:1.38;color:#334b6b}.card ul{margin:0;padding-left:18px;color:#334b6b;font-size:13px;line-height:1.45}
.num{display:inline-grid;place-items:center;width:25px;height:25px;border-radius:50%;background:#1356bb;color:white;font-size:13px;font-weight:900;margin-right:7px}.section{font-size:15px;font-weight:900;color:#0a2c67;text-transform:uppercase;letter-spacing:.055em;margin:18px 0 10px}
.list{display:grid;gap:8px}.row{display:flex;gap:12px;align-items:flex-start;border-bottom:1px solid #e2e9f2;padding:7px 0}.row b{min-width:120px;color:#1154ae;font-size:14px}.row span{font-size:13px;color:#334b6b;line-height:1.35}.badge{background:#0f4ea8;color:white;border-radius:4px;padding:4px 7px;font-size:11px;font-weight:900}
.timebar{display:flex;gap:3px;margin:17px 0}.timebar div{flex:1;padding:9px 7px;background:#0c3478;color:white;text-align:center;font-size:11px;font-weight:800;border-radius:4px}.timebar div:nth-child(2),.timebar div:nth-child(5){background:#f1b900;color:#092657}.timebar div:nth-child(4){background:#2d86da}
.foot{position:absolute;bottom:21px;left:38px;right:38px;border-top:2px solid #e0e8f4;padding-top:9px;display:flex;justify-content:space-between;color:#667b95;font-size:11px;font-weight:700}.foot b{color:#0b2a62}
.steps{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}.step{border:1.5px solid #b6c8e1;border-radius:12px;padding:14px;min-height:102px}.step strong{display:block;color:#0d4da9;font-size:15px;margin:7px 0}.step p{font-size:12.5px;color:#3c5571;line-height:1.35;margin:0}
.mini-title{font-size:13px;font-weight:900;color:#0b2a62;letter-spacing:.06em;text-transform:uppercase;margin-bottom:7px}.week-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}.week{display:flex;gap:11px;align-items:center;border:1.5px solid #c4d4e9;border-radius:9px;padding:11px 12px;background:#f8fafd}.week b{display:grid;place-items:center;flex:none;width:35px;height:35px;border-radius:9px;background:#0e4eaa;color:white}.week span{font-size:13px;line-height:1.25;color:#274261;font-weight:700}
`
const footer = (label, number) => `<div class="foot"><span><b>TATAME KIDS™</b> · Trilha Kids · Ciclo 1</span><span>${h(label)} &nbsp; ${String(number).padStart(2, '0')}</span></div>`
const page = (number, content) => `<!doctype html><html lang="pt-BR"><meta charset="utf-8"><style>${css}</style><main class="page"><div class="brand"><b>TATAME KIDS™</b><span>O ANO INTEIRO DE AULAS, JÁ PLANEJADO</span></div>${content}${footer('PRÉVIA VISUAL', number)}</main></html>`
const head = (tag, title, deck, small = false) => `<div class="eyebrow"><i></i>${h(tag)}</div><h1 class="title ${small ? 'small' : ''}">${h(title)}</h1><div class="rule"></div><p class="deck">${h(deck)}</p>`
const image = (name, alt, contain = false) => `<img class="photo ${contain ? 'contain' : ''}" src="${photo(name)}" alt="${h(alt)}"><div class="photo-label"><span></span>${h(alt)}</div>`
const card = (title, body, kind = '') => `<div class="card ${kind}"><h2>${h(title)}</h2><p>${h(body)}</p></div>`

const pages = [
  page(1, `${head('AULA 07 · SEMANA 04 · TÉCNICA', 'Fuga de quadril', 'Uma técnica em três passos. A criança aprende a criar espaço com o próprio corpo, sem empurrar o parceiro.')}
    ${image('fuga-quadril', 'Pé no chão → empurra e vira → quadril longe', true)}
    <div class="steps">${a7.tecnica.passos.map((p, i) => `<div class="step"><span class="num">${i + 1}</span><strong>${h(p.titulo)}</strong><p>${h(p.fala)}</p></div>`).join('')}</div>
    <div class="section">O professor conduz</div><div class="grid2">${card('Objetivo da aula', a7.objetivo, 'soft')}${card('Fala no tatame', a7.abertura.fala, 'gold')}</div>
    <div class="section">Olho no detalhe</div><div class="grid2">${card('Erro comum', a7.tecnica.erros[0].erro)}${card('Como corrigir', a7.tecnica.erros[0].correcao)}</div>`),

  page(2, `${head('AULA 07 · SEMANA 04 · PRÁTICA', 'Do drill ao jogo', 'A turma repete a fuga de quadril em duplas e aplica o movimento num desafio leve e controlado.')}
    ${image('jogos', 'Crianças em atividade no tatame, com espaço para se mover')}
    <div class="grid2">${card(`12 MIN · ${a7.drill.nome}`, a7.drill.descricao, 'soft')}${card(`15 MIN · ${a7.jogo.nome}`, a7.jogo.como_vencer, 'gold')}</div>
    <div class="section">Como organizar no tatame</div><div class="list"><div class="row"><b>1 · Duplas</b><span>${h(a7.drill.esquema.legenda)}</span></div><div class="row"><b>2 · Rodízio</b><span>${h(a7.drill.rodizio)}</span></div><div class="row"><b>3 · Sinal</b><span>${h(a7.jogo.regras[0])}</span></div></div>
    <div class="section">Fechamento</div>${card('Pergunta para a turma', a7.fechamento.pergunta, 'soft')}`),

  page(3, `${head('AULA 03 · SEMANA 02 · TÉCNICA', 'Rolamento seguro', 'O movimento começa pequeno e devagar. A prioridade é proteger a cabeça e terminar em base.')}
    ${image('tecnica-rolamento', 'Rolamento pelo ombro, orientado pelo professor')}
    <div class="steps">${a3.tecnica.passos.map((p, i) => `<div class="step"><span class="num">${i + 1}</span><strong>${h(p.titulo)}</strong><p>${h(p.fala)}</p></div>`).join('')}</div>
    <div class="section">Aula pronta para aplicar</div><div class="grid2">${card('Aquecimento · 10 min', `${a3.aquecimento.nome}. ${a3.aquecimento.descricao}`, 'soft')}${card('Jogo · 15 min', `${a3.jogo.nome}. ${a3.jogo.fala}`, 'gold')}</div>
    <div class="section">Cuidado essencial</div>${card('Cabeça protegida', 'Rola pelo ombro, nunca pelo topo da cabeça. Interrompa se a criança perder o controle do movimento.')}`),

  page(4, `${head('AULA 11 · SEMANA 06 · ROTEIRO', 'Levantada técnica', 'Do primeiro cumprimento ao fechamento, os seis blocos já chegam com tempo definido e objetivo claro.')}
    ${image('tecnica-base', 'Base estável no tatame, com supervisão do professor')}
    <div class="timebar">${Object.entries(a11.minutos).map(([key, value]) => `<div>${h(key.toUpperCase())}<br>${value} MIN</div>`).join('')}</div>
    <div class="section">Sequência técnica</div><div class="steps">${a11.tecnica.passos.map((p, i) => `<div class="step"><span class="num">${i + 1}</span><strong>${h(p.titulo)}</strong><p>${h(p.fala)}</p></div>`).join('')}</div>
    <div class="section">No tatame</div><div class="grid2">${card('Aquecimento', a11.aquecimento.nome, 'soft')}${card('Jogo', a11.jogo.nome, 'gold')}</div>`),

  page(5, `${head('AULA 07 · SEGURANÇA', 'Ajuste à sua turma', 'Cada roteiro inclui o cuidado da técnica e alternativas para idade, tamanho da turma e ritmo de aprendizagem.')}
    ${image('seguranca', 'Treino orientado em dupla, com atenção ao espaço e ao parceiro')}
    <div class="section">Segurança primeiro</div>${card('Pare ao menor sinal de desconforto', a7.seguranca, 'gold')}
    <div class="section">Quatro ajustes prontos</div><div class="grid2">${card('Turma grande', a7.variacoes.turma_grande, 'soft')}${card('Idades misturadas', a7.variacoes.idades_misturadas, 'soft')}${card('Para começar', a7.variacoes.mais_facil)}${card('Para avançar', a7.variacoes.mais_dificil)}</div>`),

  page(6, `${head('TRILHA KIDS · CICLO 01', 'O mapa do ciclo', 'Oito semanas em ordem. Cada uma tem duas aulas: a primeira apresenta o movimento; a segunda fixa com variação e jogo.')}
    ${image('mapa-ano', 'Professor organiza o plano de aulas com a turma no tatame')}
    <div class="section">As oito semanas</div><div class="week-grid">${[1,3,5,7,9,11,13,15].map((n, i) => `<div class="week"><b>${String(i + 1).padStart(2, '0')}</b><span>${h(lesson(n).titulo)}<br><small>Aulas ${String(n).padStart(2, '0')} e ${String(n + 1).padStart(2, '0')}</small></span></div>`).join('')}</div>
    <div class="section">O que o professor encontra</div><div class="grid3">${card('16 aulas', 'Duas por semana, em sequência.')}${card('8 técnicas', 'Uma por semana, em três passos.')}${card('Avaliação', 'Fechamento do ciclo e próxima meta.')}</div>`),
]

const browser = await chromium.launch({ headless: true })
for (let i = 0; i < pages.length; i++) {
  const tab = await browser.newPage({ viewport: { width: 800, height: 1132 }, deviceScaleFactor: 1 })
  await tab.setContent(pages[i])
  await tab.evaluate(() => Promise.all([...document.images].map((img) => img.decode())))
  const overflow = await tab.evaluate(() => [...document.querySelectorAll('.page > *')].filter((el) => el.getBoundingClientRect().bottom > 1105 && !el.classList.contains('foot')).map((el) => el.className || el.tagName))
  if (overflow.length) throw new Error(`Página ${i + 1} extrapolou a área segura: ${overflow.join(', ')}`)
  await tab.screenshot({ path: resolve(out, `pagina-${i + 1}.webp`), animations: 'disabled' })
  await tab.close()
}
await browser.close()
console.log(`Criadas ${pages.length} prévias de página em ${out}`)
