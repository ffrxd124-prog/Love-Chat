import { initializeApp } 
from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";

import { 
  getDatabase,
  ref,
  push,
  onValue
} 
from "https://www.gstatic.com/firebasejs/12.0.0/firebase-database.js";


// Firebase Configuration
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "love-chat-205cb.firebaseapp.com",
  databaseURL: "https://love-chat-205cb-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "love-chat-205cb",
  storageBucket: "love-chat-205cb.firebasestorage.app",
  messagingSenderId: "882103038078",
  appId: "1:882103038078:web:3e2e1c9d242b374062a82f"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);


// Ask username only once
let username = localStorage.getItem("username");

if (!username) {
    username = prompt("Enter your name");
    localStorage.setItem("username", username);
}


// Send Message
window.sendMessage = function(){

    const messageBox = document.getElementById("message");
    const message = messageBox.value.trim();

    if(message === "") return;

    push(ref(db, "messages"), {
        sender: username,
        text: message,
        time: Date.now()
    });

    messageBox.value = "";
};


// Receive Messages
const chat = document.getElementById("chat");

onValue(ref(db, "messages"), (snapshot)=>{

    chat.innerHTML = "";

    const messages = [];

    snapshot.forEach((child)=>{
        messages.push(child.val());
    });

    messages.sort((a,b)=>a.time-b.time);

    messages.forEach((data)=>{

        const side = data.sender === username ? "right" : "left";

        chat.innerHTML += `
        <div class="msg ${side}">
            <div class="bubble">
                <small>${data.sender}</small><br>
                ${data.text}
            </div>
        </div>
        `;

    });

    chat.scrollTop = chat.scrollHeight;

});