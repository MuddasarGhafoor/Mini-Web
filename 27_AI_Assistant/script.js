let btn =  document.querySelector("#btn");
let content =  document.querySelector("#content");
let voice = document.querySelector("#voice");

function speak(text) {
    let text_speak = new SpeechSynthesisUtterance(text);
    text_speak.rate = 1;
    text_speak.pitch = 1;
    text_speak.volume = 1;
    text_speak.lang = "en";
    window.speechSynthesis.speak(text_speak);
}

function wishMe() {
    let day = new Date();
    let time = day.getHours();

    if (time >= 0 && time < 12) {
        speak("Good Morning Sir");
    }
    else if(time >= 12 && time < 17) {
        speak("Good Afternoon Sir");
    }
    else {
        speak("Good Evening Sir");
    }
}
window.addEventListener('load', ()=> {
    wishMe();
})

let speechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = new speechRec();

recognition.onresult = (event) => {
    let currentIndex = event.resultIndex;
    let transcript = event.results[currentIndex][0].transcript;

    content.innerText = transcript;

    takeCommand(transcript.toLowerCase());
}

btn.addEventListener("click", () => {
    recognition.start();
    btn.style.display = "none";
    voice.style.display = "block";
})

function takeCommand(message){
    btn.style.display = "flex";
    voice.style.display = "none";

    if (message.includes("hello") || message.includes("hey")) {
        speak("hello sir, how can i help you??")
    }
    else if (message.includes("who are you")) {
        speak("I am a virtual assitant, designed by Meer Hamza")
    }
    else if (message.includes("name")) {
        speak("My name is Vision, I'm a virtual assistant");
    }
    else if (message.includes("open youtube")) {
        speak("Opening YouTube");
        window.open("https://www.youtube.com", "_blank");
    }
    else if (message.includes("open facebook")) {
        speak("Opening FaceBook");
        window.open("https://www.facebook.com", "_blank");
    }
    else if (message.includes("open google")) {
        speak("Opening Google");
        window.open("https://www.google.com", "_blank");
    }
    else if (message.includes("open instagram")) {
        speak("Opening Instagram");
        window.open("https://www.instagram.com", "_blank");
    }
    else if (message.includes("open calculator")){
        speak("Opening Calculator");
        window.open("calculator://");
    }
    else if (message.includes("open whatsapp")) {
        speak("Opening WhatsApp");
        window.open("whatsapp://");
    }
    else if (message.includes("open file browser")) {
        speak("Opening File Browser");
        window.open("\\.");
    }
    else if (message.includes("time")){
        speak(new Date().toLocaleTimeString(undefined, { hour: "numeric", minute: "numeric" }));
    }
    else if (message.includes("date")) {
        speak(new Date().toLocaleDateString(undefined, {day: "numeric", month: "long", year: "numeric"}));
    }
    else {
        speak("This is what I found for " + message.replace("vision",""));
        window.open(`https://www.google.com/search?q=${message.replace("vision","")}`, "_blank");
    }
}