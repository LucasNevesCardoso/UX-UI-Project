// Faixa de destaque reutilizável. Recebe o texto por props e o "miolo" por children:
// tudo que for escrito entre <Hero> e </Hero> aparece no lugar de {children}.
// É usado 2 vezes: no topo da home (com um botão) e na newsletter (com o formulário).
function Hero({ titulo, subtitulo, children }) {
  return (
    <section className="hero">
      <h2>{titulo}</h2>
      <p>{subtitulo}</p>
      {children}
    </section>
  )
}

export default Hero
