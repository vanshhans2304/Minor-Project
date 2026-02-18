// AI Voice Assistant using Web Speech API

document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('btn');
    const content = document.getElementById('content');
    const output = document.getElementById('output');

    function elementExists(el, name) {
        if (!el) {
            console.error(`Element with id '${name}' not found.`);
            return false;
        }
        return true;
    }

    if (elementExists(btn, 'btn') && elementExists(content, 'content') && elementExists(output, 'output')) {
        let recognition;
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            recognition = new SpeechRecognition();
            recognition.continuous = false;
            recognition.interimResults = false;
            recognition.lang = 'en-IN';

            btn.onclick = () => {
                content.textContent = 'Listening...';
                recognition.start();
                // Show voice.gif animation
                const voiceGif = document.getElementById('voice');
                if (voiceGif) {
                    voiceGif.style.display = 'block';
                    btn.style.display = 'none';
                    setTimeout(() => {
                        voiceGif.style.display = 'none';
                        btn.style.display = 'inline-block';
                    }, 3000); // Show for 3 seconds
                }
            };

            wishme();

            recognition.onresult = (event) => {
                const transcript = event.results[event.results.length - 1][0].transcript;
                output.textContent = `You said: ${transcript}`;
                content.textContent = 'Processing...';
                aiResponse(transcript);
            };

            recognition.onerror = (event) => {
                content.textContent = 'Error occurred. Try again.';
                console.error('Speech recognition error:', event.error);
            };
        } else {
            content.textContent = 'Voice recognition not supported.';
            console.error('Speech recognition not supported in this browser.');
        }

        function aiResponse(text) {
            let response = '';
            const lowerText = text.toLowerCase();
            if (lowerText.includes('hello')) {
                response = 'Hello Sir! How can I assist you today?';
            } else if (lowerText.includes('time')) {
                response = `The current time is ${new Date().toLocaleTimeString()}`;
            } else if (lowerText.includes('date')) {
                response = `Today is ${new Date().toLocaleDateString()}`;
            } else if (lowerText.includes('who')) {
                response = `I am Nova 3.0, your AI assistant. Created by Vishal Banthotra and Sumeer sir.`;
            } else if (lowerText.includes('open youtube')) {
                response = `Opening YouTube for you.`;
                window.open('https://www.youtube.com', '_blank');
            } else if (lowerText.includes('open google')) {
                response = `Opening Google for you.`;
                window.open('https://www.google.com', '_blank');
            } else if (lowerText.includes('open calculator')) {
                response = `Sorry, I can't open Calculator from the browser.`;
            } else if (lowerText.includes('open notepad')) {
                response = `Sorry, I can't open Notepad from the browser.`;
            } else {
                response = "I'm here to help! Ask me anything.";
            }
            speak(response);
            output.textContent += `\nAssistant: ${response}`;
            content.textContent = 'Click Here To Talk To Me';
        }

        function speak(text) {
            if ('speechSynthesis' in window) {
                const utter = new SpeechSynthesisUtterance(text);
                utter.lang = 'en-US';
                window.speechSynthesis.speak(utter);
            }
        }

        function wishme() {
            let hour = new Date().getHours();
            let greeting = '';
            if (hour < 12) {
                greeting = 'Good morning sir!';
            } else if (hour < 18) {
                greeting = 'Good afternoon sir!';
            } else {
                greeting = 'Good evening sir!';
            }
            greeting += ' I am Nova 3.0, your AI assistant. How can I help you today?';
            output.textContent = greeting;
            output.style.display = 'block';
            speak(greeting);
            setTimeout(() => {
                output.style.display = 'none';
            }, 8000);
        }
    }
});
