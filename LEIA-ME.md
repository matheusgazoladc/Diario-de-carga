# Diário de Carga: como colocar no ar

São três etapas. A primeira é sua (uns 15 minutos). As outras eu faço com você.

## 1. Criar o Firebase (você)

1. Abra https://console.firebase.google.com e entre com sua conta Google.
2. Clique em **Criar projeto**, dê o nome `diario-de-carga` e pode desligar o Google Analytics.
3. **Authentication**: no menu lateral, vá em Criação > Authentication > Começar. Ative **E-mail/senha** e também **Google**.
4. **Firestore**: vá em Criação > Firestore Database > Criar banco de dados. Escolha o local **southamerica-east1 (São Paulo)** e o **modo de produção**.
5. **App da Web**: vá na engrenagem > Configurações do projeto > Seus apps e clique no ícone `</>`. Dê um apelido e **não** marque Hosting por enquanto. O console mostra um bloco `firebaseConfig = { apiKey: ..., ... }`.
6. Me mande no chat:
   - o bloco `firebaseConfig` (ele não é secreto);
   - o e-mail com que **você** vai entrar no painel (crie a conta no app com ele e confirme pelo link enviado);
   - seu WhatsApp com DDI e DDD (ex.: 5511999999999);
   - o contato para pedidos de dados (LGPD);
   - por quantos meses guardar os dados depois do fim do plano.

O plano gratuito (Spark) basta para dezenas de alunos. Não precisa cadastrar cartão.

## 2. Configurar e publicar (eu, com você)

Eu preencho o `config.js` e as regras de segurança (`firestore.rules`) com seus dados. Para publicar no Firebase Hosting, o caminho mais simples é eu rodar a publicação no seu computador, com a sua autorização. Para isso o computador precisa ter o Node.js instalado (https://nodejs.org). O endereço final fica parecido com `https://diario-de-carga.web.app`.

## 3. Usar

- **Seus alunos**: mande o link. O aluno cria a conta, aceita o termo de consentimento e fica aguardando. Ele pode tocar em **Avisar pelo WhatsApp** para te mandar uma mensagem pronta.
- **Você**: entre no mesmo link com seu e-mail e senha (no primeiro acesso, confirme o e-mail pelo link). Os pedidos novos aparecem no topo do painel, em **Pedidos pendentes**, com um contador (que também aparece na aba do navegador). Escolha Aprovar 1, 3 ou 6 meses, ou Recusar.
- Quando o acesso vence, o aluno é bloqueado automaticamente, e isso é garantido pelas regras do banco, não só pela tela. Os dados continuam guardados para você.
- **Instalar no celular**: no iPhone, abra no Safari e use Compartilhar > Adicionar à Tela de Início. No Android, abra no Chrome e use Instalar app.

## Segurança e LGPD

- Cada aluno lê e grava só os próprios dados. Ele não consegue se aprovar nem aumentar o próprio prazo. Testei essas regras no emulador do Firebase.
- Só o seu e-mail (depois de confirmado) vê o painel e os dados de todos.
- O termo de consentimento é um **modelo**: revise o texto com um advogado. Ele fica no `index.html`, na função `termo`.
- O botão **Apagar todos os dados deste aluno**, no painel, atende pedidos de exclusão.

## Arquivos

| Arquivo | Para que serve |
|---|---|
| index.html | o app inteiro (aluno e painel) |
| config.js | seus dados e a configuração do Firebase |
| firestore.rules | regras de segurança do banco |
| firebase.json | configuração da publicação |
| manifest.webmanifest, sw.js, icon-*.png | permitem instalar o app no celular |
