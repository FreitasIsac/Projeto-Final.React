# Vitrine Digital - AlphaTech (Reconstrução em ReactJS)

Este projeto consiste na reconstrução completa de uma página estática de vitrine de produtos digitais utilizando **ReactJS** e **Vite**. O objetivo principal foi decompor a interface original em componentes reutilizáveis, modulares e dinâmicos através da passagem de dados por *props* e renderização dinâmica de listas.

---

## 🛠️ Tecnologias Utilizadas

- **React 19** - Biblioteca para construção da interface de usuário.
- **Vite** - Build tool ultrarrápido para desenvolvimento frontend.
- **Vanilla CSS** - Estilização modularizada por componente para maior controle e flexibilidade.

---

## 📁 Estrutura do Projeto

Os arquivos foram organizados de forma profissional seguindo a estrutura de componentes independentes:

```text
projeto-final-3s/
├── references/                 # Arquivos originais de referência (HTML, CSS, JS estáticos)
├── src/
│   ├── components/
│   │   ├── Header/             # Componente de Cabeçalho
│   │   │   ├── index.jsx
│   │   │   └── Header.css
│   │   ├── Hero/               # Componente da Seção de Destaque
│   │   │   ├── index.jsx
│   │   │   └── Hero.css
│   │   ├── ProductCard/        # Componente do Cartão de Produto
│   │   │   ├── index.jsx
│   │   │   └── ProductCard.css
│   │   └── Footer/             # Componente de Rodapé
│   │       ├── index.jsx
│   │       └── Footer.css
│   ├── App.jsx                 # Componente principal / Orquestrador
│   ├── index.css               # Estilos globais (Reset e Layout do Grid)
│   └── main.jsx                # Ponto de entrada da aplicação
├── index.html                  # Arquivo HTML principal do app
└── package.json                # Dependências e scripts npm
```

---

## 📝 Resolução dos Exercícios

A reconstrução seguiu rigorosamente os 10 passos sequenciais propostos:

1. **Exercício 1 (Header Básico):** Criação do componente `<Header />` isolado com estilos em `Header.css` e importação no `App.jsx`.
2. **Exercício 2 (Footer Básico):** Criação do componente `<Footer />` com estilos independentes em `Footer.css`.
3. **Exercício 3 (Hero Básico):** Criação do componente `<Hero />` estruturado e estilizado, inserido entre o header e o grid principal.
4. **Exercício 4 (ProductCard Estático):** Modelagem do primeiro `<ProductCard />` com dados estáticos para validar a estilização em grade.
5. **Exercício 5 (Props no Hero):** Customização de textos do `<Hero />` recebendo os parâmetros `title` e `subtitle` de forma flexível.
6. **Exercício 6 (Props no Footer):** Parametrização do rodapé para exibir dinamicamente o ano e o nome da empresa via props (`companyName` e `year`).
7. **Exercício 7 (Props no ProductCard):** Migração dos dados estáticos para parâmetros dinâmicos (`imageUrl`, `title`, `tag`, `description`, `price`).
8. **Exercício 8 (Uso de `.map()`):** Renderização dinâmica dos cartões de produtos a partir do array `productsData` utilizando o método `.map()`, garantindo o uso correto da propriedade `key={product.id}`.
9. **Exercício 9 (Eventos no Botão de Compra):** Inclusão da função de formatação de moeda local (`formatPrice`) e vinculação do evento `onClick` no botão de compra, emitindo um feedback em `alert` com o título do respectivo produto adicionado ao carrinho.
10. **Exercício 10 (Organização Completa):** Separação total de estilos globais e locais, resultando em um código limpo, sem redundâncias e estruturado profissionalmente.