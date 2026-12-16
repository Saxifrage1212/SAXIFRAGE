const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});
navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  navLinks.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

document.getElementById('year').textContent = new Date().getFullYear();
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

const sections = [...document.querySelectorAll('main section[id]')];
const navObserver = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) {
    navLinks.querySelectorAll('a').forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${entry.target.id}`));
  }
}), { rootMargin: '-35% 0px -55% 0px' });
sections.forEach(section => navObserver.observe(section));

const chatLauncher = document.getElementById('chatLauncher');
const chatPanel = document.getElementById('chatPanel');
const chatClose = document.getElementById('chatClose');
const chatForm = document.getElementById('chatForm');
const chatInput = document.getElementById('chatInput');
const chatMessages = document.getElementById('chatMessages');
const chatSuggestions = document.getElementById('chatSuggestions');
function setChatOpen(open) {
  chatPanel.classList.toggle('open', open);
  chatPanel.setAttribute('aria-hidden', String(!open));
  chatLauncher.setAttribute('aria-expanded', String(open));
  if (open) setTimeout(() => chatInput.focus(), 120);
}
chatLauncher.addEventListener('click', () => setChatOpen(!chatPanel.classList.contains('open')));
chatClose.addEventListener('click', () => setChatOpen(false));
function addMessage(text, who = 'assistant') {
  const row = document.createElement('div');
  row.className = `chat-message ${who === 'user' ? 'user-message' : 'assistant-message'}`;
  if (who !== 'user') {
    const avatar = document.createElement('span');
    avatar.className = 'message-avatar'; avatar.textContent = '✳'; row.appendChild(avatar);
  }
  const bubble = document.createElement('div');
  const p = document.createElement('p'); p.textContent = text;
  bubble.appendChild(p); row.appendChild(bubble); chatMessages.appendChild(row);
  chatMessages.scrollTop = chatMessages.scrollHeight;
  return row;
}
function localReply(message) {
  const q = message.toLowerCase();
  if (q.includes('fashion') || q.includes('design') || q.includes('dress')) return 'Amarachi trained in Fashion Design from 2020 to 2021 and manages Uwatii Fashion Store. Her fashion gallery will feature her own designs as she adds photographs.';
  if (q.includes('football') || q.includes('barcelona') || q.includes('sport')) return 'Amarachi loves playing football and supports FC Barcelona. She values the teamwork, discipline, strategy, and perseverance that football teaches.';
  if (q.includes('family') || q.includes('friend') || q.includes('social')) return 'Amarachi enjoys the people and memories that make life meaningful. Her social gallery will include selected family and friends photos she chooses to share.';
  if (q.includes('contact') || q.includes('email') || q.includes('reach')) return 'You can contact Amarachi at nwachukwuamarachi2248@gmail.com. She is based in Abuja, Nigeria.';
  if (q.includes('education') || q.includes('school') || q.includes('distinction')) return 'Amarachi earned a National Diploma in Science Laboratory Technology from Federal Polytechnic Nasarawa in 2024, graduating with Distinction.';
  if (q.includes('skill') || q.includes('technology') || q.includes('tech') || q.includes('code') || q.includes('developer')) return 'Amarachi is learning HTML, CSS, JavaScript, PHP, Laravel, Tailwind CSS, and Bootstrap. She is working toward becoming a software developer and AI engineer.';
  if (q.includes('project') || q.includes('github')) return 'Amarachi is building her portfolio as a learning project and plans to add more practical projects as her development skills grow. GitHub: github.com/Saxifrage1212.';
  if (q.includes('who') || q.includes('about') || q.includes('amarachi')) return 'Amarachi Nwachukwu is a Nigerian learner, fashion designer, football lover, and aspiring AI engineer and software developer. She values faith, resilience, creativity, and continuous learning.';
  return 'Thanks for your question! I’m a simple portfolio chat helper, so I can answer questions about Amarachi’s background, tech journey, fashion, social life, football, and contact details. Try asking about one of those topics.';
}
function sendMessage(message) {
  const cleaned = message.trim();
  if (!cleaned) return;
  addMessage(cleaned, 'user');
  chatInput.value = '';
  chatSuggestions.hidden = true;
  const loading = addMessage('One moment…');
  const submitButton = chatForm.querySelector('button'); submitButton.disabled = true;
  window.setTimeout(() => {
    loading.remove();
    addMessage(localReply(cleaned));
    submitButton.disabled = false;
    chatInput.focus();
  }, 350);
}
chatForm.addEventListener('submit', event => { event.preventDefault(); sendMessage(chatInput.value); });
chatSuggestions.querySelectorAll('button').forEach(button => button.addEventListener('click', () => sendMessage(button.dataset.question)));
document.addEventListener('keydown', event => { if (event.key === 'Escape') setChatOpen(false); });
