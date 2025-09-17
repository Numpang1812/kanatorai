// Game state
        let currentChar = "";
        let currentAnswer = "";
        let currentAnswerAlt = "";
        let currentAnswerAlt2 = "";
        let score = 0;
        let timeLeft = 60;
        let gameActive = false;
        let streak = 0;
        let bestStreak = 0;
        let charType = "hiragana";
        let timer = null;
        let usedChars = []; // Track recently used characters to avoid repetition
        
        // DOM Elements
        const settingsEl = document.getElementById('settings');
        const gameContainerEl = document.getElementById('game-container');
        const gameOverEl = document.getElementById('game-over');
        const characterEl = document.getElementById('character');
        const answerInputEl = document.getElementById('answer-input');
        const scoreEl = document.getElementById('score');
        const timeLeftEl = document.getElementById('time-left');
        const streakEl = document.getElementById('streak');
        const bestStreakEl = document.getElementById('best-streak');
        const resultEl = document.getElementById('result');
        const finalScoreEl = document.getElementById('final-score');
        const finalBestStreakEl = document.getElementById('final-best-streak');
        const finalCharTypeEl = document.getElementById('final-char-type');
        const descriptionEl = document.getElementById('description');
        
        // Character databases
        const hiraganaChars = [
            { char: "あ", romaji: "a" },
            { char: "い", romaji: "i" },
            { char: "う", romaji: "u" },
            { char: "え", romaji: "e" },
            { char: "お", romaji: "o" },
            { char: "か", romaji: "ka" },
            { char: "き", romaji: "ki" },
            { char: "く", romaji: "ku" },
            { char: "け", romaji: "ke" },
            { char: "こ", romaji: "ko" },
            { char: "さ", romaji: "sa" },
            { char: "し", romaji: "shi", romaji_alt: "si" },
            { char: "す", romaji: "su" },
            { char: "せ", romaji: "se" },
            { char: "そ", romaji: "so" },
            { char: "た", romaji: "ta" },
            { char: "ち", romaji: "chi", romaji_alt: "ti" },
            { char: "つ", romaji: "tsu", romaji_alt: "tu" },
            { char: "て", romaji: "te" },
            { char: "と", romaji: "to" },
            { char: "な", romaji: "na" },
            { char: "に", romaji: "ni" },
            { char: "ぬ", romaji: "nu" },
            { char: "ね", romaji: "ne" },
            { char: "の", romaji: "no" },
            { char: "は", romaji: "ha" },
            { char: "ひ", romaji: "hi" },
            { char: "ふ", romaji: "fu" },
            { char: "へ", romaji: "he" },
            { char: "ほ", romaji: "ho" },
            { char: "ま", romaji: "ma" },
            { char: "み", romaji: "mi" },
            { char: "む", romaji: "mu" },
            { char: "め", romaji: "me" },
            { char: "も", romaji: "mo" },
            { char: "や", romaji: "ya" },
            { char: "ゆ", romaji: "yu" },
            { char: "よ", romaji: "yo" },
            { char: "ら", romaji: "ra" },
            { char: "り", romaji: "ri" },
            { char: "る", romaji: "ru" },
            { char: "れ", romaji: "re" },
            { char: "ろ", romaji: "ro" },
            { char: "わ", romaji: "wa" },
            { char: "を", romaji: "wo" },
            { char: "ん", romaji: "n" },
            { char: "が", romaji: "ga" },
            { char: "ぎ", romaji: "gi" },
            { char: "ぐ", romaji: "gu" },
            { char: "げ", romaji: "ge" },
            { char: "ご", romaji: "go" },
            { char: "ざ", romaji: "za" },
            { char: "じ", romaji: "ji", romaji_alt: "zi", romaji_alt2: "j" },
            { char: "ず", romaji: "zu" },
            { char: "ぜ", romaji: "ze" },
            { char: "ぞ", romaji: "zo" },
            { char: "だ", romaji: "da" },
            { char: "ぢ", romaji: "ji", romaji_alt: "di" },
            { char: "づ", romaji: "zu", romaji_alt: "du" },
            { char: "で", romaji: "de" },
            { char: "ど", romaji: "do" },
            { char: "ば", romaji: "ba" },
            { char: "び", romaji: "bi" },
            { char: "ぶ", romaji: "bu" },
            { char: "べ", romaji: "be" },   
            { char: "ぼ", romaji: "bo" },
            { char: "ぱ", romaji: "pa" },
            { char: "ぴ", romaji: "pi" },
            { char: "ぷ", romaji: "pu" },
            { char: "ぺ", romaji: "pe" },
            { char: "ぽ", romaji: "po" },
            { char: "しゃ", romaji: "sha", romaji_alt: "sya" },
            { char: "しゅ", romaji: "shu", romaji_alt: "syu" },
            { char: "しょ", romaji: "sho", romaji_alt: "syo" },
            { char: "ちゃ", romaji: "cha" , romaji_alt: "tya" },
            { char: "ちゅ", romaji: "chu" , romaji_alt: "tyu" },
            { char: "ちょ", romaji: "cho" , romaji_alt: "tyo" },
            { char: "にゃ", romaji: "nya" },
            { char: "にゅ", romaji: "nyu" },
            { char: "にょ", romaji: "nyo" },
            { char: "ひゃ", romaji: "hya" },
            { char: "ひゅ", romaji: "hyu" },
            { char: "ひょ", romaji: "hyo" },
            { char: "みゃ", romaji: "mya" },
            { char: "みゅ", romaji: "myu" },
            { char: "みょ", romaji: "myo" },
            { char: "りゃ", romaji: "rya" },
            { char: "りゅ", romaji: "ryu" },
            { char: "りょ", romaji: "ryo" },
            { char: "ぎゃ", romaji: "gya" },
            { char: "ぎゅ", romaji: "gyu" },
            { char: "ぎょ", romaji: "gyo" },
            { char: "じゃ", romaji: "ja", romaji_alt: "zya", romaji_alt2: "jya" },
            { char: "じゅ", romaji: "ju", romaji_alt: "zyu", romaji_alt2: "jyu" },
            { char: "じょ", romaji: "jo", romaji_alt: "zyo", romaji_alt2: "jyo" },
            { char: "びゃ", romaji: "bya" },
            { char: "びゅ", romaji: "byu" },
            { char: "びょ", romaji: "byo" },
            { char: "ぴゃ", romaji: "pya" },
            { char: "ぴゅ", romaji: "pyu" },
            { char: "ぴょ", romaji: "pyo" }
        ];
        
        const katakanaChars = [
            { char: "ア", romaji: "a" },
            { char: "イ", romaji: "i" },
            { char: "ウ", romaji: "u" },
            { char: "エ", romaji: "e" },
            { char: "オ", romaji: "o" },
            { char: "カ", romaji: "ka" },
            { char: "キ", romaji: "ki" },
            { char: "ク", romaji: "ku" },
            { char: "ケ", romaji: "ke" },
            { char: "コ", romaji: "ko" },
            { char: "サ", romaji: "sa" },
            { char: "シ", romaji: "shi", romaji_alt: "si" },
            { char: "ス", romaji: "su" },
            { char: "セ", romaji: "se" },
            { char: "ソ", romaji: "so" },
            { char: "タ", romaji: "ta" },
            { char: "チ", romaji: "chi", romaji_alt: "ti" },
            { char: "ツ", romaji: "tsu", romaji_alt: "tu" },
            { char: "テ", romaji: "te" },
            { char: "ト", romaji: "to" },
            { char: "ナ", romaji: "na" },
            { char: "ニ", romaji: "ni" },
            { char: "ヌ", romaji: "nu" },
            { char: "ネ", romaji: "ne" },
            { char: "ノ", romaji: "no" },
            { char: "ハ", romaji: "ha" },
            { char: "ヒ", romaji: "hi" },
            { char: "フ", romaji: "fu" },
            { char: "ヘ", romaji: "he" },
            { char: "ホ", romaji: "ho" },
            { char: "マ", romaji: "ma" },
            { char: "ミ", romaji: "mi" },
            { char: "ム", romaji: "mu" },
            { char: "メ", romaji: "me" },
            { char: "モ", romaji: "mo" },
            { char: "ヤ", romaji: "ya" },
            { char: "ユ", romaji: "yu" },
            { char: "ヨ", romaji: "yo" },
            { char: "ラ", romaji: "ra" },
            { char: "リ", romaji: "ri" },
            { char: "ル", romaji: "ru" },
            { char: "レ", romaji: "re" },
            { char: "ロ", romaji: "ro" },
            { char: "ワ", romaji: "wa" },
            { char: "ヲ", romaji: "wo" },
            { char: "ン", romaji: "n" },
            { char: "ガ", romaji: "ga" },
            { char: "ギ", romaji: "gi" },
            { char: "グ", romaji: "gu" },
            { char: "ゲ", romaji: "ge" },
            { char: "ゴ", romaji: "go" },
            { char: "ザ", romaji: "za" },
            { char: "ジ", romaji: "ji", romaji_alt: "zi", romaji_alt2: "j" },
            { char: "ズ", romaji: "zu" },
            { char: "ゼ", romaji: "ze" },
            { char: "ゾ", romaji: "zo" },
            { char: "ダ", romaji: "da" },
            { char: "ヂ", romaji: "ji", romaji_alt: "di" },
            { char: "ヅ", romaji: "zu", romaji_alt: "du" },
            { char: "デ", romaji: "de" },
            { char: "ド", romaji: "do" },
            { char: "バ", romaji: "ba" },
            { char: "ビ", romaji: "bi" },
            { char: "ブ", romaji: "bu" },
            { char: "ベ", romaji: "be" },
            { char: "ボ", romaji: "bo" },
            { char: "パ", romaji: "pa" },
            { char: "ピ", romaji: "pi" },
            { char: "プ", romaji: "pu" },
            { char: "ペ", romaji: "pe" },
            { char: "ポ", romaji: "po" },
            { char: "シャ", romaji: "sha", romaji_alt: "sya" },
            { char: "シュ", romaji: "shu", romaji_alt: "syu" },
            { char: "ショ", romaji: "sho", romaji_alt: "syo" },
            { char: "チャ", romaji: "cha" , romaji_alt: "tya" },
            { char: "チュ", romaji: "chu" , romaji_alt: "tyu" },
            { char: "チョ", romaji: "cho" , romaji_alt: "tyo" },
            { char: "ニャ", romaji: "nya" },
            { char: "ニュ", romaji: "nyu" },
            { char: "ニョ", romaji: "nyo" },
            { char: "ヒャ", romaji: "hya" },
            { char: "ヒュ", romaji: "hyu" },
            { char: "ヒョ", romaji: "hyo" },
            { char: "ミャ", romaji: "mya" },
            { char: "ミュ", romaji: "myu" },
            { char: "ミョ", romaji: "myo" },
            { char: "リャ", romaji: "rya" },
            { char: "リュ", romaji: "ryu" },
            { char: "リョ", romaji: "ryo" },
            { char: "ギャ", romaji: "gya" },
            { char: "ギュ", romaji: "gyu" },
            { char: "ギョ", romaji: "gyo" },
            { char: "ジャ", romaji: "ja", romaji_alt: "zya", romaji_alt2: "jya" },
            { char: "ジュ", romaji: "ju", romaji_alt: "zyu", romaji_alt2: "jyu" },
            { char: "ジョ", romaji: "jo", romaji_alt: "zyo", romaji_alt2: "jyo" },
            { char: "ビャ", romaji: "bya" },
            { char: "ビュ", romaji: "byu" },
            { char: "ビョ", romaji: "byo" },
            { char: "ピャ", romaji: "pya" },
            { char: "ピュ", romaji: "pyu" },
            { char: "ピョ", romaji: "pyo" }
        ];
        
        // Get available characters based on type
        function getAvailableChars() {
            if (charType === "hiragana") return hiraganaChars;
            if (charType === "katakana") return katakanaChars;
            return [...hiraganaChars, ...katakanaChars];
        }
        
        // Generate a new character (with reduced repetition)
        function generateNewChar() {
            const availableChars = getAvailableChars();
            
            // If we've used too many characters, reset the used list
            if (usedChars.length > availableChars.length * 0.7) {
                usedChars = [];
            }
            
            // Filter out recently used characters
            let availableOptions = availableChars.filter(char => !usedChars.includes(char.char));
            
            // If no options left (unlikely), use all characters
            if (availableOptions.length === 0) {
                availableOptions = availableChars;
                usedChars = []; // Reset used chars
            }
            
            // Select a random character
            const randomIndex = Math.floor(Math.random() * availableOptions.length);
            const selectedChar = availableOptions[randomIndex];
            
            // Add to used chars list
            usedChars.push(selectedChar.char);
            
            // Set current character and answers
            currentChar = selectedChar.char;
            currentAnswer = selectedChar.romaji;
            currentAnswerAlt = selectedChar.romaji_alt || "";
            currentAnswerAlt2 = selectedChar.romaji_alt2 || "";
            
            // Update display
            characterEl.textContent = currentChar;
            answerInputEl.value = "";
            resultEl.style.display = "none";
            answerInputEl.focus();
        }
        
        // Start the game
        function startGame() {
            score = 0;
            timeLeft = 60;
            streak = 0;
            gameActive = true;
            usedChars = []; // Reset used characters
            scoreEl.textContent = score;
            timeLeftEl.textContent = timeLeft;
            streakEl.textContent = streak;
            
            settingsEl.style.display = "none";
            gameContainerEl.style.display = "block";
            gameOverEl.style.display = "none";
            
            generateNewChar();
            
            // Start timer
            clearInterval(timer);
            timer = setInterval(() => {
                timeLeft--;
                timeLeftEl.textContent = timeLeft;
                
                if (timeLeft <= 10) {
                    timeLeftEl.classList.add("timer-warning");
                } else {
                    timeLeftEl.classList.remove("timer-warning");
                }
                
                if (timeLeft <= 0) {
                    endGame();
                }
            }, 1000);
        }
        
        // End the game
        function endGame() {
            gameActive = false;
            clearInterval(timer);
            
            gameContainerEl.style.display = "none";
            gameOverEl.style.display = "block";
            
            finalScoreEl.textContent = score;
            finalBestStreakEl.textContent = bestStreak;
            finalCharTypeEl.textContent = charType === "both" ? "Both" : 
                                        charType.charAt(0).toUpperCase() + charType.slice(1);
        }
        
        // Handle answer submission
        function handleSubmit(event) {
            event.preventDefault();
            if (!gameActive) return;
            
            const userInput = answerInputEl.value.toLowerCase().trim();
            
            // Check against all possible answers
            const isCorrect = userInput === currentAnswer.toLowerCase() || 
                             (currentAnswerAlt && userInput === currentAnswerAlt.toLowerCase()) ||
                             (currentAnswerAlt2 && userInput === currentAnswerAlt2.toLowerCase());
            
            if (isCorrect) {
                score++;
                streak++;
                if (streak > bestStreak) {
                    bestStreak = streak;
                    bestStreakEl.textContent = bestStreak;
                }
                
                // Create answer display string
                let answerDisplay = currentAnswer;
                if (currentAnswerAlt) {
                    answerDisplay += " or " + currentAnswerAlt;
                }
                if (currentAnswerAlt2) {
                    answerDisplay += " or " + currentAnswerAlt2;
                }
                
                resultEl.textContent = "Correct! 🎉";
                resultEl.className = "result correct";
                resultEl.style.display = "block";
                
                // Generate new character immediately (no delay)
                setTimeout(() => {
                    if (gameActive) {
                        generateNewChar();
                    }
                }, 500); // Small delay to show the "Correct!" message
            } else {
                streak = 0;
                
                // Create answer display string
                let answerDisplay = currentAnswer;
                if (currentAnswerAlt) {
                    answerDisplay += " or " + currentAnswerAlt;
                }
                if (currentAnswerAlt2) {
                    answerDisplay += " or " + currentAnswerAlt2;
                }
                
                resultEl.textContent = `Incorrect! The answer was "${answerDisplay}"`;
                resultEl.className = "result incorrect";
                resultEl.style.display = "block";
                
                // Generate new character immediately (no delay)
                setTimeout(() => {
                    if (gameActive) {
                        generateNewChar();
                    }
                }, 500); // Small delay to show the feedback message
            }
            
            scoreEl.textContent = score;
            streakEl.textContent = streak;
        }
        
        // Event Listeners
        document.getElementById('start-btn').addEventListener('click', startGame);
        
        document.getElementById('play-again-btn').addEventListener('click', () => {
            startGame();
        });
        
        document.getElementById('answer-form').addEventListener('submit', handleSubmit);
        
        // Character type buttons
        const charTypeButtons = document.querySelectorAll('.char-type-btn');
        charTypeButtons.forEach(button => {
            button.addEventListener('click', function() {
                charTypeButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');
                charType = this.getAttribute('data-type');
                
                // Update description
                if (charType === "hiragana") {
                    descriptionEl.textContent = "Practice your Hiragana reading skills!";
                } else if (charType === "katakana") {
                    descriptionEl.textContent = "Test your Katakana knowledge!";
                } else {
                    descriptionEl.textContent = "Challenge yourself with both Hiragana and Katakana!";
                }
            });
        });
        
        // Allow Enter key to submit
        answerInputEl.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' && gameActive) {
                handleSubmit(e);
            }
        });