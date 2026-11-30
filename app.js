(() => {
  const authScreen = document.getElementById('authScreen');
  const siteShell = document.getElementById('siteShell');
  const authForm = document.getElementById('authForm');
  const authTitle = document.getElementById('authTitle');
  const authSubtitle = document.getElementById('authSubtitle');
  const authSubmitText = document.getElementById('authSubmitText');
  const authMessage = document.getElementById('authMessage');
  const nameField = document.getElementById('nameField');
  const authName = document.getElementById('authName');
  const authEmail = document.getElementById('authEmail');
  const authPassword = document.getElementById('authPassword');
  const loginTab = document.getElementById('loginTab');
  const signupTab = document.getElementById('signupTab');
  const authTopText = document.getElementById('authTopText');
  const authTopToggle = document.getElementById('authTopToggle');
  let authMode = 'login';

  const money = (value) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }).format(value);
  const getSavedProfiles = () => {
    try { return JSON.parse(localStorage.getItem('mareBoaProfiles') || '{}'); }
    catch { return {}; }
  };
  const saveProfile = (profile) => {
    const profiles = getSavedProfiles();
    profiles[profile.email.toLowerCase()] = { name: profile.name };
    localStorage.setItem('mareBoaProfiles', JSON.stringify(profiles));
  };

  function setAuthMode(mode) {
    authMode = mode;
    const isSignup = mode === 'signup';
    nameField.hidden = !isSignup;
    authName.required = isSignup;
    authPassword.autocomplete = isSignup ? 'new-password' : 'current-password';
    authTitle.textContent = isSignup ? 'Crie sua conta' : 'Entre na sua conta';
    authSubtitle.textContent = isSignup ? 'Só mais um passo para começar a sonhar com a viagem.' : 'Acesse para continuar planejando seus dias de sol.';
    authSubmitText.textContent = isSignup ? 'Criar minha conta' : 'Entrar na minha conta';
    loginTab.classList.toggle('active', !isSignup);
    signupTab.classList.toggle('active', isSignup);
    loginTab.setAttribute('aria-selected', String(!isSignup));
    signupTab.setAttribute('aria-selected', String(isSignup));
    authTopText.textContent = isSignup ? 'Já tem uma conta?' : 'Ainda não tem uma conta?';
    authTopToggle.textContent = isSignup ? 'Entrar' : 'Criar conta';
    authMessage.textContent = '';
  }

  function enterSite(name, email) {
    authScreen.hidden = true;
    siteShell.hidden = false;
    document.getElementById('userGreeting').textContent = `Olá, ${name.split(' ')[0]}!`;
    document.getElementById('tripName').value = name;
    document.getElementById('tripEmail').value = email;
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  loginTab.addEventListener('click', () => setAuthMode('login'));
  signupTab.addEventListener('click', () => setAuthMode('signup'));
  authTopToggle.addEventListener('click', () => setAuthMode(authMode === 'login' ? 'signup' : 'login'));
  document.getElementById('exploreButton').addEventListener('click', () => enterSite('Visitante', ''));
  document.getElementById('togglePassword').addEventListener('click', () => {
    const visible = authPassword.type === 'text';
    authPassword.type = visible ? 'password' : 'text';
    document.getElementById('togglePassword').setAttribute('aria-label', visible ? 'Mostrar senha' : 'Ocultar senha');
  });

  authForm.addEventListener('submit', (event) => {
    event.preventDefault();
    authMessage.textContent = '';
    const email = authEmail.value.trim().toLowerCase();
    const password = authPassword.value;
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      authMessage.textContent = 'Informe um e-mail válido.';
      authEmail.focus();
      return;
    }
    if (password.length < 6) {
      authMessage.textContent = 'Sua senha precisa ter pelo menos 6 caracteres.';
      authPassword.focus();
      return;
    }
    if (authMode === 'signup') {
      const name = authName.value.trim();
      if (name.length < 2) {
        authMessage.textContent = 'Informe seu nome para continuar.';
        authName.focus();
        return;
      }
      const profiles = getSavedProfiles();
      if (profiles[email]) {
        authMessage.textContent = 'Este e-mail já tem um cadastro. Entre na sua conta.';
        return;
      }
      saveProfile({ name, email });
      enterSite(name, email);
    } else {
      const profile = getSavedProfiles()[email];
      if (!profile) {
        authMessage.textContent = 'Não encontramos esse cadastro. Crie sua conta para continuar.';
        return;
      }
      // Protótipo front-end: a senha é validada apenas pelo preenchimento, sem autenticação de servidor.
      enterSite(profile.name, email);
    }
  });

  document.getElementById('logoutButton').addEventListener('click', () => {
    siteShell.hidden = true;
    authScreen.hidden = false;
    authForm.reset();
    setAuthMode('login');
    window.scrollTo({ top: 0, behavior: 'instant' });
  });

  const mobileMenuButton = document.getElementById('mobileMenuButton');
  const mainNav = document.getElementById('mainNav');
  mobileMenuButton.addEventListener('click', () => {
    const open = mainNav.classList.toggle('open');
    mobileMenuButton.setAttribute('aria-expanded', String(open));
    mobileMenuButton.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  });
  mainNav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    mobileMenuButton.setAttribute('aria-expanded', 'false');
  }));

  const basePrice = 1190;
  const travelers = document.getElementById('travelers');
  const addonInputs = [...document.querySelectorAll('input[name="addon"]')];
  const estimatePerPerson = document.getElementById('estimatePerPerson');
  const estimateTotal = document.getElementById('estimateTotal');
  function updateEstimate() {
    const extras = addonInputs.filter((input) => input.checked).reduce((sum, input) => sum + Number(input.dataset.price), 0);
    const perPerson = basePrice + extras;
    const count = Number(travelers.value);
    estimatePerPerson.textContent = money(perPerson);
    estimateTotal.textContent = `Total para ${count} ${count === 1 ? 'pessoa' : 'pessoas'}: ${money(perPerson * count)}`;
  }
  travelers.addEventListener('change', updateEstimate);
  addonInputs.forEach((input) => input.addEventListener('change', updateEstimate));
  updateEstimate();

  const phoneInput = document.getElementById('tripPhone');
  phoneInput.addEventListener('input', () => {
    const digits = phoneInput.value.replace(/\D/g, '').slice(0, 11);
    let formatted = digits;
    if (digits.length > 2) formatted = `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
    if (digits.length > 7) formatted = `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
    phoneInput.value = formatted;
  });

  const tripForm = document.getElementById('tripForm');
  const tripMessageStatus = document.getElementById('tripMessageStatus');
  const successModal = document.getElementById('successModal');
  const modalSummary = document.getElementById('modalSummary');
  function closeModal() {
    successModal.hidden = true;
    document.body.classList.remove('modal-open');
  }
  document.getElementById('closeModal').addEventListener('click', closeModal);
  document.getElementById('modalDone').addEventListener('click', closeModal);
  successModal.addEventListener('click', (event) => { if (event.target === successModal) closeModal(); });
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && !successModal.hidden) closeModal(); });

  tripForm.addEventListener('submit', (event) => {
    event.preventDefault();
    tripMessageStatus.textContent = '';
    const name = document.getElementById('tripName').value.trim();
    const email = document.getElementById('tripEmail').value.trim();
    const phone = phoneInput.value.trim();
    const city = document.getElementById('departureCity').value.trim();
    const consent = document.getElementById('consent').checked;
    if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || phone.replace(/\D/g, '').length < 10 || city.length < 2 || !consent) {
      tripMessageStatus.textContent = 'Confira os campos obrigatórios e marque a autorização para continuar.';
      const firstInvalid = [
        document.getElementById('tripName'), document.getElementById('tripEmail'), phoneInput,
        document.getElementById('departureCity'), document.getElementById('consent')
      ].find((input) => !input.checkValidity() || (input.type === 'checkbox' && !input.checked));
      if (firstInvalid) firstInvalid.focus();
      return;
    }
    const selectedAddons = addonInputs.filter((input) => input.checked).map((input) => input.value);
    const perPerson = basePrice + addonInputs.filter((input) => input.checked).reduce((sum, input) => sum + Number(input.dataset.price), 0);
    const people = Number(travelers.value);
    const registration = {
      name, email, phone, city,
      date: document.getElementById('tripDate').value,
      travelers: people,
      addons: selectedAddons,
      estimate: perPerson * people,
      message: document.getElementById('tripMessage').value.trim(),
      createdAt: new Date().toISOString()
    };
    try {
      const registrations = JSON.parse(localStorage.getItem('mareBoaRegistrations') || '[]');
      registrations.push(registration);
      localStorage.setItem('mareBoaRegistrations', JSON.stringify(registrations));
    } catch (error) {
      // A confirmação visual continua disponível mesmo em navegadores com armazenamento bloqueado.
    }
    modalSummary.innerHTML = `<strong>${escapeHtml(name)}</strong><br>${escapeHtml(registration.date)} · ${people} ${people === 1 ? 'viajante' : 'viajantes'}<br>${selectedAddons.length ? `Extras: ${selectedAddons.map(escapeHtml).join(', ')}<br>` : ''}<strong>Estimativa: ${money(registration.estimate)}</strong><br><span>Origem: ${escapeHtml(city)}</span>`;
    successModal.hidden = false;
    document.body.classList.add('modal-open');
    tripForm.reset();
    document.getElementById('tripName').value = name;
    document.getElementById('tripEmail').value = email;
    travelers.value = '2';
    updateEstimate();
  });

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' })[char]);
  }
})();
