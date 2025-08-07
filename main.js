const menu_sistema = require('./menu.js');
const gerenciador_estoque = require('./estoque.js');

console.log('=== SISTEMA DE CONTROLE DE ESTOQUE ===');
console.log('Bem-vindo ao sistema de gerenciamento de estoque!');
console.log('');

// inicializar o sistema
gerenciador_estoque.inicializar_sistema();

// iniciar o menu principal
menu_sistema.exibir_menu_principal(); 