const modulos = [
  { id: 'cozinha', nome: 'Cozinha Base', ambiente: 'Cozinha', preco: 7800, descricao: 'Armários inferiores e aéreos com layout funcional.' },
  { id: 'lavanderia', nome: 'Lavanderia Compacta', ambiente: 'Serviço', preco: 3200, descricao: 'Torre de limpeza, nichos e bancada resistente.' },
  { id: 'quarto', nome: 'Quarto Casal', ambiente: 'Quarto', preco: 6900, descricao: 'Guarda-roupa planejado com portas de correr.' },
  { id: 'home', nome: 'Home Office', ambiente: 'Escritório', preco: 4100, descricao: 'Bancada, gaveteiro e prateleiras modulares.' },
  { id: 'sala', nome: 'Painel de Sala', ambiente: 'Sala', preco: 3900, descricao: 'Painel para TV, rack e nichos decorativos.' },
  { id: 'banheiro', nome: 'Banheiro Planejado', ambiente: 'Banheiro', preco: 2600, descricao: 'Gabinete, espelheira e armário de apoio.' }
];

const catalogoEl = document.getElementById('catalogo');
const selecoesEl = document.getElementById('selecoes');
const subtotalEl = document.getElementById('subtotal');
const descontoEl = document.getElementById('desconto');
const totalEl = document.getElementById('total');
const totalModulosEl = document.getElementById('total-modulos');
const btnWhats = document.getElementById('btn-whats');

const estado = {};

function moeda(v) {
  return v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function criarCatalogo() {
  modulos.forEach((m) => {
    estado[m.id] = { ativo: false, ajuste: 100 };

    const card = document.createElement('article');
    card.className = 'module-card';
    card.innerHTML = `
      <small>${m.ambiente}</small>
      <h3>${m.nome}</h3>
      <p>${m.descricao}</p>
      <div class="price">a partir de ${moeda(m.preco)}</div>
      <label>
        <input type="checkbox" data-id="${m.id}" /> Adicionar no orçamento
      </label>
    `;
    catalogoEl.appendChild(card);
  });

  catalogoEl.addEventListener('change', (ev) => {
    if (ev.target.matches('input[type="checkbox"]')) {
      const id = ev.target.dataset.id;
      estado[id].ativo = ev.target.checked;
      renderSelecoes();
    }
  });
}

function renderSelecoes() {
  selecoesEl.innerHTML = '';
  const ativos = modulos.filter((m) => estado[m.id].ativo);

  if (!ativos.length) {
    selecoesEl.innerHTML = '<p>Nenhum módulo selecionado ainda.</p>';
    atualizarResumo();
    return;
  }

  ativos.forEach((m) => {
    const item = document.createElement('div');
    item.className = 'selection-item';
    item.innerHTML = `
      <div>
        <strong>${m.nome}</strong>
        <div>Base: ${moeda(m.preco)}</div>
      </div>
      <label>
        Ajuste: <span id="pct-${m.id}">${estado[m.id].ajuste}%</span>
        <input data-range="${m.id}" type="range" min="80" max="140" step="5" value="${estado[m.id].ajuste}" />
      </label>
      <strong id="valor-${m.id}">${moeda((m.preco * estado[m.id].ajuste) / 100)}</strong>
    `;
    selecoesEl.appendChild(item);
  });

  selecoesEl.querySelectorAll('input[type="range"]').forEach((range) => {
    range.addEventListener('input', (ev) => {
      const id = ev.target.dataset.range;
      estado[id].ajuste = Number(ev.target.value);
      document.getElementById(`pct-${id}`).textContent = `${estado[id].ajuste}%`;
      const modulo = modulos.find((m) => m.id === id);
      document.getElementById(`valor-${id}`).textContent = moeda((modulo.preco * estado[id].ajuste) / 100);
      atualizarResumo();
    });
  });

  atualizarResumo();
}

function atualizarResumo() {
  const ativos = modulos.filter((m) => estado[m.id].ativo);
  const subtotal = ativos.reduce((acc, m) => acc + (m.preco * estado[m.id].ajuste) / 100, 0);
  const desconto = ativos.length >= 3 ? subtotal * 0.07 : 0;
  const total = subtotal - desconto;

  totalModulosEl.textContent = String(ativos.length);
  subtotalEl.textContent = moeda(subtotal);
  descontoEl.textContent = `- ${moeda(desconto)}`;
  totalEl.textContent = moeda(total);
}

btnWhats.addEventListener('click', () => {
  const ativos = modulos.filter((m) => estado[m.id].ativo);
  if (!ativos.length) return alert('Selecione ao menos um módulo para enviar a simulação.');

  const linhas = ativos.map((m) => `• ${m.nome} (${estado[m.id].ajuste}%)`).join('%0A');
  const msg = `Olá, montei um pré-orçamento:%0A${linhas}`;
  window.open(`https://wa.me/5511999999999?text=${msg}`, '_blank');
});

criarCatalogo();
renderSelecoes();
