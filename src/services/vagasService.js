const URL_API = '/api/vagas.json'
const CHAVE_STORAGE = 'openboard:vagas-cadastradas'

async function carregarVagasDaApi() {
  const res = await fetch(URL_API)
  if (!res.ok) {
    throw new Error(`Não foi possível carregar as vagas (HTTP ${res.status}).`)
  }
  // O servidor de desenvolvimento responde 200 com HTML quando o arquivo não existe.
  if (!res.headers.get('content-type')?.includes('json')) {
    throw new Error('Não foi possível carregar as vagas (arquivo vagas.json não encontrado).')
  }
  return res.json()
}

// Vagas cadastradas pelo formulário ficam no localStorage (RF8).
function lerVagasSalvas() {
  try {
    const salvas = JSON.parse(localStorage.getItem(CHAVE_STORAGE))
    return Array.isArray(salvas) ? salvas : []
  } catch {
    return []
  }
}

export async function buscarVagas() {
  const daApi = await carregarVagasDaApi()
  const salvas = lerVagasSalvas()
  // As vagas mais novas aparecem primeiro.
  return [...salvas].reverse().concat(daApi)
}

export async function buscarVaga(id) {
  const vagas = await buscarVagas()
  return vagas.find((vaga) => vaga.id === Number(id)) ?? null
}

export function salvarVaga(dados) {
  const vaga = { ...dados, id: Date.now(), publicada: 'agora' }
  localStorage.setItem(CHAVE_STORAGE, JSON.stringify([...lerVagasSalvas(), vaga]))
  return vaga
}
