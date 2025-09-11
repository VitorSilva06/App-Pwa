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
const messaging = getMessaging(app);

function solicitarPermissao() {
    Notification.requestPermission().then((permissao) => {
        if (permissao === 'granted') {
            console.log('Permissão aceita!');

            getToken(messaging, {
                vapidKey: 'BFpGDtoQRxeOpoc2pfeVw72HUE2Kyypu_dst4lXR6ulInF_QG5sWSo98XFMY5mTNzQgpMQIHeRY6KqqA7jBS4GQ'
            }).then((cToken) => {
                if (cToken) {
                    console.log('Token do dispositivo OK!', cToken);
                } else {
                    console.log('Token do dispositivo não recebido!');
                }
            }).catch((erro) => {
                console.error('Ocorreu um erro no Token.', erro);
            });
        } else {
            console.log('Permissão negada!');
        }
    });
}

const btn_permissao = document.getElementById('btn-permissao');
btn_permissao.addEventListener('click', solicitarPermissao());
