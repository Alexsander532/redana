// Endereço da plataforma. Enquanto PUBLIC_APP_URL não existir, a página fica em
// modo de pré-lançamento: os botões abrem o formulário de aviso.
const app = (import.meta.env.PUBLIC_APP_URL ?? '').replace(/\/$/, '');

export const lancado = app !== '';
export const email = 'alexsanderaugusto142019@gmail.com';
export const whatsapp = { numero: '(31) 98420-3631', link: 'https://wa.me/5531984203631' };
export const cnpj = '62.329.038/0001-60';

export const linkPara = (assunto: string, rota = '/entrar') =>
  lancado ? `${app}${rota}` : '#avisar';

export const cta = {
  curto: lancado ? 'Criar conta grátis' : 'Quero ser avisado',
  principal: lancado ? 'Corrigir minha redação' : 'Quero ser avisado',
  apoio: lancado
    ? '5 correções por mês no plano grátis. Sem cartão.'
    : 'Abertura em breve. O plano grátis terá 5 correções por mês, sem cartão.',
};

// Fonte: Redana/docs/06-planos-e-monetizacao.md
export const planos = [
  {
    nome: 'Grátis',
    preco: 'R$ 0',
    unidade: '',
    cobranca: 'Sem cartão',
    itens: [
      '5 correções por mês',
      'Foto da redação',
      '1 exercício de treino por semana',
      '1 reescrita comparada por mês',
      'Histórico e gráfico',
    ],
    botao: lancado ? 'Começar grátis' : 'Avisar quando abrir',
  },
  {
    nome: 'Mensal',
    preco: 'R$ 9,90',
    unidade: '/mês',
    cobranca: 'Renova todo mês. Cancele pelo site.',
    itens: [
      'Até 30 correções por mês',
      'Foto da redação',
      'Terceiro avaliador quando há divergência',
      'Plano de treino completo',
      'Reescrever e comparar versões',
      'Histórico e gráfico',
    ],
    botao: lancado ? 'Assinar o mensal' : 'Quero o Mensal',
  },
  {
    nome: 'Passe ENEM 2027',
    preco: 'R$ 79,90',
    unidade: 'uma vez',
    cobranca: 'Vale até 30 dias depois da prova. Não renova.',
    itens: [
      'Até 30 correções por mês',
      'Foto da redação',
      'Terceiro avaliador quando há divergência',
      'Plano de treino completo',
      'Reescrever e comparar versões',
      'Histórico e gráfico',
    ],
    botao: lancado ? 'Comprar o passe' : 'Quero o Passe',
    destaque: true,
  },
];

export const faqs = [
  {
    q: 'Como envio a redação?',
    a: 'Tire uma foto da folha, escreva no editor ou envie um PDF ou DOCX. Na foto, você confere a transcrição antes de a correção começar.',
  },
  {
    q: 'Quem corrige o meu texto?',
    a: 'Inteligência artificial. Dois modelos de empresas diferentes avaliam a redação pelas cinco competências do ENEM, sem ver a nota um do outro. Nos planos pagos, um terceiro entra quando eles discordam além do limite usado no exame.',
  },
  {
    q: 'A nota é oficial?',
    a: 'Não. É uma estimativa, mostrada com uma faixa. Dois corretores humanos também podem discordar, e a avaliação oficial cabe à banca do exame.',
  },
  {
    q: 'O Passe ENEM renova sozinho?',
    a: 'Não. Você paga uma vez e usa até 30 dias depois da prova. Se o ENEM for adiado, o passe é estendido.',
  },
  {
    q: 'E se eu me arrepender da compra?',
    a: 'Você tem 7 dias para pedir o reembolso total. No Mensal, dá para cancelar pelo site e continuar usando até o fim do período pago.',
  },
  {
    q: 'O que acontece com as minhas redações?',
    a: 'Elas ficam na sua conta e você pode excluí-las. O texto é processado por empresas de IA fora do Brasil, sem seu nome nem seu e-mail. Usar redações para melhorar a correção vem desligado e depende de permissão.',
  },
];
