import { initializeApp } from "https://www.gstatic.com/firebasejs/12.2.1/firebase-app.js";
import { getMessaging } from "https://www.gstatic.com/firebasejs/12.2.1/firebase-messaging.js";

const firebaseConfig = {
    apiKey: "AIzaSyBIBEX3-sNZUYKAk-dATDULlaZv62CoZt4",
    authDomain: "pwa-notific.firebaseapp.com",
    projectId: "pwa-notific",
    storageBucket: "pwa-notific.firebasestorage.app",
    messagingSenderId: "427806017946",
    appId: "1:427806017946:web:d30f6bb5f84bbb59971223",
    measurementId: "G-NRM3QBX62K"
};

const app = initializeApp(firebaseConfig);
const messaging = firebaseConfig.messaging();

messaging.onBackMessage((ms)=>{
    console.log('[firebase-messaging-sw.js] Menssagem recebida', ms);
    const notificacaoTitulo = ms.notification.title;
    const notificacaoOpcao = {
        body: ms.notification.body,
        icons: '/icon.png'
    };

    self.registration.showNotification(notificacaoTitulo, notificacaoOpcao);
});