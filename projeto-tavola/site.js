/* PROJETO TÁVOLA — ANIMAÇÕES E RENDERIZAÇÃO */
const tempos = { scan: 1300, slide: 800, desenho: 1450, subida: 900 };
const reduzir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const pausa = ms => new Promise(resolve => setTimeout(resolve, reduzir ? 0 : ms));
const login = document.getElementById('login');
const botao = document.getElementById('login-button');
const statusLogin = document.getElementById('login-status');
const portal = document.getElementById('portal');
const grade = document.getElementById('seat-grid');

// Cria os cartões usando os dados editáveis de assentos.js.
function elemento(tag, classe, texto) {
  const item = document.createElement(tag);
  if (classe) item.className = classe;
  if (texto !== undefined) item.textContent = texto;
  return item;
}
for (const assento of ASSENTOS) {
  const card = elemento('article', 'seat');
  const numero = String(assento.numero).padStart(2, '0');
  const retrato = elemento('div', 'portrait');
  const placeholder = elemento('span', 'portrait-placeholder', '◇');
  placeholder.setAttribute('aria-hidden', 'true');
  retrato.append(placeholder);
  if (assento.foto) {
    const foto = elemento('img');
    foto.alt = assento.ocupante || assento.titulo;
    foto.loading = 'lazy';
    foto.addEventListener('error', () => foto.remove());
    foto.src = assento.foto;
    retrato.append(foto);
  }
  const etiqueta = elemento('div', 'seat-label');
  etiqueta.append(elemento('div', 'seat-number', `ASSENTO ${numero} / 13`), elemento('h3', '', assento.titulo), elemento('div', 'occupant', assento.ocupante || 'Assento vago'), elemento('p', 'seat-description', assento.descricao));
  const rodape = elemento('div', 'seat-bottom');
  rodape.append(elemento('span', '', 'TÁVOLA / AVALON'));
  card.append(elemento('div', 'shutter'), retrato, etiqueta, rodape);
  grade.append(card);
}

// A animação é inteiramente local. Não há câmera, login real ou armazenamento.
botao.addEventListener('click', async () => {
  if (botao.disabled) return;
  botao.disabled = true;
  login.classList.add('scanning');
  statusLogin.textContent = 'IDENTIFICANDO...';
  await pausa(tempos.scan);
  statusLogin.textContent = 'ACESSO CONCEDIDO';
  login.classList.add('exit');
  portal.classList.add('enter');
  await pausa(tempos.slide);
  login.hidden = true;
  portal.inert = false;
  portal.classList.add('draw');
  await pausa(tempos.desenho);
  portal.classList.add('settled');
  await pausa(tempos.subida);
  document.body.classList.add('ready');
  ativarAparicoes();
  document.querySelector('.title-link').focus({preventScroll:true});
});

function ativarAparicoes() {
  if (reduzir || !('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.remove('waiting');
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    }
  }, {threshold: 0.12});
  for (const item of document.querySelectorAll('.reveal, .seat')) {
    const rect = item.getBoundingClientRect();
    if (rect.top > innerHeight * .9) item.classList.add('waiting');
    observer.observe(item);
  }
}
