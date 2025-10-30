 const fs =require("fs");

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




class Produto{

    constructor(public nome:string, public preco:number){

    }
}

class EstoqueProduto{
    private arquivo = "produtos.json";

    salvar(produtos:Produto[]) : void{
        fs.writeFileSync(this.arquivo, JSON.stringify(produtos, null, 30));
    }

    carregar(): Produto[]{
        if(!fs.existsSync(this.arquivo)) return[];
        const data = fs.readFileSync(this.arquivo, "utf-8");
        return JSON.parse(data) as Produto[];
    }
}


const estoque = new EstoqueProduto();

//criando os produtos

const produtos:Produto[] = [
    new Produto ("Celular", 3000),
    new Produto ("Notbook", 5000),
    new Produto ("Televisão", 4000)  
];


//Salvando os produtos no arquivo JSON
estoque.salvar(produtos);

const carregados = estoque.carregar();
console.log("Produtos carregados");
carregados.forEach(produtos1 => console.log(`- ${produtos1.nome}: R$ ${produtos1.preco}`));




