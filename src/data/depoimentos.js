// Dados dos depoimentos da home. Só dados: sem JSX e sem estado.
// O componente Depoimentos importa este array e usa .map() para desenhar um card por item.
const depoimentos = [
  {
    id: 1,
    texto: 'Encontrei minha vaga atual scrollando num sábado. Aplicação em dois cliques.',
    nome: 'Lucas Vergara',
    cargo: 'Frontend engineer - Betha',
  },
  {
    id: 2,
    texto: 'Publiquei uma vaga de design na segunda e na quarta já tinha três candidatos bons.',
    nome: 'Marina Duarte',
    cargo: 'Head de Produto - Nubar',
  },
  {
    id: 3,
    texto: 'O filtro por tipo e área economizou muito tempo na minha busca por estágio.',
    nome: 'Rafael Lima',
    cargo: 'Estagiário de UX - Orbita',
  },
  {
    id: 4,
    texto: 'A newsletter de quinta-feira virou o meu ritual: só vaga boa, sem enrolação.',
    nome: 'Camila Rocha',
    cargo: 'Product Designer - Lumen',
  },
  {
    id: 5,
    texto: 'Contratamos duas pessoas de engenharia em menos de um mês, tudo por aqui.',
    nome: 'Bruno Teixeira',
    cargo: 'Tech Recruiter - Vertex',
  },
  {
    id: 6,
    texto: 'Interface limpa e rápida. Consegui comparar salários e modelos de trabalho sem abrir dez abas.',
    nome: 'Fernanda Alves',
    cargo: 'Analista de Dados - Satc',
  },
  {
    id: 7,
    texto: 'Cadastrar a vaga levou dois minutos e ela já apareceu na lista na hora.',
    nome: 'Diego Martins',
    cargo: 'Gerente de Projetos - Kairo',
  },
  {
    id: 8,
    texto: 'Troquei de área graças às vagas de estágio que encontrei no OpenBoard.',
    nome: 'Juliana Prado',
    cargo: 'Estagiária de Desenvolvimento - Atlas',
  },
  {
    id: 9,
    texto: 'Gosto de ver a descrição completa antes de me candidatar. Poupa tempo de todo mundo.',
    nome: 'Thiago Nunes',
    cargo: 'Full-stack Engineer - Pulsar',
  },
  {
    id: 10,
    texto: 'Para startup pequena como a nossa, é a vitrine certa para encontrar gente boa.',
    nome: 'Patrícia Souza',
    cargo: 'Fundadora - Orbita',
  },
]

export default depoimentos
