
        // Array com todas as questões
        const ALL_QUESTIONS = [
            {
                q: "Qual é a fórmula da área de um Quadrado com lado 'l'?",
                context: "Conceito básico de figuras planas.",
                options: ["A = 2 * l", "A = l²", "A = 4 * l", "A = l / 2"],
                answerIndex: 1, // A = l²
                difficulty: 1
            },
            {
                q: "A área de um Retângulo com 5m de base e 3m de altura é:",
                context: "Cálculo mental rápido (Área = base x altura).",
                options: ["15 m²", "16 m", "8 m²", "25 m²"],
                answerIndex: 0, // 15 m²
                difficulty: 1
            },
            {
                q: "Qual o valor da área de um Triângulo com 10 cm de base e 6 cm de altura?",
                context: "Cuidado com a fórmula do triângulo (dividir por 2).",
                options: ["60 cm²", "30 cm²", "16 cm²", "20 cm²"],
                answerIndex: 1, // 30 cm²
                difficulty: 2
            },
            {
                q: "Se a área de um Quadrado é 81 cm², qual é a medida do seu lado?",
                context: "Cálculo mental da raiz quadrada.",
                options: ["9 cm", "8 cm", "40.5 cm", "18 cm"],
                answerIndex: 0, // 9 cm
                difficulty: 2
            },
            {
                q: "Para calcular a Área de um Círculo, usamos a fórmula A = π * r². O que 'r' representa?",
                context: "Identificação de termos em fórmulas circulares.",
                options: ["Diâmetro", "Perímetro", "Raio", "Circunferência"],
                answerIndex: 2, // Raio
                difficulty: 1
            },
            {
                q: "A área de um Losango com diagonais medindo 8 cm e 6 cm é:",
                context: "Fórmula do Losango (D*d/2).",
                options: ["48 cm²", "24 cm²", "14 cm²", "12 cm²"],
                answerIndex: 1, // 24 cm²
                difficulty: 3
            },
            {
                q: "Em um Trapézio, quais são os dois elementos principais necessários para o cálculo da área?",
                context: "Identificação conceitual dos termos da fórmula.",
                options: ["Diagonais e Raio", "Apenas a Base Menor", "Bases (Maior e Menor) e Altura", "Apenas a Altura"],
                answerIndex: 2,
                difficulty: 2
            },
            {
                q: "O perímetro de um quadrado mede 28 metros. Qual é a sua área?",
                context: "Cálculo de duas etapas (Perímetro -> Lado -> Área).",
                options: ["7 m²", "14 m²", "49 m²", "56 m²"],
                answerIndex: 2, // Lado=7, Área=49
                difficulty: 3
            },
            {
                q: "A área de um Retângulo é 36 m². Se o comprimento é 9m, qual é a largura?",
                context: "Cálculo de variável desconhecida (Divisão simples).",
                options: ["4 m", "6 m", "3 m", "12 m"],
                answerIndex: 0, // 4m (36/9)
                difficulty: 2
            },
            {
                q: "Usando π ≈ 3,14, a área de um círculo com raio (r) = 10 m é aproximadamente:",
                context: "Cálculo com número grande e pi.",
                options: ["31.4 m²", "100 m²", "314 m²", "31.40 m²"],
                answerIndex: 2, // 314 m²
                difficulty: 3
            },
            {
                q: "Qual a área de um Paralelogramo com 10 cm de base e 4 cm de altura?",
                context: "Fórmula do Paralelogramo (Base x Altura).",
                options: ["40 cm²", "20 cm²", "14 cm²", "10 cm²"],
                answerIndex: 0, // 40 cm²
                difficulty: 1
            },
            {
                q: "Se a base de um Triângulo dobrar, mas a altura se mantiver, o que acontece com a área?",
                context: "Análise de proporção em fórmulas.",
                options: ["A área dobra", "A área quadruplica", "A área é dividida por 2", "A área não muda"],
                answerIndex: 0, // A área dobra
                difficulty: 4
            },
            {
                q: "A unidade de medida de área mais utilizada é o:",
                context: "Conceito de unidade de medida.",
                options: ["Metro (m)", "Centímetro (cm)", "Metro Quadrado (m²)", "Metro Cúbico (m³)"],
                answerIndex: 2, // Metro Quadrado (m²)
                difficulty: 1
            },
            {
                q: "Qual a área de um quadrado cujo lado mede 1,5 metros?",
                context: "Cálculo com decimal simples.",
                options: ["2.25 m²", "3.0 m²", "4.5 m²", "6.0 m²"],
                answerIndex: 0, // 2.25 m²
                difficulty: 2
            },
            {
                q: "Se um círculo tem Diâmetro D = 10m, qual valor deve ser usado para o Raio (r) no cálculo da área?",
                context: "Relação entre Diâmetro e Raio.",
                options: ["10 m", "20 m", "5 m", "2.5 m"],
                answerIndex: 2, // 5m
                difficulty: 1
            },
            {
                q: "A área de um retângulo é 50 cm². Se a largura é 5 cm, qual é o perímetro?",
                context: "Cálculo de múltiplas etapas (Largura -> Comprimento -> Perímetro).",
                options: ["50 cm", "20 cm", "30 cm", "34 cm"],
                answerIndex: 2, // Comprimento=10. Perímetro=2(10+5)=30
                difficulty: 4
            },
            {
                q: "Um Triângulo tem base e altura iguais a 8 cm. Sua área é:",
                context: "Cálculo do triângulo.",
                options: ["64 cm²", "32 cm²", "16 cm²", "48 cm²"],
                answerIndex: 1, // 32 cm²
                difficulty: 2
            },
            {
                q: "Qual a área de um Trapézio com Base Maior (B) = 10, Base Menor (b) = 4, e Altura (h) = 5?",
                context: "Fórmula do Trapézio.",
                options: ["35", "50", "70", "28"],
                answerIndex: 0, // A = (10+4)*5 / 2 = 35
                difficulty: 3
            },
            {
                q: "Para o cálculo de quantos metros de cerca são necessários, você precisa calcular a:",
                context: "Diferenciação conceitual de Área e Perímetro.",
                options: ["Área", "Diagonal", "Perímetro", "Altura"],
                answerIndex: 2, // Perímetro
                difficulty: 1
            },
            {
                q: "A área de um quadrado mede 100 cm². Qual é o perímetro deste quadrado?",
                context: "Cálculo de múltiplas etapas (Área -> Lado -> Perímetro).",
                options: ["10 cm", "40 cm", "50 cm", "25 cm"],
                answerIndex: 1, // Lado=10, Perímetro=40
                difficulty: 3
            }
        ];

        let availableQuestions = [];
        let currentQuestion = {};
        let questionIndex = 0;
        let score = 0;
        let skipped = 0;
        let notebookUsed = 0;
        let isGodMode = false;
        let isGameActive = true;

        const scoreElement = document.getElementById('current-score');
        const qNumElement = document.getElementById('current-q');
        const questionTextElement = document.getElementById('question-text');
        const contextTextElement = document.getElementById('context-text');
        const optionsContainer = document.getElementById('options-container');
        const quizContainer = document.getElementById('quiz-container');
        const resultScreen = document.getElementById('result-screen');
        const finalMessageElement = document.getElementById('final-message');
        const finalScoreElement = document.getElementById('final-score');

        const btnPular = document.getElementById('btn-pular');
        const btnCaderno = document.getElementById('btn-caderno');
        const btnDesistir = document.getElementById('btn-desistir');
        const btnGodMode = document.getElementById('btn-god-mode');


        // --- FUNÇÕES DE CONTROLE DE JOGO ---

        function shuffleArray(array) {
            for (let i = array.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [array[i], array[j]] = [array[j], array[i]];
            }
            return array;
        }

        function startGame() {
            // Reinicia o estado
            availableQuestions = shuffleArray([...ALL_QUESTIONS]).slice(0, 20); // Pega 20 questões aleatórias
            questionIndex = 0;
            score = 0;
            skipped = 0;
            notebookUsed = 0;
            isGameActive = true;
            isGodMode = false;

            // Restaura o visual
            quizContainer.style.display = 'block';
            resultScreen.style.display = 'none';
            btnPular.disabled = false;
            btnCaderno.disabled = false;
            btnGodMode.textContent = "GOD MODE (PROFESSOR)";
            
            updateScoreDisplay();
            loadNextQuestion();
        }

        function updateScoreDisplay() {
            scoreElement.textContent = score;
            qNumElement.textContent = questionIndex + 1;
        }

        function loadNextQuestion() {
            if (questionIndex >= 20) {
                endGame(true);
                return;
            }
            
            currentQuestion = availableQuestions[questionIndex];
            questionIndex++;

            updateScoreDisplay();
            
            questionTextElement.textContent = `Q${questionIndex}: ${currentQuestion.q}`;
            contextTextElement.textContent = currentQuestion.context;

            optionsContainer.innerHTML = '';
            currentQuestion.options.forEach((option, index) => {
                const button = document.createElement('button');
                button.className = 'option-button';
                button.textContent = option;
                button.onclick = () => checkAnswer(index);
                optionsContainer.appendChild(button);
            });
        }
        
        function checkAnswer(selectedIndex) {
            if (!isGameActive) return;

            const buttons = document.querySelectorAll('.option-button');
            const correctAnswerIndex = currentQuestion.answerIndex;

            if (selectedIndex === correctAnswerIndex) {
                // Resposta Correta
                score += 10;
                buttons[selectedIndex].classList.add('correct');
            } else {
                // Resposta Incorreta
                buttons[selectedIndex].classList.add('incorrect');
                buttons[correctAnswerIndex].classList.add('correct'); // Mostra a correta
                score -= 5; // Punição simples
            }

            // Desativa todos os botões após a escolha
            buttons.forEach(btn => btn.disabled = true);
            
            // Pausa antes de carregar a próxima questão
            setTimeout(loadNextQuestion, 1500); 
        }

        function endGame(isFinished) {
            isGameActive = false;
            quizContainer.style.display = 'none';
            resultScreen.style.display = 'block';
            
            if (isFinished) {
                finalMessageElement.textContent = "🎉 Parabéns! Quiz Concluído! 🎉";
            } else {
                finalMessageElement.textContent = "😔 Que pena! Você Desistiu. 😔";
            }
            
            finalScoreElement.innerHTML = `
                Sua Pontuação Final: <strong>${score}</strong><br>
                Questões Puladas: ${skipped} | Cadernos Consultados: ${notebookUsed}
            `;
        }

        // --- FUNCIONALIDADES EXTRAS ---

        btnPular.onclick = () => {
            if (!isGameActive || skipped >= 1) return;
            if (confirm("Você tem certeza que deseja pular esta questão? (-10 pontos)")) {
                skipped++;
                score -= 10;
                btnPular.disabled = true;
                loadNextQuestion();
            }
        };

        btnCaderno.onclick = () => {
             if (!isGameActive || notebookUsed >= 1) return;
            if (confirm("Você tem certeza que quer consultar o caderno? (Punição: -20 pontos)")) {
                notebookUsed++;
                score -= 20;
                btnCaderno.disabled = true;
                alert("Tempo de consulta: 30 segundos! Pense bem na sua resposta agora.");
            }
        };

        btnDesistir.onclick = () => {
            if (confirm("Você tem certeza que deseja desistir do jogo agora?")) {
                endGame(false);
            }
        };
        
        btnGodMode.onclick = () => {
            isGodMode = !isGodMode;
            btnGodMode.textContent = isGodMode ? "GOD MODE: ATIVADO ✅" : "GOD MODE (PROFESSOR)";
            btnGodMode.style.backgroundColor = isGodMode ? 'var(--cor-secundaria)' : '#9b59b6';
            
            if(isGodMode){
                 alert("GOD MODE ATIVADO: A resposta correta será marcada em VERDE! (Apenas para conferência)");
            } else {
                 alert("GOD MODE DESATIVADO.");
            }
        };

        // Função para God Mode (Professor) que revela a resposta correta
        setInterval(() => {
            if(isGodMode && isGameActive) {
                const buttons = document.querySelectorAll('.option-button');
                const correctIndex = currentQuestion.answerIndex;
                buttons.forEach((btn, index) => {
                    if (index === correctIndex) {
                        btn.style.border = '3px solid yellow'; // Destaque extra
                    } else {
                        btn.style.border = '1px solid transparent';
                    }
                });
            }
        }, 500);


        // Inicia o jogo automaticamente ao carregar
        window.onload = startGame;
