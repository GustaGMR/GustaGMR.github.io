# Portfólio — Gustavo Gabriel de Moraes Rosa

Portfólio pessoal desenvolvido para apresentar minha trajetória profissional, formação, habilidades e projetos. As informações exibidas são carregadas dinamicamente do arquivo `data/profile.json`.

## Acesse

Veja o portfólio publicado no [GitHub Pages](https://gustagmr.github.io).

## Tecnologias

- HTML5
- CSS3
- JavaScript
- Fetch API para carregar os dados do perfil em JSON

## Funcionalidades

- Apresentação de perfil e informações de contato
- Seções expansíveis para habilidades, idiomas, formação, certificações e experiência
- Dados do perfil separados da estrutura da página, facilitando atualizações

## Como executar

Como o perfil é carregado com `fetch`, abra o projeto por meio de um servidor HTTP local, em vez de abrir o `index.html` diretamente.

### No Windows, com Python

Na pasta do projeto, execute:

```bash
py -m http.server 8000
```

Depois, acesse [http://localhost:8000](http://localhost:8000) no navegador.

Se o comando `py` não estiver disponível, tente `python -m http.server 8000`.

Também é possível usar a extensão **Live Server** do Visual Studio Code e abrir o `index.html` com ela.

## Personalização

Edite `data/profile.json` para atualizar nome, resumo, contato, habilidades, idiomas, formação, certificações e experiências. Os estilos estão em `assets/css/`, os scripts em `assets/js/` e as imagens e ícones em `assets/img/`.

## Contato

- GitHub: [GustaGMR](https://github.com/GustaGMR)
- Localização: Itapevi, São Paulo — SP
