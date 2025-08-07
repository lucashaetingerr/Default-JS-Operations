const readline = require('readline');
const gerenciador_estoque = require('./estoque.js');

const leitor = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function exibir_menu_principal() {
    console.log('\n=== MENU PRINCIPAL ===');
    console.log('1. Adicionar produto');
    console.log('2. Remover produto');
    console.log('3. Atualizar quantidade');
    console.log('4. Consultar produto');
    console.log('5. Listar todos os produtos');
    console.log('6. Buscar produtos por categoria');
    console.log('7. Relatório de estoque');
    console.log('8. Sair');
    console.log('');
    
    leitor.question('Escolha uma opção (1-8): ', (opcao) => {
        processar_opcao_menu(opcao);
    });
}

function processar_opcao_menu(opcao) {
    switch(opcao.trim()) {
        case '1':
            exibir_menu_adicionar_produto();
            break;
        case '2':
            exibir_menu_remover_produto();
            break;
        case '3':
            exibir_menu_atualizar_quantidade();
            break;
        case '4':
            exibir_menu_consultar_produto();
            break;
        case '5':
            listar_produtos();
            break;
        case '6':
            exibir_menu_buscar_categoria();
            break;
        case '7':
            exibir_relatorio_estoque();
            break;
        case '8':
            console.log('Saindo do sistema...');
            leitor.close();
            process.exit(0);
            break;
        default:
            console.log('Opção inválida! Tente novamente.');
            exibir_menu_principal();
    }
}

function exibir_menu_adicionar_produto() {
    console.log('\n=== ADICIONAR PRODUTO ===');
    
    leitor.question('Nome do produto: ', (nome) => {
        leitor.question('Categoria: ', (categoria) => {
            leitor.question('Quantidade inicial: ', (quantidade) => {
                leitor.question('Preço unitário: ', (preco) => {
                    const quantidade_num = parseInt(quantidade);
                    const preco_num = parseFloat(preco);
                    
                    if (isNaN(quantidade_num) || isNaN(preco_num)) {
                        console.log('Valores inválidos! Tente novamente.');
                        exibir_menu_principal();
                        return;
                    }
                    
                    gerenciador_estoque.adicionar_produto(nome, categoria, quantidade_num, preco_num);
                    console.log('Produto adicionado com sucesso!');
                    exibir_menu_principal();
                });
            });
        });
    });
}

function exibir_menu_remover_produto() {
    console.log('\n=== REMOVER PRODUTO ===');
    
    leitor.question('ID do produto a ser removido: ', (id) => {
        const id_num = parseInt(id);
        
        if (isNaN(id_num)) {
            console.log('ID inválido! Tente novamente.');
            exibir_menu_principal();
            return;
        }
        
        const resultado = gerenciador_estoque.remover_produto(id_num);
        if (resultado) {
            console.log('Produto removido com sucesso!');
        } else {
            console.log('Produto não encontrado!');
        }
        exibir_menu_principal();
    });
}

function exibir_menu_atualizar_quantidade() {
    console.log('\n=== ATUALIZAR QUANTIDADE ===');
    
    leitor.question('ID do produto: ', (id) => {
        leitor.question('Nova quantidade: ', (quantidade) => {
            const id_num = parseInt(id);
            const quantidade_num = parseInt(quantidade);
            
            if (isNaN(id_num) || isNaN(quantidade_num)) {
                console.log('Valores inválidos! Tente novamente.');
                exibir_menu_principal();
                return;
            }
            
            const resultado = gerenciador_estoque.atualizar_quantidade(id_num, quantidade_num);
            if (resultado) {
                console.log('Quantidade atualizada com sucesso!');
            } else {
                console.log('Produto não encontrado!');
            }
            exibir_menu_principal();
        });
    });
}

function exibir_menu_consultar_produto() {
    console.log('\n=== CONSULTAR PRODUTO ===');
    
    leitor.question('ID do produto: ', (id) => {
        const id_num = parseInt(id);
        
        if (isNaN(id_num)) {
            console.log('ID inválido! Tente novamente.');
            exibir_menu_principal();
            return;
        }
        
        const produto = gerenciador_estoque.consultar_produto(id_num);
        if (produto) {
            console.log('\n=== DADOS DO PRODUTO ===');
            console.log(`ID: ${produto.id}`);
            console.log(`Nome: ${produto.nome}`);
            console.log(`Categoria: ${produto.categoria}`);
            console.log(`Quantidade: ${produto.quantidade}`);
            console.log(`Preço: R$ ${produto.preco.toFixed(2)}`);
            console.log(`Valor total: R$ ${(produto.quantidade * produto.preco).toFixed(2)}`);
        } else {
            console.log('Produto não encontrado!');
        }
        exibir_menu_principal();
    });
}

function listar_produtos() {
    console.log('\n=== LISTA DE PRODUTOS ===');
    const produtos = gerenciador_estoque.listar_produtos();
    
    if (produtos.length === 0) {
        console.log('Nenhum produto cadastrado.');
    } else {
        produtos.forEach(produto => {
            console.log(`ID: ${produto.id} | ${produto.nome} | ${produto.categoria} | Qtd: ${produto.quantidade} | R$ ${produto.preco.toFixed(2)}`);
        });
    }
    exibir_menu_principal();
}

function exibir_menu_buscar_categoria() {
    console.log('\n=== BUSCAR POR CATEGORIA ===');
    
    leitor.question('Digite a categoria: ', (categoria) => {
        const produtos = gerenciador_estoque.buscar_por_categoria(categoria);
        
        if (produtos.length === 0) {
            console.log('Nenhum produto encontrado nesta categoria.');
        } else {
            console.log(`\nProdutos na categoria "${categoria}":`);
            produtos.forEach(produto => {
                console.log(`ID: ${produto.id} | ${produto.nome} | Qtd: ${produto.quantidade} | R$ ${produto.preco.toFixed(2)}`);
            });
        }
        exibir_menu_principal();
    });
}

function exibir_relatorio_estoque() {
    console.log('\n=== RELATÓRIO DE ESTOQUE ===');
    const relatorio = gerenciador_estoque.gerar_relatorio();
    
    console.log(`Total de produtos: ${relatorio.total_produtos}`);
    console.log(`Valor total em estoque: R$ ${relatorio.valor_total.toFixed(2)}`);
    console.log(`Produtos com estoque baixo (menos de 10): ${relatorio.produtos_estoque_baixo}`);
    console.log('');
    
    if (relatorio.categorias.length > 0) {
        console.log('Produtos por categoria:');
        relatorio.categorias.forEach(cat => {
            console.log(`  ${cat.nome}: ${cat.quantidade} produtos`);
        });
    }
    
    exibir_menu_principal();
}

module.exports = {
    exibir_menu_principal
}; 