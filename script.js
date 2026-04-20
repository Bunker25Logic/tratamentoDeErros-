 const btn = document.getElementById('btn');

 const tratarErroVariavelNaoDefinida = () => {
    try {
        console.log(variavelNaoDefinida);
    } catch (error) {
        console.error("Ocorreu um erro ao tentar acessar uma variável não definida:", error);
    }
 }
 
 btn.addEventListener('click', tratarErroVariavelNaoDefinida);


 const tratarErroFuncaoInexistente = () => {
    try {
        funcaoInexistente();
    } catch (error) {
        console.error("Ocorreu um erro ao tentar chamar uma função inexistente:", error);
    }
 }

 btn.addEventListener('click', tratarErroFuncaoInexistente);

 const  tratarErroAcessarPropriedadeNull = () => {
    try {
        var obj = null;
        console.log(obj.propriedade);
 }catch (error) {
    console.error("Ocorreu um erro ao tentar acessar uma propriedade de um objeto nulo:", error);
 }
 }
 
 btn.addEventListener('click', tratarErroAcessarPropriedadeNull);


 //exercicio 4
 const  tratarErroPropriedadeInexistente = () => {
    try {
        let objeto = {};
        if (objeto.propriedade === undefined) {
            throw new Error("A propriedade 'propriedade' não existe no objeto.");
        }
        console.log(objeto.propriedade); // Tenta acessar a propriedade (retornará undefined, mas não gera erro)
    }catch (error) {
        console.error("Ocorreu um erro ao tentar acessar uma propriedade que não existe no objeto:", error);
    }

}

btn.addEventListener('click', tratarErroPropriedadeInexistente);

const tratarErroConversaoTipo = () => {
    try {
        let numero = "Yasmin";

        if (isNaN(numero)) {
            throw new Error("A string 'Yasmin' não pode ser convertida para um número.");
        }
        console.log(numero.parseInt());
    } catch (error) {
        console.error("Ocorreu um erro ao tentar converter uma string para inteiro:", error);
    }
}

btn.addEventListener('click', tratarErroConversaoTipo);

const tratarErroDivisaoPorZero = () => {
    try {
        var dividendo = 10;
        var divisor = 0;
        if (divisor === 0){
            throw new Error("Divisão por zero não é permitida.");
        }
    }catch (error) {
        console.error("Ocorreu um erro ao tentar dividir por zero:", error);
    }

}

btn.addEventListener('click', tratarErroDivisaoPorZero);


//exercicio 7
const lerArquivo = () => {
    try {
        console.log("Iniciando a leitura do 'arquivo.txt'...");
        throw new Error("Arquivo nao encontrado no sistema");
        console.log("Conteudo do arquivo: 'Aprendendo javascript!' ")
    }catch (error) {
        console.error("Ocorreu um erro ao tentar ler o arquivo:", error);
    
    }finally {
        console.log("Operação de leitura de arquivo finalizada.");
    }
}

btn.addEventListener('click', lerArquivo);


//exercicio 8
const conectarBancoDeDados = () => {
    try {
        console.log("Tentando conectar ao banco de dados...");
        throw new Error("Falha na conexão com o banco de dados");
        console.log("Conexão bem-sucedida ao banco de dados!");
    }catch (error) {
        console.error("Ocorreu um erro ao tentar conectar ao banco de dados:", error);
    }finally {
        console.log("Conexão com o banco de dados finalizada.");
    }
}

btn.addEventListener('click', conectarBancoDeDados);