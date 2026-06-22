import { useState } from "react";
import { RiWaterFlashLine } from "react-icons/ri";
import { TbWindmill } from "react-icons/tb";
import { GrSolaris } from "react-icons/gr";
import { MdOutlineEnergySavingsLeaf } from "react-icons/md";

function Intro() {
  const [cardAtivo, setCardAtivo] = useState(null);

  return (
    <section className="w-full py-20 bg-white flex flex-col items-center justify-center">
      <img
        src="../../public/img/hero.png"
        className=" w-100 mt-60 h-100 object-cover opacity-100 max-h-full animacao-logo-laer"
      ></img>
      {/* 📝 BLOCO DE TEXTO INSTITUCIONAL DA LAER */}
      <div className="absolute top-[890px] left-1/2 -translate-x-1/2 w-full max-w-5xl text-center px-4 z-10">
        {/* Título Principal */}
        <h2
          className="text-4xl font-extrabold text-gray-800 tracking-tight mt-3 mb-4 uppercase inline-block w-full"
          style={{ animation: "tituloFlutua 4s ease-in-out infinite" }}
        >
          Conheça às 4 principais Energias Renováveis do Brasil
        </h2>
      </div>
      {/* 🟢 SEU QUADRADO VERDE DE DESTAQUE */}
      //hídrica
      <div
        onMouseEnter={() => {
          setTimeout(() => {
            setCardAtivo("hidrica");
          }, 100); // 400 milissegundos de folga para o zoom respirar
        }}
        onMouseLeave={() => setCardAtivo(null)}
        className="absolute top-265 left-35 z-10 w-80 h-60 bg-[#93ca03] rounded-2xl shadow-lg p-5 flex flex-col justify-between transform-gpu flutuar-suave-laer transition-all duration-500 ease-out hover:scale-103 hover:shadow-2xl cursor-pointer"
      >
        <div className="flex items-center gap-1">
          {/* 🎯 O SEU ÍCONE: Controlamos o tamanho com tamanho de fonte (text-2xl) e a cor branca (text-white) */}
          <RiWaterFlashLine className="text-white animate-bounce [animation-duration:3s] text-4xl" />

          {/* Título em Branco Puro e Negrito */}
          <span className="text-white font-bold text-xl tracking-tight">
            Energia Hídrica
          </span>
        </div>

        {/* Parágrafo com recuo (pl-2), tamanho pequeno (text-xs) e cor branca com leve opacidade */}
        <p className="text-white pl-2 text-sm leading-relaxed mb-1">
          Promover a integração entre o conhecimento acadêmico em engenharia e o
          desenvolvimento prático de tecnologias sustentáveis para a região.
        </p>
      </div>
      {/* 🌫️ CAMADA DE OPACIDADE E PÁGINA COMPLEMENTAR */}
      {cardAtivo === "hidrica" && (
        <div
          onMouseEnter={() => setCardAtivo("hidrica")}
          onMouseLeave={() => setCardAtivo(null)}
          className="fixed inset-0 bg-[#005eff]/20 z-[999] flex items-center justify-center pointer-events-auto animate-fundo"
        >
          {/* 🎯 CONTAINER CENTRAL MÃE: Invisível, serve apenas para ancorar as posições absolutas de tudo dentro dele */}
          <div className="absolute top-30 left-20 w-[580px] h-[250px] pointer-events-auto">
            {/* ⬜ QUADRADO MAIOR (A Casca Branca): O hover fica aqui! Só o bloco de texto vai dar zoom */}
            <div className="absolute inset-0 bg-[#ffffff] rounded-2xl shadow-2xl p-8 flex flex-row items-center gap-4 text-left border border-gray-100 transform-gpu transition-all duration-500 ease-out hover:scale-102 hover:shadow-2xl cursor-pointer z-0">
              {/* CONTEÚDO DO TEXTO (Ícone + Título + Parágrafo) */}
              <div className="flex-1 flex flex-col items-start justify-start text-[#0066ff] w-full">
                <div className="flex flex-row items-center gap-4 w-full">
                  <div className="w-16 h-12- bg-[#ffffff] rounded-xl flex items-center justify-center shrink-0">
                    <RiWaterFlashLine className="text-[#0066ff] animate-bounce [animation-duration:3s] text-7xl" />
                  </div>
                  <div className="flex flex-col">
                    {/* 🛑 O COBERTOR GIGANTE (Quebra a prisão do transform e cobre a tela toda) */}
                    <div
                      className="absolute top-[-3000px] left-[-3000px] w-[6000px] h-[6000px] bg-transparent cursor-pointer z-0"
                      onClick={() => setCardAtivo(null)}
                      title="Clique fora para fechar"
                    ></div>
                    {/* O seu título continua normal logo abaixo */}
                    <h2 className="text-4xl font-extrabold tracking-tight mb-0 uppercase">
                      Energia Hídrica
                    </h2>

                    <div className="h-1 w-20 bg-[#0066ff] mb-2 rounded-full"></div>
                  </div>
                </div>

                <p className="text-gray-700 text-xm mt-4 leading-relaxed w-full text-left">
                  A energia hídrica é uma das frentes fundamentais na nossa
                  liga. Através de estudos e modelagem mecânica de fluidos,
                  focamos na eficiência em projetos e simulações focadas no
                  desenvolvimento regional e microgeração.
                </p>
              </div>
            </div>
            {/* 🎯 ZONA LIVRE: ADICIONE SEUS NOVOS ELEMENTOS FLUTUANTES AQUI */}

            {/* 🖼️ 1. Nova Imagem em qualquer lugar */}
            <div className="absolute top-[-40px] right-[-810px] w-[700px] h-[700px] opacity-100 transform-gpu transition-all duration-800 ease-out hover:scale-105 cursor-pointer">
              <img
                src="../../public/img/hidro.png"
                alt="Ilustração"
                className="w-full h-full object-contain"
              />
            </div>

            {/* 📝 2. Novo Texto em qualquer lugar (Etiqueta no topo) */}
            {/* 🎯 1 BLOCO COM CONTROLE TOTAL EM PIXELS */}
            <div className="absolute top-[265px] left-[-1px] w-[265px] h-[150px] bg-[#ffffff] border border-gray-100 rounded-xl shadow-2xl flex flex-col items-start justify-start gap-0 p-2 transform-gpu transition-all duration-800 ease-out hover:scale-105 hover:shadow-2xl cursor-pointer">
              <span className="text-[#0066ff] pl-3 pt-2 font-bold text-2xl tracking-tight">
                CGH
              </span>

              <p className="text-gray-700 text-xm pl-3 mt-0 leading-relaxed w-full text-left">
                A energia hídrica é uma das frentes fundamentais na nossa liga.
              </p>
            </div>
            {/* 🎯 2 BLOCO COM CONTROLE TOTAL EM PIXELS */}
            <div className="absolute top-[266px] left-[280px] w-[300px] h-[150px] bg-[#ffffff] border border-gray-100 rounded-xl shadow-2xl flex flex-col items-start justify-start gap-0 p-2 transform-gpu transition-all duration-800 ease-out hover:scale-105 hover:shadow-2xl cursor-pointer">
              <span className="text-[#0066ff] pl-3 pt-2 font-bold text-2xl tracking-tight">
                PCH
              </span>
              <p className="text-gray-700 text-xm pl-3 mt-0 leading-relaxed w-full text-left">
                A energia hídrica é uma das frentes fundamentais na nossa liga.
              </p>
            </div>
            {/* 🎯 3 BLOCO COM CONTROLE TOTAL EM PIXELS */}
            <div className="absolute top-[430px] left-[0px] w-[580px] h-[150px] bg-[#ffffff] border border-gray-100 rounded-xl shadow-2xl flex flex-col items-start justify-start gap-0 p-2 transform-gpu transition-all duration-800 ease-out hover:scale-105 hover:shadow-2xl cursor-pointer">
              <span className="text-[#0066ff] pl-3 pt-2 font-bold text-2xl tracking-tight">
                UHE
              </span>
              <p className="text-gray-700 text-xm pl-3 mt-0 leading-relaxed w-full text-left">
                A energia hídrica é uma das frentes fundamentais na nossa liga.
              </p>
            </div>
          </div>
        </div>
      )}
      //Energia Eólica
      {/* 🟢 SEU QUADRADO VERDE DE DESTAQUE */}
      <div
        onMouseEnter={() => {
          setTimeout(() => {
            setCardAtivo("eolica");
          }, 100); // 400 milissegundos de folga para o zoom respirar
        }}
        onMouseLeave={() => setCardAtivo(null)}
        className="absolute top-265 left-270 z-10 w-80 h-60 bg-[#93ca03] rounded-2xl shadow-lg p-5 flex flex-col justify-between flutuar-suave-laer transform-gpu transition-all duration-500 ease-out hover:scale-103 hover:shadow-2xl cursor-pointer"
      >
        <div className="flex items-center gap-1">
          {/* 🎯 O SEU ÍCONE: Controlamos o tamanho com tamanho de fonte (text-2xl) e a cor branca (text-white) */}
          <TbWindmill className="text-[#ffffff] text-4xl animate-spin [animation-duration:10s]" />

          {/* Título em Branco Puro e Negrito */}
          <span className="text-white font-bold text-xl tracking-tight">
            Energia Eólica
          </span>
        </div>

        {/* Parágrafo com recuo (pl-2), tamanho pequeno (text-xs) e cor branca com leve opacidade */}
        <p className="text-white pl-2 text-sm leading-relaxed mb-1">
          Promover a integração entre o conhecimento acadêmico em engenharia e o
          desenvolvimento prático de tecnologias sustentáveis para a região.
        </p>
      </div>
      {/* 🌫️ CAMADA DE OPACIDADE E PÁGINA COMPLEMENTAR */}
      {cardAtivo === "eolica" && (
        <div
          onMouseEnter={() => setCardAtivo("eolica")}
          onMouseLeave={() => setCardAtivo(null)}
          className="fixed inset-0 bg-[#8dd900]/20 z-[999] flex items-center justify-center pointer-events-auto animate-fundo"
        >
          {/* 🎯 CONTAINER CENTRAL MÃE: Invisível, serve apenas para ancorar as posições absolutas de tudo dentro dele */}
          <div className="absolute top-30 left-20 w-[580px] h-[250px] pointer-events-auto">
            {/* ⬜ QUADRADO MAIOR (A Casca Branca): O hover fica aqui! Só o bloco de texto vai dar zoom */}
            <div className="absolute inset-0 bg-[#ffffff] rounded-2xl shadow-2xl p-8 flex flex-row items-center gap-4 text-left border border-gray-100 transform-gpu transition-all duration-500 ease-out hover:scale-102 hover:shadow-2xl cursor-pointer z-0">
              {/* CONTEÚDO DO TEXTO (Ícone + Título + Parágrafo) */}
              <div className="flex-1 flex flex-col items-start justify-start text-[#8dd900] w-full">
                <div className="flex flex-row items-center gap-4 w-full">
                  <div className="w-16 h-16 bg-[#ffffff] rounded-xl flex items-center justify-center shrink-0">
                    <TbWindmill className="text-[#8dd900] text-7xl animate-spin [animation-duration:10s]" />
                  </div>
                  <div className="flex flex-col">
                    <h2 className="text-4xl font-extrabold tracking-tight mb-0 uppercase">
                      Energia Eólica
                    </h2>
                    <div className="h-1 w-20 bg-[#8dd900] mb-2 rounded-full"></div>
                  </div>
                </div>

                <p className="text-gray-700 text-xm mt-4 leading-relaxed w-full text-left">
                  A energia hídrica é uma das frentes fundamentais na nossa
                  liga. Através de estudos e modelagem mecânica de fluidos,
                  focamos na eficiência em projetos e simulações focadas no
                  desenvolvimento regional e microgeração.
                </p>
              </div>
            </div>
            {/* 🎯 ZONA LIVRE: ADICIONE SEUS NOVOS ELEMENTOS FLUTUANTES AQUI */}

            {/* 🖼️ 1. Nova Imagem em qualquer lugar */}
            <div className="absolute top-[-40px] right-[-820px] w-[750px] h-[780px] opacity-100 transform-gpu transition-all duration-800 ease-out hover:scale-105 cursor-pointer z-20">
              <img
                src="../../public/img/turbina.png"
                alt="Ilustração"
                className="w-full h-full object-contain"
              />
            </div>

            {/* 📝 2. Novo Texto em qualquer lugar (Etiqueta no topo) */}
            {/* 🎯 1 BLOCO COM CONTROLE TOTAL EM PIXELS */}
            <div className="absolute top-[265px] left-[-1px] w-[265px] h-[150px] bg-[#ffffff] border border-gray-100 rounded-xl shadow-2xl flex flex-col items-start justify-start gap-0 p-2 transform-gpu transition-all duration-800 ease-out hover:scale-105 hover:shadow-2xl cursor-pointer">
              <span className="text-[#8dd900] pl-3 pt-2 font-bold text-2xl tracking-tight">
                Onshore
              </span>

              <p className="text-gray-700 text-xm pl-3 mt-0 leading-relaxed w-full text-left">
                A energia hídrica é uma das frentes fundamentais na nossa liga.
              </p>
            </div>
            {/* 🎯 2 BLOCO COM CONTROLE TOTAL EM PIXELS */}
            <div className="absolute top-[266px] left-[280px] w-[300px] h-[150px] bg-[#ffffff] border border-gray-100 rounded-xl shadow-2xl flex flex-col items-start justify-start gap-0 p-2 transform-gpu transition-all duration-800 ease-out hover:scale-105 hover:shadow-2xl cursor-pointer">
              <span className="text-[#8dd900] pl-3 pt-2 font-bold text-2xl tracking-tight">
                Offshore
              </span>
              <p className="text-gray-700 text-xm pl-3 mt-0 leading-relaxed w-full text-left">
                A energia hídrica é uma das frentes fundamentais na nossa liga.
              </p>
            </div>
            {/* 🎯 3 BLOCO COM CONTROLE TOTAL EM PIXELS */}
            <div className="absolute top-[430px] left-[0px] w-[580px] h-[150px] bg-[#ffffff] border border-gray-100 rounded-xl shadow-2xl flex flex-col items-start justify-start gap-0 p-2 transform-gpu transition-all duration-800 ease-out hover:scale-105 hover:shadow-2xl cursor-pointer">
              <span className="text-[#8dd900] pl-3 pt-2 font-bold text-2xl tracking-tight">
                Eixo Horizontal e Vertical
              </span>
              <p className="text-gray-700 text-xm pl-3 mt-0 leading-relaxed w-full text-left">
                A energia hídrica é uma das frentes fundamentais na nossa liga.
              </p>
            </div>
          </div>
        </div>
      )}
      //Energia Solar
      {/* 🟢 SEU QUADRADO VERDE DE DESTAQUE */}
      <div
        onMouseEnter={() => {
          setTimeout(() => {
            setCardAtivo("solar");
          }, 100); // 400 milissegundos de folga para o zoom respirar
        }}
        onMouseLeave={() => setCardAtivo(null)}
        className="absolute top-370 left-270 z-10 w-80 h-60 bg-[#93ca03] rounded-2xl shadow-lg p-5 flex flex-col justify-between flutuar-suave-laer transform-gpu transition-all duration-500 ease-out hover:scale-103 hover:shadow-2xl cursor-pointer"
      >
        <div className="flex items-center gap-1">
          {/* 🎯 O SEU ÍCONE: Controlamos o tamanho com tamanho de fonte (text-2xl) e a cor branca (text-white) */}
          <GrSolaris
            className="text-4xl"
            style={{ animation: "folhaEnergia 2.5s ease-in-out infinite" }}
          />

          {/* Título em Branco Puro e Negrito */}
          <span className="text-white font-bold text-xl tracking-tight">
            Energia Solar
          </span>
        </div>

        {/* Parágrafo com recuo (pl-2), tamanho pequeno (text-xs) e cor branca com leve opacidade */}
        <p className="text-white pl-2 text-sm leading-relaxed mb-1">
          Promover a integração entre o conhecimento acadêmico em engenharia e o
          desenvolvimento prático de tecnologias sustentáveis para a região.
        </p>
      </div>
      {/* 🌫️ CAMADA DE OPACIDADE E PÁGINA COMPLEMENTAR */}
      {cardAtivo === "solar" && (
        <div
          onMouseEnter={() => setCardAtivo("solar")}
          onMouseLeave={() => setCardAtivo(null)}
          className="fixed inset-0 bg-[#eabf00]/20 z-[999] flex items-center justify-center pointer-events-auto animate-fundo"
        >
          {/* 🎯 CONTAINER CENTRAL MÃE: Invisível, serve apenas para ancorar as posições absolutas de tudo dentro dele */}
          <div className="absolute top-30 left-20 w-[580px] h-[250px] pointer-events-auto">
            {/* ⬜ QUADRADO MAIOR (A Casca Branca): O hover fica aqui! Só o bloco de texto vai dar zoom */}
            <div className="absolute inset-0 bg-[#ffffff] rounded-2xl shadow-2xl p-8 flex flex-row items-center gap-4 text-left border border-gray-100 transform-gpu transition-all duration-500 ease-out hover:scale-102 hover:shadow-2xl cursor-pointer z-0">
              {/* CONTEÚDO DO TEXTO (Ícone + Título + Parágrafo) */}
              <div className="flex-1 flex flex-col items-start justify-start text-[#ffd000] w-full">
                <div className="flex flex-row items-center gap-4 w-full">
                  <div className="w-16 h-16 bg-[#ffffff] rounded-xl flex items-center justify-center shrink-0">
                    <GrSolaris
                      className="text-7xl"
                      style={{
                        animation: "folhaEnergia 2.5s ease-in-out infinite",
                      }}
                    />
                  </div>
                  <div className="flex flex-col">
                    <h2 className="text-4xl font-extrabold tracking-tight mb-0 uppercase">
                      Energia Solar
                    </h2>
                    <div className="h-1 w-20 bg-[#ffd000] mb-2 rounded-full"></div>
                  </div>
                </div>

                <p className="text-gray-700 text-xm mt-4 leading-relaxed w-full text-left">
                  A energia hídrica é uma das frentes fundamentais na nossa
                  liga. Através de estudos e modelagem mecânica de fluidos,
                  focamos na eficiência em projetos e simulações focadas no
                  desenvolvimento regional e microgeração.
                </p>
              </div>
            </div>
            {/* 🎯 ZONA LIVRE: ADICIONE SEUS NOVOS ELEMENTOS FLUTUANTES AQUI */}

            {/* 🖼️ 1. Nova Imagem em qualquer lugar */}
            <div className="absolute top-[-40px] right-[-770px] w-[620px] h-[680px] opacity-100 transform-gpu transition-all duration-800 ease-out hover:scale-105 cursor-pointer">
              <img
                src="../../public/img/placasolar.png"
                alt="Ilustração"
                className="w-full h-full object-contain"
              />
            </div>

            {/* 📝 2. Novo Texto em qualquer lugar (Etiqueta no topo) */}
            {/* 🎯 1 BLOCO COM CONTROLE TOTAL EM PIXELS */}
            <div className="absolute top-[265px] left-[-1px] w-[265px] h-[150px] bg-[#ffffff] border border-gray-100 rounded-xl shadow-2xl flex flex-col items-start justify-start gap-0 p-2 transform-gpu transition-all duration-800 ease-out hover:scale-105 hover:shadow-2xl cursor-pointer">
              <span className="text-[#ffd000] pl-3 pt-2 font-bold text-2xl tracking-tight">
                On-Grid
              </span>

              <p className="text-gray-700 text-xm pl-3 mt-0 leading-relaxed w-full text-left">
                A energia hídrica é uma das frentes fundamentais na nossa liga.
              </p>
            </div>
            {/* 🎯 2 BLOCO COM CONTROLE TOTAL EM PIXELS */}
            <div className="absolute top-[266px] left-[280px] w-[300px] h-[150px] bg-[#ffffff] border border-gray-100 rounded-xl shadow-2xl flex flex-col items-start justify-start gap-0 p-2 transform-gpu transition-all duration-800 ease-out hover:scale-105 hover:shadow-2xl cursor-pointer">
              <span className="text-[#ffd000] pl-3 pt-2 font-bold text-2xl tracking-tight">
                Off-Grid
              </span>
              <p className="text-gray-700 text-xm pl-3 mt-0 leading-relaxed w-full text-left">
                A energia hídrica é uma das frentes fundamentais na nossa liga.
              </p>
            </div>
            {/* 🎯 3 BLOCO COM CONTROLE TOTAL EM PIXELS */}
            <div className="absolute top-[430px] left-[0px] w-[580px] h-[150px] bg-[#ffffff] border border-gray-100 rounded-xl shadow-2xl flex flex-col items-start justify-start gap-0 p-2 transform-gpu transition-all duration-800 ease-out hover:scale-105 hover:shadow-2xl cursor-pointer">
              <span className="text-[#ffd000] pl-3 pt-2 font-bold text-2xl tracking-tight">
                Híbrido
              </span>
              <p className="text-gray-700 text-xm pl-3 mt-0 leading-relaxed w-full text-left">
                A energia hídrica é uma das frentes fundamentais na nossa liga.
              </p>
            </div>
          </div>
        </div>
      )}
      //Energia de Biomassa
      {/* 🟢 SEU QUADRADO VERDE DE DESTAQUE */}
      <div
        onMouseEnter={() => {
          setTimeout(() => {
            setCardAtivo("biomassa");
          }, 100); // 400 milissegundos de folga para o zoom respirar
        }}
        onMouseLeave={() => setCardAtivo(null)}
        className="absolute top-370 left-35 z-10 w-80 h-60 bg-[#93ca03] rounded-2xl shadow-lg p-5 flex flex-col justify-between flutuar-suave-laer transform-gpu transition-all duration-500 ease-out hover:scale-103 hover:shadow-2xl cursor-pointer"
      >
        <div className="flex items-center gap-1">
          {/* 🎯 O SEU ÍCONE: Controlamos o tamanho com tamanho de fonte (text-2xl) e a cor branca (text-white) */}
          <MdOutlineEnergySavingsLeaf
            className="text-[#ffff] text-4xl"
            style={{
              animation: "folhaBrisa 3.5s ease-in-out infinite",
              transformOrigin: "bottom center", // Mantém o "caule" da folha preso na base
            }}
          />
          {/* Título em Branco Puro e Negrito */}
          <span className="text-white font-bold text-xl tracking-tight">
            Energia de Biomassa
          </span>
        </div>

        {/* Parágrafo com recuo (pl-2), tamanho pequeno (text-xs) e cor branca com leve opacidade */}
        <p className="text-white pl-2 text-sm leading-relaxed mb-1">
          Promover a integração entre o conhecimento acadêmico em engenharia e o
          desenvolvimento prático de tecnologias sustentáveis para a região.
        </p>
      </div>
      {/* 🌫️ CAMADA DE OPACIDADE E PÁGINA COMPLEMENTAR */}
      {cardAtivo === "biomassa" && (
        <div
          onMouseEnter={() => setCardAtivo("biomassa")}
          onMouseLeave={() => setCardAtivo(null)}
          className="fixed inset-0 bg-[#00da33]/20 z-[999] flex items-center justify-center pointer-events-auto animate-fundo"
        >
          {/* 🎯 CONTAINER CENTRAL MÃE: Invisível, serve apenas para ancorar as posições absolutas de tudo dentro dele */}
          <div className="absolute top-30 left-20 w-[580px] h-[250px] pointer-events-auto">
            {/* ⬜ QUADRADO MAIOR (A Casca Branca): O hover fica aqui! Só o bloco de texto vai dar zoom */}
            <div className="absolute inset-0 bg-[#ffffff] rounded-2xl shadow-2xl p-8 flex flex-row items-center gap-4 text-left border border-gray-100 transform-gpu transition-all duration-500 ease-out hover:scale-102 hover:shadow-2xl cursor-pointer z-0">
              {/* CONTEÚDO DO TEXTO (Ícone + Título + Parágrafo) */}
              <div className="flex-1 flex flex-col items-start justify-start text-[#00e300] w-full">
                <div className="flex flex-row items-center gap-4 w-full">
                  <div className="w-20 h-20 bg-[#ffffff] rounded-xl flex items-center justify-center shrink-0">
                    {/* 🎯 Ícone da folha com a animação de brilho herdada do CSS global */}
                    <MdOutlineEnergySavingsLeaf
                      className="text-[#00e300] text-7xl"
                      style={{
                        animation: "folhaBrisa 3.5s ease-in-out infinite",
                        transformOrigin: "bottom center", // Mantém o "caule" da folha preso na base
                      }}
                    />
                  </div>
                  <div className="flex flex-col">
                    <h2 className="text-4xl font-extrabold tracking-tight mb-0 uppercase">
                      Energia de Biomassa
                    </h2>
                    <div className="h-1 w-20 bg-[#00e300] mb-2 rounded-full"></div>
                  </div>
                </div>

                <p className="text-gray-700 text-xm mt-4 leading-relaxed w-full text-left">
                  A energia hídrica é uma das frentes fundamentais na nossa
                  liga. Através de estudos e modelagem mecânica de fluidos,
                  focamos na eficiência em projetos e simulações focadas no
                  desenvolvimento regional e microgeração.
                </p>
              </div>
            </div>
            {/* 🎯 ZONA LIVRE: ADICIONE SEUS NOVOS ELEMENTOS FLUTUANTES AQUI */}

            {/* 🖼️ 1. Nova Imagem em qualquer lugar */}
            <div className="absolute top-[-40px] right-[-810px] w-[700px] h-[700px] opacity-100 transform-gpu transition-all duration-800 ease-out hover:scale-105 cursor-pointer">
              <img
                src="../../public/img/biogas.png"
                alt="Ilustração"
                className="w-full h-full object-contain"
              />
            </div>

            {/* 📝 2. Novo Texto em qualquer lugar (Etiqueta no topo) */}
            {/* 🎯 1 BLOCO COM CONTROLE TOTAL EM PIXELS */}
            <div className="absolute top-[265px] left-[-1px] w-[265px] h-[150px] bg-[#ffffff] border border-gray-100 rounded-xl shadow-2xl flex flex-col items-start justify-start gap-0 p-2 transform-gpu transition-all duration-800 ease-out hover:scale-105 hover:shadow-2xl cursor-pointer">
              <span className="text-[#00e300] pl-3 pt-2 font-bold text-2xl tracking-tight">
                Energia Elétrica
              </span>

              <p className="text-gray-700 text-xm pl-3 mt-0 leading-relaxed w-full text-left">
                A energia hídrica é uma das frentes fundamentais na nossa liga.
              </p>
            </div>
            {/* 🎯 2 BLOCO COM CONTROLE TOTAL EM PIXELS */}
            <div className="absolute top-[266px] left-[280px] w-[300px] h-[150px] bg-[#ffffff] border border-gray-100 rounded-xl shadow-2xl flex flex-col items-start justify-start gap-0 p-2 transform-gpu transition-all duration-800 ease-out hover:scale-105 hover:shadow-2xl cursor-pointer">
              <span className="text-[#00e300] pl-3 pt-2 font-bold text-2xl tracking-tight">
                Energia Térmica
              </span>
              <p className="text-gray-700 text-xm pl-3 mt-0 leading-relaxed w-full text-left">
                A energia hídrica é uma das frentes fundamentais na nossa liga.
              </p>
            </div>
            {/* 🎯 3 BLOCO COM CONTROLE TOTAL EM PIXELS */}
            <div className="absolute top-[430px] left-[0px] w-[580px] h-[150px] bg-[#ffffff] border border-gray-100 rounded-xl shadow-2xl flex flex-col items-start justify-start gap-0 p-2 transform-gpu transition-all duration-800 ease-out hover:scale-105 hover:shadow-2xl cursor-pointer">
              <span className="text-[#00e300] pl-3 pt-2 font-bold text-2xl tracking-tight">
                Biocombustíveis
              </span>
              <p className="text-gray-700 text-xm pl-3 mt-0 leading-relaxed w-full text-left">
                A energia hídrica é uma das frentes fundamentais na nossa liga.
              </p>
            </div>
          </div>
        </div>
      )}
      //Quadrados inferiores
      <div className="absolute top-460 left-1/2 -translate-x-1/2 z-10 flex flex-row items-center gap-10">
        {/* 🟢 QUADRADO 1 */}
        <div className="w-100 h-60 border-2 rounded-2xl bg-[#edf5e7] p-6 flex flex-col transition-all duration-500 ease-out hover:scale-105 hover:shadow-2xl cursor-pointer animacao-card-suave">
          {/* 🎯 AQUI: Criamos a div para alinhar o SVG com o Span lado a lado */}
          <div className="flex items-center gap-3">
            {/* O SVG entra bem aqui! Mude a cor alterando o text-[#3b5402] */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 32 32"
              className="w-12 h-12 text-[#3b5402]"
            >
              <path
                d="M16 8a5.99 5.99 0 0 0 9.471 4.885L28.586 16L30 14.586l-3.115-3.115A5.997 5.997 0 1 0 16 8zm2 0a4 4 0 1 1 4 4a4.005 4.005 0 0 1-4-4z"
                fill="currentColor"
              />
              <path d="M11 24h10v2H11z" fill="currentColor" />
              <path d="M13 28h6v2h-6z" fill="currentColor" />
              <path
                d="M10.815 18.14A7.185 7.185 0 0 1 8 12a8.005 8.005 0 0 1 6-7.737L13.614 2.3A10.009 10.009 0 0 0 6 12a9.18 9.18 0 0 0 3.46 7.616C10.472 20.551 11 21.081 11 22h2c0-1.84-1.11-2.866-2.185-3.86z"
                fill="currentColor"
              />
              <path
                d="M23.05 16a9.6 9.6 0 0 1-1.872 2.143C20.107 19.135 19 20.16 19 22h2c0-.92.526-1.45 1.535-2.386a10.966 10.966 0 0 0 2.369-2.833z"
                fill="currentColor"
              />
            </svg>

            <span className="text-[#3b5402] font-bold text-2xl tracking-tight">
              Inovação
            </span>
          </div>

          <p className="text-gray-600 pl-3 text-sm mt-3 leading-relaxed">
            Nossa equipe está sempre buscando inovar em todas os projetos,
            trazendo soluções para nosso meio enegergético com tecnologia e
            sustentabilidade, afinal, é assim que o mundo evolui.
          </p>
        </div>

        {/* 🟢 QUADRADO 2 */}
        <div className="w-100 h-60 border-2 rounded-2xl bg-[#edf5e7] p-6 flex flex-col transition-all duration-500 ease-out hover:scale-105 hover:shadow-2xl cursor-pointer animacao-card-suave">
          {/* TOPO: Alinha o Ícone SVG e o Título lado a lado */}
          <div className="flex items-center gap-3">
            {/* Seu SVG do HeroIcons configurado para w-7 h-7 e com a mesma cor do título */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              className="w-12 h-12 text-[#3b5402]"
            >
              <path
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="M4.26 10.147a60 60 0 0 0-.491 6.347A48.6 48.6 0 0 1 12 20.904a48.6 48.6 0 0 1 8.232-4.41a61 61 0 0 0-.491-6.347m-15.482 0a51 51 0 0 0-2.658-.813A60 60 0 0 1 12 3.493a60 60 0 0 1 10.399 5.84q-1.345.372-2.658.814m-15.482 0A51 51 0 0 1 12 13.489a50.7 50.7 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5a.75.75 0 0 0 0 1.5m0 0v-3.675A55 55 0 0 1 12 8.443m-7.007 11.55A5.98 5.98 0 0 0 6.75 15.75v-1.5"
              />
            </svg>

            <span className="text-[#3b5402] font-bold text-2xl tracking-tight">
              Excelência
            </span>
          </div>

          {/* Parágrafo ajustado com pl-3 e text-sm para ficar idêntico ao primeiro card */}
          <p className="text-gray-600 pl-3 text-sm mt-3 leading-relaxed">
            Tudo que fazemos requer excelência, para que nossos projetos sejam
            os melhores possíveis, para entregar um mundo cada vez mais
            tecnológico e sustentável.
          </p>
        </div>

        {/* 🟢 QUADRADO 3 */}
        <div className="w-100 h-60 border-2 rounded-2xl bg-[#edf5e7] p-6 flex flex-col transition-all duration-500 ease-out hover:scale-105 hover:shadow-2xl cursor-pointer">
          {/* TOPO: Alinha o Ícone SVG e o Título lado a lado */}
          <div className="flex items-center gap-3">
            {/* Seu SVG configurado com w-7 h-7 e a cor padrão do título. Corrigido para CamelCase! */}
            <svg
              className="w-12 h-12 text-[#3b5402]"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="2"
                d="M4.5 17H4a1 1 0 0 1-1-1 3 3 0 0 1 3-3h1m0-3.05A2.5 2.5 0 1 1 9 5.5M19.5 17h.5a1 1 0 0 0 1-1 3 3 0 0 0-3-3h-1m0-3.05a2.5 2.5 0 1 0-2-4.45m.5 13.5h-7a1 1 0 0 1-1-1 3 3 0 0 1 3-3h3a3 3 0 0 1 3 3 1 1 0 0 1-1 1Zm-1-9.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z"
              />
            </svg>

            <span className="text-[#3b5402] font-bold text-2xl tracking-tight">
              Colaboração
            </span>
          </div>

          {/* Parágrafo ajustado com pl-3 e text-sm para manter a harmonia perfeita com os outros cards */}
          <p className="text-gray-600 pl-3 text-sm mt-3 leading-relaxed">
            Trabalhamos em equipe, pois sabemos que a colaboração é a chave para
            os melhores resultados.
          </p>
        </div>
      </div>
      <div className="absolute top-700 left-25 z-10 w-100 h-30">
        <div className="h-full flex flex-col mt-2 pl-14"></div>
      </div>
      <div className="w-full h-[580px] pointer-events-none"></div>
    </section>
  );
}

export default Intro;
