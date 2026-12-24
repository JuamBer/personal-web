import type { Copy } from './types';

export default {
  title: 'Juan Sáez García, programador web',
  description:
    'Programador web full-stack em Valência, Espanha. Trabalho na RGS+ e sou cofundador da Bloom Board e da Bloom Fitness.',
  jobTitle: 'Programador web full-stack',
  photoAlt: 'Juan Sáez García a sorrir numa rua de fachadas claras',
  changeLanguage: 'Mudar de idioma',
  lead: 'Sou programador web full-stack em Valência, Espanha. Trabalho na RGS+ e sou cofundador de duas empresas: Bloom Board e Bloom Fitness.',
  what: {
    title: 'O que faço',
    body: 'Desenvolvo aplicações web do princípio ao fim: a interface, a API e a base de dados. É no front end que tenho mais experiência.',
    frontEnd: 'Front end',
    backEnd: 'Back end',
    mobile: 'Móvel',
    data: 'Dados',
  },
  work: {
    title: 'Onde trabalho',
    role: 'Programador full-stack',
    rgs: 'Software na nuvem para planear a manutenção e a renovação de edifícios. Trabalho na nova versão, com Angular e Spring Boot.',
    wahoss: 'Também desenvolvo a WaHoSS, a aplicação para fazer o inventário de um edifício no local.',
    before: 'Antes',
    oscala: 'Entrei em maio de 2023 e foi lá que comecei a trabalhar na RGS+.',
    odec: 'De março de 2022 a maio de 2023. Aplicações web para entidades públicas e profissionais da região de Valência.',
  },
  companies: {
    title: 'As minhas empresas',
    role: 'Cofundador',
    board: 'Software para planear treinos, para centros, treinadores e quem treina por conta própria. Lidero o desenvolvimento: web, API e aplicação móvel.',
    fitness: 'Centro de treino, fisioterapia e nutrição em Mislata, ao lado de Valência. A Bloom Board nasceu aqui, para os nossos próprios clientes.',
  },
  projects: {
    title: 'Outros projetos',
    naming: 'Pacote npm que converte chaves de objetos entre camelCase, snake_case e outros formatos.',
    investment: 'Comparador de veículos de investimento, em espanhol.',
    alloys: 'Calculadora de ligas metálicas para o jogo Vintage Story.',
  },
  contact: { title: 'Contacto', body: 'Escreva-me por e-mail ou pelo LinkedIn.' },
  notFound: { title: 'Esta página não existe', link: 'Ir para o início' },
} satisfies Copy;
