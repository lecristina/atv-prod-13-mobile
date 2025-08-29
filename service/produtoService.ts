import { Produto, validarProduto } from "../model/ProdutoSchema";
import { salvarProdutoFetcher, produtoFetcherLer, LerCallback } from "../fetcher/produtoFetcher";

export async function salvarProdutoService(produto: Produto): Promise<{ sucesso: boolean; mensagem: string }> {
    const erros = validarProduto(produto);
    if (erros.length > 0) {
        return { sucesso: false, mensagem: erros.join("\n") };
    }
    try {
        await salvarProdutoFetcher(produto);
        return { sucesso: true, mensagem: "Produto salvo com sucesso!" };
    } catch (error) {
        return { sucesso: false, mensagem: "Erro ao salvar produto." };
    }
}

export const produtoServicoLer = (callback: LerCallback): void => {
    produtoFetcherLer(callback);
};
