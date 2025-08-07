const fs = require('fs');
const path = require('path');

const caminho_arquivo = path.join(__dirname, 'dados_estoque.json');

function carregar_dados() {
    try {
        if (!fs.existsSync(caminho_arquivo)) {
            // se o arquivo não existe, criar com dados iniciais
            const dados_iniciais = {
                produtos: [],
                proximo_id: 1,
                data_criacao: new Date().toISOString(),
                data_atualizacao: new Date().toISOString()
            };
            
            salvar_dados(dados_iniciais);
            return dados_iniciais;
        }

        const conteudo = fs.readFileSync(caminho_arquivo, 'utf8');
        const dados = JSON.parse(conteudo);
        
        // validar estrutura dos dados
        if (!dados.produtos || !Array.isArray(dados.produtos)) {
            throw new Error('Estrutura de dados inválida: produtos não encontrado ou não é array');
        }
        
        if (typeof dados.proximo_id !== 'number') {
            dados.proximo_id = 1;
        }

        return dados;
    } catch (erro) {
        if (erro.code === 'ENOENT') {
            // arquivo não existe, criar novo
            const dados_iniciais = {
                produtos: [],
                proximo_id: 1,
                data_criacao: new Date().toISOString(),
                data_atualizacao: new Date().toISOString()
            };
            
            salvar_dados(dados_iniciais);
            return dados_iniciais;
        }
        
        console.error('Erro ao carregar dados:', erro.message);
        throw new Error(`Falha ao carregar dados: ${erro.message}`);
    }
}

function salvar_dados(dados) {
    try {
        // validar dados antes de salvar
        if (!dados || typeof dados !== 'object') {
            throw new Error('Dados inválidos para salvar');
        }

        if (!Array.isArray(dados.produtos)) {
            throw new Error('Lista de produtos deve ser um array');
        }

        if (typeof dados.proximo_id !== 'number') {
            throw new Error('Próximo ID deve ser um número');
        }

        // adicionar timestamp de atualização
        dados.data_atualizacao = new Date().toISOString();

        // criar backup antes de salvar (opcional)
        if (fs.existsSync(caminho_arquivo)) {
            const backup_path = caminho_arquivo + '.backup';
            fs.copyFileSync(caminho_arquivo, backup_path);
        }

        // salvar dados
        const dados_json = JSON.stringify(dados, null, 2);
        fs.writeFileSync(caminho_arquivo, dados_json, 'utf8');
        
        console.log('Dados salvos com sucesso!');
    } catch (erro) {
        console.error('Erro ao salvar dados:', erro.message);
        throw new Error(`Falha ao salvar dados: ${erro.message}`);
    }
}

function verificar_integridade_dados() {
    try {
        const dados = carregar_dados();
        
        // verificar se todos os produtos têm campos obrigatórios
        const produtos_invalidos = dados.produtos.filter(produto => {
            return !produto.id || 
                   !produto.nome || 
                   typeof produto.quantidade !== 'number' || 
                   typeof produto.preco !== 'number' ||
                   produto.quantidade < 0 ||
                   produto.preco < 0;
        });

        if (produtos_invalidos.length > 0) {
            console.warn(`Encontrados ${produtos_invalidos.length} produtos com dados inválidos`);
            return false;
        }

        // verificar se os IDs são únicos
        const ids = dados.produtos.map(p => p.id);
        const ids_unicos = new Set(ids);
        
        if (ids.length !== ids_unicos.size) {
            console.warn('Encontrados IDs duplicados nos produtos');
            return false;
        }

        return true;
    } catch (erro) {
        console.error('Erro ao verificar integridade:', erro.message);
        return false;
    }
}

function criar_backup() {
    try {
        if (!fs.existsSync(caminho_arquivo)) {
            throw new Error('Arquivo de dados não existe');
        }

        const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
        const backup_path = caminho_arquivo + `.backup-${timestamp}`;
        
        fs.copyFileSync(caminho_arquivo, backup_path);
        console.log(`Backup criado: ${backup_path}`);
        return backup_path;
    } catch (erro) {
        console.error('Erro ao criar backup:', erro.message);
        throw erro;
    }
}

function restaurar_backup(caminho_backup) {
    try {
        if (!fs.existsSync(caminho_backup)) {
            throw new Error('Arquivo de backup não encontrado');
        }

        // verificar se o backup é válido
        const conteudo_backup = fs.readFileSync(caminho_backup, 'utf8');
        const dados_backup = JSON.parse(conteudo_backup);
        
        if (!dados_backup.produtos || !Array.isArray(dados_backup.produtos)) {
            throw new Error('Backup corrompido: estrutura inválida');
        }

        // restaurar backup
        fs.copyFileSync(caminho_backup, caminho_arquivo);
        console.log('Backup restaurado com sucesso!');
    } catch (erro) {
        console.error('Erro ao restaurar backup:', erro.message);
        throw erro;
    }
}

function obter_informacoes_arquivo() {
    try {
        if (!fs.existsSync(caminho_arquivo)) {
            return {
                existe: false,
                tamanho: 0,
                data_criacao: null,
                data_modificacao: null
            };
        }

        const stats = fs.statSync(caminho_arquivo);
        const dados = carregar_dados();
        
        return {
            existe: true,
            tamanho: stats.size,
            data_criacao: stats.birthtime,
            data_modificacao: stats.mtime,
            total_produtos: dados.produtos.length,
            proximo_id: dados.proximo_id
        };
    } catch (erro) {
        console.error('Erro ao obter informações do arquivo:', erro.message);
        return {
            existe: false,
            erro: erro.message
        };
    }
}

function limpar_arquivo() {
    try {
        if (fs.existsSync(caminho_arquivo)) {
            fs.unlinkSync(caminho_arquivo);
            console.log('Arquivo de dados removido');
        }
    } catch (erro) {
        console.error('Erro ao limpar arquivo:', erro.message);
        throw erro;
    }
}

module.exports = {
    carregar_dados,
    salvar_dados,
    verificar_integridade_dados,
    criar_backup,
    restaurar_backup,
    obter_informacoes_arquivo,
    limpar_arquivo
}; 