// Objetos e variaveis mutaveis / imutaveis

const post = { titulo: "Aprendendo React" };
const CopiaPost = post;

CopiaPost.titulo = "Programando em Front-End";

console.log(post.titulo);

const nome = { nome: "Gustavo Lisboa" };

const curso = { nome: "Front-End", duracao: "90 Horas" };

const cursoRename = curso;

cursoRename.nome = "Desenvolvimento de Sistemas";

const cursoDuracao = curso;

cursoDuracao.duracao = "1200";

let msg = `Meu nome é ${nome.nome} e estou estudando ${curso.nome} com a duração desse curso de ${curso.duracao}`;

console.log(msg);

// Funções
function soma(a, b) {
  return a + b;
}

console.log(soma(1, 2));

// Variaveis mutaveis e imutaveis pt2
const pi = { valor: 3.14 };

pi.valor = 3.14543;

console.log(pi.valor);
// function normal
function cumprimentar (nome) {
    return `Olá, ${nome}!`
};
console.log(cumprimentar("Gustavo"));

// function um pouco simplificada
const comprimentar = (nome) => {
    return `Olá, ${nome}!`
};
console.log(comprimentar("Teixeira"));

// Function mais simplificada possível
const comprimento = (nome) => `Olá, ${nome}!`;

console.log(comprimento("Lisboa"));