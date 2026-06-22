import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import NavBar from "./componets/NavBar";
import Hero from "./componets/Hero";
import Intro from "./componets/Intro";
import Historia from "./componets/Historia";
import Projetos from "./componets/Projetos"; // 👈 Importa sua página nova!
import Equipe from "./componets/Equipe";
import Noticias from "./componets/Noticias";

// Criamos um componente para a sua página principal (Home) para organizar
// No seu App.jsx:
const Home = () => {
  return (
    /* 🎨 Adicionamos um padding-bottom gigante na Home para ela não cortar o fundo das páginas absolutas */
    <div className="relative w-full">
      <Hero />
      <Intro />
      <Historia />
    </div>
  );
};

function App() {
  return (
    <Router>
      {/* 🎨 REMOVIDO O BG-WHITE DAQUI: 
          Agora o fundo de cada página (o verde da Historia, o de Projetos, etc.) vai mandar de verdade! */}
      <div className="w-full">
        {/* A NavBar fica fixa aqui em cima para aparecer em TODAS as páginas */}
        <NavBar />

        {/* Aqui o React Router escolhe qual conteúdo mostrar baseado na URL */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projetos" element={<Projetos />} />
          <Route path="/equipe" element={<Equipe />} />
          <Route path="/noticias" element={<Noticias />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
