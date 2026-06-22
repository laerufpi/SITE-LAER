function Hero() {
  return (
    <section
      className="relative h-screen flex justify-center items-center bg-cover bg-center bg-no-repeat bg-fixed animacao-card-suave"
      style={{
        backgroundImage:
          "linear-gradient(rgba(255, 255, 255, 0.6), rgba(255, 255, 255, 0.1)), url('/img/fundo.png')",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/25 to-transparent z-0 pointer-events-none" />
      {/* CAIXA CONTROLADORA: Junta a logo (no topo) e o card de vidro (no centro) alinhados verticalmente */}
      <div className="relative z-10 flex flex-col items-center gap-15">
        {/* Container Principal (O Retângulo): Controla o tamanho do fundo */}
        <div className="relative z-10 w-200 h-80 bg-white/15 backdrop-blur-md rounded-2xl shadow-lg p-4 border border-white/80">
          {/* O Bloco de Texto: Agora ele tem um recuo para a esquerda (pl-14) para não ficar embaixo do ícone */}
          <div className="h-full flex flex-col mt-2 pl-8">
            <span className="text-[#ffffff] font-bold text-3xl">
              Quem Somos?
            </span>
            <p className="text-[#ffffff] text-2xl mt-5">
              Nós somos a Liga Acadêmica de Energias Renováveis da Universidade
              Federal do Piauí (UFPI). Nosso grupo atua no Ensino, Pesquisa e
              Extensão para o desenvolvimento de projetos tecnológicos voltados
              para matrizes limpas, como Energia Hídrica, Eólica, Solar e
              Biomassa unindo engenharia e sustentabilidade.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
