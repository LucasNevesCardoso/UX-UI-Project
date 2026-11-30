// Único arquivo do projeto que faz fetch. Os outros chamam as funções daqui.
// O arquivo fica em public/api/vagas.json, mas o Vite serve a pasta public na
// raiz do site; por isso o caminho é /api/vagas.json, sem o "public".
const URL_API = '/api/vagas.json'

// Chave com que as vagas cadastradas pelo usuário ficam guardadas no navegador
const CHAVE_STORAGE = 'openboard:vagas-cadastradas'

// Lê as vagas salvas no navegador (localStorage).
// Se não existir ou estiver corrompido, devolve [] para a home não quebrar.
function lerVagasSalvas() {
  try {
    // getItem devolve texto (ou null); JSON.parse transforma o texto em array
    const salvas = JSON.parse(localStorage.getItem(CHAVE_STORAGE))
    return Array.isArray(salvas) ? salvas : []
  } catch {
    // JSON.parse lança erro se o texto estiver quebrado
    return []
  }
}

// "export" permite que outros arquivos importem a função
export async function buscarVagas() {
  const res = await fetch(URL_API)

  // fetch NÃO dá erro sozinho quando o servidor responde 404 ou 500;
  // por isso conferimos res.ok e lançamos o erro nós mesmos
  if (!res.ok) {
    throw new Error('Erro ao buscar vagas')
  }

  // res.json() transforma o texto recebido em array/objetos JavaScript
  const daApi = await res.json()

  // Vagas cadastradas primeiro (a mais nova no topo), depois as do vagas.json.
  // reverse() inverte só a cópia que lerVagasSalvas() devolveu, não o que está salvo.
  return [...lerVagasSalvas().reverse(), ...daApi]
}

// Busca uma vaga só, pelo id (usada na página de detalhe)
export async function buscarVaga(id) {
  const vagas = await buscarVagas()
  // O id da URL chega como texto ("3") e no JSON é número (3): Number() converte.
  // find devolve a primeira vaga que bate; ?? null devolve null se não achar.
  return vagas.find((vaga) => vaga.id === Number(id)) ?? null
}

// Guarda uma vaga nova no navegador. O PDF pede id = Date.now() e publicada = "agora".
// Date.now() = milissegundos desde 1970: um número diferente a cada chamada.
export function salvarVaga(dados) {
  const nova = { ...dados, id: Date.now(), publicada: 'agora' }
  // setItem só aceita texto, então JSON.stringify converte o array em texto
  localStorage.setItem(CHAVE_STORAGE, JSON.stringify([...lerVagasSalvas(), nova]))
  return nova
}
