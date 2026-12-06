const cloudflareAssets = 'https://pub-4d8c6aa6a7554bbca9c84f3e351de5f0.r2.dev/assets-lp/'

// PROVISÓRIO: imagens locais geradas a partir da diagramação real das aulas (com as ilustrações ainda pendentes).
// Trocar pelos mockups do GPT (entregaveis-gpt/04-MOCKUPS-LP.md) hospedados no Cloudflare R2:
// images/assets-lp/bucketofertas/tatame-kids/
const temp = '/assets/tatame/'
const tempMockup = `${temp}mockup-provisorio.webp`
const pagePreviews = [1, 2, 3, 4, 5, 6].map((n) => `${temp}previa-${n}.webp`)

export const lpAssets = {
  heroMockup: tempMockup, // TODO: hero-mockup.webp (1200x1200)
  diagnosticsMainImage: `${temp}previa-1.webp`, // TODO: veja-como-sao.webp (1200x1500)
  diagnosticsCarouselImages: pagePreviews, // TODO: páginas reais das aulas (900x1350)
  urgencyCarouselImages: pagePreviews,
  checklistIcons: {
    printer: `${cloudflareAssets}impressora.webp`,
    organization: `${cloudflareAssets}icone%20organiza%C3%A7%C3%A3o.webp`,
    checklistPaper: `${cloudflareAssets}icone%20papel%20checklist.webp`,
    calendar: `${cloudflareAssets}icone%20calendario.webp`,
  },
  packageMockup: tempMockup, // TODO: package-mockup.webp (1200x1200)
  bonusImages: [tempMockup, tempMockup, tempMockup, tempMockup, tempMockup, tempMockup], // TODO: bonus-1..6.webp (1200x1200)
  planBasicMockup: tempMockup,
  planCompleteMockup: tempMockup, // TODO: plan-complete.webp (1200x1200)
  paymentIcons: `${cloudflareAssets}icons-meio-de-pagamento-e1738718378460-2-1.webp`,
  guaranteeSeal: 'https://origin.mentoriaprocesso.com/img/5afc6802-7b23-4428-aa4c-fe7f86e07546/d08bb98d-db0f-451f-aa55-124b86c1d482/garantia-selo-1784288640730.webp',
  accessSteps: {
    order: `${cloudflareAssets}como%20%C3%A9%20o%20acesso/order.webp`,
    memberArea: `${cloudflareAssets}como%20%C3%A9%20o%20acesso/area%20de%20membros.webp`,
    downloads: `${cloudflareAssets}como%20%C3%A9%20o%20acesso/baixe%20os%20arquivos.webp`,
    usage: `${cloudflareAssets}como%20%C3%A9%20o%20acesso/use%20o%20atendimento.webp`,
  },
}
