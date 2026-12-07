// Preencha estes dados uma única vez. Nada aqui é secreto: a segurança está nas regras do Firestore.
export default {
  nomeApp: 'Diário de Carga',
  profissional: 'Matheus Gazola',          // nome que aparece para o aluno
  contato: 'WhatsApp (51) 99845-3976',       // para pedidos de acesso, correção ou exclusão de dados
  whatsapp: '5551998453976',                            // seu WhatsApp com DDI e DDD, ex.: 5511999999999 (botão "Avisar" para o aluno)
  retencaoMeses: 12,                       // por quanto tempo guardar os dados depois do fim do plano
  adminEmail: 'matheusgazola@hotmail.com',// você entra com este e-mail e senha (confirme o e-mail no 1º acesso)
  firebase: {
    // Cole aqui o objeto firebaseConfig do console do Firebase (Configurações do projeto > Seus apps > Web)
    apiKey: 'AIzaSyCqiMmoQI9HIiMtcUpElZrlUvExvzEQ1og',
    authDomain: 'diario-de-carga-88bd1.firebaseapp.com',
    projectId: 'diario-de-carga-88bd1',
    storageBucket: 'diario-de-carga-88bd1.firebasestorage.app',
    messagingSenderId: '430995709347',
    appId: '1:430995709347:web:244dd0f86d40cc04654e16'
  }
};
