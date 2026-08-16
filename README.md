# 🍪 Cookies Borderline

O **Cookies Borderline** é um projeto acadêmico de estudo desenvolvido para simular uma página web de uma loja de cookies. O site é totalmente funcional e tem como objetivo principal facilitar a experiência do cliente ao realizar pedidos de forma rápida e prática.

---

## 🚀 Sobre o Projeto

A ideia do site é permitir que o cliente navegue pelos produtos disponíveis, selecione os itens desejados no carrinho, informe seu endereço de entrega e envie o pedido diretamente para o **WhatsApp** do estabelecimento com todas as informações formatadas.

💡 **Inspiração:**  
Este projeto foi desenvolvido com base e inspiração no tutorial do canal [@Sujeitoprogramador](https://www.youtube.com/@Sujeitoprogramador) no YouTube, servindo como prática para aprimoramento de habilidades no desenvolvimento web frontend.

---

## 🛠️ Tecnologias Utilizadas

Com base na estrutura de arquivos do projeto:

- **HTML5 (`index.html`)**: Estruturação semântica do conteúdo da página.
- **Tailwind CSS (`tailwind.config.js`, `styles/style.css`, `styles/output.css`)**: Framework CSS utilitário para estilização rápida e responsiva.
- **JavaScript (`script.js`)**: Lógica do carrinho de compras, manipulação de itens, validação do endereço e integração do link de envio para o WhatsApp.
- **Node.js / npm (`package.json`, `package-lock.json`)**: Gerenciamento de dependências e automação dos scripts do Tailwind.

---

## 📌 Funcionalidades

- [x] **Cardápio Interativo:** Visualização e seleção dos cookies.
- [x] **Carrinho de Compras:** Adição, remoção e atualização de quantidades.
- [x] **Campo de Endereço:** Entrada e validação do endereço do cliente.
- [x] **Envio via WhatsApp:** Formatação e envio automático do pedido diretamente para o WhatsApp do restaurante.

---

## 📂 Estrutura do Projeto

```text
.
├── .vscode/
├── assets/
├── styles/
│   ├── output.css
│   └── style.css
├── .gitignore
├── index.html
├── package-lock.json
├── package.json
├── script.js
└── tailwind.config.js