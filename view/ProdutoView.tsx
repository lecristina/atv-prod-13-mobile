import { FC } from "react";
import { View, Text, TextInput, TouchableOpacity, Modal, ActivityIndicator, StyleSheet, FlatList, ScrollView } from "react-native";
import { useProdutoControl } from "../control/ProdutoControl";

const ProdutoView: FC = () => {
    const { loading, mensagem, salvar, produto, handleProduto, produtos, ler, listaVisivel } = useProdutoControl();

    const renderProduto = ({ item }: { item: any }) => (
        <View style={styles.produtoItem}>
            <Text style={styles.produtoNome}>{item.nome}</Text>
            <Text style={styles.produtoPreco}>R$ {item.preco}</Text>
            <Text style={styles.produtoSetor}>{item.setor}</Text>
        </View>
    );

    return (
        <View style={styles.screen}>
            <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
                {/* Container do formulário */}
                <View style={styles.formContainer}>
                    <Text style={styles.title}>Gestão de Produtos</Text>

                    <TextInput
                        value={produto.nome}
                        onChangeText={(txt) => handleProduto(txt, "nome")}
                        placeholder="Nome"
                        placeholderTextColor="#888"
                        style={styles.input}
                    />
                    <TextInput
                        value={produto.preco?.toString()}
                        onChangeText={(txt) => handleProduto(txt, "preco")}
                        placeholder="Preço"
                        placeholderTextColor="#888"
                        keyboardType="numeric"
                        style={styles.input}
                    />
                    <TextInput
                        value={produto.setor}
                        onChangeText={(txt) => handleProduto(txt, "setor")}
                        placeholder="Setor"
                        placeholderTextColor="#888"
                        style={styles.input}
                    />

                    <TouchableOpacity style={styles.button} onPress={salvar}>
                        <Text style={styles.buttonText}>Salvar</Text>
                    </TouchableOpacity>

                    <TouchableOpacity 
                        style={[styles.buttonLer, listaVisivel && styles.buttonLerAtivo]} 
                        onPress={ler}
                    >
                        <Text style={styles.buttonText}>
                            {listaVisivel ? "Ocultar Produtos" : "Carregar Produtos"}
                        </Text>
                    </TouchableOpacity>

                    {mensagem && (
                        <Text
                            style={[
                                styles.mensagem,
                                mensagem.includes("sucesso") ? styles.mensagemSucesso : styles.mensagemErro
                            ]}
                        >
                            {mensagem}
                        </Text>
                    )}
                </View>

                {/* Lista de Produtos - Só aparece quando listaVisivel for true */}
                {listaVisivel && (
                    <View style={styles.listaContainer}>
                        <Text style={styles.listaTitulo}>Produtos Cadastrados ({produtos.length})</Text>
                        <FlatList
                            data={produtos}
                            renderItem={renderProduto}
                            keyExtractor={(item) => item.id?.toString() || Math.random().toString()}
                            style={styles.flatList}
                            scrollEnabled={true}
                            showsVerticalScrollIndicator={true}
                            nestedScrollEnabled={true}
                        />
                    </View>
                )}
            </ScrollView>

            {/* Modal de loading */}
            <Modal visible={loading} transparent animationType="fade">
                <View style={styles.modal}>
                    <ActivityIndicator size="large" color="#9b59b6" />
                </View>
            </Modal>
        </View>
    );
};

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: "#121212",
    },
    scrollView: {
        flex: 1,
        padding: 15,
    },
    formContainer: {
        backgroundColor: "#1f1f1f",
        borderRadius: 20,
        padding: 25,
        marginBottom: 20,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 8,
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        color: "#9b59b6",
        marginBottom: 20,
        textAlign: "center",
    },
    input: {
        backgroundColor: "#2a2a2a",
        color: "#fff",
        width: "100%",
        padding: 15,
        borderRadius: 12,
        marginBottom: 15,
        fontSize: 16,
    },
    button: {
        backgroundColor: "#9b59b6",
        paddingVertical: 16,
        borderRadius: 15,
        alignItems: "center",
        width: "100%",
        marginBottom: 15,
    },
    buttonLer: {
        backgroundColor: "#3498db",
        paddingVertical: 16,
        borderRadius: 15,
        alignItems: "center",
        width: "100%",
        marginBottom: 15,
    },
    buttonLerAtivo: {
        backgroundColor: "#e74c3c",
    },
    buttonText: {
        color: "#fff",
        fontSize: 18,
        fontWeight: "bold",
    },
    mensagem: {
        fontSize: 16,
        textAlign: "center",
        paddingVertical: 10,
    },
    mensagemErro: {
        color: "#ff6b81",
    },
    mensagemSucesso: {
        color: "#27ae60",
    },
    modal: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "rgba(0,0,0,0.6)",
    },
    listaContainer: {
        backgroundColor: "#1f1f1f",
        borderRadius: 20,
        padding: 20,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 8,
        minHeight: 200,
    },
    listaTitulo: {
        fontSize: 20,
        fontWeight: "bold",
        color: "#9b59b6",
        textAlign: "center",
        marginBottom: 15,
    },
    flatList: {
        maxHeight: 400,
    },
    produtoItem: {
        backgroundColor: "#2a2a2a",
        padding: 18,
        borderRadius: 12,
        marginBottom: 12,
        borderLeftWidth: 4,
        borderLeftColor: "#9b59b6",
    },
    produtoNome: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#fff",
        marginBottom: 6,
    },
    produtoPreco: {
        fontSize: 16,
        color: "#27ae60",
        fontWeight: "600",
        marginBottom: 4,
    },
    produtoSetor: {
        fontSize: 14,
        color: "#bdc3c7",
    },
});

export { ProdutoView };
