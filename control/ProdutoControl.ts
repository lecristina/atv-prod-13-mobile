import { useState } from "react";
import { salvarProdutoService, produtoServicoLer } from "../service/produtoService";
import { Produto } from "../model/ProdutoSchema";

export function useProdutoControl() {
    const [produto, setProduto] = useState<Produto>({ nome: "", preco: "", setor: "" });
    const [loading, setLoading] = useState(false);
    const [mensagem, setMensagem] = useState("");
    const [produtos, setProdutos] = useState<Produto[]>([]);
    const [sucesso, setSucesso] = useState(false);
    const [listaVisivel, setListaVisivel] = useState(false);

    function handleProduto(valor: string, campo: string) {
        setProduto({ ...produto, [campo]: campo === "preco" ? Number(valor) : valor });
    }

    async function salvar() {
        setLoading(true);
        setMensagem("");
        const resultado = await salvarProdutoService(produto);
        setMensagem(resultado.mensagem);
        setSucesso(resultado.sucesso);
        setLoading(false);
        if (resultado.sucesso) {
            // Limpar formulário após salvar com sucesso
            setProduto({ nome: "", preco: "", setor: "" });
        }
    }

    const lerCallback = (produtosRecebidos: Produto[]) => {
        setProdutos(produtosRecebidos);
        setSucesso(true);
        setMensagem(`Carregados ${produtosRecebidos.length} produtos`);
        setLoading(false);
    };

    const ler = () => {
        if (listaVisivel) {
            // Se a lista está visível, esconder
            setListaVisivel(false);
            setMensagem("");
        } else {
            // Se a lista está escondida, mostrar e carregar
            setListaVisivel(true);
            setLoading(true);
            setMensagem("Carregando produtos...");
            produtoServicoLer(lerCallback);
        }
    };

    return { 
        produto, 
        handleProduto, 
        salvar, 
        loading, 
        mensagem, 
        produtos, 
        sucesso, 
        ler,
        listaVisivel
    };
}
