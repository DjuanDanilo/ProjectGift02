/* =====================================================
   WEBSITE ROMÂNTICO GÓTICO PARA JADE - JAVASCRIPT
   Script Interativo com Sistema de Chuva de Imagens
   ===================================================== */

// =====================================================
//    🎨 SEÇÃO DESTACADA - SUAS IMAGENS AQUI! 🎨
// =====================================================
/*
   INSTRUÇÕES PARA TROCAR AS IMAGENS:
   
   1. Substitua as URLs abaixo pelas suas fotos de relacionamento
   2. Use fotos quadradas (1:1) para melhor resultado
   3. Tamanho recomendado: 200x200 pixels ou maior
   4. Formatos: JPG, PNG, WebP
   
   EXEMPLO DE COMO USAR:
   - Foto do primeiro encontro
   - Selfies de vocês dois
   - Lugares que visitaram juntos
   - Momentos especiais
   - Presentes trocados
   
   IMPORTANTE: Mantenha pelo menos 6-8 imagens para uma boa animação!
*/

const SUAS_IMAGENS_ROMANTICAS = [
    // 🌹 Fotos 🌹
    'https://i.postimg.cc/6qGr432w/IMG-20250917-WA0008.jpg',
    'https://i.postimg.cc/mkFY1Dc0/IMG-20250825-WA0006.jpg',
    'https://i.postimg.cc/yW4FmHcY/IMG-20251002-WA0020.jpg',
    'https://i.postimg.cc/5jdwBVvh/IMG-20251002-WA0017.jpg',
    'https://i.postimg.cc/xqDKv2MJ/IMG-20251002-WA0022.jpg',
    'https://i.postimg.cc/xjkh33Mv/IMG-20251002-WA0023.jpg',
    'https://i.postimg.cc/bYGW99k0/IMG-20251002-WA0024.jpg',
    'https://i.postimg.cc/6TJdrXnq/IMG-20251002-WA0021.jpg',
    'https://i.postimg.cc/RFY10f0N/IMG-20251002-WA0028.jpg',
    'https://i.postimg.cc/vBK7m9m1/IMG-20251002-WA0029.jpg',
    'https://i.postimg.cc/vBK7m9mf/IMG-20251002-WA0031.jpg',
    'https://i.postimg.cc/B6z5vDvT/IMG-20251002-WA0032.jpg',
    'https://i.postimg.cc/XJPKvFvG/IMG-20251002-WA0030.jpg',
    'https://i.postimg.cc/4yh6HdKP/IMG-20251002-WA0037.jpg',
    'https://i.postimg.cc/SRz6YsXv/IMG-20251002-WA0038.jpg',
    'https://i.postimg.cc/7hT3J6Cg/IMG-20251002-WA0034.jpg',
    'https://i.postimg.cc/qqCs6Rt2/IMG-20251002-WA0035.jpg',
];

// =====================================================
//    SÍMBOLOS ALTERNATIVOS (caso não use fotos)
// =====================================================
const SIMBOLOS_GOTICOS_ROMANTICOS = [
    '♥', '🌹', '✨', '♡', '💎', '👑', '🦋', '⭐', 
    '💍', '🏰', '⚜', '❦', '✠', '💜', '💝', '👸',
     '📿', '🕯', '🍷', '❤️', '🖤', '♣️'
];

// =====================================================
//    SISTEMA DE ANIMAÇÃO DE QUEDA MELHORADO
// =====================================================

class SistemaChuvaChuvaImagens {
    constructor() {
        this.container = document.getElementById('falling-container');
        this.usarImagens = true; // MUDE PARA false SE QUISER APENAS SÍMBOLOS
        this.itensAtivos = [];
        this.maxItens = 35; // Máximo de itens na tela ao mesmo tempo
        this.init();
    }

    init() {
        console.log('🏰 Iniciando Sistema de Chuva de Imagens Gótico...');
        this.criarItemCaindo();
        
        // Criar novos itens a cada 2-5 segundos
        setInterval(() => {
            if (this.itensAtivos.length < this.maxItens) {
                this.criarItemCaindo();
            }
        }, Math.random() * 3000 + 2000);
        
        // Limpar itens antigos a cada 30 segundos
        setInterval(() => {
            this.limparItensAntigos();
        }, 30000);
    }

    criarItemCaindo() {
        const item = document.createElement('div');
        
        if (this.usarImagens && SUAS_IMAGENS_ROMANTICAS.length > 0) {
            // MODO IMAGEM: Criar elemento img
            const img = document.createElement('img');
            img.src = SUAS_IMAGENS_ROMANTICAS[Math.floor(Math.random() * SUAS_IMAGENS_ROMANTICAS.length)];
            img.className = 'falling-image';
            img.style.width = (Math.random() * 40 + 60) + 'px'; // 60px - 100px
            img.style.height = (Math.random() * 40 + 60) + 'px';
            img.alt = 'Momento especial';
            
            // Adicionar erro handling para imagens
            img.onerror = () => {
                console.log('⚠️ Erro ao carregar imagem, usando símbolo alternativo');
                this.criarItemComSimbolo(item);
            };
            
            item.appendChild(img);
            item.className = 'falling-item';
        } else {
            // MODO SÍMBOLO: Usar símbolos
            this.criarItemComSimbolo(item);
        }
        
        // Configurações de posição e animação
        this.configurarAnimacao(item);
        
        // Adicionar ao container
        this.container.appendChild(item);
        this.itensAtivos.push({
            elemento: item,
            criadoEm: Date.now()
        });
        
        console.log(`✨ Novo item criado! Total ativo: ${this.itensAtivos.length}`);
    }
    
    criarItemComSimbolo(item) {
        item.textContent = SIMBOLOS_GOTICOS_ROMANTICOS[
            Math.floor(Math.random() * SIMBOLOS_GOTICOS_ROMANTICOS.length)
        ];
        item.className = 'falling-item';
        
        // Tamanho do símbolo
        const tamanho = Math.random() * 20 + 24; // 24px - 44px
        item.style.fontSize = tamanho + 'px';
        
        // Cores aleatórias para símbolos
        const cores = ['#c770a8', '#d4af37', '#ffffff', '#ffd700', '#8b0000'];
        item.style.color = cores[Math.floor(Math.random() * cores.length)];
    }
    
    configurarAnimacao(item) {
        // Posição horizontal aleatória
        item.style.left = Math.random() * 95 + '%';
        
        // Duração da animação (12-25 segundos)
        const duracao = Math.random() * 13 + 12;
        item.style.animationDuration = duracao + 's';
        
        // Atraso aleatório
        item.style.animationDelay = Math.random() * 3 + 's';
        
        // Opacidade aleatória
        const opacidade = Math.random() * 0.4 + 0.5; // 0.5 - 0.9
        item.style.opacity = opacidade;
        
        // Remover item após animação
        setTimeout(() => {
            this.removerItem(item);
        }, (duracao + 5) * 1000);
    }
    
    removerItem(item) {
        if (item && item.parentNode) {
            item.parentNode.removeChild(item);
        }
        
        // Remover da lista de itens ativos
        this.itensAtivos = this.itensAtivos.filter(i => i.elemento !== item);
    }
    
    limparItensAntigos() {
        const agora = Date.now();
        const itensParaRemover = this.itensAtivos.filter(i => 
            agora - i.criadoEm > 60000 // Mais de 1 minuto
        );
        
        itensParaRemover.forEach(i => {
            this.removerItem(i.elemento);
        });
        
        if (itensParaRemover.length > 0) {
            console.log(`🧹 Limpeza automática: ${itensParaRemover.length} itens removidos`);
        }
    }
    
    // MÉTODO PÚBLICO: Permitir trocar imagens dinamicamente
    atualizarImagens(novasImagens) {
        if (Array.isArray(novasImagens) && novasImagens.length > 0) {
            console.log('🔄 Atualizando imagens da chuva romântica...');
            SUAS_IMAGENS_ROMANTICAS.splice(0, SUAS_IMAGENS_ROMANTICAS.length, ...novasImagens);
            console.log('✅ Imagens atualizadas!', SUAS_IMAGENS_ROMANTICAS);
        }
    }
    
    // MÉTODO PÚBLICO: Alternar entre imagens e símbolos
    alternarModo() {
        this.usarImagens = !this.usarImagens;
        console.log(`🔀 Modo alternado para: ${this.usarImagens ? 'IMAGENS' : 'SÍMBOLOS'}`);
    }
}

// =====================================================
//    RECURSOS INTERATIVOS MELHORADOS
// =====================================================

class RecursosInterativosGóticos {
    constructor() {
        this.mensagensPersonalizadas = [
            '✨ O dia em que nossos destinos se entrelaçaram para sempre de uma vez por todas ✨',
            '🌹 Como uma rosa que floresce no jardim sombrio do meu coração 🌹',
            '⭐ Promessas sussurradas sob as estrelas da nossa história eterna ⭐',
            '🏰 Nosso reino, nossa fortaleza, nosso lar para toda a eternidade 🏰'
        ];
        this.init();
    }

    init() {
        console.log('👑 Inicializando recursos interativos góticos...');
        this.configurarBotaoAmor();
        this.configurarCartoesMomentos();
        this.configurarEfeitosScroll();
        this.configurarEfeitoDigitacao();
        this.adicionarEfeitosSonoros();
    }

    configurarBotaoAmor() {
        const botao = document.getElementById('loveButton');
        const surpresa = document.getElementById('surprise-message');
        
        if (botao && surpresa) {
            botao.addEventListener('click', (e) => {
                if (surpresa.classList.contains('hidden')) {
                    // Mostrar mensagem
                    surpresa.classList.remove('hidden');
                    botao.innerHTML = '♡ Jade, você é minha rainha! ♡';
                    this.criarExplosaoCoracoes(botao);
                    this.criarOndaDourada(e.target);
                } else {
                    // Esconder mensagem
                    surpresa.classList.add('hidden');
                    botao.innerHTML = '♡ Abrir o Pergaminho Secreto ♡';
                }
            });
            
            // Efeito hover especial
            botao.addEventListener('mouseenter', () => {
                this.criarParticulasBrilho(botao);
            });
        }
    }

    criarExplosaoCoracoes(elemento) {
        const rect = elemento.getBoundingClientRect();
        const centroX = rect.left + rect.width / 2;
        const centroY = rect.top + rect.height / 2;

        // Criar mais corações com animações variadas
        for (let i = 0; i < 20; i++) {
            const coracao = document.createElement('div');
            const simbolos = ['♥', '♡', '💝', '💖', '💗', '💘'];
            coracao.textContent = simbolos[Math.floor(Math.random() * simbolos.length)];
            
            Object.assign(coracao.style, {
                position: 'fixed',
                left: centroX + 'px',
                top: centroY + 'px',
                color: ['#c770a8', '#d4af37', '#ff69b4', '#ff1493'][Math.floor(Math.random() * 4)],
                fontSize: (Math.random() * 15 + 20) + 'px',
                pointerEvents: 'none',
                zIndex: '2000',
                animation: `explosaoCoracao ${Math.random() * 1 + 1.5}s ease-out forwards`
            });

            const angulo = (Math.PI * 2 * i) / 20;
            const distancia = Math.random() * 150 + 80;
            
            coracao.style.setProperty('--fim-x', Math.cos(angulo) * distancia + 'px');
            coracao.style.setProperty('--fim-y', Math.sin(angulo) * distancia + 'px');

            document.body.appendChild(coracao);

            setTimeout(() => {
                if (coracao.parentNode) {
                    coracao.parentNode.removeChild(coracao);
                }
            }, 2500);
        }
    }
    
    criarOndaDourada(elemento) {
        const onda = document.createElement('div');
        Object.assign(onda.style, {
            position: 'absolute',
            top: '50%',
            left: '50%',
            width: '0px',
            height: '0px',
            border: '3px solid #d4af37',
            borderRadius: '50%',
            transform: 'translate(-50%, -50%)',
            animation: 'ondaDourada 1s ease-out forwards',
            pointerEvents: 'none',
            zIndex: '1'
        });
        
        elemento.style.position = 'relative';
        elemento.appendChild(onda);
        
        setTimeout(() => {
            if (onda.parentNode) {
                onda.parentNode.removeChild(onda);
            }
        }, 1000);
    }
    
    criarParticulasBrilho(elemento) {
        for (let i = 0; i < 8; i++) {
            const brilho = document.createElement('div');
            brilho.textContent = '✨';
            
            Object.assign(brilho.style, {
                position: 'absolute',
                top: Math.random() * 100 + '%',
                left: Math.random() * 100 + '%',
                fontSize: (Math.random() * 10 + 12) + 'px',
                color: '#d4af37',
                animation: 'brilhoFlutuante 2s ease-out forwards',
                pointerEvents: 'none',
                zIndex: '10'
            });
            
            elemento.style.position = 'relative';
            elemento.appendChild(brilho);
            
            setTimeout(() => {
                if (brilho.parentNode) {
                    brilho.parentNode.removeChild(brilho);
                }
            }, 2000);
        }
    }

    configurarCartoesMomentos() {
        const cartoes = document.querySelectorAll('.moment-card');
        
        cartoes.forEach((cartao, indice) => {
            // Efeito hover melhorado
            cartao.addEventListener('mouseenter', () => {
                this.reproduzirEfeitoHoverCartao(cartao);
            });

            // Clique para mostrar mensagem personalizada
            cartao.addEventListener('click', () => {
                this.mostrarMensagemMomento(indice);
            });
            
            // Adicionar efeito de partículas ao passar o mouse
            cartao.addEventListener('mousemove', (e) => {
                this.adicionarParticulasHover(e, cartao);
            });
        });
    }

    reproduzirEfeitoHoverCartao(cartao) {
        const icone = cartao.querySelector('.moment-icon');
        const arcoGotico = cartao.querySelector('.gothic-arch-top');
        
        if (icone) {
            icone.style.transform = 'scale(1.3) rotate(10deg)';
            setTimeout(() => {
                icone.style.transform = 'scale(1) rotate(0deg)';
            }, 400);
        }
        
        if (arcoGotico) {
            arcoGotico.style.boxShadow = '0 0 20px #d4af37';
            setTimeout(() => {
                arcoGotico.style.boxShadow = '';
            }, 600);
        }
    }
    
    adicionarParticulasHover(evento, cartao) {
        if (Math.random() > 0.85) { // Só 15% das vezes para não sobrecarregar
            const particula = document.createElement('div');
            particula.textContent = ['✨', '⭐', '💫'][Math.floor(Math.random() * 3)];
            
            const rect = cartao.getBoundingClientRect();
            Object.assign(particula.style, {
                position: 'fixed',
                left: evento.clientX + 'px',
                top: evento.clientY + 'px',
                fontSize: '12px',
                color: '#d4af37',
                animation: 'particulaFlutuante 1.5s ease-out forwards',
                pointerEvents: 'none',
                zIndex: '1500'
            });
            
            document.body.appendChild(particula);
            
            setTimeout(() => {
                if (particula.parentNode) {
                    particula.parentNode.removeChild(particula);
                }
            }, 1500);
        }
    }

    mostrarMensagemMomento(indice) {
        const mensagem = document.createElement('div');
        mensagem.innerHTML = `
            <div class="modal-ornament">⚜ ❦ ⚜</div>
            <p>${this.mensagensPersonalizadas[indice]}</p>
            <div class="modal-ornament">❦ ⚜ ❦</div>
            <button onclick="this.parentElement.remove()" style="
                margin-top: 20px;
                padding: 10px 20px;
                background: #c770a8;
                color: white;
                border: none;
                border-radius: 25px;
                cursor: pointer;
                font-family: 'Cinzel', serif;
            ">Fechar</button>
        `;
        
        Object.assign(mensagem.style, {
            position: 'fixed',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            background: 'rgba(26, 11, 46, 0.98)',
            color: '#d4af37',
            padding: '40px 35px',
            borderRadius: '15px',
            border: '3px solid #c770a8',
            fontFamily: 'Dancing Script, cursive',
            fontSize: '1.4rem',
            zIndex: '3000',
            animation: 'modalEntrada 0.6s ease-out',
            textAlign: 'center',
            maxWidth: '400px',
            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.9)'
        });

        document.body.appendChild(mensagem);
        
        // Adicionar overlay
        const overlay = document.createElement('div');
        Object.assign(overlay.style, {
            position: 'fixed',
            top: '0',
            left: '0',
            width: '100%',
            height: '100%',
            background: 'rgba(0, 0, 0, 0.7)',
            zIndex: '2999'
        });
        
        overlay.onclick = () => {
            mensagem.remove();
            overlay.remove();
        };
        
        document.body.appendChild(overlay);
        
        // Remover automaticamente após 8 segundos
        setTimeout(() => {
            if (mensagem.parentNode) mensagem.remove();
            if (overlay.parentNode) overlay.remove();
        }, 8000);
    }

    configurarEfeitosScroll() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animation = 'deslizarParaCima 1.2s ease-out';
                    this.adicionarEfeitoEntrada(entry.target);
                }
            });
        }, { 
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        document.querySelectorAll('.gothic-card').forEach(card => {
            observer.observe(card);
        });
    }
    
    adicionarEfeitoEntrada(elemento) {
        // Adicionar partículas douradas quando o elemento entra na tela
        setTimeout(() => {
            for (let i = 0; i < 5; i++) {
                const particula = document.createElement('div');
                particula.textContent = '✨';
                
                Object.assign(particula.style, {
                    position: 'absolute',
                    top: Math.random() * 100 + '%',
                    left: Math.random() * 100 + '%',
                    fontSize: '16px',
                    color: '#d4af37',
                    animation: 'brilhoEntrada 2s ease-out forwards',
                    pointerEvents: 'none',
                    zIndex: '10'
                });
                
                elemento.style.position = 'relative';
                elemento.appendChild(particula);
                
                setTimeout(() => {
                    if (particula.parentNode) {
                        particula.parentNode.removeChild(particula);
                    }
                }, 2000);
            }
        }, Math.random() * 500);
    }

    configurarEfeitoDigitacao() {
        const subtitulo = document.querySelector('.subtitle');
        if (subtitulo) {
            const texto = subtitulo.textContent;
            subtitulo.textContent = '';
            let i = 0;

            const digitador = () => {
                if (i < texto.length) {
                    subtitulo.textContent += texto.charAt(i);
                    i++;
                    // Criar efeito de cursor piscando
                    subtitulo.style.borderRight = '3px solid #d4af37';
                    setTimeout(() => {
                        subtitulo.style.borderRight = '3px solid transparent';
                    }, 100);
                    setTimeout(digitador, 120);
                } else {
                    // Remover cursor após completar
                    setTimeout(() => {
                        subtitulo.style.borderRight = 'none';
                    }, 1000);
                }
            };

            // Iniciar digitação após 1.5 segundos
            setTimeout(digitador, 1500);
        }
    }
    
    adicionarEfeitosSonoros() {
        // Placeholder para futuros efeitos sonoros
        // Aqui você pode adicionar sons de clique, hover, etc.
        console.log('🔊 Sistema de efeitos sonoros preparado (aguardando implementação)');
    }
}

// =====================================================
//    CONTROLADOR DE AMBIENTE E MÚSICA
// =====================================================

class ControladorAmbienteGotico {
    constructor() {
        this.configurarAmbiente();
        this.adicionarControlesExtras();
    }

    configurarAmbiente() {
        // Detectar horário para ajustar ambiente
        const agora = new Date();
        const hora = agora.getHours();
        
        if (hora >= 18 || hora <= 6) {
            // Modo noturno mais intenso
            document.documentElement.style.setProperty('--primary-dark', '#050208');
            document.documentElement.style.setProperty('--shadow-color', 'rgba(0, 0, 0, 0.95)');
            console.log('🌙 Modo noturno gótico ativado');
        } else {
            console.log('☀️ Modo diurno gótico ativo');
        }
        
        // Configurar modo de economia de performance se necessário
        if (this.dispositivoLento()) {
            this.ativarModoPerformance();
        }
    }
    
    dispositivoLento() {
        // Detectar dispositivos com menor capacidade
        const memoria = navigator.deviceMemory;
        const conexao = navigator.connection;
        
        return memoria && memoria < 4 || 
               conexao && conexao.effectiveType && conexao.effectiveType.includes('2g');
    }
    
    ativarModoPerformance() {
        console.log('⚡ Modo performance ativado - reduzindo efeitos');
        document.documentElement.style.setProperty('--enable-animations', '0');
        
        // Reduzir frequência de criação de itens
        if (window.sistemaChuvaChuvaImagens) {
            window.sistemaChuvaChuvaImagens.maxItens = 8;
        }
    }
    
    adicionarControlesExtras() {
        // Adicionar controles no console para o desenvolvedor
        window.controlsGoticos = {
            trocarParaImagens: () => {
                if (window.sistemaChuvaChuvaImagens) {
                    window.sistemaChuvaChuvaImagens.usarImagens = true;
                    console.log('📸 Modo IMAGENS ativado');
                }
            },
            trocarParaSimbolos: () => {
                if (window.sistemaChuvaChuvaImagens) {
                    window.sistemaChuvaChuvaImagens.usarImagens = false;
                    console.log('⚜️ Modo SÍMBOLOS ativado');
                }
            },
            atualizarImagens: (novasImagens) => {
                if (window.sistemaChuvaChuvaImagens) {
                    window.sistemaChuvaChuvaImagens.atualizarImagens(novasImagens);
                }
            }
        };
    }
}

// =====================================================
//    ANIMAÇÕES CSS DINÂMICAS
// =====================================================

function injetarEstilosDinamicos() {
    const estilo = document.createElement('style');
    estilo.textContent = `
        @keyframes explosaoCoracao {
            0% {
                transform: translate(0, 0) scale(1) rotate(0deg);
                opacity: 1;
            }
            100% {
                transform: translate(var(--fim-x), var(--fim-y)) scale(0.3) rotate(360deg);
                opacity: 0;
            }
        }

        @keyframes deslizarParaCima {
            from {
                opacity: 0;
                transform: translateY(80px) scale(0.95);
            }
            to {
                opacity: 1;
                transform: translateY(0) scale(1);
            }
        }
        
        @keyframes ondaDourada {
            from {
                width: 0px;
                height: 0px;
                opacity: 1;
            }
            to {
                width: 200px;
                height: 200px;
                opacity: 0;
            }
        }
        
        @keyframes brilhoFlutuante {
            0% {
                opacity: 1;
                transform: translateY(0) scale(1);
            }
            100% {
                opacity: 0;
                transform: translateY(-30px) scale(1.5);
            }
        }
        
        @keyframes particulaFlutuante {
            0% {
                opacity: 1;
                transform: translateY(0) rotate(0deg);
            }
            100% {
                opacity: 0;
                transform: translateY(-40px) rotate(180deg);
            }
        }
        
        @keyframes modalEntrada {
            0% {
                opacity: 0;
                transform: translate(-50%, -50%) scale(0.7);
            }
            100% {
                opacity: 1;
                transform: translate(-50%, -50%) scale(1);
            }
        }
        
        @keyframes brilhoEntrada {
            0% {
                opacity: 0;
                transform: scale(0) rotate(0deg);
            }
            50% {
                opacity: 1;
                transform: scale(1.2) rotate(180deg);
            }
            100% {
                opacity: 0;
                transform: scale(0) rotate(360deg);
            }
        }
        
        @keyframes fadeOut {
            from { opacity: 1; }
            to { opacity: 0; }
        }

        /* Transições suaves melhoradas */
        .moment-card,
        .romantic-button,
        .falling-item,
        .falling-image {
            transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .moment-icon {
            transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .modal-ornament {
            color: #c770a8;
            font-size: 1.2rem;
            margin: 15px 0;
        }
    `;
    document.head.appendChild(estilo);
}

// =====================================================
//    INICIALIZAÇÃO PRINCIPAL
// =====================================================

document.addEventListener('DOMContentLoaded', () => {
    console.log(`
🏰 ════════════════════════════════════════════ 🏰
   WEBSITE ROMÂNTICO GÓTICO PARA JADE
🏰 ════════════════════════════════════════════ 🏰

✨ Carregando todos os sistemas mágicos...
`);
    
    // Injetar estilos dinâmicos
    injetarEstilosDinamicos();
    
    // Inicializar todos os sistemas
    window.sistemaChuvaChuvaImagens = new SistemaChuvaChuvaImagens();
    window.recursosInterativos = new RecursosInterativosGóticos();
    window.controladorAmbiente = new ControladorAmbienteGotico();
    
    console.log(`
🌹 ════════════════════════════════════════════ 🌹
   ✅ WEBSITE TOTALMENTE CARREGADO!
🌹 ════════════════════════════════════════════ 🌹

🎨 RECURSOS IMPLEMENTADOS:

📸 Sistema de Chuva de Imagens:
   • Suporte a imagens reais (URLs personalizáveis)
   • Símbolos góticos como alternativa
   • Animações suaves e realistas
   • Controle automático de performance

🏰 Tema Gótico Arquitetônico:
   • Elementos como arcos, colunas e vitrais
   • Lua e estrelas animadas
   • Efeitos de neblina e sombras
   • Ornamentos medievais detalhados

💫 Interatividade Avançada:
   • Explosão de corações no botão
   • Cards com efeitos hover elaborados
   • Modais com mensagens personalizadas
   • Partículas e brilhos dinâmicos

🎭 Recursos Especiais:
   • Efeito de digitação no subtítulo
   • Detecção automática de horário
   • Modo performance para dispositivos lentos
   • Controles de desenvolvedor no console

💝 PARA PERSONALIZAR SUAS FOTOS:
   1. Abra o arquivo script.js
   2. Encontre a seção: 'SUAS_IMAGENS_ROMANTICAS'
   3. Substitua as URLs pelas suas fotos
   4. Salve o arquivo - as mudanças são automáticas!

🛠️  CONTROLES NO CONSOLE:
   • window.controlsGoticos.trocarParaImagens()
   • window.controlsGoticos.trocarParaSimbolos() 
   • window.controlsGoticos.atualizarImagens([urls...])

♥️  FEITO COM AMOR INFINITO PARA JADE ♥️
`);
    
    // Mostrar status de carregamento
    setTimeout(() => {
        console.log('🎉 Todos os sistemas góticos operacionais! Website pronto para encantar Jade!');
    }, 2000);
});

// =====================================================
//    FUNÇÕES UTILITÁRIAS PÚBLICAS
// =====================================================

// Função para atualizar imagens facilmente (uso externo)
window.atualizarImagensRomanticas = function(novasUrls) {
    if (window.sistemaChuvaChuvaImagens) {
        window.sistemaChuvaChuvaImagens.atualizarImagens(novasUrls);
        console.log('💝 Imagens românticas atualizadas com sucesso!', novasUrls);
    }
};

// Função para alternar modo (símbolos/imagens)
window.alternarModoVisualizacao = function() {
    if (window.sistemaChuvaChuvaImagens) {
        window.sistemaChuvaChuvaImagens.alternarModo();
    }
};

// Export para uso em módulos (se necessário)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { 
        SistemaChuvaChuvaImagens, 
        RecursosInterativosGóticos, 
        ControladorAmbienteGotico 
    };
}

/* ═══════════════════════════════════════════════════
   🏰 FIM DO SCRIPT ROMÂNTICO GÓTICO PARA JADE 🏰
   ═══════════════════════════════════════════════════ */