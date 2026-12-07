import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import {
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  FolderOpen,
  Mail,
  MonitorSmartphone,
  ShieldCheck,
  ShoppingCart,
  Swords,
} from 'lucide-react'
import { lpAssets } from './lp-assets'
import './styles.css'

const A = '/assets/'

// URL provisória autorizada pelo usuário; substituir aqui pelo checkout definitivo.
const CHECKOUT_CONFIG = {
  completo: {
    url: 'https://pay.hotmart.com/56454545',
    productName: 'Tatame Kids - Plano Completo',
    productId: 'plan_completo',
    price: 27.00
  }
}

const TODAY = new Date().toLocaleDateString('pt-BR')
let checkoutInProgress = false

function waitForAdTrack(timeoutMs = 2500) {
  if (window.adtrack) return Promise.resolve(window.adtrack)

  return new Promise((resolve) => {
    let done = false
    const onReady = () => finish(window.adtrack || null)
    const finish = (adtrack) => {
      if (done) return
      done = true
      window.clearTimeout(timer)
      window.removeEventListener('adtrack:ready', onReady)
      resolve(adtrack)
    }
    const timer = window.setTimeout(() => finish(window.adtrack || null), timeoutMs)
    window.addEventListener('adtrack:ready', onReady)
  })
}

async function goToCheckout(event, checkoutKey) {
  if (event && event.preventDefault) event.preventDefault()
  if (checkoutInProgress) return

  const config = CHECKOUT_CONFIG[checkoutKey]
  if (!config) return
  checkoutInProgress = true

  const CHECKOUT_URL = config.url
  const PRODUCT_NAME = config.productName
  const PRODUCT_ID = config.productId
  const PRODUCT_PRICE = config.price

  if (!/^https?:\/\//.test(CHECKOUT_URL)) {
    console.error(`Checkout de "${PRODUCT_NAME}" não configurado.`)
    checkoutInProgress = false
    return
  }

  const adtrack = await waitForAdTrack()
  if (!adtrack) {
    console.error('AdTrack não carregou. O checkout não será aberto sem rastreamento.')
    checkoutInProgress = false
    return
  }

  const checkoutData = { product_name: PRODUCT_NAME, product_id: PRODUCT_ID }
  const decoratedUrl = adtrack.decorateCheckoutUrl(CHECKOUT_URL)

  try {
    const result = await adtrack.saveCheckoutClick(PRODUCT_NAME, PRODUCT_ID, checkoutData)
    if (result?.success === false) console.warn('AdTrack retornou falha ao salvar o clique de checkout.', result)
  } catch (error) {
    console.warn('AdTrack não conseguiu salvar o clique de checkout.', error)
  }

  adtrack.trackInitiateCheckout(PRODUCT_PRICE, 'BRL', 1, checkoutData)
  window.location.href = decoratedUrl
}

let pricingViewSent = false

function usePricingView(ref) {
  useEffect(() => {
    const price = ref.current?.querySelector('.price')
    if (!price || pricingViewSent) return

    let priceSeen = false
    const send = () => {
      if (!priceSeen || pricingViewSent || typeof window.adtrack?.trackViewContent !== 'function') return
      pricingViewSent = true
      window.removeEventListener('adtrack:ready', send)
      window.adtrack.trackViewContent('Tatame Kids - Plano Completo', 'pricing', CHECKOUT_CONFIG.completo.price, 'BRL')
    }

    window.addEventListener('adtrack:ready', send)
    if (!('IntersectionObserver' in window)) {
      const checkVisibility = () => {
        const bounds = price.getBoundingClientRect()
        if (bounds.top >= 0 && bounds.bottom <= window.innerHeight) {
          priceSeen = true
          window.removeEventListener('scroll', checkVisibility)
          window.removeEventListener('resize', checkVisibility)
          send()
        }
      }
      window.addEventListener('scroll', checkVisibility, { passive: true })
      window.addEventListener('resize', checkVisibility)
      checkVisibility()
      return () => {
        window.removeEventListener('scroll', checkVisibility)
        window.removeEventListener('resize', checkVisibility)
        window.removeEventListener('adtrack:ready', send)
      }
    }

    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting && entry.intersectionRatio >= 0.99)) {
        priceSeen = true
        observer.disconnect()
        send()
      }
    }, { threshold: [0.99] })
    observer.observe(price)
    return () => {
      observer.disconnect()
      window.removeEventListener('adtrack:ready', send)
    }
  }, [ref])
}

function Cta({ children = 'QUERO AS AULAS PRONTAS', className = '', href = '#oferta', checkoutKey = null }) {
  if (checkoutKey) {
    return (
      <button type="button" className={`cta ${className}`} onClick={(e) => goToCheckout(e, checkoutKey)}>
        {children}
      </button>
    )
  }
  return (
    <a href={href} className={`cta ${className}`}>
      {children}
    </a>
  )
}

function Belt({ children, dark = false }) {
  return (
    <div className={dark ? 'belt belt-on-dark' : 'belt'} aria-hidden="true">
      <span className="belt-text">{children}</span>
      <span className="belt-tip"><i /><i /><i /></span>
    </div>
  )
}

function CheckLine({ children, dark = false }) {
  return (
    <li className={dark ? 'check-line check-line-dark' : 'check-line'}>
      <Check size={17} strokeWidth={3.4} />
      <span>{children}</span>
    </li>
  )
}

const benefitCards = [
  ['Abrir a turma kids sem insegurança', 'Você sabe jiu-jitsu, mas 15 crianças de 6 anos ao mesmo tempo é outro esporte. Aqui cada aula já vem pensada para a idade da turma.'],
  ['Parar de montar aula do zero', 'Nada de planejar no domingo à noite ou improvisar na hora. Você abre a aula do dia e segue o roteiro do primeiro ao último minuto.'],
  ['Prender a atenção do início ao fim', 'Aquecimento em forma de brincadeira, uma técnica por aula e um jogo no final. A criança treina sem perceber que está repetindo.'],
  ['Segurar o aluno na academia', 'Criança que se diverte pede para voltar. Criança que se entedia sai e leva a mensalidade junto. A aula variada é o que mantém a turma cheia.'],
  ['Ter um método de graduação de verdade', 'Avaliação de grau no fim de cada ciclo, com ficha da turma, e exame de faixa no fim do ano. Os pais enxergam a evolução do filho.'],
  ['Dar aula para turmas grandes ou misturadas', 'Cada aula traz adaptação para turma grande, idades misturadas, versão mais fácil e versão mais desafiadora.'],
]

const receiveItems = [
  'Volume 1: Pequenos Guerreiros (4 a 6 anos), com 96 aulas de 45 min',
  'Volume 2: Trilha Kids (7 a 10 anos), com 96 aulas de 60 min',
  'Volume 3: Trilha Juvenil (11 a 14 anos), com 96 aulas de 60 min',
  '6 ciclos de 8 semanas por trilha, do 1º treino ao exame de faixa',
  'Cada aula com abertura, aquecimento, técnica, drill, jogo e fechamento',
  'Técnica do dia em 3 passos, com a fala do professor palavra por palavra',
  'Desenho do tatame em cada drill e em cada jogo',
  'Erros comuns da técnica e como corrigir',
  'Adaptações para turma grande, idades misturadas, mais fácil e mais desafiador',
  'Cuidado de segurança específico de cada aula',
  'Mapa do ano e mapa de cada ciclo',
  'Avaliação de grau com ficha da turma no fim de cada ciclo',
  'Versão para celular e versão A4 para imprimir',
  'Download imediato e acesso vitalício',
]

const bonuses = [
  ['BÔNUS #1', 'Mapa de Tatame para Turma Cheia', 'Como organizar turmas de 10, 20 e 30 crianças: formações prontas, rodízios minuto a minuto e sinais de comando para ninguém ficar parado.', 'R$ 27'],
  ['BÔNUS #2', 'Kit Exame de Faixa Kids', 'Roteiro da cerimônia, critérios por idade, comunicado às famílias e certificados de grau e de faixa prontos para imprimir.', 'R$ 27'],
  ['BÔNUS #3', 'Guia de Segurança por Idade', 'O que ensinar e o que evitar em cada faixa etária, regras do tatame e o que fazer em pancada, sangramento, torção e choro.', 'R$ 19'],
  ['BÔNUS #4', 'Kit Pais', 'Carta de boas-vindas, regras da turma, boletim de evolução e 12 mensagens prontas de WhatsApp para falar com as famílias.', 'R$ 19'],
  ['BÔNUS #5', 'Banco de 50 Jogos Coringa', 'Jogos para dia de chuva, turma agitada, número ímpar e fim de aula. Para usar quando precisar de uma carta na manga.', 'R$ 37'],
  ['BÔNUS #6', 'Pôster Mapa do Ano', 'O ano inteiro da sua turma em uma folha A3 para pendurar na academia: ciclos, semanas e datas de avaliação.', 'R$ 17'],
]

const faqs = [
  ['Serve se eu nunca dei aula para criança?', 'Sim. Foi feito exatamente para isso. Cada aula traz o roteiro com o tempo de cada bloco e as falas prontas para você dizer à turma. Você só precisa saber jiu-jitsu; a parte de dar aula para criança já vem pronta.'],
  ['Para quais idades serve?', 'São 3 trilhas: Pequenos Guerreiros (4 a 6 anos, aulas de 45 min), Kids (7 a 10 anos, 60 min) e Juvenil (11 a 14 anos, 60 min). Cada trilha tem as próprias 96 aulas, com linguagem e técnicas adequadas à idade.'],
  ['Minha turma mistura idades. Funciona?', 'Funciona. Toda aula tem uma adaptação específica para idades misturadas, além das versões para turma grande, mais fácil e mais desafiadora.'],
  ['Minha turma treina 1 (ou 3) vezes por semana. E aí?', 'Cada semana tem 2 aulas: a Aula A ensina a técnica e a Aula B fixa. Treinando 1 vez por semana, use a Aula A e guarde a B para revisão ou reposição. Treinando 3 vezes, repita o jogo preferido da turma na terceira aula.'],
  ['Tem vídeo?', 'Não. É um material de consulta para usar no tatame: cada aula tem 2 páginas com ilustrações da técnica, desenho do tatame e as falas prontas. Você abre no celular ou imprime e dá a aula.'],
  ['Como recebo o material?', 'Logo após a confirmação do pagamento, você recebe o acesso no e-mail e no WhatsApp. Os PDFs podem ser baixados no celular, tablet ou computador, e há versão para imprimir em A4.'],
  ['E se eu não gostar?', 'Você tem 30 dias para pedir o reembolso, sem burocracia.'],
]

function Hero() {
  return (
    <section className="hero">
      <div className="urgency">⚡ OFERTA ESPECIAL DISPONÍVEL APENAS HOJE {TODAY}</div>
      <div className="hero-inner">
        <div className="pill">Tatame Kids™: aulas prontas de <span className="nowrap">jiu-jitsu</span> infantil</div>
        <h1>288 aulas prontas de <span className="nowrap">jiu-jitsu</span> infantil para você entrar no tatame com <span className="hl">a aula do dia na mão</span></h1>
        <p>o ano inteiro planejado, do 1º treino ao exame de faixa, para abrir no celular ou imprimir e dar a aula sem preparar nada.</p>
        <div className="hero-product">
          <img src={lpAssets.heroMockup} alt="Tatame Kids: 288 aulas prontas de jiu-jitsu infantil em 3 volumes" />
        </div>
        <div className="hero-copy">
          <p>Você sabe jiu-jitsu. O difícil é dar aula para criança. A turma kids chega agitada, metade não presta atenção na técnica, os menores choram, os maiores se entediam, e toda semana bate a mesma dúvida: o que eu dou hoje que eles ainda não fizeram?</p>
          <p>Aqui é diferente. Você recebe o ano inteiro já planejado, aula por aula, separado por idade. Cada aula tem roteiro cronometrado, técnica em 3 passos com o que falar, drill com o desenho do tatame e um jogo que a criança não quer que acabe. Não é curso para assistir depois: é a aula de hoje, pronta para usar.</p>
          <ul className="hero-feature-list">
            <CheckLine dark>288 aulas em 3 trilhas: 4–6, 7–10 e 11–14 anos</CheckLine>
            <CheckLine dark>Roteiro cronometrado: aquecimento, técnica, drill, jogo e fechamento</CheckLine>
            <CheckLine dark>Falas prontas do professor, palavra por palavra</CheckLine>
            <CheckLine dark>Avaliação de grau no fim de cada ciclo e exame de faixa no fim do ano</CheckLine>
            <CheckLine dark>Versão para celular e para imprimir, com acesso vitalício</CheckLine>
          </ul>
          <Cta>QUERO AS 288 AULAS</Cta>
          <div className="hero-instant"><Mail size={15} /> Você recebe tudo na hora, direto no seu WhatsApp e no seu e-mail</div>
        </div>
      </div>
    </section>
  )
}

function DiagnosticsPreview() {
  return (
    <section className="preview beige">
      <div className="container center">
        <Belt>Por dentro do material</Belt>
        <h2>VEJA COMO SÃO AS AULAS QUE VOCÊ VAI RECEBER</h2>
        <div className="lesson-showcase">
          <img src={lpAssets.checklistIcons.organization} alt="Turma de jiu-jitsu infantil treinando no tatame" />
          <div className="lesson-phone" aria-label="Exemplo visual da Aula 07 no celular">
            <div className="phone-speaker" />
            <div className="phone-screen">
              <span className="screen-tag">AULA 07 · KIDS · 60 MIN</span>
              <h3>Fuga de quadril</h3>
              <p>Crie espaço por baixo com o movimento do camarão.</p>
              <img src={lpAssets.lessonTechniqueImage} alt="Três momentos da fuga de quadril" />
              <div className="screen-step"><b>1. Pé no chão</b><span>Dobre uma perna e apoie o pé.</span></div>
              <div className="screen-step"><b>2. Empurra e vira</b><span>Empurre o chão e vire de lado.</span></div>
              <div className="screen-step"><b>3. Quadril longe</b><span>Afaste o quadril e recupere espaço.</span></div>
            </div>
          </div>
          <div className="showcase-caption"><strong>Abra a aula. Entre no tatame.</strong><span>Roteiro, técnica, drill e jogo na mão do professor.</span></div>
        </div>
      </div>
      <LessonCarousel images={lpAssets.diagnosticsCarouselImages} />
      <p className="preview-note">Demonstração visual das técnicas e dos blocos das aulas; o PDF entregue tem diagramação própria.</p>
      <div className="container checklist">
        <h3>AS 288 AULAS POSSUEM:</h3>
        {[
          'Versão para celular e versão A4 para imprimir e deixar na academia.',
          'Organização por trilha, ciclo e semana: você sempre sabe qual é a aula de hoje.',
          'Cada aula em 2 páginas: técnica em 3 passos com as falas prontas, drill e jogo com o desenho do tatame.',
          'O ano inteiro: 6 ciclos de 8 semanas, avaliação de grau e exame de faixa no fim do ano.',
        ].map((text, index) => (
          <article key={text} className="check-card">
            <img src={[
              lpAssets.checklistIcons.printer,
              lpAssets.checklistIcons.organization,
              lpAssets.checklistIcons.checklistPaper,
              lpAssets.checklistIcons.calendar,
            ][index]} alt="" />
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function OfferBreak() {
  return (
    <section className="offer-break">
      <div className="container center">
        <p className="red-kicker">APROVEITE A OFERTA POR TEMPO LIMITADO</p>
        <h2>Quantos domingos à noite você ainda vai gastar montando a aula da semana?</h2>
        <Cta />
      </div>
    </section>
  )
}

const lessonSlides = ['Fuga de quadril', 'Do drill ao jogo', 'Rolamento seguro', 'Levantada técnica', 'Segurança e adaptações', 'Mapa do ciclo']

function LessonCarousel({ images }) {
  const [active, setActive] = useState(0)
  const [visible, setVisible] = useState(1)
  const [opened, setOpened] = useState(null)
  const viewport = useRef(null)
  useEffect(() => {
    const el = viewport.current
    if (!el) return
    const measure = () => {
      const item = el.querySelector('.lesson-page')
      if (!item) return
      const gap = parseFloat(getComputedStyle(el).columnGap) || 0
      setVisible(Math.max(1, Math.floor((el.clientWidth + gap) / (item.getBoundingClientRect().width + gap) + 0.01)))
    }
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    measure()
    return () => observer.disconnect()
  }, [])
  useEffect(() => {
    if (opened === null) return
    const onKey = (event) => { if (event.key === 'Escape') setOpened(null) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [opened])
  const go = (n) => {
    const items = viewport.current?.querySelectorAll('.lesson-page')
    if (!items?.length) return
    const maxStart = Math.max(0, images.length - visible)
    const next = n > maxStart ? 0 : n < 0 ? maxStart : n
    setActive(next)
    viewport.current.scrollTo({ left: items[next].offsetLeft - items[0].offsetLeft, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
  }
  const onScroll = () => {
    const items = viewport.current?.querySelectorAll('.lesson-page')
    if (!items?.length) return
    const left = viewport.current.scrollLeft + items[0].offsetLeft
    let nearest = 0
    for (let i = 1; i < items.length; i++) if (Math.abs(items[i].offsetLeft - left) < Math.abs(items[nearest].offsetLeft - left)) nearest = i
    setActive(nearest)
  }
  return (
    <div className="lesson-carousel">
      <div className="lesson-carousel-top"><span>PRÉVIA DO MATERIAL</span><p>Arraste para ver as páginas. Clique para ampliar.</p></div>
      <div className="lesson-carousel-viewport" ref={viewport} onScroll={onScroll}>
        {images.map((src, n) => <button className="lesson-page" key={src} type="button" onClick={() => setOpened(n)} aria-label={`Ampliar página ${n + 1}: ${lessonSlides[n]}`}><img src={src} alt={`Prévia completa da página ${n + 1}: ${lessonSlides[n]}`} loading="lazy" /></button>)}
      </div>
      <div className="lesson-carousel-controls"><button type="button" onClick={() => go(active - 1)} aria-label="Prévia anterior"><ChevronLeft /></button><span>{visible === 1 ? `PÁGINA ${String(active + 1).padStart(2, '0')}` : `PÁGINAS ${String(active + 1).padStart(2, '0')}–${String(Math.min(images.length, active + visible)).padStart(2, '0')}`} DE {String(images.length).padStart(2, '0')}</span><button type="button" onClick={() => go(active + 1)} aria-label="Próxima prévia"><ChevronRight /></button></div>
      {opened !== null && <div className="lesson-lightbox" role="dialog" aria-modal="true" aria-label={`Página ${opened + 1} ampliada`} onClick={() => setOpened(null)}><button className="lesson-lightbox-close" type="button" onClick={() => setOpened(null)} aria-label="Fechar prévia">×</button><div className="lesson-lightbox-content" onClick={(e) => e.stopPropagation()}><img src={images[opened]} alt={`Página ${opened + 1}: ${lessonSlides[opened]}`} /><a href={images[opened]} target="_blank" rel="noopener noreferrer">Abrir página em tamanho original</a></div></div>}
    </div>
  )
}

function Benefits() {
  return (
    <section className="benefits">
      <div className="container">
        <div className="center"><Belt>Para quem é</Belt></div>
        <h2>ESTE MATERIAL É IDEAL PARA VOCÊ QUE DESEJA</h2>
        <div className="benefit-grid">
          {benefitCards.map(([title, body]) => (
            <article className="benefit-card" key={title}>
              <Check size={16} strokeWidth={4} />
              <div>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Receive() {
  return (
    <section className="receive beige">
      <div className="container">
        <div className="center"><Belt>O que vem no pacote</Belt></div>
        <h2>TUDO O QUE VOCÊ VAI RECEBER</h2>
        <div className="receive-panel">
          <div className="green-pill">⚡ ACESSO IMEDIATO</div>
          <h3>O ANO INTEIRO JÁ ORGANIZADO, AULA POR AULA.</h3>
          <p>Você abre a trilha da sua turma, vai para a semana em que está e segue a aula do dia. É só isso.</p>
          <img src={lpAssets.packageMockup} alt="Tatame Kids: 3 volumes de aulas e 6 bônus" />
          <ul>{receiveItems.map((item) => <CheckLine dark key={item}>{item}</CheckLine>)}</ul>
        </div>
        <div className="bonus-title">
          <Belt>Bônus</Belt>
          <h2>E NÃO PARA POR AÍ... TEM MAIS!</h2>
          <p>Você também vai receber...</p>
          <span>🎁 6 BÔNUS EXCLUSIVOS</span>
        </div>
        <div className="bonus-grid">
          {bonuses.map(([tag, title, body, value], index) => (
            <article className="bonus-card" key={tag}>
              <div className="bonus-image"><img src={lpAssets.bonusImages[index]} alt={title} /></div>
              <h3>{title}</h3>
              <p>{body}</p>
              <div className="free">Valor: <s>{value}</s> GRÁTIS</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Pricing() {
  const priceGridRef = useRef(null)
  usePricingView(priceGridRef)
  const complete = ['Volume 1: Pequenos Guerreiros (4 a 6 anos), 96 aulas', 'Volume 2: Trilha Kids (7 a 10 anos), 96 aulas', 'Volume 3: Trilha Juvenil (11 a 14 anos), 96 aulas', 'Técnica em 3 passos com falas prontas em todas as aulas', 'Avaliação de grau por ciclo e exame de faixa', 'Versão para celular e para imprimir', '🎁 Bônus #1 Mapa de Tatame para Turma Cheia', '🎁 Bônus #2 Kit Exame de Faixa Kids', '🎁 Bônus #3 Guia de Segurança por Idade', '🎁 Bônus #4 Kit Pais', '🎁 Bônus #5 Banco de 50 Jogos Coringa', '🎁 Bônus #6 Pôster Mapa do Ano', 'Acesso vitalício a todo o material']
  return (
    <section id="oferta" className="pricing">
      <div className="container">
        <div className="orange-pill">🔥 ÚLTIMA CHANCE — OFERTA TERMINA HOJE</div>
        <h2>GARANTA O ANO INTEIRO DE AULAS PRONTAS</h2>
        <div className="price-grid" ref={priceGridRef}>
          <Plan title="PLANO COMPLETO" items={complete} price="R$ 27" old="R$ 97" installments="pagamento único, no Pix ou no cartão" saving="R$ 70" img={lpAssets.planCompleteMockup} cta="QUERO O PLANO COMPLETO" checkoutKey="completo" featured />
        </div>
        <div className="payment-card">
          <h3>Meios de pagamento</h3>
          <img className="payment-icons" src={lpAssets.paymentIcons} alt="Meios de pagamento" />
          <p><Check size={17} /> Pagamento único, confirmação imediata e acesso liberado na hora.</p>
        </div>
        <div className="safe-box"><ShieldCheck size={28} /><div><strong>Um único aluno que sai da academia custa mais que o material inteiro.</strong><p>As aulas ficam com você para todas as turmas que vierem.</p></div></div>
        <p className="secure">🔒 Compra 100% segura e garantida.</p>
      </div>
    </section>
  )
}

function Plan({ title, items, price, old, installments, saving, img, cta, checkoutKey, featured = false }) {
  return (
    <article className={featured ? 'plan plan-featured' : 'plan'}>
      {featured && <div className="best">⚡ MAIS VENDIDO</div>}
      {featured && <div className="mini-orange">🔥 ÚLTIMA CHANCE — OFERTA TERMINA HOJE</div>}
      <h3>{title}</h3>
      <img src={img.startsWith('http') || img.startsWith('/') ? img : `${A}${img}`} alt={title} />
      {featured && <div className="combo">⚡ 288 aulas + 6 bônus</div>}
      <p className="you-receive">Você recebe:</p>
      <ul>{items.map((item) => <CheckLine dark={featured} key={item}>{item}</CheckLine>)}</ul>
      <p className="old">de <s>{old}</s> por:</p>
      <div className="price">{price}</div>
      <p className="installments">{installments}</p>
      <p className="save">● Você economiza {saving}</p>
      <Cta checkoutKey={checkoutKey}>{cta}</Cta>
    </article>
  )
}

function Guarantee() {
  return (
    <section className="guarantee">
      <div className="container guarantee-wrap">
        <img src={lpAssets.guaranteeSeal} alt="Garantia de 30 dias" />
        <div>
          <p className="guarantee-label">Garantia de 30 dias</p>
          <h2>GARANTIA DE 30 DIAS - ZERO RISCO PRA VOCÊ</h2>
          <p>Isso significa que, durante 30 dias, se você sentir que:</p>
          <ul>
            <li>as aulas não são o que você esperava;</li>
            <li>o material não serve para a sua turma;</li>
            <li>ou simplesmente não quiser continuar com ele,</li>
          </ul>
          <p>pode pedir o reembolso, sem burocracia. O risco fica do nosso lado.</p>
        </div>
      </div>
    </section>
  )
}

function AccessFaq() {
  return (
    <section className="access beige">
      <div className="container">
        <div className="center"><Belt>Passo a passo</Belt></div>
        <h2>COMO É O ACESSO</h2>
        <p className="sub">(Veja como é simples acessar as aulas)</p>
        <div className="steps">
          <Step icon={<ShoppingCart />} title="Conclua sua compra" image={lpAssets.accessSteps.order} items={['Pagamento seguro', 'Confirmação imediata', 'Acesso direto ao material']}>Depois do pagamento, seu acesso é liberado automaticamente.</Step>
          <Step icon={<MonitorSmartphone />} title="Entre na área de membros" image={lpAssets.accessSteps.memberArea} items={['Navegação fácil', 'Organizado por trilha e ciclo', 'Download rápido dos PDFs']}>Acesse seu painel com os 3 volumes e os bônus.</Step>
          <Step icon={<FolderOpen />} title="Baixe os arquivos" image={lpAssets.accessSteps.downloads} items={['Alta resolução', 'Prontos para imprimir em A4', 'Ficam salvos com você']}>Salve tudo no celular, tablet ou computador.</Step>
          <Step icon={<Swords />} title="Use no tatame" image={lpAssets.accessSteps.usage} items={['Aula do dia em segundos', 'Roteiro com o tempo de cada bloco', 'Acesso vitalício']}>Abra a aula do dia e dê a aula com a turma na sua frente.</Step>
        </div>
        <div className="center"><Cta /></div>
        <Faq />
      </div>
    </section>
  )
}

function Step({ icon, title, image, items, children }) {
  return (
    <article className="step">
      <div className="step-icon">{icon}</div>
      <img src={image} alt="" />
      <h3>{title}</h3>
      <p>{children}</p>
      <ul>{items.map((item) => <CheckLine key={item}>{item}</CheckLine>)}</ul>
    </article>
  )
}

function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <div className="faq">
      <div className="center"><Belt>Dúvidas</Belt></div>
      <h2>PERGUNTAS FREQUENTES</h2>
      {faqs.map(([question, answer], index) => (
        <article className="faq-item" key={question}>
          <button onClick={() => setOpen(open === index ? -1 : index)} aria-expanded={open === index}>
            <span>{question}</span>
            <ChevronDown className={open === index ? 'rotate' : ''} />
          </button>
          {open === index && <p>{answer}</p>}
        </article>
      ))}
    </div>
  )
}

function Footer() {
  return (
    <footer>
      <p>©️ Todos os direitos reservados.</p>
      <p>Este site não é afiliado ao Facebook ou a qualquer entidade do Facebook. Após sair do Facebook, a responsabilidade não é deles e sim do nosso site. Fazemos todos os esforços para indicar claramente e mostrar todas as provas do produto e usamos resultados reais. Nós não vendemos o seu e-mail ou qualquer informação para terceiros. Jamais fazemos algum tipo de spam. Se você tiver alguma dúvida, sinta-se à vontade para usar o link de contato e falar conosco em horário comercial de Segunda a Sexta, das 09h00 às 18h00. Lemos e respondemos todas as mensagens por ordem de chegada.</p>
    </footer>
  )
}

function Home() {
  return (
    <main>
      <Hero />
      <DiagnosticsPreview />
      <OfferBreak />
      <Benefits />
      <Receive />
      <Pricing />
      <Guarantee />
      <AccessFaq />
      <Footer />
    </main>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </BrowserRouter>
  )
}

createRoot(document.getElementById('root')).render(<App />)
