const cloudflareAssets = 'https://pub-4d8c6aa6a7554bbca9c84f3e351de5f0.r2.dev/assets-lp/'

const visuals = '/assets/tatame/v2/'
const photos = '/assets/tatame/v2/'
const pagePreviews = [
  `${visuals}fuga-quadril.webp`,
  `${visuals}bonus-5.webp`,
  `${visuals}tecnica-rolamento.webp`,
  `${visuals}icone-tecnica.webp`,
  `${visuals}bonus-3.webp`,
  `${visuals}bonus-6.webp`,
]

export const lpAssets = {
  heroMockup: `${visuals}hero-mockup.webp`,
  diagnosticsMainImage: `${visuals}veja-como-sao.webp`,
  diagnosticsCarouselImages: pagePreviews,
  urgencyCarouselImages: pagePreviews,
  checklistIcons: {
    printer: `${photos}icone-celular.webp`,
    organization: `${photos}icone-turma.webp`,
    checklistPaper: `${photos}icone-tecnica.webp`,
    calendar: `${photos}icone-mapa.webp`,
  },
  packageMockup: `${visuals}package-mockup.webp`,
  bonusImages: [1, 2, 3, 4, 5, 6].map((n) => `${visuals}bonus-${n}.webp`),
  planBasicMockup: `${visuals}package-mockup.webp`,
  planCompleteMockup: `${visuals}plan-complete.webp`,
  paymentIcons: `${cloudflareAssets}icons-meio-de-pagamento-e1738718378460-2-1.webp`,
  guaranteeSeal: 'https://origin.mentoriaprocesso.com/img/5afc6802-7b23-4428-aa4c-fe7f86e07546/d08bb98d-db0f-451f-aa55-124b86c1d482/garantia-selo-1784288640730.webp',
  accessSteps: {
    order: `${cloudflareAssets}como%20%C3%A9%20o%20acesso/order.webp`,
    memberArea: `${cloudflareAssets}como%20%C3%A9%20o%20acesso/area%20de%20membros.webp`,
    downloads: `${cloudflareAssets}como%20%C3%A9%20o%20acesso/baixe%20os%20arquivos.webp`,
    usage: `${cloudflareAssets}como%20%C3%A9%20o%20acesso/use%20o%20atendimento.webp`,
  },
}
