// Tipo do Curso
type Curso = {
  id: number;
  nome: string;
};

// Tipo do Estudantea
type Estudante = {
  nome: string;
  cursoId: number;
  notas: [number, number, number]; // array de 3 notas
  mensagem: string;
};
// Array de cursos
const cursos: Curso[] = [
  { id: 1, nome: "Desenvolvimento Web" },
  { id: 2, nome: "Ciência de Dados" },
  { id: 3, nome: "Inteligência Artificial" }
];

// Estudantes
const estudantes: Estudante[] = [
  {
    nome: "Alice",
    cursoId: 1,
    notas: [8, 7, 9],
    mensagem: ""
  },
  {
    nome: "Bruno",
    cursoId: 2,
    notas: [6, 5, 6],
    mensagem: ""
  },
  {
    nome: "Carla",
    cursoId: 3,
    notas: [4, 3, 5],
    mensagem: ""
  }
];
function mediaEstudante(estudante: Estudante): number {
  return (estudante.notas[0] + estudante.notas[1] + estudante.notas[2]) / 3;
}
const estiloAprendizado = (estudante: Estudante): string => {
  const media = mediaEstudante(estudante);

  if (media >= 7) {
    return "Exploradora confiante.";
  } else if (media >= 5) {
    return "Brilha como aprendiz.";
  } else {
    return "Desbravando a programação.";
  }
};
function obterNomeCurso(cursoId: number): string {
  let nomeCurso: string;

  switch (cursoId) {
    case 1:
      nomeCurso = "Desenvolvimento Web";
      break;
    case 2:
      nomeCurso = "Ciência de Dados";
      break;
    case 3:
      nomeCurso = "Inteligência Artificial";
      break;
    default:
      nomeCurso = "Curso não encontrado";
  }

  return nomeCurso;
}
estudantes.forEach((estudante) => {
  const media = mediaEstudante(estudante);
  const curso = obterNomeCurso(estudante.cursoId);
  const mensagem = estiloAprendizado(estudante);
  estudante.mensagem = mensagem;

  console.log("------");
  console.log("Nome:", estudante.nome);
  console.log("Curso:", curso);
  console.log("Média das notas:", media.toFixed(2));
  console.log("Mensagem:", mensagem);
});
