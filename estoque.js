const gerenciador_arquivo = require('./arquivo_dados.js');

class Produto {
    constructor(id, nome, categoria, quantidade, preco) {
        this.id = id;
        this.nome = nome;
        this.categoria = categoria;
        this.quantidade = quantidade;
        this.preco = preco;
        this.data_criacao = new Date().toISOString();
        this.data_atualizacao = new Date().toISOString();
    }
}

class GerenciadorEstoque {
    constructor() {
        this.produtos = [];
        this.proximo_id = 1;
    }

    inicializar_sistema() {
        try {
            const dados_carregados = gerenciador_arquivo.carregar_dados();
            this.produtos = dados_carregados.produtos || [];
            this.proximo_id = dados_carregados.proximo_id || 1;
            console.log('Sistema inicializado com sucesso!');
        } catch (erro) {
            console.log('Erro ao inicializar sistema:', erro.message);
            this.produtos = [];
            this.proximo_id = 1;
        }
    }

    adicionar_produto(nome, categoria, quantidade, preco) {
        if (!nome || !categoria || quantidade < 0 || preco < 0) {
            throw new Error('Dados inválidos para adicionar produto');
        }

        const produto = new Produto(this.proximo_id, nome, categoria, quantidade, preco);
        this.produtos.push(produto);
        this.proximo_id++;

        this.salvar_dados();
        return produto;
    }

    remover_produto(id) {
        const indice = this.produtos.findIndex(produto => produto.id === id);
        
        if (indice === -1) {
            return false;
        }

        this.produtos.splice(indice, 1);
        this.salvar_dados();
        return true;
    }

    atualizar_quantidade(id, nova_quantidade) {
        const produto = this.produtos.find(produto => produto.id === id);
        
        if (!produto) {
            return false;
        }

        if (nova_quantidade < 0) {
            throw new Error('Quantidade não pode ser negativa');
        }

        produto.quantidade = nova_quantidade;
        produto.data_atualizacao = new Date().toISOString();
        
        this.salvar_dados();
        return true;
    }

    consultar_produto(id) {
        return this.produtos.find(produto => produto.id === id) || null;
    }

    listar_produtos() {
        return [...this.produtos].sort((a, b) => a.id - b.id);
    }

    buscar_por_categoria(categoria) {
        if (!categoria) {
            return [];
        }
        
        return this.produtos.filter(produto => 
            produto.categoria.toLowerCase().includes(categoria.toLowerCase())
        );
    }

    buscar_por_nome(nome) {
        if (!nome) {
            return [];
        }
        
        return this.produtos.filter(produto => 
            produto.nome.toLowerCase().includes(nome.toLowerCase())
        );
    }

    gerar_relatorio() {
        const total_produtos = this.produtos.length;
        const valor_total = this.produtos.reduce((total, produto) => 
            total + (produto.quantidade * produto.preco), 0
        );
        
        const produtos_estoque_baixo = this.produtos.filter(produto => 
            produto.quantidade < 10
        ).length;

        // agrupar por categoria
        const categorias_map = {};
        this.produtos.forEach(produto => {
            if (!categorias_map[produto.categoria]) {
                categorias_map[produto.categoria] = 0;
            }
            categorias_map[produto.categoria]++;
        });

        const categorias = Object.keys(categorias_map).map(nome => ({
            nome: nome,
            quantidade: categorias_map[nome]
        }));

        return {
            total_produtos,
            valor_total,
            produtos_estoque_baixo,
            categorias
        };
    }

    obter_produtos_estoque_baixo(limite = 10) {
        return this.produtos.filter(produto => produto.quantidade < limite);
    }

    obter_produtos_mais_caros(limite = 5) {
        return [...this.produtos]
            .sort((a, b) => b.preco - a.preco)
            .slice(0, limite);
    }

    obter_produtos_mais_baratos(limite = 5) {
        return [...this.produtos]
            .sort((a, b) => a.preco - b.preco)
            .slice(0, limite);
    }

    calcular_valor_total_por_categoria(categoria) {
        const produtos_categoria = this.produtos.filter(produto => 
            produto.categoria.toLowerCase() === categoria.toLowerCase()
        );
        
        return produtos_categoria.reduce((total, produto) => 
            total + (produto.quantidade * produto.preco), 0
        );
    }

    salvar_dados() {
        try {
            const dados = {
                produtos: this.produtos,
                proximo_id: this.proximo_id,
                data_atualizacao: new Date().toISOString()
            };
            
            gerenciador_arquivo.salvar_dados(dados);
        } catch (erro) {
            console.error('Erro ao salvar dados:', erro.message);
        }
    }

    limpar_estoque() {
        this.produtos = [];
        this.proximo_id = 1;
        this.salvar_dados();
    }

    exportar_dados_csv() {
        if (this.produtos.length === 0) {
            return '';
        }

        const cabecalho = 'ID,Nome,Categoria,Quantidade,Preco,Data Criacao,Data Atualizacao\n';
        const linhas = this.produtos.map(produto => 
            `${produto.id},"${produto.nome}","${produto.categoria}",${produto.quantidade},${produto.preco},"${produto.data_criacao}","${produto.data_atualizacao}"`
        ).join('\n');

        return cabecalho + linhas;
    }
}

// instancia global do gerenciador
const gerenciador_estoque = new GerenciadorEstoque();

module.exports = {
    inicializar_sistema: () => gerenciador_estoque.inicializar_sistema(),
    adicionar_produto: (nome, categoria, quantidade, preco) => 
        gerenciador_estoque.adicionar_produto(nome, categoria, quantidade, preco),
    remover_produto: (id) => gerenciador_estoque.remover_produto(id),
    atualizar_quantidade: (id, quantidade) => 
        gerenciador_estoque.atualizar_quantidade(id, quantidade),
    consultar_produto: (id) => gerenciador_estoque.consultar_produto(id),
    listar_produtos: () => gerenciador_estoque.listar_produtos(),
    buscar_por_categoria: (categoria) => 
        gerenciador_estoque.buscar_por_categoria(categoria),
    buscar_por_nome: (nome) => gerenciador_estoque.buscar_por_nome(nome),
    gerar_relatorio: () => gerenciador_estoque.gerar_relatorio(),
    obter_produtos_estoque_baixo: (limite) => 
        gerenciador_estoque.obter_produtos_estoque_baixo(limite),
    obter_produtos_mais_caros: (limite) => 
        gerenciador_estoque.obter_produtos_mais_caros(limite),
    obter_produtos_mais_baratos: (limite) => 
        gerenciador_estoque.obter_produtos_mais_baratos(limite),
    calcular_valor_total_por_categoria: (categoria) => 
        gerenciador_estoque.calcular_valor_total_por_categoria(categoria),
    limpar_estoque: () => gerenciador_estoque.limpar_estoque(),
    exportar_dados_csv: () => gerenciador_estoque.exportar_dados_csv()
}; 