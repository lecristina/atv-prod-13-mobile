export type Produto = {
    id?: number;
    nome: string;
    preco: number | string;
    setor: string;
};

export function validarProduto(produto: Produto): string[] {
    const erros: string[] = [];

    if (produto.id !== undefined && (!Number.isInteger(produto.id) || produto.id < 0)) {
        erros.push("ID deve ser um número inteiro positivo.");
    }
    if (!produto.nome || produto.nome.length < 5) {
        erros.push("Nome é obrigatório e deve ter pelo menos 5 caracteres.");
    }
    if (typeof produto.preco !== "number" || isNaN(produto.preco) || produto.preco <= 0) {
        erros.push("Preço é obrigatório e deve ser um número positivo.");
    }
    if (!produto.setor || produto.setor.trim() === "") {
        erros.push("Setor é obrigatório.");
    }

    return erros;
}