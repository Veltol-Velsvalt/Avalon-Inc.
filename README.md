# Avalon Inc. — site fictício do WAR

Site estático em português, sem bibliotecas, serviços pagos ou instalação de dependências.

## Visualizar e editar

1. Extraia o ZIP e abra `index.html` no navegador.
2. Abra a pasta no VS Code ou em qualquer editor de texto.
3. Edite e salve os arquivos. Atualize o navegador para ver as mudanças.

| Quero alterar | Arquivo |
|---|---|
| Textos, comunicados e links | `index.html` |
| Cores, fontes e espaçamentos | `css/style.css` (seção 01 para as cores) |
| Menu móvel | `js/site.js` |
| Logotipo | `assets/logo.svg` |
| Ilustração futurista | `assets/horizon.svg` |

Cada área possui comentários indicando sua função. Para adicionar um comunicado, copie o bloco `<article>` correspondente e altere o texto. As imagens SVG podem ser substituídas por PNG ou JPG, atualizando o caminho no HTML.

## Publicar no GitHub Pages

1. Crie um repositório público chamado `avalon-inc` na conta `veltol-velsvalt`.
2. Envie o conteúdo da pasta (não o ZIP nem a pasta externa) para a raiz do repositório. Preserve as pastas css, js e assets. Use Upload files no GitHub ou o GitHub Desktop.
3. Abra Settings > Pages > Build and deployment > Deploy from a branch.
4. Escolha main e /(root), clique em Save.
5. O endereço previsto é https://veltol-velsvalt.github.io/avalon-inc/.

Para atualizar, edite o arquivo no GitHub pelo ícone de lápis e faça commit. O Pages republica as alterações.

## Privacidade e ficção

O HTML inclui noindex e nofollow. Não bloqueie o rastreamento via robots.txt, pois os buscadores precisam ler as instruções no HTML. Ao criar outras páginas, copie as meta tags. Isso não torna o site privado nem impede a indexação independente do repositório. Não publique dados pessoais ou segredos do RP. O rodapé identifica a empresa como fictícia.

## Estado inicial

Áreas de interesse são apresentadas como planejadas, sem alegar conquistas no RP. Nenhum projeto ou produto é apresentado. Textos, frase do fundador, logo e ilustração são propostas editáveis, não elementos aprovados pela staff. Nenhuma venda, formulário ou coleta de dados está implementada.
