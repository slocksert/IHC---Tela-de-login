// Credenciais válidas (simulação local)
const VALID_CREDENTIALS = [
    { username: 'demo', password: 'Demo@123' },
    { username: 'admin', password: 'Admin@2026' },
    { username: 'user', password: 'User@123' }
];

// Elementos do DOM
const loginForm = document.getElementById('loginForm');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const togglePassword = document.getElementById('togglePassword');
const rememberMeCheckbox = document.getElementById('rememberMe');
const loginButton = document.getElementById('loginButton');

const usernameFeedback = document.getElementById('usernameFeedback');
const passwordFeedback = document.getElementById('passwordFeedback');
const passwordStrength = document.getElementById('passwordStrength');

const successModal = document.getElementById('successModal');
const errorModal = document.getElementById('errorModal');
const errorMessage = document.getElementById('errorMessage');

const helpButton = document.getElementById('helpButton');
const helpTooltip = document.getElementById('helpTooltip');

const forgotPassword = document.getElementById('forgotPassword');
const biometricLogin = document.getElementById('biometricLogin');
const qrLogin = document.getElementById('qrLogin');
const signupLink = document.getElementById('signupLink');

// Estado da aplicação
let loginAttempts = 0;
const MAX_ATTEMPTS = 3;
let isBlocked = false;
let blockTimeout = null;

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
    loadRememberedUser();
    setupEventListeners();
    addAccessibilityFeatures();
    showWelcomeAnimation();
});

// Event Listeners
function setupEventListeners() {
    // Envio do form
    loginForm.addEventListener('submit', handleLogin);
    
    // Input validation em tempo real
    usernameInput.addEventListener('input', validateUsername);
    usernameInput.addEventListener('blur', validateUsername);
    
    passwordInput.addEventListener('input', () => {
        validatePassword();
        updatePasswordStrength();
    });
    passwordInput.addEventListener('blur', validatePassword);
    
    // Alternar visibilidade da senha
    togglePassword.addEventListener('click', togglePasswordVisibility);
    
    // Controles dos modais
    document.getElementById('closeSuccess').addEventListener('click', closeSuccessModal);
    document.getElementById('closeError').addEventListener('click', closeErrorModal);
    
    // Tooltip de ajuda
    helpButton.addEventListener('click', toggleHelpTooltip);
    document.addEventListener('click', (e) => {
        if (!helpButton.contains(e.target) && !helpTooltip.contains(e.target)) {
            helpTooltip.classList.remove('show');
        }
    });
    
    // Metodos alternativos de login
    biometricLogin.addEventListener('click', handleBiometricLogin);
    qrLogin.addEventListener('click', handleQRLogin);
    
    // Esqueci a senha
    forgotPassword.addEventListener('click', handleForgotPassword);
    
    // Cadastro
    signupLink.addEventListener('click', handleSignup);
    
    // Atalhos de teclado
    document.addEventListener('keydown', handleKeyboardShortcuts);
}

// Validação de username
function validateUsername(isSubmit = false) {
    const username = usernameInput.value.trim();
    
    if (username.length === 0) {
        if (isSubmit) {
            setInputState(usernameInput, usernameFeedback, 'Campo obrigatorio', 'error');
        } else {
            setInputState(usernameInput, usernameFeedback, '', 'neutral');
        }
        return false;
    }
    
    if (username.length < 3) {
        setInputState(usernameInput, usernameFeedback, 'Usuário deve ter pelo menos 3 caracteres', 'error');
        return false;
    }
    
    if (!/^[a-zA-Z0-9_]+$/.test(username)) {
        setInputState(usernameInput, usernameFeedback, 'Use apenas letras, números e underscore', 'error');
        return false;
    }
    
    setInputState(usernameInput, usernameFeedback, '', 'success');
    return true;
}

// Validação de senha
function validatePassword(isSubmit = false) {
    const password = passwordInput.value;
    
    if (password.length === 0) {
        if (isSubmit) {
            setInputState(passwordInput, passwordFeedback, 'Campo obrigatorio', 'error');
        } else {
            setInputState(passwordInput, passwordFeedback, '', 'neutral');
        }
        passwordStrength.classList.remove('show');
        return false;
    }
    
    if (password.length < 6) {
        setInputState(passwordInput, passwordFeedback, 'Senha deve ter pelo menos 6 caracteres', 'error');
        return false;
    }
    
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumbers = /\d/.test(password);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    
    if (!hasUpperCase || !hasLowerCase || !hasNumbers || !hasSpecialChar) {
        setInputState(passwordInput, passwordFeedback, 'Senha deve conter maiúsculas, minúsculas, números e caracteres especiais', 'error');
        return false;
    }
    
    setInputState(passwordInput, passwordFeedback, '', 'success');
    return true;
}

// Força da senha
function updatePasswordStrength() {
    const password = passwordInput.value;
    
    if (password.length === 0) {
        passwordStrength.classList.remove('show');
        return;
    }
    
    passwordStrength.classList.add('show');
    
    let strength = 0;
    const strengthFill = passwordStrength.querySelector('.strength-fill');
    const strengthText = passwordStrength.querySelector('.strength-text');
    
    // Regex para Critérios de força
    if (password.length >= 8) strength++;
    if (/[a-z]/.test(password)) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/\d/.test(password)) strength++;
    if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) strength++;
    
    strengthFill.classList.remove('weak', 'medium', 'strong');
    
    if (strength <= 2) {
        strengthFill.classList.add('weak');
        strengthText.textContent = 'Senha fraca';
        strengthText.style.color = 'var(--error-color)';
    } else if (strength <= 4) {
        strengthFill.classList.add('medium');
        strengthText.textContent = 'Senha média';
        strengthText.style.color = 'var(--warning-color)';
    } else {
        strengthFill.classList.add('strong');
        strengthText.textContent = 'Senha forte';
        strengthText.style.color = 'var(--success-color)';
    }
}

// Definir estado do input
function setInputState(input, feedback, message, state) {
    feedback.textContent = message;
    feedback.classList.remove('success', 'error', 'show');
    input.classList.remove('valid', 'invalid');
    
    if (state === 'success') {
        feedback.classList.add('success');
        if (message) {
            feedback.classList.add('show');
        }
        input.classList.add('valid');
    } else if (state === 'error') {
        feedback.classList.add('error', 'show');
        input.classList.add('invalid');
    }
}

// Alternar visibilidade da senha
function togglePasswordVisibility() {
    const type = passwordInput.type === 'password' ? 'text' : 'password';
    passwordInput.type = type;
    
    togglePassword.innerHTML = type === 'password' 
        ? '<svg class="eye-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>'
        : '<svg class="eye-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>';
    
    togglePassword.setAttribute('aria-label', type === 'password' ? 'Mostrar senha' : 'Ocultar senha');
}

// Processar login
async function handleLogin(e) {
    e.preventDefault();
    
    if (isBlocked) {
        showError('Muitas tentativas falhas. Tente novamente em alguns segundos.');
        return;
    }
    
    const username = usernameInput.value.trim();
    const password = passwordInput.value;
    
    // Validação final
    const isUsernameValid = validateUsername(true);
    const isPasswordValid = validatePassword(true);
    
    if (!isUsernameValid || !isPasswordValid) {
        shakeForm();
        return;
    }
    
    // Simular loading
    setLoading(true);
    
    // Simular delay de rede
    await simulateNetworkDelay(1000);
    
    // Verificar credenciais
    const isValid = VALID_CREDENTIALS.some(
        cred => cred.username === username && cred.password === password
    );
    
    setLoading(false);
    
    if (isValid) {
        handleSuccessfulLogin(username);
    } else {
        handleFailedLogin();
    }
}

// Login bem-sucedido
function handleSuccessfulLogin(username) {
    // Salvar usuário se "Lembrar-me" estiver marcado
    if (rememberMeCheckbox.checked) {
        localStorage.setItem('rememberedUser', username);
    } else {
        localStorage.removeItem('rememberedUser');
    }
    
    // Resetar tentativas
    loginAttempts = 0;
    
    // Mostrar modal de sucesso
    document.getElementById('loggedUsername').textContent = username;
    document.getElementById('lastAccess').textContent = new Date().toLocaleString('pt-BR');
    
    successModal.classList.add('show');
    
    // Efeito de confetti
    createConfetti();
    
    // Tocar som de sucesso (se o usuário permitir)
    playSuccessSound();
}

// Login falhou
function handleFailedLogin() {
    loginAttempts++;
    
    if (loginAttempts >= MAX_ATTEMPTS) {
        blockLogin();
        showError(`Você excedeu o número máximo de tentativas. Aguarde ${30} segundos.`);
    } else {
        const remainingAttempts = MAX_ATTEMPTS - loginAttempts;
        showError(`Usuário ou senha incorretos. ${remainingAttempts} tentativa(s) restante(s).`);
    }
    
    shakeForm();
    clearInputs();
}

// Bloquear login temporariamente
function blockLogin() {
    isBlocked = true;
    loginButton.disabled = true;
    usernameInput.disabled = true;
    passwordInput.disabled = true;
    
    let countdown = 30;
    const originalButtonText = loginButton.querySelector('.button-text').textContent;
    
    blockTimeout = setInterval(() => {
        loginButton.querySelector('.button-text').textContent = `Bloqueado (${countdown}s)`;
        countdown--;
        
        if (countdown < 0) {
            clearInterval(blockTimeout);
            unblockLogin();
            loginButton.querySelector('.button-text').textContent = originalButtonText;
        }
    }, 1000);
}

// Desbloquear login
function unblockLogin() {
    isBlocked = false;
    loginAttempts = 0;
    loginButton.disabled = false;
    usernameInput.disabled = false;
    passwordInput.disabled = false;
}

// Mostrar erro
function showError(message) {
    errorMessage.textContent = message;
    errorModal.classList.add('show');
}

// Fechar modals
function closeSuccessModal() {
    successModal.classList.remove('show');
    // Aqui você poderia redirecionar para a "dashboard"
    setTimeout(() => {
        loginForm.reset();
        resetUIState();
        showNotification('Sessão simulada. Faça login novamente para testar!', 'info');
    }, 300);
}

function closeErrorModal() {
    errorModal.classList.remove('show');
}

// Loading state
function setLoading(loading) {
    if (loading) {
        loginButton.classList.add('loading');
        loginButton.disabled = true;
    } else {
        loginButton.classList.remove('loading');
        loginButton.disabled = false;
    }
}

// Animacao de tremor do formulario
function shakeForm() {
    loginForm.style.animation = 'none';
    setTimeout(() => {
        loginForm.style.animation = 'shake 0.4s ease';
    }, 10);
}

// Limpar campos
function clearInputs() {
    passwordInput.value = '';
    passwordInput.focus();
}

// Limpar estado visual e mensagens
function resetUIState() {
    setInputState(usernameInput, usernameFeedback, '', 'neutral');
    setInputState(passwordInput, passwordFeedback, '', 'neutral');
    passwordStrength.classList.remove('show');

    const strengthFill = passwordStrength.querySelector('.strength-fill');
    const strengthText = passwordStrength.querySelector('.strength-text');
    strengthFill.classList.remove('weak', 'medium', 'strong');
    strengthText.textContent = '';
    strengthText.style.color = '';
}

// Carregar usuário salvo
function loadRememberedUser() {
    const rememberedUser = localStorage.getItem('rememberedUser');
    if (rememberedUser) {
        usernameInput.value = rememberedUser;
        rememberMeCheckbox.checked = true;
        passwordInput.focus();
        showNotification(`Bem-vindo de volta, ${rememberedUser}!`, 'info');
    }
}

// Help tooltip
function toggleHelpTooltip() {
    helpTooltip.classList.toggle('show');
}

// Login biométrico (simulado)
async function handleBiometricLogin() {
    showNotification('Simulando autenticação biométrica...', 'info');
    setLoading(true);
    
    await simulateNetworkDelay(1500);
    
    setLoading(false);
    
    // Simular sucesso aleatório (70% de chance)
    if (Math.random() > 0.3) {
        handleSuccessfulLogin('usuario_biometrico');
    } else {
        showError('Biometria não reconhecida. Tente novamente ou use senha.');
    }
}

// Login QR Code (simulado)
async function handleQRLogin() {
    showNotification('Gerando QR Code...', 'info');
    setLoading(true);
    
    await simulateNetworkDelay(1200);
    
    setLoading(false);
    showNotification('Escaneie o QR Code com seu app móvel (simulação)', 'info');
    
    // Simular escaneamento após 2 segundos
    setTimeout(async () => {
        showNotification('QR Code escaneado! Validando...', 'info');
        await simulateNetworkDelay(800);
        handleSuccessfulLogin('usuario_qrcode');
    }, 2000);
}

// Esqueceu a senha
function handleForgotPassword(e) {
    e.preventDefault();
    showNotification('Link de recuperação enviado para seu email (simulação)', 'success');
}

// Cadastro
function handleSignup(e) {
    e.preventDefault();
    showNotification('Redirecionando para página de cadastro... (simulação)', 'info');
}

// Notificação toast
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    
    const colors = {
        success: 'var(--success-color)',
        error: 'var(--error-color)',
        info: '#667eea',
        warning: 'var(--warning-color)'
    };
    
    notification.style.cssText = `
        position: fixed;
        top: 24px;
        right: 24px;
        background: var(--bg-card);
        color: var(--text-primary);
        padding: 16px 24px;
        border-radius: 12px;
        border-left: 4px solid ${colors[type]};
        box-shadow: var(--shadow-lg);
        z-index: 10000;
        animation: slideInRight 0.3s ease, slideOutRight 0.3s ease 2.7s;
        max-width: 300px;
        word-wrap: break-word;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Efeito de confete
function createConfetti() {
    const colors = ['#667eea', '#764ba2', '#f093fb', '#f5576c', '#10b981'];
    const confettiCount = 50;
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.style.cssText = `
            position: fixed;
            width: 10px;
            height: 10px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            top: -10px;
            left: ${Math.random() * 100}%;
            opacity: ${Math.random()};
            transform: rotate(${Math.random() * 360}deg);
            animation: confettiFall ${2 + Math.random() * 3}s linear forwards;
            z-index: 9999;
        `;
        
        document.body.appendChild(confetti);
        
        setTimeout(() => confetti.remove(), 5000);
    }
}

// Efeitos sonoros
function playSuccessSound() {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(523.25, audioContext.currentTime); // C5
        oscillator.frequency.setValueAtTime(659.25, audioContext.currentTime + 0.1); // E5
        oscillator.frequency.setValueAtTime(783.99, audioContext.currentTime + 0.2); // G5
        
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.3);
    } catch (e) {
        // Falha silenciosa se o áudio não for suportado
    }
}

// Animacao de boas-vindas
function showWelcomeAnimation() {
    const loginCard = document.querySelector('.login-card');
    loginCard.style.opacity = '0';
    loginCard.style.transform = 'translateY(30px)';
    
    setTimeout(() => {
        loginCard.style.transition = 'all 0.6s ease-out';
        loginCard.style.opacity = '1';
        loginCard.style.transform = 'translateY(0)';
    }, 100);
}

// Atalhos de teclado
function handleKeyboardShortcuts(e) {
    // Alt + H: Toggle help
    if (e.altKey && e.key === 'h') {
        e.preventDefault();
        toggleHelpTooltip();
    }
    
    // Escape: Close modals
    if (e.key === 'Escape') {
        successModal.classList.remove('show');
        errorModal.classList.remove('show');
        helpTooltip.classList.remove('show');
    }
}

// Acessibilidade
function addAccessibilityFeatures() {
    // Adicionar aria-labels dinâmicos
    usernameInput.setAttribute('aria-describedby', 'usernameFeedback');
    passwordInput.setAttribute('aria-describedby', 'passwordFeedback');
    
    // Anunciar mudanças de estado para screen readers
    const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            if (mutation.target.classList.contains('show')) {
                mutation.target.setAttribute('role', 'alert');
            }
        });
    });
    
    observer.observe(usernameFeedback, { attributes: true, attributeFilter: ['class'] });
    observer.observe(passwordFeedback, { attributes: true, attributeFilter: ['class'] });
}

// Utilitario: simular atraso de rede
function simulateNetworkDelay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// CSS para notificação (adicionar ao estilo)
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
    
    @keyframes confettiFall {
        0% {
            transform: translateY(0) rotate(0deg);
        }
        100% {
            transform: translateY(100vh) rotate(720deg);
        }
    }
`;
document.head.appendChild(style);

// Log de inicialização
console.log('🔐 NeoBank Login System v1.0');
console.log('📝 Credenciais de teste disponíveis no botão de ajuda (?)');
console.log('♿ Recursos de acessibilidade ativados');
console.log('🎨 Sistema de design moderno carregado');
