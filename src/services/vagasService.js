// Único arquivo do projeto que faz fetch. Os outros chamam as funções daqui.
// O arquivo fica em public/api/vagas.json, mas o Vite serve a pasta public na
// raiz do site; por isso o caminho é /api/vagas.json, sem o "public".
const URL_API = '/api/vagas.json'

// "export" permite que outros arquivos importem a função
export async function buscarVagas() {
  const res = await fetch(URL_API)

  // fetch NÃO dá erro sozinho quando o servidor responde 404 ou 500;
  // por isso conferimos res.ok e lançamos o erro nós mesmos
  if (!res.ok) {
    throw new Error('Erro ao buscar vagas')
  }

  // res.json() transforma o texto recebido em array/objetos JavaScript
  return res.json()
}

// Busca uma vaga só, pelo id (usada na página de detalhe)
export async function buscarVaga(id) {
  const vagas = await buscarVagas()
  // O id da URL chega como texto ("3") e no JSON é número (3): Number() converte.
  // find devolve a primeira vaga que bate; ?? null devolve null se não achar.
  return vagas.find((vaga) => vaga.id === Number(id)) ?? null
}
