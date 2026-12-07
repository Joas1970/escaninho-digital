// Fonte única de dados dos projetos do ecossistema apresentados pelo Escaninho.
// Adicionar um novo projeto = adicionar um novo objeto aqui (+ imagem em
// public/images). Nenhum HTML precisa ser escrito manualmente.

export type Project = {
  /** Identificador opcional; não cria uma página automaticamente. */
  slug?: string;
  title: string;
  description: string;
  /** Caminho da imagem a partir de /public. */
  image?: string;
  imageAlt?: string;
  category: string;
  /** Tags opcionais exibidas como marcadores discretos no card. */
  tags?: string[];
  /** Endereço final do projeto (site original ou página interna). */
  url?: string;
  /** true = projeto independente, fora do domínio do Escaninho. */
  external?: boolean;
  /** true = aparece na seção "Projetos em destaque" da Home. */
  featured?: boolean;
  /** Texto do botão de ação do card. Padrão: "Conhecer o projeto". */
  buttonLabel?: string;
  /**
   * false = projeto ainda sem endereço confirmado. O card exibe um estado
   * "Em desenvolvimento" em vez de um link. Padrão: true.
   */
  available?: boolean;
};

export const projects: Project[] = [
  {
    slug: "montar-para-aprender",
    title: "Montar para Aprender",
    description:
      "Projeto pedagógico dedicado a recursos digitais e visuais, atividades adaptadas e possibilidades de aprendizagem inclusiva.",
    image: "/images/projects/montar-para-aprender.jpg",
    imageAlt:
      "Ilustração de estudantes em sala de aula acompanhando o professor diante de um quadro.",
    category: "Inclusão • Tecnologia Educacional",
    tags: ["inclusão", "recursos visuais", "tecnologia educacional"],
    url: "https://www.montarparaaprender.com.br",
    external: true,
    featured: true,
  },
  {
    slug: "acervo-visual-de-humanidades",
    title: "Acervo Visual de Humanidades",
    description:
      "Curadoria de imagens, mapas e materiais visuais para apoiar o ensino de História, Filosofia e Humanidades em sala de aula.",
    image: "/images/projects/acervo-visual-de-humanidades.jpg",
    imageAlt:
      "Ilustração de duas pessoas estudando com notebooks ao lado de pilhas de livros.",
    category: "Humanidades • Recursos Visuais",
    tags: ["história", "filosofia", "humanidades"],
    url: "https://acervo.professorjoas.com.br",
    external: true,
    featured: true,
  },
  {
    slug: "jornal-escolar",
    title: "Jornal Escolar",
    description:
      "Ferramenta para criação de capas de jornal escolar, com textos, imagens e créditos, destinada a propostas de produção textual e midiática.",
    image: "/images/projects/jornal-escolar.jpg",
    imageAlt: "Professora e estudantes reunidos em torno de uma mesa, colaborando em uma atividade.",
    category: "Produção Textual • Protagonismo Estudantil",
    tags: ["jornalismo escolar", "produção textual", "protagonismo"],
    url: "https://jornal.professorjoas.com.br",
    external: true,
    featured: true,
  },

  {
    slug: "universo-geocentrico-modelo-1",
    title: "Modelo geocêntrico 1 — Terra no centro",
    description:
      "Explore uma simulação tridimensional com a Terra imóvel no centro. Observe os movimentos do Sol, da Lua e dos planetas, pause a animação e investigue os astros pelos controles interativos.",
    image: "/images/projects/universo-geocentrico-modelo-1.webp",
    imageAlt: "A Terra vista do espaço, com continentes e oceanos iluminados.",
    category: "Astronomia • Modelo interativo",
    tags: ["Terra no centro", "Simulação 3D", "Controles interativos"],
    url: "https://universo.escaninhodigital.com.br",
    external: true,
    buttonLabel: "Explorar o modelo",
  },
  {
    slug: "universo-geocentrico-modelo-2",
    title: "Modelo geocêntrico 2 — movimentos dos astros",
    description:
      "Explore uma segunda representação interativa do universo geocêntrico. Observe os movimentos orbitais e compare a disposição dos astros e os recursos de visualização com o Modelo 1.",
    image: "/images/projects/universo-geocentrico-modelo-2.webp",
    imageAlt: "Globo terrestre sobre um fundo escuro, representando o estudo da Terra e do universo.",
    category: "Astronomia • Modelo interativo",
    tags: ["Outra representação", "Órbitas", "Comparação de modelos"],
    url: "https://universos.escaninhodigital.com.br",
    external: true,
    buttonLabel: "Explorar o modelo",
  },
  {
    slug: "universo-heliocentrico-modelo",
    title: "Modelo heliocêntrico — Sol no centro",
    description:
      "Explore uma simulação tridimensional do Sistema Solar com o Sol no centro. Acompanhe os planetas em órbita, ajuste a velocidade do tempo e investigue a revolução copernicana por meio de controles interativos.",
    image: "/images/projects/universo-heliocentrico.jpg",
    imageAlt: "Representação panorâmica do Sistema Solar, com o Sol e os planetas alinhados sobre um fundo escuro.",
    category: "Astronomia • Modelo interativo",
    tags: ["Sol no centro", "Simulação 3D", "Revolução copernicana"],
    url: "https://universo-heliocentrico.escaninhodigital.com.br/",
    external: true,
    buttonLabel: "Explorar o modelo",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((project) => project.featured);
}

export function getGeocentricProjects(): Project[] {
  return projects.filter((project) => project.slug?.startsWith("universo-geocentrico-modelo-"));
}

export function getAstronomyModelProjects(): Project[] {
  return projects.filter(
    (project) =>
      project.slug?.startsWith("universo-geocentrico-modelo-") ||
      project.slug === "universo-heliocentrico-modelo",
  );
}
