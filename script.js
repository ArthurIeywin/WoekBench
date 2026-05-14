const modulos = [
  { id: 'cozinha', nome: 'Cozinha Modular', base: 8500, desc: 'Aéreos, balcões e torre quente inteligente.' },
  { id: 'quarto', nome: 'Quarto Planejado', base: 6200, desc: 'Guarda-roupa, cabeceira e nichos funcionais.' },
  { id: 'home', nome: 'Home Office', base: 3900, desc: 'Bancada, armário superior e apoio lateral.' },
  { id: 'banheiro', nome: 'Banheiro Compacto', base: 2800, desc: 'Gabinete e espelho com marcenaria sob medida.' },
  { id: 'sala', nome: 'Sala Integrada', base: 5200, desc: 'Painel, rack e armários para organização clean.' },
  { id: 'lavanderia', nome: 'Lavanderia Prática', base: 3100, desc: 'Armários resistentes à umidade e bancada.' }
];

const modulosGrid = document.getElementById('modulos-grid');
const checklist = document.getElementById('ambientes-checklist');
const metragemInput = document.getElementById('metragem');
const metragemLabel = document.getElementById('metragem-label');
const acabamento = document.getElementById('acabamento');
const prazo = document.getElementById('prazo');
const valorTotal = document.getElementById('valor-total');
const valorFaixa = document.getElementById('valor-faixa');
const resumo = document.getElementById('resumo');

function moeda(valor) {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function renderModulos() {
  modulosGrid.innerHTML = modulos
    .map(
      (m) => `
      <article class="modulo-card">
        <h3>${m.nome}</h3>
        <p>${m.desc}</p>
        <strong>A partir de ${moeda(m.base)}</strong>
      </article>
    `
    )
    .join('');

  checklist.innerHTML = modulos
    .map(
      (m) => `
      <label class="check-item">
        <input type="checkbox" value="${m.id}" data-base="${m.base}">
        <span>${m.nome}</span>
      </label>
    `
    )
    .join('');
}

function calcular() {
  const selecionados = [...checklist.querySelectorAll('input:checked')];
  const base = selecionados.reduce((acc, item) => acc + Number(item.dataset.base), 0);

  const fatorMetragem = Number(metragemInput.value) / 45;
  const fatorAcabamento = Number(acabamento.value);
  const fatorPrazo = Number(prazo.value);

  const total = base * fatorMetragem * fatorAcabamento * fatorPrazo;
  const margem = total * 0.08;

  valorTotal.textContent = moeda(total || 0);
  valorFaixa.textContent = total
    ? `Faixa estimada: ${moeda(total - margem)} até ${moeda(total + margem)}`
    : 'Selecione ao menos um módulo para estimar.';

  resumo.innerHTML = `
    <p><strong>${selecionados.length}</strong> módulo(s) selecionado(s)</p>
    <p>Metragem: ${metragemInput.value} m²</p>
    <p>Acabamento: ${acabamento.options[acabamento.selectedIndex].text}</p>
    <p>Prazo: ${prazo.options[prazo.selectedIndex].text}</p>
  `;
}

renderModulos();
calcular();

metragemInput.addEventListener('input', () => {
  metragemLabel.textContent = metragemInput.value;
  calcular();
});

[acabamento, prazo, checklist].forEach((el) => {
  el.addEventListener('input', calcular);
  el.addEventListener('change', calcular);
});
