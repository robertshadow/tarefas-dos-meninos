# Tarefas dos meninos

Aplicação web simples para gerenciar tarefas diárias de duas crianças (Daniel e Lucas). 
Feita para ser hospedada gratuitamente via **GitHub Pages** e aberta em um tablet.

## Recursos
- Visualização diária das tarefas (atualiza automaticamente ao mudar o dia).
- Status por tarefa: **Pendente** (Amarelo), **Concluída** (Verde), **Não realizada** (Vermelho).
- Ações na tarefa: Marcar status, Editar, Adicionar nova tarefa, Excluir (com opção de remover permanentemente em outros dias).
- Persistência via `localStorage` do navegador.
- Interface responsiva para tablet.

## Como publicar no GitHub Pages

1. Crie um repositório no GitHub (ex: `tarefas-dos-meninos`).
2. Faça upload dos arquivos deste ZIP no repositório (ou extraia localmente e dê `git push`).
3. No GitHub, vá em **Settings > Pages** (ou **Settings > Code and automation > Pages** dependendo da interface).
4. Em **Source**, selecione a branch `main` (ou `master`) e root `/`.
5. Salve. Após alguns segundos/minutos, sua aplicação estará disponível em:
   ```
   https://<seu-usuario>.github.io/<nome-do-repositorio>/
   ```
6. Abra essa URL no tablet. A aplicação é totalmente cliente (sem backend).

## Observações técnicas
- Os dados ficam no navegador (localStorage). Para manter dados entre dispositivos, é necessário adicionar autenticação e backend (fora do escopo atual).
- Para resetar os dados locais, use o botão **Resetar para o estado inicial** na interface.

## Arquivos
- `index.html` — página principal.
- `styles.css` — estilos.
- `app.js` — lógica da aplicação.

--- 
Boa sorte! Se quiser, posso adaptar para multiusuário com login, sincronização via GitHub Gist ou implementar um backend simples em Node.js.
