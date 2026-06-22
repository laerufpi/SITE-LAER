const Equipe = () => {
  return (
    <div className="w-full h-[7600px] bg-[#f4f7f6] pt-[160px] flex flex-col items-center justify-start">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-extrabold text-[#66ac11] uppercase tracking-tight">
          Conheça a nossa equipe
        </h1>
        <h1 className="text-4xl pt-[60px] font-extrabold text-[#66ac11] uppercase tracking-tight">
          Orientadores
        </h1>
        <h1 className="text-4xl pt-[620px] font-extrabold text-[#66ac11] uppercase tracking-tight">
          Presidência
        </h1>
        <h1 className="text-4xl pt-[670px] font-extrabold text-[#66ac11] uppercase tracking-tight">
          Diretoria Geral
        </h1>
        <h1 className="text-4xl pt-[640px] font-extrabold text-[#66ac11] uppercase tracking-tight">
          Diretoria de Ensino
        </h1>
        <h1 className="text-4xl pt-[1220px] font-extrabold text-[#66ac11] uppercase tracking-tight">
          Diretoria de Pesquisa
        </h1>
        <h1 className="text-4xl pt-[1250px] font-extrabold text-[#66ac11] uppercase tracking-tight">
          Diretoria de Extensão
        </h1>
        <h1 className="text-4xl pt-[1280px] font-extrabold text-[#66ac11] uppercase tracking-tight">
          Diretoria de Marketing
        </h1>
        <h1 className="text-4xl pt-[670px] font-extrabold text-[#66ac11] uppercase tracking-tight">
          Diretoria Financeira
        </h1>
      </div>
      {/* 🖼️ Orientador (Independente e Absoluta)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir a imagem de forma isolada.
          - left-[65%]: Mude a porcentagem ou pixels para mover a imagem para os lados.
          - w-[650px]: Controla a largura horizontal da foto (mude para esticar mais ou menos).
          - h-[380px]: Controla a altura vertical da foto. */}
      <div className="absolute top-[350px] left-[50%] -translate-x-1/2 w-[300px] h-[380px] rounded-2xl overflow-hidden shadow-lg transform transition-all duration-500 hover:scale-105">
        <img
          src="../../public/img/bartolomeu.png"
          alt="Equipe LAER"
          className="w-full h-full object-[center_60%] object-cover block"
        />
      </div>
      {/* ⬜ Orientador APENAS O QUADRADO BRANCO (Independente e Absoluto)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir (ex: top-[180px] desce o quadrado).
          - left-[25%]: Mude a porcentagem ou pixels para mover para os lados (ex: left-[20%] joga mais para a esquerda).
          - max-w-[400px]: Controla a largura horizontal dele.
          - h-56: Controla a altura vertical dele. */}
      {/* 🟩 CAIXA DO ORIENTADOR (O Container invisível que segura tudo) */}
      <div className="absolute top-[750px] left-[50%] -translate-x-1/2 w-full max-w-[320px] h-[80px]">
        {/* 🎨 A TINTA VERDE (Desenhada primeiro, fica no fundo) */}
        <div className="absolute inset-0 border-2 rounded-2xl bg-[#93ca03]"></div>

        {/* ✍️ OS TEXTOS (Desenhados depois, ficam 100% garantidos na frente) */}
        <div className="absolute inset-0 flex flex-col justify-center items-center z-50">
          <span className="text-white font-bold text-2xl tracking-tight leading-none mb-1">
            Dr. Bartolomeu
          </span>
          {/* 🕹️ O SEU PAINEL DE CONTROLE DE CARGO AQUI */}
          <span className="text-white text-[18px] font-medium opacity-100 leading-none">
            Orientador
          </span>
        </div>
      </div>
      {/* 🖼️ Presidente (Independente e Absoluta)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir a imagem de forma isolada.
          - left-[65%]: Mude a porcentagem ou pixels para mover a imagem para os lados.
          - w-[650px]: Controla a largura horizontal da foto (mude para esticar mais ou menos).
          - h-[380px]: Controla a altura vertical da foto. */}
      <div className="absolute top-[1020px] left-[39%] -translate-x-1/2 w-[300px] h-[380px] rounded-2xl overflow-hidden shadow-lg transform transition-all duration-500 hover:scale-105">
        <img
          src="../../public/img/rariel22.jpeg"
          alt="Equipe LAER"
          className="w-full h-full object-[center_20%] object-cover block"
        />
      </div>
      {/* ⬜ Presidente APENAS O QUADRADO BRANCO (Independente e Absoluto)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir (ex: top-[180px] desce o quadrado).
          - left-[25%]: Mude a porcentagem ou pixels para mover para os lados (ex: left-[20%] joga mais para a esquerda).
          - max-w-[400px]: Controla a largura horizontal dele.
          - h-56: Controla a altura vertical dele. */}
      {/* 🟩 CAIXA DO Presidente (O Container invisível que segura tudo) */}
      <div className="absolute top-[1420px] left-[39%] -translate-x-1/2 w-full max-w-[320px] h-[80px]">
        {/* 🎨 A TINTA VERDE (Desenhada primeiro, fica no fundo) */}
        <div className="absolute inset-0 border-2 rounded-2xl bg-[#93ca03]"></div>

        {/* ✍️ OS TEXTOS (Desenhados depois, ficam 100% garantidos na frente) */}
        <div className="absolute inset-0 flex flex-col justify-center items-center z-50">
          <span className="text-white font-bold text-2xl tracking-tight leading-none mb-1">
            Rariel Chaves
          </span>
          {/* 🕹️ O SEU PAINEL DE CONTROLE DE CARGO AQUI */}
          <span className="text-white text-[18px] font-medium opacity-100 leading-none">
            Presidente
          </span>
        </div>
      </div>
      {/* 🖼️ vice-Presidente (Independente e Absoluta)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir a imagem de forma isolada.
          - left-[65%]: Mude a porcentagem ou pixels para mover a imagem para os lados.
          - w-[650px]: Controla a largura horizontal da foto (mude para esticar mais ou menos).
          - h-[380px]: Controla a altura vertical da foto. */}
      <div className="absolute top-[1020px] left-[61%] -translate-x-1/2 w-[300px] h-[380px] rounded-2xl overflow-hidden shadow-lg transform transition-all duration-500 hover:scale-105">
        <img
          src="../../public/img/maysa22.jpeg"
          alt="Equipe LAER"
          className="w-full h-full object-[center_40%] object-cover block"
        />
      </div>
      {/* ⬜ VICE-PRESIDENTE APENAS O QUADRADO BRANCO (Independente e Absoluto)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir (ex: top-[180px] desce o quadrado).
          - left-[25%]: Mude a porcentagem ou pixels para mover para os lados (ex: left-[20%] joga mais para a esquerda).
          - max-w-[400px]: Controla a largura horizontal dele.
          - h-56: Controla a altura vertical dele. */}
      {/* 🟩 CAIXA DO VICE-PRESIDENTE (O Container invisível que segura tudo) */}
      <div className="absolute top-[1420px] left-[61%] -translate-x-1/2 w-full max-w-[320px] h-[80px]">
        {/* 🎨 A TINTA VERDE (Desenhada primeiro, fica no fundo) */}
        <div className="absolute inset-0 border-2 rounded-2xl bg-[#93ca03]"></div>

        {/* ✍️ OS TEXTOS (Desenhados depois, ficam 100% garantidos na frente) */}
        <div className="absolute inset-0 flex flex-col justify-center items-center z-50">
          <span className="text-white font-bold text-2xl tracking-tight leading-none mb-1">
            Maysa Batista
          </span>
          {/* 🕹️ O SEU PAINEL DE CONTROLE DE CARGO AQUI */}
          <span className="text-white text-[18px] font-medium opacity-100 leading-none">
            Vice-presidente
          </span>
        </div>
      </div>
      {/* 🖼️ Diretoria Geral (Independente e Absoluta)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir a imagem de forma isolada.
          - left-[65%]: Mude a porcentagem ou pixels para mover a imagem para os lados.
          - w-[650px]: Controla a largura horizontal da foto (mude para esticar mais ou menos).
          - h-[380px]: Controla a altura vertical da foto. */}
      <div className="absolute top-[1720px] left-[50%] -translate-x-1/2 w-[300px] h-[380px] rounded-2xl overflow-hidden shadow-lg transform transition-all duration-500 hover:scale-105">
        <img
          src="../../public/img/nicole.png"
          alt="Equipe LAER"
          className="w-full h-full object-[center_60%] object-cover block"
        />
      </div>
      {/* ⬜ DIRETORIA GERAL APENAS O QUADRADO BRANCO (Independente e Absoluto)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir (ex: top-[180px] desce o quadrado).
          - left-[25%]: Mude a porcentagem ou pixels para mover para os lados (ex: left-[20%] joga mais para a esquerda).
          - max-w-[400px]: Controla a largura horizontal dele.
          - h-56: Controla a altura vertical dele. */}
      {/* 🟩 CAIXA DO DIRETORIA GERAL (O Container invisível que segura tudo) */}
      <div className="absolute top-[2120px] left-[50%] -translate-x-1/2 w-full max-w-[320px] h-[80px]">
        {/* 🎨 A TINTA VERDE (Desenhada primeiro, fica no fundo) */}
        <div className="absolute inset-0 border-2 rounded-2xl bg-[#93ca03]"></div>

        {/* ✍️ OS TEXTOS (Desenhados depois, ficam 100% garantidos na frente) */}
        <div className="absolute inset-0 flex flex-col justify-center items-center z-50">
          <span className="text-white font-bold text-2xl tracking-tight leading-none mb-1">
            Nicole Silva
          </span>
          {/* 🕹️ O SEU PAINEL DE CONTROLE DE CARGO AQUI */}
          <span className="text-white text-[18px] font-medium opacity-100 leading-none">
            Diretora Geral
          </span>
        </div>
      </div>
      {/* 🖼️ Diretoria de Ensino (Independente e Absoluta)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir a imagem de forma isolada.
          - left-[65%]: Mude a porcentagem ou pixels para mover a imagem para os lados.
          - w-[650px]: Controla a largura horizontal da foto (mude para esticar mais ou menos).
          - h-[380px]: Controla a altura vertical da foto. */}
      <div className="absolute top-[2420px] left-[27%] -translate-x-1/2 w-[300px] h-[380px] rounded-2xl overflow-hidden shadow-lg transform transition-all duration-500 hover:scale-105">
        <img
          src="../../public/img/levi.jpg"
          alt="Equipe LAER"
          className="w-full h-full object-[center_60%] object-cover block"
        />
      </div>
      {/* ⬜ DEN DIRETOR APENAS O QUADRADO BRANCO (Independente e Absoluto)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir (ex: top-[180px] desce o quadrado).
          - left-[25%]: Mude a porcentagem ou pixels para mover para os lados (ex: left-[20%] joga mais para a esquerda).
          - max-w-[400px]: Controla a largura horizontal dele.
          - h-56: Controla a altura vertical dele. */}
      {/* 🟩 CAIXA DO DEN DIRETOR (O Container invisível que segura tudo) */}
      <div className="absolute top-[2820px] left-[27%] -translate-x-1/2 w-full max-w-[320px] h-[80px]">
        {/* 🎨 A TINTA VERDE (Desenhada primeiro, fica no fundo) */}
        <div className="absolute inset-0 border-2 rounded-2xl bg-[#93ca03]"></div>

        {/* ✍️ OS TEXTOS (Desenhados depois, ficam 100% garantidos na frente) */}
        <div className="absolute inset-0 flex flex-col justify-center items-center z-50">
          <span className="text-white font-bold text-2xl tracking-tight leading-none mb-1">
            Marcos Levi
          </span>
          {/* 🕹️ O SEU PAINEL DE CONTROLE DE CARGO AQUI */}
          <span className="text-white text-[18px] font-medium opacity-100 leading-none">
            Diretor de Ensino
          </span>
        </div>
      </div>
      {/* 🖼️ DEN MEMBRO 1 (Independente e Absoluta)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir a imagem de forma isolada.
          - left-[65%]: Mude a porcentagem ou pixels para mover a imagem para os lados.
          - w-[650px]: Controla a largura horizontal da foto (mude para esticar mais ou menos).
          - h-[380px]: Controla a altura vertical da foto. */}
      <div className="absolute top-[2420px] left-[49%] -translate-x-1/2 w-[300px] h-[380px] rounded-2xl overflow-hidden shadow-lg transform transition-all duration-500 hover:scale-105">
        <img
          src="../../public/img/allan.jpg"
          alt="Equipe LAER"
          className="w-full h-full object-[center_60%] object-cover block"
        />
      </div>
      {/* ⬜ DEN MEMBRO 1 APENAS O QUADRADO BRANCO (Independente e Absoluto)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir (ex: top-[180px] desce o quadrado).
          - left-[25%]: Mude a porcentagem ou pixels para mover para os lados (ex: left-[20%] joga mais para a esquerda).
          - max-w-[400px]: Controla a largura horizontal dele.
          - h-56: Controla a altura vertical dele. */}
      {/* 🟩 CAIXA DO MEMBRO 1 (O Container invisível que segura tudo) */}
      <div className="absolute top-[2820px] left-[49%] -translate-x-1/2 w-full max-w-[320px] h-[80px]">
        {/* 🎨 A TINTA VERDE (Desenhada primeiro, fica no fundo) */}
        <div className="absolute inset-0 border-2 rounded-2xl bg-[#93ca03]"></div>

        {/* ✍️ OS TEXTOS (Desenhados depois, ficam 100% garantidos na frente) */}
        <div className="absolute inset-0 flex flex-col justify-center items-center z-50">
          <span className="text-white font-bold text-2xl tracking-tight leading-none mb-1">
            Allan Cícero
          </span>
          {/* 🕹️ O SEU PAINEL DE CONTROLE DE CARGO AQUI */}
          <span className="text-white text-[18px] font-medium opacity-100 leading-none">
            Membro
          </span>
        </div>
      </div>
      {/* 🖼️ DEN MEMBRO 2 (Independente e Absoluta)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir a imagem de forma isolada.
          - left-[65%]: Mude a porcentagem ou pixels para mover a imagem para os lados.
          - w-[650px]: Controla a largura horizontal da foto (mude para esticar mais ou menos).
          - h-[380px]: Controla a altura vertical da foto. */}
      <div className="absolute top-[2420px] left-[71%] -translate-x-1/2 w-[300px] h-[380px] rounded-2xl overflow-hidden shadow-lg transform transition-all duration-500 hover:scale-105">
        <img
          src="../../public/img/antonio.jpeg"
          alt="Equipe LAER"
          className="w-full h-full object-[center_60%] object-cover block"
        />
      </div>
      {/* ⬜ DEN MEMBRO 2 APENAS O QUADRADO BRANCO (Independente e Absoluto)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir (ex: top-[180px] desce o quadrado).
          - left-[25%]: Mude a porcentagem ou pixels para mover para os lados (ex: left-[20%] joga mais para a esquerda).
          - max-w-[400px]: Controla a largura horizontal dele.
          - h-56: Controla a altura vertical dele. */}
      {/* 🟩 CAIXA DO DEN MEMBRO 2 (O Container invisível que segura tudo) */}
      <div className="absolute top-[2820px] left-[71%] -translate-x-1/2 w-full max-w-[320px] h-[80px]">
        {/* 🎨 A TINTA VERDE (Desenhada primeiro, fica no fundo) */}
        <div className="absolute inset-0 border-2 rounded-2xl bg-[#93ca03]"></div>

        {/* ✍️ OS TEXTOS (Desenhados depois, ficam 100% garantidos na frente) */}
        <div className="absolute inset-0 flex flex-col justify-center items-center z-50">
          <span className="text-white font-bold text-2xl tracking-tight leading-none mb-1">
            Antônio Gabriel
          </span>
          {/* 🕹️ O SEU PAINEL DE CONTROLE DE CARGO AQUI */}
          <span className="text-white text-[18px] font-medium opacity-100 leading-none">
            Membro
          </span>
        </div>
      </div>
      {/* 🖼️ DEN MEMBRO 3 (Independente e Absoluta)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir a imagem de forma isolada.
          - left-[65%]: Mude a porcentagem ou pixels para mover a imagem para os lados.
          - w-[650px]: Controla a largura horizontal da foto (mude para esticar mais ou menos).
          - h-[380px]: Controla a altura vertical da foto. */}
      <div className="absolute top-[2980px] left-[17%] -translate-x-1/2 w-[300px] h-[380px] rounded-2xl overflow-hidden shadow-lg transform transition-all duration-500 hover:scale-105">
        <img
          src="../../public/img/felipe brito.jpg"
          alt="Equipe LAER"
          className="w-full h-full object-[center_60%] object-cover block"
        />
      </div>
      {/* ⬜ DEN MEMBRO 3 APENAS O QUADRADO BRANCO (Independente e Absoluto)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir (ex: top-[180px] desce o quadrado).
          - left-[25%]: Mude a porcentagem ou pixels para mover para os lados (ex: left-[20%] joga mais para a esquerda).
          - max-w-[400px]: Controla a largura horizontal dele.
          - h-56: Controla a altura vertical dele. */}
      {/* 🟩 CAIXA DO DEN MEMBRO 3 (O Container invisível que segura tudo) */}
      <div className="absolute top-[3380px] left-[17%] -translate-x-1/2 w-full max-w-[300px] h-[80px]">
        {/* 🎨 A TINTA VERDE (Desenhada primeiro, fica no fundo) */}
        <div className="absolute inset-0 border-2 rounded-2xl bg-[#93ca03]"></div>

        {/* ✍️ OS TEXTOS (Desenhados depois, ficam 100% garantidos na frente) */}
        <div className="absolute inset-0 flex flex-col justify-center items-center z-50">
          <span className="text-white font-bold text-2xl tracking-tight leading-none mb-1">
            Felipe Brito
          </span>
          {/* 🕹️ O SEU PAINEL DE CONTROLE DE CARGO AQUI */}
          <span className="text-white text-[18px] font-medium opacity-100 leading-none">
            Membro
          </span>
        </div>
      </div>
      {/* 🖼️ DEN MEMBRO 4 (Independente e Absoluta)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir a imagem de forma isolada.
          - left-[65%]: Mude a porcentagem ou pixels para mover a imagem para os lados.
          - w-[650px]: Controla a largura horizontal da foto (mude para esticar mais ou menos).
          - h-[380px]: Controla a altura vertical da foto. */}
      <div className="absolute top-[2980px] left-[39%] -translate-x-1/2 w-[300px] h-[380px] rounded-2xl overflow-hidden shadow-lg transform transition-all duration-500 hover:scale-105">
        <img
          src="../../public/img/jose luiz.jpeg"
          alt="Equipe LAER"
          className="w-full h-full object-[center_60%] object-cover block"
        />
      </div>
      {/* ⬜ DEN MEMBRO 4 APENAS O QUADRADO BRANCO (Independente e Absoluto)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir (ex: top-[180px] desce o quadrado).
          - left-[25%]: Mude a porcentagem ou pixels para mover para os lados (ex: left-[20%] joga mais para a esquerda).
          - max-w-[400px]: Controla a largura horizontal dele.
          - h-56: Controla a altura vertical dele. */}
      {/* 🟩 CAIXA DO DEN MEMBRO 4 (O Container invisível que segura tudo) */}
      <div className="absolute top-[3380px] left-[39%] -translate-x-1/2 w-full max-w-[300px] h-[80px]">
        {/* 🎨 A TINTA VERDE (Desenhada primeiro, fica no fundo) */}
        <div className="absolute inset-0 border-2 rounded-2xl bg-[#93ca03]"></div>

        {/* ✍️ OS TEXTOS (Desenhados depois, ficam 100% garantidos na frente) */}
        <div className="absolute inset-0 flex flex-col justify-center items-center z-50">
          <span className="text-white font-bold text-2xl tracking-tight leading-none mb-1">
            José Luiz
          </span>
          {/* 🕹️ O SEU PAINEL DE CONTROLE DE CARGO AQUI */}
          <span className="text-white text-[18px] font-medium opacity-100 leading-none">
            Membro
          </span>
        </div>
      </div>
      {/* 🖼️ DEN MEMBRO 5 (Independente e Absoluta)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir a imagem de forma isolada.
          - left-[65%]: Mude a porcentagem ou pixels para mover a imagem para os lados.
          - w-[650px]: Controla a largura horizontal da foto (mude para esticar mais ou menos).
          - h-[380px]: Controla a altura vertical da foto. */}
      <div className="absolute top-[2980px] left-[61%] -translate-x-1/2 w-[300px] h-[380px] rounded-2xl overflow-hidden shadow-lg transform transition-all duration-500 hover:scale-105">
        <img
          src="../../public/img/luana.jpg"
          alt="Equipe LAER"
          className="w-full h-full object-[center_60%] object-cover block"
        />
      </div>
      {/* ⬜ DEN MEMBRO 5 APENAS O QUADRADO BRANCO (Independente e Absoluto)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir (ex: top-[180px] desce o quadrado).
          - left-[25%]: Mude a porcentagem ou pixels para mover para os lados (ex: left-[20%] joga mais para a esquerda).
          - max-w-[400px]: Controla a largura horizontal dele.
          - h-56: Controla a altura vertical dele. */}
      {/* 🟩 CAIXA DO DEN MEMBRO 5 (O Container invisível que segura tudo) */}
      <div className="absolute top-[3380px] left-[61%] -translate-x-1/2 w-full max-w-[300px] h-[80px]">
        {/* 🎨 A TINTA VERDE (Desenhada primeiro, fica no fundo) */}
        <div className="absolute inset-0 border-2 rounded-2xl bg-[#93ca03]"></div>

        {/* ✍️ OS TEXTOS (Desenhados depois, ficam 100% garantidos na frente) */}
        <div className="absolute inset-0 flex flex-col justify-center items-center z-50">
          <span className="text-white font-bold text-2xl tracking-tight leading-none mb-1">
            Luana Letícia
          </span>
          {/* 🕹️ O SEU PAINEL DE CONTROLE DE CARGO AQUI */}
          <span className="text-white text-[18px] font-medium opacity-100 leading-none">
            Membro
          </span>
        </div>
      </div>
      {/* 🖼️ DEN MEMBRO 6 (Independente e Absoluta)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir a imagem de forma isolada.
          - left-[65%]: Mude a porcentagem ou pixels para mover a imagem para os lados.
          - w-[650px]: Controla a largura horizontal da foto (mude para esticar mais ou menos).
          - h-[380px]: Controla a altura vertical da foto. */}
      <div className="absolute top-[2980px] left-[83%] -translate-x-1/2 w-[300px] h-[380px] rounded-2xl overflow-hidden shadow-lg transform transition-all duration-500 hover:scale-105">
        <img
          src="../../public/img/mayrla.jpg"
          alt="Equipe LAER"
          className="w-full h-full object-[center_60%] object-cover block"
        />
      </div>
      {/* ⬜ DEN MEMBRO 6 APENAS O QUADRADO BRANCO (Independente e Absoluto)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir (ex: top-[180px] desce o quadrado).
          - left-[25%]: Mude a porcentagem ou pixels para mover para os lados (ex: left-[20%] joga mais para a esquerda).
          - max-w-[400px]: Controla a largura horizontal dele.
          - h-56: Controla a altura vertical dele. */}
      {/* 🟩 CAIXA DO DEN MEMBRO 6 (O Container invisível que segura tudo) */}
      <div className="absolute top-[3380px] left-[83%] -translate-x-1/2 w-full max-w-[300px] h-[80px]">
        {/* 🎨 A TINTA VERDE (Desenhada primeiro, fica no fundo) */}
        <div className="absolute inset-0 border-2 rounded-2xl bg-[#93ca03]"></div>

        {/* ✍️ OS TEXTOS (Desenhados depois, ficam 100% garantidos na frente) */}
        <div className="absolute inset-0 flex flex-col justify-center items-center z-50">
          <span className="text-white font-bold text-2xl tracking-tight leading-none mb-1">
            Nicole Mayrla
          </span>
          {/* 🕹️ O SEU PAINEL DE CONTROLE DE CARGO AQUI */}
          <span className="text-white text-[18px] font-medium opacity-100 leading-none">
            Membro
          </span>
        </div>
      </div>
      {/* 🖼️ DPS MEMBRO 3 (Independente e Absoluta)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir a imagem de forma isolada.
          - left-[65%]: Mude a porcentagem ou pixels para mover a imagem para os lados.
          - w-[650px]: Controla a largura horizontal da foto (mude para esticar mais ou menos).
          - h-[380px]: Controla a altura vertical da foto. */}
      <div className="absolute top-[3680px] left-[83%] -translate-x-1/2 w-[300px] h-[380px] rounded-2xl overflow-hidden shadow-lg transform transition-all duration-500 hover:scale-105">
        <img
          src="../../public/img/herculano.jpg"
          alt="Equipe LAER"
          className="w-full h-full object-[center_60%] object-cover block"
        />
      </div>
      {/* ⬜ DPS MEMBRO 3 APENAS O QUADRADO BRANCO (Independente e Absoluto)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir (ex: top-[180px] desce o quadrado).
          - left-[25%]: Mude a porcentagem ou pixels para mover para os lados (ex: left-[20%] joga mais para a esquerda).
          - max-w-[400px]: Controla a largura horizontal dele.
          - h-56: Controla a altura vertical dele. */}
      {/* 🟩 CAIXA DO DPS MEMBRO 3 (O Container invisível que segura tudo) */}
      <div className="absolute top-[4080px] left-[83%] -translate-x-1/2 w-full max-w-[300px] h-[80px]">
        {/* 🎨 A TINTA VERDE (Desenhada primeiro, fica no fundo) */}
        <div className="absolute inset-0 border-2 rounded-2xl bg-[#93ca03]"></div>

        {/* ✍️ OS TEXTOS (Desenhados depois, ficam 100% garantidos na frente) */}
        <div className="absolute inset-0 flex flex-col justify-center items-center z-50">
          <span className="text-white font-bold text-2xl tracking-tight leading-none mb-1">
            Henrique Herculano
          </span>
          {/* 🕹️ O SEU PAINEL DE CONTROLE DE CARGO AQUI */}
          <span className="text-white text-[18px] font-medium opacity-100 leading-none">
            Membro
          </span>
        </div>
      </div>
      {/* 🖼️ DPS MEMBRO 2 (Independente e Absoluta)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir a imagem de forma isolada.
          - left-[65%]: Mude a porcentagem ou pixels para mover a imagem para os lados.
          - w-[650px]: Controla a largura horizontal da foto (mude para esticar mais ou menos).
          - h-[380px]: Controla a altura vertical da foto. */}
      <div className="absolute top-[3680px] left-[61%] -translate-x-1/2 w-[300px] h-[380px] rounded-2xl overflow-hidden shadow-lg transform transition-all duration-500 hover:scale-105">
        <img
          src="../../public/img/ronnyel.jpg"
          alt="Equipe LAER"
          className="w-full h-full object-[center_60%] object-cover block"
        />
      </div>
      {/* ⬜ DPS MEMBRO 2 APENAS O QUADRADO BRANCO (Independente e Absoluto)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir (ex: top-[180px] desce o quadrado).
          - left-[25%]: Mude a porcentagem ou pixels para mover para os lados (ex: left-[20%] joga mais para a esquerda).
          - max-w-[400px]: Controla a largura horizontal dele.
          - h-56: Controla a altura vertical dele. */}
      {/* 🟩 CAIXA DO DPS MEMBRO 2 (O Container invisível que segura tudo) */}
      <div className="absolute top-[4080px] left-[61%] -translate-x-1/2 w-full max-w-[300px] h-[80px]">
        {/* 🎨 A TINTA VERDE (Desenhada primeiro, fica no fundo) */}
        <div className="absolute inset-0 border-2 rounded-2xl bg-[#93ca03]"></div>

        {/* ✍️ OS TEXTOS (Desenhados depois, ficam 100% garantidos na frente) */}
        <div className="absolute inset-0 flex flex-col justify-center items-center z-50">
          <span className="text-white font-bold text-2xl tracking-tight leading-none mb-1">
            Ronnyel
          </span>
          {/* 🕹️ O SEU PAINEL DE CONTROLE DE CARGO AQUI */}
          <span className="text-white text-[18px] font-medium opacity-100 leading-none">
            Membro
          </span>
        </div>
      </div>
      {/* 🖼️ DPS MEMBRO 1 (Independente e Absoluta)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir a imagem de forma isolada.
          - left-[65%]: Mude a porcentagem ou pixels para mover a imagem para os lados.
          - w-[650px]: Controla a largura horizontal da foto (mude para esticar mais ou menos).
          - h-[380px]: Controla a altura vertical da foto. */}
      <div className="absolute top-[3680px] left-[39%] -translate-x-1/2 w-[300px] h-[380px] rounded-2xl overflow-hidden shadow-lg transform transition-all duration-500 hover:scale-105">
        <img
          src="../../public/img/delque.jpg"
          alt="Equipe LAER"
          className="w-full h-full object-[center_60%] object-cover block"
        />
      </div>
      {/* ⬜ DPS MEMBRO 1 APENAS O QUADRADO BRANCO (Independente e Absoluto)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir (ex: top-[180px] desce o quadrado).
          - left-[25%]: Mude a porcentagem ou pixels para mover para os lados (ex: left-[20%] joga mais para a esquerda).
          - max-w-[400px]: Controla a largura horizontal dele.
          - h-56: Controla a altura vertical dele. */}
      {/* 🟩 CAIXA DO DPS MEMBRO 1 (O Container invisível que segura tudo) */}
      <div className="absolute top-[4080px] left-[39%] -translate-x-1/2 w-full max-w-[300px] h-[80px]">
        {/* 🎨 A TINTA VERDE (Desenhada primeiro, fica no fundo) */}
        <div className="absolute inset-0 border-2 rounded-2xl bg-[#93ca03]"></div>

        {/* ✍️ OS TEXTOS (Desenhados depois, ficam 100% garantidos na frente) */}
        <div className="absolute inset-0 flex flex-col justify-center items-center z-50">
          <span className="text-white font-bold text-2xl tracking-tight leading-none mb-1">
            Delque Victor
          </span>
          {/* 🕹️ O SEU PAINEL DE CONTROLE DE CARGO AQUI */}
          <span className="text-white text-[18px] font-medium opacity-100 leading-none">
            Membro
          </span>
        </div>
      </div>
      {/* 🖼️ DPS DIRETOR (Independente e Absoluta)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir a imagem de forma isolada.
          - left-[65%]: Mude a porcentagem ou pixels para mover a imagem para os lados.
          - w-[650px]: Controla a largura horizontal da foto (mude para esticar mais ou menos).
          - h-[380px]: Controla a altura vertical da foto. */}
      <div className="absolute top-[3680px] left-[17%] -translate-x-1/2 w-[300px] h-[380px] rounded-2xl overflow-hidden shadow-lg transform transition-all duration-500 hover:scale-105">
        <img
          src="../../public/img/joao eduardo.jpg"
          alt="Equipe LAER"
          className="w-full h-full object-[center_5%] object-cover block"
        />
      </div>
      {/* ⬜ DPS DIRETOR APENAS O QUADRADO BRANCO (Independente e Absoluto)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir (ex: top-[180px] desce o quadrado).
          - left-[25%]: Mude a porcentagem ou pixels para mover para os lados (ex: left-[20%] joga mais para a esquerda).
          - max-w-[400px]: Controla a largura horizontal dele.
          - h-56: Controla a altura vertical dele. */}
      {/* 🟩 CAIXA DO DPS DIRETOR (O Container invisível que segura tudo) */}
      <div className="absolute top-[4080px] left-[17%] -translate-x-1/2 w-full max-w-[320px] h-[80px]">
        {/* 🎨 A TINTA VERDE (Desenhada primeiro, fica no fundo) */}
        <div className="absolute inset-0 border-2 rounded-2xl bg-[#93ca03]"></div>

        {/* ✍️ OS TEXTOS (Desenhados depois, ficam 100% garantidos na frente) */}
        <div className="absolute inset-0 flex flex-col justify-center items-center z-50">
          <span className="text-white font-bold text-2xl tracking-tight leading-none mb-1">
            João Eduardo
          </span>
          {/* 🕹️ O SEU PAINEL DE CONTROLE DE CARGO AQUI */}
          <span className="text-white text-[18px] font-medium opacity-100 leading-none">
            Diretor de Pesquisa
          </span>
        </div>
      </div>
      {/* 🖼️ DPS MEMBRO 7 (Independente e Absoluta)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir a imagem de forma isolada.
          - left-[65%]: Mude a porcentagem ou pixels para mover a imagem para os lados.
          - w-[650px]: Controla a largura horizontal da foto (mude para esticar mais ou menos).
          - h-[380px]: Controla a altura vertical da foto. */}
      <div className="absolute top-[4240px] left-[83%] -translate-x-1/2 w-[300px] h-[380px] rounded-2xl overflow-hidden shadow-lg transform transition-all duration-500 hover:scale-105">
        <img
          src="../../public/img/luis felipe.jpg"
          alt="Equipe LAER"
          className="w-full h-full object-[center_60%] object-cover block"
        />
      </div>
      {/* ⬜ DPS MEMBRO 7 APENAS O QUADRADO BRANCO (Independente e Absoluto)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir (ex: top-[180px] desce o quadrado).
          - left-[25%]: Mude a porcentagem ou pixels para mover para os lados (ex: left-[20%] joga mais para a esquerda).
          - max-w-[400px]: Controla a largura horizontal dele.
          - h-56: Controla a altura vertical dele. */}
      {/* 🟩 CAIXA DO DPS MEMBRO 7 (O Container invisível que segura tudo) */}
      <div className="absolute top-[4640px] left-[83%] -translate-x-1/2 w-full max-w-[300px] h-[80px]">
        {/* 🎨 A TINTA VERDE (Desenhada primeiro, fica no fundo) */}
        <div className="absolute inset-0 border-2 rounded-2xl bg-[#93ca03]"></div>

        {/* ✍️ OS TEXTOS (Desenhados depois, ficam 100% garantidos na frente) */}
        <div className="absolute inset-0 flex flex-col justify-center items-center z-50">
          <span className="text-white font-bold text-2xl tracking-tight leading-none mb-1">
            Luís Felipe
          </span>
          {/* 🕹️ O SEU PAINEL DE CONTROLE DE CARGO AQUI */}
          <span className="text-white text-[18px] font-medium opacity-100 leading-none">
            Membro
          </span>
        </div>
      </div>
      {/* 🖼️ DPS MEMBRO 6 (Independente e Absoluta)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir a imagem de forma isolada.
          - left-[65%]: Mude a porcentagem ou pixels para mover a imagem para os lados.
          - w-[650px]: Controla a largura horizontal da foto (mude para esticar mais ou menos).
          - h-[380px]: Controla a altura vertical da foto. */}
      <div className="absolute top-[4240px] left-[61%] -translate-x-1/2 w-[300px] h-[380px] rounded-2xl overflow-hidden shadow-lg transform transition-all duration-500 hover:scale-105">
        <img
          src="../../public/img/roberto.jpg"
          alt="Equipe LAER"
          className="w-full h-full object-[center_60%] object-cover block"
        />
      </div>
      {/* ⬜ DPS MEMBRO 6 APENAS O QUADRADO BRANCO (Independente e Absoluto)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir (ex: top-[180px] desce o quadrado).
          - left-[25%]: Mude a porcentagem ou pixels para mover para os lados (ex: left-[20%] joga mais para a esquerda).
          - max-w-[400px]: Controla a largura horizontal dele.
          - h-56: Controla a altura vertical dele. */}
      {/* 🟩 CAIXA DO DPS MEMBRO 6 (O Container invisível que segura tudo) */}
      <div className="absolute top-[4640px] left-[61%] -translate-x-1/2 w-full max-w-[300px] h-[80px]">
        {/* 🎨 A TINTA VERDE (Desenhada primeiro, fica no fundo) */}
        <div className="absolute inset-0 border-2 rounded-2xl bg-[#93ca03]"></div>

        {/* ✍️ OS TEXTOS (Desenhados depois, ficam 100% garantidos na frente) */}
        <div className="absolute inset-0 flex flex-col justify-center items-center z-50">
          <span className="text-white font-bold text-2xl tracking-tight leading-none mb-1">
            Roberto Frota
          </span>
          {/* 🕹️ O SEU PAINEL DE CONTROLE DE CARGO AQUI */}
          <span className="text-white text-[18px] font-medium opacity-100 leading-none">
            Membro
          </span>
        </div>
      </div>
      {/* 🖼️ DPS MEMBRO 5 (Independente e Absoluta)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir a imagem de forma isolada.
          - left-[65%]: Mude a porcentagem ou pixels para mover a imagem para os lados.
          - w-[650px]: Controla a largura horizontal da foto (mude para esticar mais ou menos).
          - h-[380px]: Controla a altura vertical da foto. */}
      <div className="absolute top-[4240px] left-[39%] -translate-x-1/2 w-[300px] h-[380px] rounded-2xl overflow-hidden shadow-lg transform transition-all duration-500 hover:scale-105">
        <img
          src="../../public/img/daniel.jpg"
          alt="Equipe LAER"
          className="w-full h-full object-[center_10%] object-cover block"
        />
      </div>
      {/* ⬜ DPS MEMBRO 5 APENAS O QUADRADO BRANCO (Independente e Absoluto)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir (ex: top-[180px] desce o quadrado).
          - left-[25%]: Mude a porcentagem ou pixels para mover para os lados (ex: left-[20%] joga mais para a esquerda).
          - max-w-[400px]: Controla a largura horizontal dele.
          - h-56: Controla a altura vertical dele. */}
      {/* 🟩 CAIXA DO DPS MEMBRO 5 (O Container invisível que segura tudo) */}
      <div className="absolute top-[4640px] left-[39%] -translate-x-1/2 w-full max-w-[300px] h-[80px]">
        {/* 🎨 A TINTA VERDE (Desenhada primeiro, fica no fundo) */}
        <div className="absolute inset-0 border-2 rounded-2xl bg-[#93ca03]"></div>

        {/* ✍️ OS TEXTOS (Desenhados depois, ficam 100% garantidos na frente) */}
        <div className="absolute inset-0 flex flex-col justify-center items-center z-50">
          <span className="text-white font-bold text-2xl tracking-tight leading-none mb-1">
            Daniel Veloso
          </span>
          {/* 🕹️ O SEU PAINEL DE CONTROLE DE CARGO AQUI */}
          <span className="text-white text-[18px] font-medium opacity-100 leading-none">
            Membro
          </span>
        </div>
      </div>
      {/* 🖼️ DPS MEMBRO 4 (Independente e Absoluta)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir a imagem de forma isolada.
          - left-[65%]: Mude a porcentagem ou pixels para mover a imagem para os lados.
          - w-[650px]: Controla a largura horizontal da foto (mude para esticar mais ou menos).
          - h-[380px]: Controla a altura vertical da foto. */}
      <div className="absolute top-[4240px] left-[17%] -translate-x-1/2 w-[300px] h-[380px] rounded-2xl overflow-hidden shadow-lg transform transition-all duration-500 hover:scale-105">
        <img
          src="../../public/img/pablo.png"
          alt="Equipe LAER"
          className="w-full h-full object-[center_60%] object-cover block"
        />
      </div>
      {/* ⬜ DPS MEMBRO 4  APENAS O QUADRADO BRANCO (Independente e Absoluto)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir (ex: top-[180px] desce o quadrado).
          - left-[25%]: Mude a porcentagem ou pixels para mover para os lados (ex: left-[20%] joga mais para a esquerda).
          - max-w-[400px]: Controla a largura horizontal dele.
          - h-56: Controla a altura vertical dele. */}
      {/* 🟩 CAIXA DO DPS MEMBRO  4 (O Container invisível que segura tudo) */}
      <div className="absolute top-[4640px] left-[17%] -translate-x-1/2 w-full max-w-[320px] h-[80px]">
        {/* 🎨 A TINTA VERDE (Desenhada primeiro, fica no fundo) */}
        <div className="absolute inset-0 border-2 rounded-2xl bg-[#93ca03]"></div>

        {/* ✍️ OS TEXTOS (Desenhados depois, ficam 100% garantidos na frente) */}
        <div className="absolute inset-0 flex flex-col justify-center items-center z-50">
          <span className="text-white font-bold text-2xl tracking-tight leading-none mb-1">
            Pablo Augusto
          </span>
          {/* 🕹️ O SEU PAINEL DE CONTROLE DE CARGO AQUI */}
          <span className="text-white text-[18px] font-medium opacity-100 leading-none">
            Membro
          </span>
        </div>
      </div>
      {/* 🖼️ Diretoria de Extensão (Independente e Absoluta)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir a imagem de forma isolada.
          - left-[65%]: Mude a porcentagem ou pixels para mover a imagem para os lados.
          - w-[650px]: Controla a largura horizontal da foto (mude para esticar mais ou menos).
          - h-[380px]: Controla a altura vertical da foto. */}
      <div className="absolute top-[5000px] left-[27%] -translate-x-1/2 w-[300px] h-[380px] rounded-2xl overflow-hidden shadow-lg transform transition-all duration-500 hover:scale-105">
        <img
          src="../../public/img/sara estefane.webp"
          alt="Equipe LAER"
          className="w-full h-full object-[center_60%] object-cover block"
        />
      </div>
      {/* ⬜ DEX DIRETOR APENAS O QUADRADO BRANCO (Independente e Absoluto)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir (ex: top-[180px] desce o quadrado).
          - left-[25%]: Mude a porcentagem ou pixels para mover para os lados (ex: left-[20%] joga mais para a esquerda).
          - max-w-[400px]: Controla a largura horizontal dele.
          - h-56: Controla a altura vertical dele. */}
      {/* 🟩 CAIXA DO DEN DIRETOR (O Container invisível que segura tudo) */}
      <div className="absolute top-[5400px] left-[27%] -translate-x-1/2 w-full max-w-[320px] h-[80px]">
        {/* 🎨 A TINTA VERDE (Desenhada primeiro, fica no fundo) */}
        <div className="absolute inset-0 border-2 rounded-2xl bg-[#93ca03]"></div>

        {/* ✍️ OS TEXTOS (Desenhados depois, ficam 100% garantidos na frente) */}
        <div className="absolute inset-0 flex flex-col justify-center items-center z-50">
          <span className="text-white font-bold text-2xl tracking-tight leading-none mb-1">
            Sara Estefane
          </span>
          {/* 🕹️ O SEU PAINEL DE CONTROLE DE CARGO AQUI */}
          <span className="text-white text-[18px] font-medium opacity-100 leading-none">
            Diretora de Extensão
          </span>
        </div>
      </div>
      {/* 🖼️ DEX MEMBRO 1 (Independente e Absoluta)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir a imagem de forma isolada.
          - left-[65%]: Mude a porcentagem ou pixels para mover a imagem para os lados.
          - w-[650px]: Controla a largura horizontal da foto (mude para esticar mais ou menos).
          - h-[380px]: Controla a altura vertical da foto. */}
      <div className="absolute top-[5000px] left-[49%] -translate-x-1/2 w-[300px] h-[380px] rounded-2xl overflow-hidden shadow-lg transform transition-all duration-500 hover:scale-105">
        <img
          src="../../public/img/david wilson.jpg"
          alt="Equipe LAER"
          className="w-full h-full object-[center_60%] object-cover block"
        />
      </div>
      {/* ⬜ DEX MEMBRO 1 APENAS O QUADRADO BRANCO (Independente e Absoluto)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir (ex: top-[180px] desce o quadrado).
          - left-[25%]: Mude a porcentagem ou pixels para mover para os lados (ex: left-[20%] joga mais para a esquerda).
          - max-w-[400px]: Controla a largura horizontal dele.
          - h-56: Controla a altura vertical dele. */}
      {/* 🟩 CAIXA DO MEMBRO 1 (O Container invisível que segura tudo) */}
      <div className="absolute top-[5400px] left-[49%] -translate-x-1/2 w-full max-w-[320px] h-[80px]">
        {/* 🎨 A TINTA VERDE (Desenhada primeiro, fica no fundo) */}
        <div className="absolute inset-0 border-2 rounded-2xl bg-[#93ca03]"></div>

        {/* ✍️ OS TEXTOS (Desenhados depois, ficam 100% garantidos na frente) */}
        <div className="absolute inset-0 flex flex-col justify-center items-center z-50">
          <span className="text-white font-bold text-2xl tracking-tight leading-none mb-1">
            David Wilson
          </span>
          {/* 🕹️ O SEU PAINEL DE CONTROLE DE CARGO AQUI */}
          <span className="text-white text-[18px] font-medium opacity-100 leading-none">
            Membro
          </span>
        </div>
      </div>
      {/* 🖼️ DEX MEMBRO 2 (Independente e Absoluta)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir a imagem de forma isolada.
          - left-[65%]: Mude a porcentagem ou pixels para mover a imagem para os lados.
          - w-[650px]: Controla a largura horizontal da foto (mude para esticar mais ou menos).
          - h-[380px]: Controla a altura vertical da foto. */}
      <div className="absolute top-[5000px] left-[71%] -translate-x-1/2 w-[300px] h-[380px] rounded-2xl overflow-hidden shadow-lg transform transition-all duration-500 hover:scale-105">
        <img
          src="../../public/img/moises.jpeg"
          alt="Equipe LAER"
          className="w-full h-full object-[center_60%] object-cover block"
        />
      </div>
      {/* ⬜ DEX MEMBRO 2 APENAS O QUADRADO BRANCO (Independente e Absoluto)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir (ex: top-[180px] desce o quadrado).
          - left-[25%]: Mude a porcentagem ou pixels para mover para os lados (ex: left-[20%] joga mais para a esquerda).
          - max-w-[400px]: Controla a largura horizontal dele.
          - h-56: Controla a altura vertical dele. */}
      {/* 🟩 CAIXA DO DEX MEMBRO 2 (O Container invisível que segura tudo) */}
      <div className="absolute top-[5400px] left-[71%] -translate-x-1/2 w-full max-w-[320px] h-[80px]">
        {/* 🎨 A TINTA VERDE (Desenhada primeiro, fica no fundo) */}
        <div className="absolute inset-0 border-2 rounded-2xl bg-[#93ca03]"></div>

        {/* ✍️ OS TEXTOS (Desenhados depois, ficam 100% garantidos na frente) */}
        <div className="absolute inset-0 flex flex-col justify-center items-center z-50">
          <span className="text-white font-bold text-2xl tracking-tight leading-none mb-1">
            Moisés
          </span>
          {/* 🕹️ O SEU PAINEL DE CONTROLE DE CARGO AQUI */}
          <span className="text-white text-[18px] font-medium opacity-100 leading-none">
            Membro
          </span>
        </div>
      </div>
      {/* 🖼️ DEX MEMBRO 3 (Independente e Absoluta)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir a imagem de forma isolada.
          - left-[65%]: Mude a porcentagem ou pixels para mover a imagem para os lados.
          - w-[650px]: Controla a largura horizontal da foto (mude para esticar mais ou menos).
          - h-[380px]: Controla a altura vertical da foto. */}
      <div className="absolute top-[5560px] left-[17%] -translate-x-1/2 w-[300px] h-[380px] rounded-2xl overflow-hidden shadow-lg transform transition-all duration-500 hover:scale-105">
        <img
          src="../../public/img/arthur.jpg"
          alt="Equipe LAER"
          className="w-full h-full object-[center_60%] object-cover block"
        />
      </div>
      {/* ⬜ DEX MEMBRO 3 APENAS O QUADRADO BRANCO (Independente e Absoluto)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir (ex: top-[180px] desce o quadrado).
          - left-[25%]: Mude a porcentagem ou pixels para mover para os lados (ex: left-[20%] joga mais para a esquerda).
          - max-w-[400px]: Controla a largura horizontal dele.
          - h-56: Controla a altura vertical dele. */}
      {/* 🟩 CAIXA DO DEX MEMBRO 3 (O Container invisível que segura tudo) */}
      <div className="absolute top-[5960px] left-[17%] -translate-x-1/2 w-full max-w-[300px] h-[80px]">
        {/* 🎨 A TINTA VERDE (Desenhada primeiro, fica no fundo) */}
        <div className="absolute inset-0 border-2 rounded-2xl bg-[#93ca03]"></div>

        {/* ✍️ OS TEXTOS (Desenhados depois, ficam 100% garantidos na frente) */}
        <div className="absolute inset-0 flex flex-col justify-center items-center z-50">
          <span className="text-white font-bold text-2xl tracking-tight leading-none mb-1">
            Arthur Dias
          </span>
          {/* 🕹️ O SEU PAINEL DE CONTROLE DE CARGO AQUI */}
          <span className="text-white text-[18px] font-medium opacity-100 leading-none">
            Membro
          </span>
        </div>
      </div>
      {/* 🖼️ DEX MEMBRO 4 (Independente e Absoluta)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir a imagem de forma isolada.
          - left-[65%]: Mude a porcentagem ou pixels para mover a imagem para os lados.
          - w-[650px]: Controla a largura horizontal da foto (mude para esticar mais ou menos).
          - h-[380px]: Controla a altura vertical da foto. */}
      <div className="absolute top-[5560px] left-[39%] -translate-x-1/2 w-[300px] h-[380px] rounded-2xl overflow-hidden shadow-lg transform transition-all duration-500 hover:scale-105">
        <img
          src="../../public/img/iago.jpeg"
          alt="Equipe LAER"
          className="w-full h-full object-[center_60%] object-cover block"
        />
      </div>
      {/* ⬜ DEX MEMBRO 4 APENAS O QUADRADO BRANCO (Independente e Absoluto)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir (ex: top-[180px] desce o quadrado).
          - left-[25%]: Mude a porcentagem ou pixels para mover para os lados (ex: left-[20%] joga mais para a esquerda).
          - max-w-[400px]: Controla a largura horizontal dele.
          - h-56: Controla a altura vertical dele. */}
      {/* 🟩 CAIXA DO DEX MEMBRO 4 (O Container invisível que segura tudo) */}
      <div className="absolute top-[5960px] left-[39%] -translate-x-1/2 w-full max-w-[300px] h-[80px]">
        {/* 🎨 A TINTA VERDE (Desenhada primeiro, fica no fundo) */}
        <div className="absolute inset-0 border-2 rounded-2xl bg-[#93ca03]"></div>

        {/* ✍️ OS TEXTOS (Desenhados depois, ficam 100% garantidos na frente) */}
        <div className="absolute inset-0 flex flex-col justify-center items-center z-50">
          <span className="text-white font-bold text-2xl tracking-tight leading-none mb-1">
            Yago Sousa
          </span>
          {/* 🕹️ O SEU PAINEL DE CONTROLE DE CARGO AQUI */}
          <span className="text-white text-[18px] font-medium opacity-100 leading-none">
            Membro
          </span>
        </div>
      </div>
      {/* 🖼️ DEX MEMBRO 5 (Independente e Absoluta)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir a imagem de forma isolada.
          - left-[65%]: Mude a porcentagem ou pixels para mover a imagem para os lados.
          - w-[650px]: Controla a largura horizontal da foto (mude para esticar mais ou menos).
          - h-[380px]: Controla a altura vertical da foto. */}
      <div className="absolute top-[5560px] left-[61%] -translate-x-1/2 w-[300px] h-[380px] rounded-2xl overflow-hidden shadow-lg transform transition-all duration-500 hover:scale-105">
        <img
          src="../../public/img/maria eduarda arq.jpeg"
          alt="Equipe LAER"
          className="w-full h-full object-[center_60%] object-cover block"
        />
      </div>
      {/* ⬜ DEX MEMBRO 5 APENAS O QUADRADO BRANCO (Independente e Absoluto)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir (ex: top-[180px] desce o quadrado).
          - left-[25%]: Mude a porcentagem ou pixels para mover para os lados (ex: left-[20%] joga mais para a esquerda).
          - max-w-[400px]: Controla a largura horizontal dele.
          - h-56: Controla a altura vertical dele. */}
      {/* 🟩 CAIXA DO DEX MEMBRO 5 (O Container invisível que segura tudo) */}
      <div className="absolute top-[5960px] left-[61%] -translate-x-1/2 w-full max-w-[300px] h-[80px]">
        {/* 🎨 A TINTA VERDE (Desenhada primeiro, fica no fundo) */}
        <div className="absolute inset-0 border-2 rounded-2xl bg-[#93ca03]"></div>

        {/* ✍️ OS TEXTOS (Desenhados depois, ficam 100% garantidos na frente) */}
        <div className="absolute inset-0 flex flex-col justify-center items-center z-50">
          <span className="text-white font-bold text-2xl tracking-tight leading-none mb-1">
            Maria Eduarda
          </span>
          {/* 🕹️ O SEU PAINEL DE CONTROLE DE CARGO AQUI */}
          <span className="text-white text-[18px] font-medium opacity-100 leading-none">
            Membro
          </span>
        </div>
      </div>
      {/* 🖼️ DEX MEMBRO 6 (Independente e Absoluta)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir a imagem de forma isolada.
          - left-[65%]: Mude a porcentagem ou pixels para mover a imagem para os lados.
          - w-[650px]: Controla a largura horizontal da foto (mude para esticar mais ou menos).
          - h-[380px]: Controla a altura vertical da foto. */}
      <div className="absolute top-[5560px] left-[83%] -translate-x-1/2 w-[300px] h-[380px] rounded-2xl overflow-hidden shadow-lg transform transition-all duration-500 hover:scale-105">
        <img
          src="../../public/img/sales.png"
          alt="Equipe LAER"
          className="w-full h-full object-[center_60%] object-cover block"
        />
      </div>
      {/* ⬜ DEX MEMBRO 6 APENAS O QUADRADO BRANCO (Independente e Absoluto)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir (ex: top-[180px] desce o quadrado).
          - left-[25%]: Mude a porcentagem ou pixels para mover para os lados (ex: left-[20%] joga mais para a esquerda).
          - max-w-[400px]: Controla a largura horizontal dele.
          - h-56: Controla a altura vertical dele. */}
      {/* 🟩 CAIXA DO DEX MEMBRO 6 (O Container invisível que segura tudo) */}
      <div className="absolute top-[5960px] left-[83%] -translate-x-1/2 w-full max-w-[300px] h-[80px]">
        {/* 🎨 A TINTA VERDE (Desenhada primeiro, fica no fundo) */}
        <div className="absolute inset-0 border-2 rounded-2xl bg-[#93ca03]"></div>

        {/* ✍️ OS TEXTOS (Desenhados depois, ficam 100% garantidos na frente) */}
        <div className="absolute inset-0 flex flex-col justify-center items-center z-50">
          <span className="text-white font-bold text-2xl tracking-tight leading-none mb-1">
            Lucas Sales
          </span>
          {/* 🕹️ O SEU PAINEL DE CONTROLE DE CARGO AQUI */}
          <span className="text-white text-[18px] font-medium opacity-100 leading-none">
            Membro
          </span>
        </div>
      </div>
      {/* 🖼️ Diretoria de Marketing (Independente e Absoluta)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir a imagem de forma isolada.
          - left-[65%]: Mude a porcentagem ou pixels para mover a imagem para os lados.
          - w-[650px]: Controla a largura horizontal da foto (mude para esticar mais ou menos).
          - h-[380px]: Controla a altura vertical da foto. */}
      <div className="absolute top-[6300px] left-[27%] -translate-x-1/2 w-[300px] h-[380px] rounded-2xl overflow-hidden shadow-lg transform transition-all duration-500 hover:scale-105">
        <img
          src="../../public/img/ana lorena.jpg"
          alt="Equipe LAER"
          className="w-full h-full object-[center_60%] object-cover block"
        />
      </div>
      {/* ⬜ DMK DIRETOR APENAS O QUADRADO BRANCO (Independente e Absoluto)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir (ex: top-[180px] desce o quadrado).
          - left-[25%]: Mude a porcentagem ou pixels para mover para os lados (ex: left-[20%] joga mais para a esquerda).
          - max-w-[400px]: Controla a largura horizontal dele.
          - h-56: Controla a altura vertical dele. */}
      {/* 🟩 CAIXA DO DMK DIRETOR (O Container invisível que segura tudo) */}
      <div className="absolute top-[6700px] left-[27%] -translate-x-1/2 w-full max-w-[320px] h-[80px]">
        {/* 🎨 A TINTA VERDE (Desenhada primeiro, fica no fundo) */}
        <div className="absolute inset-0 border-2 rounded-2xl bg-[#93ca03]"></div>

        {/* ✍️ OS TEXTOS (Desenhados depois, ficam 100% garantidos na frente) */}
        <div className="absolute inset-0 flex flex-col justify-center items-center z-50">
          <span className="text-white font-bold text-2xl tracking-tight leading-none mb-1">
            Lorena Alves
          </span>
          {/* 🕹️ O SEU PAINEL DE CONTROLE DE CARGO AQUI */}
          <span className="text-white text-[18px] font-medium opacity-100 leading-none">
            Diretora de Marketing
          </span>
        </div>
      </div>
      {/* 🖼️ DMK MEMBRO 1 (Independente e Absoluta)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir a imagem de forma isolada.
          - left-[65%]: Mude a porcentagem ou pixels para mover a imagem para os lados.
          - w-[650px]: Controla a largura horizontal da foto (mude para esticar mais ou menos).
          - h-[380px]: Controla a altura vertical da foto. */}
      <div className="absolute top-[6300px] left-[49%] -translate-x-1/2 w-[300px] h-[380px] rounded-2xl overflow-hidden shadow-lg transform transition-all duration-500 hover:scale-105">
        <img
          src="../../public/img/ana carolina.jpeg"
          alt="Equipe LAER"
          className="w-full h-full object-[center_60%] object-cover block"
        />
      </div>
      {/* ⬜ DMK MEMBRO 1 APENAS O QUADRADO BRANCO (Independente e Absoluto)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir (ex: top-[180px] desce o quadrado).
          - left-[25%]: Mude a porcentagem ou pixels para mover para os lados (ex: left-[20%] joga mais para a esquerda).
          - max-w-[400px]: Controla a largura horizontal dele.
          - h-56: Controla a altura vertical dele. */}
      {/* 🟩 CAIXA DO MEMBRO 1 (O Container invisível que segura tudo) */}
      <div className="absolute top-[6700px] left-[49%] -translate-x-1/2 w-full max-w-[320px] h-[80px]">
        {/* 🎨 A TINTA VERDE (Desenhada primeiro, fica no fundo) */}
        <div className="absolute inset-0 border-2 rounded-2xl bg-[#93ca03]"></div>

        {/* ✍️ OS TEXTOS (Desenhados depois, ficam 100% garantidos na frente) */}
        <div className="absolute inset-0 flex flex-col justify-center items-center z-50">
          <span className="text-white font-bold text-2xl tracking-tight leading-none mb-1">
            Ana Carolina
          </span>
          {/* 🕹️ O SEU PAINEL DE CONTROLE DE CARGO AQUI */}
          <span className="text-white text-[18px] font-medium opacity-100 leading-none">
            Membro
          </span>
        </div>
      </div>
      {/* 🖼️ DMK MEMBRO 2 (Independente e Absoluta)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir a imagem de forma isolada.
          - left-[65%]: Mude a porcentagem ou pixels para mover a imagem para os lados.
          - w-[650px]: Controla a largura horizontal da foto (mude para esticar mais ou menos).
          - h-[380px]: Controla a altura vertical da foto. */}
      <div className="absolute top-[6300px] left-[71%] -translate-x-1/2 w-[300px] h-[380px] rounded-2xl overflow-hidden shadow-lg transform transition-all duration-500 hover:scale-105">
        <img
          src="../../public/img/maria eduarda mec.jpg"
          alt="Equipe LAER"
          className="w-full h-full object-[center_60%] object-cover block"
        />
      </div>
      {/* ⬜ DMK MEMBRO 2 APENAS O QUADRADO BRANCO (Independente e Absoluto)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir (ex: top-[180px] desce o quadrado).
          - left-[25%]: Mude a porcentagem ou pixels para mover para os lados (ex: left-[20%] joga mais para a esquerda).
          - max-w-[400px]: Controla a largura horizontal dele.
          - h-56: Controla a altura vertical dele. */}
      {/* 🟩 CAIXA DO DEX MEMBRO 2 (O Container invisível que segura tudo) */}
      <div className="absolute top-[6700px] left-[71%] -translate-x-1/2 w-full max-w-[320px] h-[80px]">
        {/* 🎨 A TINTA VERDE (Desenhada primeiro, fica no fundo) */}
        <div className="absolute inset-0 border-2 rounded-2xl bg-[#93ca03]"></div>

        {/* ✍️ OS TEXTOS (Desenhados depois, ficam 100% garantidos na frente) */}
        <div className="absolute inset-0 flex flex-col justify-center items-center z-50">
          <span className="text-white font-bold text-2xl tracking-tight leading-none mb-1">
            Maria Eduarda
          </span>
          {/* 🕹️ O SEU PAINEL DE CONTROLE DE CARGO AQUI */}
          <span className="text-white text-[18px] font-medium opacity-100 leading-none">
            Membro
          </span>
        </div>
      </div>
      {/* 🖼️ Diretoria Financeiro (Independente e Absoluta)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir a imagem de forma isolada.
          - left-[65%]: Mude a porcentagem ou pixels para mover a imagem para os lados.
          - w-[650px]: Controla a largura horizontal da foto (mude para esticar mais ou menos).
          - h-[380px]: Controla a altura vertical da foto. */}
      <div className="absolute top-[7000px] left-[39%] -translate-x-1/2 w-[300px] h-[380px] rounded-2xl overflow-hidden shadow-lg transform transition-all duration-500 hover:scale-105">
        <img
          src="../../public/img/victor lucio.jpg"
          alt="Equipe LAER"
          className="w-full h-full object-[center_100%] object-cover block"
        />
      </div>
      {/* ⬜ Diretoria Financeira APENAS O QUADRADO BRANCO (Independente e Absoluto)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir (ex: top-[180px] desce o quadrado).
          - left-[25%]: Mude a porcentagem ou pixels para mover para os lados (ex: left-[20%] joga mais para a esquerda).
          - max-w-[400px]: Controla a largura horizontal dele.
          - h-56: Controla a altura vertical dele. */}
      {/* 🟩 CAIXA DO Presidente (O Container invisível que segura tudo) */}
      <div className="absolute top-[7400px] left-[39%] -translate-x-1/2 w-full max-w-[320px] h-[80px]">
        {/* 🎨 A TINTA VERDE (Desenhada primeiro, fica no fundo) */}
        <div className="absolute inset-0 border-2 rounded-2xl bg-[#93ca03]"></div>

        {/* ✍️ OS TEXTOS (Desenhados depois, ficam 100% garantidos na frente) */}
        <div className="absolute inset-0 flex flex-col justify-center items-center z-50">
          <span className="text-white font-bold text-2xl tracking-tight leading-none mb-1">
            Victor Lúcio
          </span>
          {/* 🕹️ O SEU PAINEL DE CONTROLE DE CARGO AQUI */}
          <span className="text-white text-[18px] font-medium opacity-100 leading-none">
            Diretor Financeiro
          </span>
        </div>
      </div>
      {/* 🖼️ DF MEMBRO 1 (Independente e Absoluta)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir a imagem de forma isolada.
          - left-[65%]: Mude a porcentagem ou pixels para mover a imagem para os lados.
          - w-[650px]: Controla a largura horizontal da foto (mude para esticar mais ou menos).
          - h-[380px]: Controla a altura vertical da foto. */}
      <div className="absolute top-[7000px] left-[61%] -translate-x-1/2 w-[300px] h-[380px] rounded-2xl overflow-hidden shadow-lg transform transition-all duration-500 hover:scale-105">
        <img
          src="../../public/img/hiago santos.jpeg"
          alt="Equipe LAER"
          className="w-full h-full object-[center_60%] object-cover block"
        />
      </div>
      {/* ⬜ DF MEMBRO 1 APENAS O QUADRADO BRANCO (Independente e Absoluto)
          🕹️ SEUS PARÂMETROS DE CONTROLE:
          - top-[128px]: Mude para descer ou subir (ex: top-[180px] desce o quadrado).
          - left-[25%]: Mude a porcentagem ou pixels para mover para os lados (ex: left-[20%] joga mais para a esquerda).
          - max-w-[400px]: Controla a largura horizontal dele.
          - h-56: Controla a altura vertical dele. */}
      {/* 🟩 CAIXA DO MEMBRO 1 (O Container invisível que segura tudo) */}
      <div className="absolute top-[7400px] left-[61%] -translate-x-1/2 w-full max-w-[320px] h-[80px]">
        {/* 🎨 A TINTA VERDE (Desenhada primeiro, fica no fundo) */}
        <div className="absolute inset-0 border-2 rounded-2xl bg-[#93ca03]"></div>

        {/* ✍️ OS TEXTOS (Desenhados depois, ficam 100% garantidos na frente) */}
        <div className="absolute inset-0 flex flex-col justify-center items-center z-50">
          <span className="text-white font-bold text-2xl tracking-tight leading-none mb-1">
            Hiago Santos
          </span>
          {/* 🕹️ O SEU PAINEL DE CONTROLE DE CARGO AQUI */}
          <span className="text-white text-[18px] font-medium opacity-100 leading-none">
            Membro
          </span>
        </div>
      </div>
    </div>
  );
};

export default Equipe;
