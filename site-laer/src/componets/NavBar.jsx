import { Link } from "react-router-dom";

function NavBar() {
  return (
    <nav className="fixed top-0 w-full bg-[#ffffff] backdrop-blur-md z-50 shadow-md">
      {/* Trocamos justify-center por justify-between para espalhar os três blocos internos */}
      <div className="max-w-7xl mx-auto px-8 py-2 flex items-center justify-between w-full">
        {/* ⬅️ GRUPO DA ESQUERDA (Home e Projetos) */}
        <div className="flex items-center gap-8">
          <Link
            to="/"
            className="text-[#66ac11] font-medium text-xl hover:text-[#4e8a03] transition-colors"
          >
            Home
          </Link>

          <Link
            to="/projetos"
            className="text-[#66ac11] font-medium text-xl hover:text-[#4e8a03] transition-colors"
          >
            Projetos
          </Link>
        </div>

        {/* 🎯 CENTRO: O Quadrado Branco Tradicional com a Logo */}
        {/* Diminuímos um pouco o tamanho para ele encaixar discretamente na barra de navegação */}
        <div className="bg-white p-2 rounded-xl shadow-sm flex justify-center items-center border border-gray-100">
          <img
            src="/img/hero.png"
            className="w-20 h-20 object-contain"
            alt="Logo LAER"
          />
        </div>

        {/* ➡️ GRUPO DA DIREITA (Equipe e Notícias) */}
        <div className="flex items-center gap-8">
          <Link
            to="/equipe"
            className="text-[#66ac11] font-medium text-xl hover:text-[#4e8a03] transition-colors"
          >
            Equipe
          </Link>

          <Link
            to="/noticias"
            className="text-[#66ac11] font-medium text-xl hover:text-[#4e8a03] transition-colors"
          >
            Notícias
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default NavBar;
