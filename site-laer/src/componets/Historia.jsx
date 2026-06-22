const Historia = () => {
  return (
    /* 🎨 FUNDO DA PÁGINA: Controlado pelo padding bottom (pb) 
       - pb-[800px]: Aumente esse valor se quiser esticar o tapete verde mais para baixo. */
    <section
      className="w-full bg-[#007a25] relative pt-32"
      style={{ height: "680px" }}
    >
      {/* ⬜ APENAS O QUADRADO BRANCO DA HISTÓRIA (Independente e Absoluto)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir o quadrado (ex: top-[180px] desce ele).
          - left-[25%]: Mude para mover para os lados (ex: left-[20%] joga mais para a esquerda).
          - max-w-[450px]: Controla a largura horizontal do card de texto.
          - h-72: Controla a altura vertical dele. */}
      <div className="absolute top-[128px] left-[27%] -translate-x-1/2 w-full max-w-[550px] h-72 border-2 rounded-2xl bg-[#ffffff] p-6 flex flex-col justify-center transition-all duration-500 ease-out hover:scale-105 hover:shadow-2xl cursor-pointer">
        <p className="text-[#007a25] pl-2 text-sm leading-relaxed text-center font-medium">
          Nossa Liga Acadêmica é a primeira do Centro de Tecnologia - UFPI,
          fundada em 2019 pela até então discente de Engenharia Elétrica Stéfany
          Lopes a partir de membros do antigo Núcleo de Energias Renováveis
          (NER) sendo o Orientador o Professor Dr. Bartolomeu, com o intuito de
          formalizar o grupo e desenvolver cada vez mais tecnologias em Energias
          Renováveis.
        </p>
      </div>

      {/* 🖼️ APENAS A FOTO DA EQUIPE (Independente e Absoluta)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir a imagem de forma isolada.
          - left-[68%]: Mude para mover a imagem para a esquerda ou direita.
          - w-[550px]: Controla a largura horizontal da foto (mude para esticar mais!).
          - h-[290px]: Controla a altura vertical da foto. */}
      <div className="absolute top-[128px] left-[67%] -translate-x-1/2 w-[600px] h-[320px] rounded-2xl overflow-hidden shadow-lg transform transition-all duration-500 hover:scale-105">
        <img
          src="../../public/img/todos.jpeg"
          alt="Equipe LAER"
          className="w-full h-full object-cover block"
        />
      </div>
      {/* ⚖️ RODAPÉ OFICIAL (Fica lá no final de tudo) */}
      <div className="w-full flex justify-center pb-10 mt-120 z-50">
        <span className="text-sm font-semibold uppercase tracking-widest text-[#ffffff] opacity-100">
          COPYRIGHT &copy; 2026, EQUIPE LAER. TODOS OS DIREITOS RESERVADOS.
        </span>
      </div>
    </section>
  );
};

export default Historia;
