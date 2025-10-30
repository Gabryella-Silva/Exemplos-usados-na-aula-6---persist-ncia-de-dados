"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const fs = require("fs");
/*class Aluno {
    constructor(public nome: string, public idade: number){

    }
};


class RepositorioAlunos{
    private arquivo = "alunos.json";
    
    salvar(alunos: Aluno[]):void {
    fs.writeFileSync(this.arquivo, JSON.stringify(alunos, null, 2));
    console.log("Dados salvos com sucesso!");
    }

    carregar(): Aluno[]{
        if(!fs.existsSync(this.arquivo)) return[];
        const dados = fs.readFileSync(this.arquivo, "utf-8");
        return JSON.parse(dados)
    }


}

const repositorio = new RepositorioAlunos();
const alunos = [new Aluno("Gabryella", 25), new Aluno("Pedro", 30)];

repositorio.salvar(alunos);

const recuperados = repositorio.carregar();
console.log("Alunos carregados: ", recuperados) */
class Produto {
    nome;
    preco;
    constructor(nome, preco) {
        this.nome = nome;
        this.preco = preco;
    }
}
class EstoqueProduto {
    arquivo = "produtos.json";
    salvar(produtos) {
        fs.writeFileSync(this.arquivo, JSON.stringify(produtos, null, 30));
    }
    carregar() {
        if (!fs.existsSync(this.arquivo))
            return [];
        const data = fs.readFileSync(this.arquivo, "utf-8");
        return JSON.parse(data);
    }
}
const estoque = new EstoqueProduto();
//criando os produtos
const produtos = [
    new Produto("Celular", 3000),
    new Produto("Notbook", 5000),
    new Produto("Televisão", 4000)
];
//Salvando os produtos no arquivo JSON
estoque.salvar(produtos);
const carregados = estoque.carregar();
console.log("Produtos carregados");
carregados.forEach(produtos1 => console.log(`- ${produtos1.nome}: R$ ${produtos1.preco}`));
