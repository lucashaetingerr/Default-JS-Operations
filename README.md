# Sistema de Controle de Estoque

Um sistema completo de controle de estoque em memória com persistência em arquivo JSON, desenvolvido em JavaScript/Node.js.

## Características

- ✅ Controle completo de produtos (adicionar, remover, atualizar)
- ✅ Consultas e relatórios detalhados
- ✅ Persistência automática em arquivo JSON
- ✅ Interface de menu interativa
- ✅ Validação de dados
- ✅ Sistema de backup automático
- ✅ Código em português com padrão snake_case

## Estrutura do Projeto

```
sistema-controle-estoque/
├── main.js                 # Arquivo principal (ponto de entrada)
├── menu.js                 # Sistema de menu interativo
├── estoque.js              # Lógica principal do estoque
├── arquivo_dados.js        # Gerenciamento de arquivos
├── dados_estoque.json      # Arquivo de dados (criado automaticamente)
├── package.json            # Configuração do projeto
└── README.md              # Esta documentação
```

## Como Executar

1. **Instalar Node.js** (versão 14 ou superior)
2. **Navegar até a pasta do projeto**
3. **Executar o sistema:**

```bash
node main.js
```

Ou usando npm:

```bash
npm start
```

## Funcionalidades

### 1. Adicionar Produto
- Nome do produto
- Categoria
- Quantidade inicial
- Preço unitário

### 2. Remover Produto
- Remoção por ID do produto

### 3. Atualizar Quantidade
- Atualização da quantidade em estoque por ID

### 4. Consultar Produto
- Consulta detalhada por ID
- Exibe todos os dados do produto

### 5. Listar Produtos
- Lista todos os produtos cadastrados
- Ordenados por ID

### 6. Buscar por Categoria
- Filtra produtos por categoria
- Busca case-insensitive

### 7. Relatório de Estoque
- Total de produtos
- Valor total em estoque
- Produtos com estoque baixo
- Distribuição por categoria

## Estrutura de Dados

### Produto
```json
{
  "id": 1,
  "nome": "Nome do Produto",
  "categoria": "Categoria",
  "quantidade": 10,
  "preco": 25.50,
  "data_criacao": "2024-01-01T00:00:00.000Z",
  "data_atualizacao": "2024-01-01T00:00:00.000Z"
}
```

### Arquivo de Dados
```json
{
  "produtos": [...],
  "proximo_id": 1,
  "data_criacao": "2024-01-01T00:00:00.000Z",
  "data_atualizacao": "2024-01-01T00:00:00.000Z"
}
```

## Arquivos do Sistema

### main.js
- Ponto de entrada da aplicação
- Inicializa o sistema
- Chama o menu principal

### menu.js
- Interface de usuário interativa
- Processamento de opções do menu
- Validação de entrada do usuário

### estoque.js
- Classe `Produto` para representar produtos
- Classe `GerenciadorEstoque` com todas as operações
- Lógica de negócio do sistema

### arquivo_dados.js
- Carregamento e salvamento de dados
- Validação de integridade
- Sistema de backup
- Gerenciamento de arquivos

## Convenções de Código

- **Nomenclatura**: snake_case para variáveis e funções
- **Idioma**: Português em todo o código
- **Comentários**: Em português
- **Estrutura**: Modular e organizada

## Recursos Avançados

### Backup Automático
- Criação automática de backup antes de salvar
- Restauração de backup em caso de erro

### Validação de Dados
- Verificação de integridade dos dados
- Validação de entrada do usuário
- Tratamento de erros robusto

### Relatórios Detalhados
- Estatísticas completas do estoque
- Análise por categoria
- Identificação de produtos com estoque baixo

## Exemplo de Uso

```
=== SISTEMA DE CONTROLE DE ESTOQUE ===
Bem-vindo ao sistema de gerenciamento de estoque!

Sistema inicializado com sucesso!

=== MENU PRINCIPAL ===
1. Adicionar produto
2. Remover produto
3. Atualizar quantidade
4. Consultar produto
5. Listar todos os produtos
6. Buscar produtos por categoria
7. Relatório de estoque
8. Sair

Escolha uma opção (1-8): 1

=== ADICIONAR PRODUTO ===
Nome do produto: Notebook Dell
Categoria: Eletrônicos
Quantidade inicial: 5
Preço unitário: 2500.00
Produto adicionado com sucesso!
Dados salvos com sucesso!
```

## Requisitos do Sistema

- **Node.js**: Versão 14.0.0 ou superior
- **Sistema Operacional**: Windows, macOS, Linux
- **Memória**: Mínimo 50MB disponível
- **Armazenamento**: 1MB para dados

## Suporte

Para dúvidas ou problemas:
1. Verifique se o Node.js está instalado corretamente
2. Confirme se todos os arquivos estão presentes
3. Verifique as permissões de escrita na pasta

## Licença

MIT License - Livre para uso e modificação. 