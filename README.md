# QueroUm Gold Delivery 🍔🍕

O melhor delivery da cidade, focado em qualidade e rapidez para você aproveitar cada momento.

## 🚀 Funcionalidades

- **Autenticação Multi-Provedor**: Login via Google e GitHub através do Firebase.
- **Cardápio em Tempo Real**: Sincronização instantânea com o Firestore.
- **Carrinho de Compras**: Experiência fluida de seleção de produtos.
- **Painel Administrativo**: Gerenciamento completo de produtos e pedidos.
- **Histórico de Pedidos**: Acompanhamento de status em tempo real.
- **Design Responsivo**: Otimizado para desktop e dispositivos móveis.

## 🛠️ Tecnologias Utilizadas

- **Frontend**: React 19, TypeScript, Vite.
- **Estilização**: Tailwind CSS 4.
- **Animações**: Framer Motion.
- **Backend**: Firebase (Auth & Firestore).
- **Ícones**: Lucide React.

## 📦 Como Rodar o Projeto Localmente

1. **Clone o repositório**:
   ```bash
   git clone https://github.com/seu-usuario/queroum-gold-delivery.git
   cd queroum-gold-delivery
   ```

2. **Instale as dependências**:
   ```bash
   npm install
   ```

3. **Configure o Firebase**:
   - Crie um projeto no [Console do Firebase](https://console.firebase.google.com/).
   - Ative o **Firestore** e o **Authentication** (Google e GitHub).
   - Crie um arquivo `firebase-applet-config.json` na raiz com suas credenciais:
     ```json
     {
       "apiKey": "SUA_API_KEY",
       "authDomain": "SEU_AUTH_DOMAIN",
       "projectId": "SEU_PROJECT_ID",
       "appId": "SEU_APP_ID",
       "firestoreDatabaseId": "(default)"
     }
     ```

4. **Inicie o servidor de desenvolvimento**:
   ```bash
   npm run dev
   ```

## 🔐 Segurança

O projeto utiliza **Firestore Security Rules** para garantir que:
- Apenas administradores possam editar o cardápio.
- Usuários possam ler e escrever apenas seus próprios pedidos.
- PII (Informações Pessoais) sejam protegidas.

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.
