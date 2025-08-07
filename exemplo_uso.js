// arquivo de exemplo para demonstrar o uso programático do sistema
const gerenciador_estoque = require('./estoque.js');

console.log('=== EXEMPLO DE USO DO SISTEMA DE ESTOQUE ===\n');

// inicializar o sistema
gerenciador_estoque.inicializar_sistema();

// adicionar alguns produtos de exemplo
console.log('1. Adicionando produtos de exemplo...');
try {
    gerenciador_estoque.adicionar_produto('Notebook Dell Inspiron', 'Eletrônicos', 5, 3500.00);
    gerenciador_estoque.adicionar_produto('Mouse Wireless', 'Periféricos', 20, 89.90);
    gerenciador_estoque.adicionar_produto('Teclado Mecânico', 'Periféricos', 15, 299.00);
    gerenciador_estoque.adicionar_produto('Monitor 24"', 'Eletrônicos', 8, 899.00);
    gerenciador_estoque.adicionar_produto('Cabo HDMI', 'Cabo', 50, 25.00);
    console.log('   ✓ Produtos adicionados com sucesso!\n');
} catch (erro) {
    console.log('   ✗ Erro ao adicionar produtos:', erro.message);
}

// listar todos os produtos
console.log('2. Listando todos os produtos:');
const produtos = gerenciador_estoque.listar_produtos();
produtos.forEach(produto => {
    console.log(`   ID: ${produto.id} | ${produto.nome} | ${produto.categoria} | Qtd: ${produto.quantidade} | R$ ${produto.preco.toFixed(2)}`);
});
console.log('');

// buscar produtos por categoria
console.log('3. Produtos na categoria "Periféricos":');
const perifericos = gerenciador_estoque.buscar_por_categoria('Periféricos');
perifericos.forEach(produto => {
    console.log(`   ${produto.nome} - R$ ${produto.preco.toFixed(2)}`);
});
console.log('');

// consultar um produto específico
console.log('4. Consultando produto ID 1:');
const produto_consultado = gerenciador_estoque.consultar_produto(1);
if (produto_consultado) {
    console.log(`   Nome: ${produto_consultado.nome}`);
    console.log(`   Categoria: ${produto_consultado.categoria}`);
    console.log(`   Quantidade: ${produto_consultado.quantidade}`);
    console.log(`   Preço: R$ ${produto_consultado.preco.toFixed(2)}`);
    console.log(`   Valor total: R$ ${(produto_consultado.quantidade * produto_consultado.preco).toFixed(2)}`);
}
console.log('');

// atualizar quantidade
console.log('5. Atualizando quantidade do produto ID 2:');
const resultado_atualizacao = gerenciador_estoque.atualizar_quantidade(2, 25);
if (resultado_atualizacao) {
    console.log('   ✓ Quantidade atualizada com sucesso!');
    const produto_atualizado = gerenciador_estoque.consultar_produto(2);
    console.log(`   Nova quantidade: ${produto_atualizado.quantidade}`);
}
console.log('');

// gerar relatório
console.log('6. Relatório de estoque:');
const relatorio = gerenciador_estoque.gerar_relatorio();
console.log(`   Total de produtos: ${relatorio.total_produtos}`);
console.log(`   Valor total em estoque: R$ ${relatorio.valor_total.toFixed(2)}`);
console.log(`   Produtos com estoque baixo: ${relatorio.produtos_estoque_baixo}`);
console.log('   Produtos por categoria:');
relatorio.categorias.forEach(cat => {
    console.log(`     ${cat.nome}: ${cat.quantidade} produtos`);
});
console.log('');

// produtos com estoque baixo
console.log('7. Produtos com estoque baixo (menos de 10):');
const estoque_baixo = gerenciador_estoque.obter_produtos_estoque_baixo(10);
if (estoque_baixo.length > 0) {
    estoque_baixo.forEach(produto => {
        console.log(`   ${produto.nome} - Quantidade: ${produto.quantidade}`);
    });
} else {
    console.log('   Nenhum produto com estoque baixo.');
}
console.log('');

// produtos mais caros
console.log('8. Top 3 produtos mais caros:');
const mais_caros = gerenciador_estoque.obter_produtos_mais_caros(3);
mais_caros.forEach((produto, index) => {
    console.log(`   ${index + 1}. ${produto.nome} - R$ ${produto.preco.toFixed(2)}`);
});
console.log('');

// exportar dados em CSV
console.log('9. Exportando dados em formato CSV:');
const csv_data = gerenciador_estoque.exportar_dados_csv();
console.log('   Primeiras linhas do CSV:');
const linhas_csv = csv_data.split('\n').slice(0, 4);
linhas_csv.forEach(linha => {
    console.log(`   ${linha}`);
});
console.log('');

console.log('=== EXEMPLO CONCLUÍDO ===');
console.log('Para usar o sistema interativo, execute: node main.js'); 