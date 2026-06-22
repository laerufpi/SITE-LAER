const Projetos = () => {
  return (
    /* 🎨 FUNDO DA PÁGINA */
    <section className="w-full bg-[#56ce00] relative pt-32 pb-[2500px]">
      {/* ⬜ APENAS O QUADRADO BRANCO (Independente e Absoluto)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir (ex: top-[180px] desce o quadrado).
          - left-[25%]: Mude a porcentagem ou pixels para mover para os lados (ex: left-[20%] joga mais para a esquerda).
          - max-w-[400px]: Controla a largura horizontal dele.
          - h-56: Controla a altura vertical dele. */}
      <div className="absolute top-[200px] left-[25%] -translate-x-1/2 w-full max-w-[600px] h-[250px] border-2 rounded-2xl bg-[#ffffff] p-6 flex flex-col justify-between transition-all duration-500 ease-out hover:scale-105 hover:shadow-2xl cursor-pointer">
        <div className="flex items-center gap-3">
          <span className="text-[#3b5402] font-bold text-2xl ml-3 tracking-tight">
            Brasil Energy Confere
          </span>
        </div>

        <p className="text-gray-600 pl-3 text-sm leading-relaxed mb-55">
          A Liga Acadêmica de Energias Renováveis (LAER), representando a
          Universidade Federal do Piauí (UFPI), participou do Brazil Energy
          Conference em 2025, evento do setor elétrico realizado em Teresina -
          PI. Durante o evento, a equipe apresentou um kit solar off-grid móvel.
          O intuito atual é expor o projeto ao público estudantil, promovendo a
          conscientização e o compartilhamento de conhecimento sobre energias
          renováveis junto à comunidade.
        </p>
      </div>

      {/* 🖼️ AF APENAS A IMAGEM DA GALERA (Independente e Absoluta)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir a imagem de forma isolada.
          - left-[65%]: Mude a porcentagem ou pixels para mover a imagem para os lados.
          - w-[650px]: Controla a largura horizontal da foto (mude para esticar mais ou menos).
          - h-[380px]: Controla a altura vertical da foto. */}
      <div className="absolute top-[200px] left-[55%] -translate-x-1/2 w-[250px] h-[380px] rounded-2xl overflow-hidden shadow-lg transform transition-all duration-500 hover:scale-105">
        <img
          src="../../public/img/brasilenergy.jpeg"
          alt="Equipe LAER"
          className="w-full h-full object-cover block"
        />
      </div>
      <div className="absolute top-[200px] left-[78.5%] -translate-x-1/2 w-[440px] h-[380px] rounded-2xl overflow-hidden shadow-lg transform transition-all duration-500 hover:scale-105">
        <img
          src="../../public/img/brasilenergy2.jpeg"
          alt="Equipe LAER"
          className="w-full h-full object-cover block"
        />
      </div>
      {/* ⬜ AF 2 APENAS O QUADRADO BRANCO (Independente e Absoluto)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir (ex: top-[180px] desce o quadrado).
          - left-[25%]: Mude a porcentagem ou pixels para mover para os lados (ex: left-[20%] joga mais para a esquerda).
          - max-w-[400px]: Controla a largura horizontal dele.
          - h-56: Controla a altura vertical dele. */}
      <div className="absolute top-[680px] left-[73%] -translate-x-1/2 w-full max-w-[600px] h-[200px] border-2 rounded-2xl bg-[#ffffff] p-6 flex flex-col justify-between transition-all duration-500 ease-out hover:scale-105 hover:shadow-2xl cursor-pointer">
        <div className="flex items-center gap-3">
          <span className="text-[#3b5402] font-bold text-2xl ml-3 tracking-tight">
            Análise de faturas
          </span>
        </div>

        <p className="text-gray-600 pl-3 text-sm leading-relaxed mb-55">
          No Congresso do Estudantes de Engenharia Elétrica (CONEEL 2025),
          tivemos o privilégio de ministrar um minicurso sobre análise de
          faturas e o mercado livre de energia. Unindo teoria e análises de
          dados práticos, transformamos conceitos complexos em insights
          acessíveis e aplicáveis para todos os participantes!
        </p>
      </div>

      {/* 🖼️ Soldagem APENAS A IMAGEM DA GALERA (Independente e Absoluta)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir a imagem de forma isolada.
          - left-[65%]: Mude a porcentagem ou pixels para mover a imagem para os lados.
          - w-[650px]: Controla a largura horizontal da foto (mude para esticar mais ou menos).
          - h-[380px]: Controla a altura vertical da foto. */}
      <div className="absolute top-[680px] left-[28%] -translate-x-1/2 w-[700px] h-[380px] rounded-2xl overflow-hidden shadow-lg transform transition-all duration-500 hover:scale-105">
        <img
          src="../../public/img/faturas.jpeg"
          alt="Equipe LAER"
          className="w-full h-full object-[center_60%] object-cover block"
        />
      </div>
      {/* ⬜ 3 APENAS O QUADRADO BRANCO (Independente e Absoluto)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir (ex: top-[180px] desce o quadrado).
          - left-[25%]: Mude a porcentagem ou pixels para mover para os lados (ex: left-[20%] joga mais para a esquerda).
          - max-w-[400px]: Controla a largura horizontal dele.
          - h-56: Controla a altura vertical dele. */}
      <div className="absolute top-[1150px] left-[25%] -translate-x-1/2 w-full max-w-[600px] h-[250px] border-2 rounded-2xl bg-[#ffffff] p-6 flex flex-col justify-between transition-all duration-500 ease-out hover:scale-105 hover:shadow-2xl cursor-pointer">
        <div className="flex items-center gap-3">
          <span className="text-[#3b5402] font-bold text-2xl ml-3 tracking-tight">
            Minucurso de Soldagem
          </span>
        </div>

        <p className="text-gray-600 pl-3 text-sm leading-relaxed mb-55">
          No âmbito das atividades do CONEEL 2025, foi realizado o minicurso de
          Soldagem, voltado para a capacitação técnica e prática dos estudantes
          de Engenharia Elétrica. O módulo abordou desde os fundamentos de
          segurança e manuseio de ferramentas até a execução de emendas e
          fixações de componentes. Essa vivência prática reforçou a importância
          do domínio de processos de fabricação no desenvolvimento de soluções
          tecnológicas e protótipos de alta eficiência.
        </p>
      </div>

      {/* 🖼️ 3 APENAS A IMAGEM DA GALERA (Independente e Absoluta)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir a imagem de forma isolada.
          - left-[65%]: Mude a porcentagem ou pixels para mover a imagem para os lados.
          - w-[650px]: Controla a largura horizontal da foto (mude para esticar mais ou menos).
          - h-[380px]: Controla a altura vertical da foto. */}
      <div className="absolute top-[1150px] left-[70%] -translate-x-1/2 w-[700px] h-[380px] rounded-2xl overflow-hidden shadow-lg transform transition-all duration-500 hover:scale-105">
        <img
          src="../../public/img/soldagem.jpeg"
          alt="Equipe LAER"
          className="w-full h-full object-[center_20%] object-cover block"
        />
      </div>
      {/* ⬜ 4 APENAS O QUADRADO BRANCO (Independente e Absoluto)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir (ex: top-[180px] desce o quadrado).
          - left-[25%]: Mude a porcentagem ou pixels para mover para os lados (ex: left-[20%] joga mais para a esquerda).
          - max-w-[400px]: Controla a largura horizontal dele.
          - h-56: Controla a altura vertical dele. */}
      <div className="absolute top-[1620px] left-[73%] -translate-x-1/2 w-full max-w-[600px] h-[250px] border-2 rounded-2xl bg-[#ffffff] p-6 flex flex-col justify-between transition-all duration-500 ease-out hover:scale-105 hover:shadow-2xl cursor-pointer">
        <div className="flex items-center gap-3">
          <span className="text-[#3b5402] font-bold text-2xl ml-3 tracking-tight">
            Webinar Energia Hídrica
          </span>
        </div>

        <p className="text-gray-600 pl-3 text-sm leading-relaxed mb-55">
          Tivemos a honra de realizar um Webinar exclusivo sobre Energia
          Hídrica, a principal força da nossa matriz elétrica e o maior
          potencial renovável do Brasil. O evento contou com a participação
          especial da equipe técnica da Associação Brasileira de Geração de
          Energia Limpa (ABRAGEL), trazendo insights valiosos sobre o cenário
          atual, os desafios regulatórios e as perspectivas de inovação para o
          setor. Uma discussão essencial para quem acompanha o futuro da
          transição energética no país!
        </p>
      </div>

      {/* 🖼️ 4 APENAS A IMAGEM DA GALERA (Independente e Absoluta)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir a imagem de forma isolada.
          - left-[65%]: Mude a porcentagem ou pixels para mover a imagem para os lados.
          - w-[650px]: Controla a largura horizontal da foto (mude para esticar mais ou menos).
          - h-[380px]: Controla a altura vertical da foto. */}
      <div className="absolute top-[1620px] left-[28%] -translate-x-1/2 w-[700px] h-[380px] rounded-2xl overflow-hidden shadow-lg transform transition-all duration-500 hover:scale-105">
        <img
          src="../../public/img/abragelweb.png"
          alt="Equipe LAER"
          className="w-full h-full object-[center_60%] object-cover block"
        />
      </div>
      {/* ⬜ 5 APENAS O QUADRADO BRANCO (Independente e Absoluto)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir (ex: top-[180px] desce o quadrado).
          - left-[25%]: Mude a porcentagem ou pixels para mover para os lados (ex: left-[20%] joga mais para a esquerda).
          - max-w-[400px]: Controla a largura horizontal dele.
          - h-56: Controla a altura vertical dele. */}
      <div className="absolute top-[2090px] left-[25%] -translate-x-1/2 w-full max-w-[600px] h-[210px] border-2 rounded-2xl bg-[#ffffff] p-6 flex flex-col justify-between transition-all duration-500 ease-out hover:scale-105 hover:shadow-2xl cursor-pointer">
        <div className="flex items-center gap-3">
          <span className="text-[#3b5402] font-bold text-2xl ml-3 tracking-tight">
            MiniCurso Energia Eólica
          </span>
        </div>

        <p className="text-gray-600 pl-3 text-sm leading-relaxed mb-55">
          No âmbito da programação do CONEEL 2025, promovemos o minicurso de
          Energia Eólica, capacitação básica. O módulo abordou desde os
          fundamentos de conversão da energia cinética dos ventos até os
          aspectos técnicos e integração dessa fonte ao sistema elétrico. A
          iniciativa reforçou o papel de uma das maiores fontes energéticas do
          nosso país
        </p>
      </div>

      {/* 🖼️ 5 APENAS A IMAGEM DA GALERA (Independente e Absoluta)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir a imagem de forma isolada.
          - left-[65%]: Mude a porcentagem ou pixels para mover a imagem para os lados.
          - w-[650px]: Controla a largura horizontal da foto (mude para esticar mais ou menos).
          - h-[380px]: Controla a altura vertical da foto. */}
      <div className="absolute top-[2090px] left-[70%] -translate-x-1/2 w-[700px] h-[380px] rounded-2xl overflow-hidden shadow-lg transform transition-all duration-500 hover:scale-105">
        <img
          src="../../public/img/capeolica.jpeg"
          alt="Equipe LAER"
          className="w-full h-full object-cover scale-[1.2] translate-x-[30px] translate-y-[30px] block"
        />
      </div>
    </section>
  );
};

export default Projetos;
