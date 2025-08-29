import axios from "axios";
import { Produto } from "../model/ProdutoSchema";

const apiBase = axios.create({
    baseURL: "https://produto-5ffc0-default-rtdb.firebaseio.com"});

interface SalvarCallback {
    (sucesso: boolean, mensagem: string): void;
}

interface LerCallback {
    (produtos: Produto[]): void;
}

const produtoFetcherSalvar = (produto: Produto, callback: SalvarCallback): void => {
    apiBase.post("/produtos.json", produto)
        .then(() => callback(true, ""))
        .catch((erro: any) => callback(false, erro));
};

const produtoFetcherLer = (callback: LerCallback): void => {
    apiBase.get("/produtos.json")
        .then((response: any) => {
            const data = response.data;
            if (data) {
                // Converter o objeto Firebase em array de produtos
                const produtos: Produto[] = Object.keys(data).map(key => ({
                    id: parseInt(key),
                    ...data[key]
                }));
                callback(produtos);
            } else {
                callback([]);
            }
        })
        .catch((erro: any) => {
            console.error("Erro ao ler produtos:", erro);
            callback([]);
        });
};

export { produtoFetcherSalvar, produtoFetcherLer, SalvarCallback, LerCallback };

export async function salvarProdutoFetcher(produto: any): Promise<any> {
    try {
        const response = await fetch("https://produto-5ffc0-default-rtdb.firebaseio.com/produtos.json", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(produto),
        });
        if (!response.ok) throw new Error("Erro ao salvar produto");
        return await response.json();
    } catch (error) {
        console.log("Erro ao salvar produto:", error); // Adicione este log
        throw error;
    }
}
