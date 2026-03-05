// Parte A — Leer y actualizar contenido/atributos
// -----------------------------------------------
// 1) Selección de elementos (herramientas DOM)
const titulo = document.querySelector('#titulo');
const nota = document.querySelector('#nota');
const texto = document.querySelector('.nota__texto');
const idInterno = document.querySelector('#idInterno');
const imgNota = document.querySelector('#imgNota');

const btnCambiarTitulo = document.querySelector('#btnCambiarTitulo');
const btnToggleDestacado = document.querySelector('#btnToggleDestacado');
const btnCambiarImagen = document.querySelector('#btnCambiarImagen');

// 2) Leer contenido y atributos
idInterno.textContent = nota.dataset.id; // lee data-id
console.log('Título actual:', titulo.textContent);
console.log('Clase actual nota:', nota.className);

// 3) Actualizar contenido
btnCambiarTitulo.addEventListener('click', () => {
  const ts = new Date().toLocaleTimeString();
  titulo.textContent = `Panel de Noticias (Actualizado ${ts})`;
});

// 4) Actualizar características (clases/atributos/estilos)
btnToggleDestacado.addEventListener('click', () => {
  nota.classList.toggle('destacada');
});

// 5) Cambiar atributo src (ejemplo real)
let toggleImg = false;
// Fallback si falla la carga de imagen
imgNota.addEventListener('error', () => {
  imgNota.src = 'https://images.unsplash.com/photo-1549880338-65ddcdfd017b?q=80&w=640&auto=format&fit=crop';
});

btnCambiarImagen.addEventListener('click', () => {
  toggleImg = !toggleImg;
  const nueva = toggleImg
    ? 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=640&auto=format&fit=crop' // Tierra / espacio
    : 'https://images.unsplash.com/photo-1549880338-65ddcdfd017b?q=80&w=640&auto=format&fit=crop'; // Camaleón
  imgNota.setAttribute('src', nueva);
  texto.textContent = 'La imagen y el texto fueron actualizados desde el DOM.';
});

// Parte B — Agregar y eliminar elementos del DOM
// -----------------------------------------------
const formAdd = document.querySelector('#formAdd');
const inpTitulo = document.querySelector('#inpTitulo');
const inpTag = document.querySelector('#inpTag');
const lista = document.querySelector('#lista');

// Mini reto: Búsqueda + Persistencia simple (LocalStorage)
const buscar = document.querySelector('#buscar');
const btnLimpiarStorage = document.querySelector('#btnLimpiarStorage');
const STORAGE_KEY = 'dom-lab:list';

function crearItemNodo({ id, titulo, tag, destacada = false, createdAt }) {
  const li = document.createElement('li');
  li.className = 'item';
  if (destacada) li.classList.add('destacada');
  li.dataset.id = id;

  const wrap = document.createElement('div');
  const strong = document.createElement('strong');
  strong.className = 'item__title';
  strong.textContent = titulo;

  const meta = document.createElement('div');
  meta.className = 'item__meta';
  const pill = document.createElement('span');
  pill.className = 'pill';
  pill.textContent = tag;
  const muted = document.createElement('span');
  muted.className = 'muted';
  muted.textContent = `Creado: ${new Date(createdAt).toLocaleString()}`;
  meta.append(pill, muted);
  wrap.append(strong, meta);

  const actions = document.createElement('div');
  actions.className = 'actions';
  const btnFeat = document.createElement('button');
  btnFeat.setAttribute('data-action', 'toggle');
  btnFeat.textContent = 'Destacar';
  const btnDel = document.createElement('button');
  btnDel.setAttribute('data-action', 'delete');
  btnDel.textContent = 'Eliminar';
  actions.append(btnFeat, btnDel);

  li.append(wrap, actions);
  return li;
}

function estadoDesdeDOM() {
  const items = [];
  lista.querySelectorAll('.item').forEach(li => {
    items.push({
      id: li.dataset.id,
      titulo: li.querySelector('.item__title').textContent,
      tag: li.querySelector('.pill').textContent,
      destacada: li.classList.contains('destacada'),
      createdAt: li.querySelector('.muted').textContent.replace('Creado: ', ''),
    });
  });
  // Normalizar createdAt a ISO si posible
  return items.map(it => ({
    ...it,
    createdAt: isNaN(Date.parse(it.createdAt)) ? new Date().toISOString() : new Date(it.createdAt).toISOString(),
  }));
}

function guardarEstado() {
  const items = estadoDesdeDOM();
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(items)); } catch {}
}

function cargarEstado() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
}

function renderDesdeEstado(items) {
  lista.innerHTML = '';
  items.forEach(item => lista.prepend(
    crearItemNodo({
      id: item.id,
      titulo: item.titulo,
      tag: item.tag,
      destacada: !!item.destacada,
      createdAt: item.createdAt || new Date().toISOString(),
    })
  ));
}

// Inicializar desde storage
renderDesdeEstado(cargarEstado());

// Evento submit (agregar)
formAdd.addEventListener('submit', (e) => {
  e.preventDefault();
  const tituloVal = inpTitulo.value.trim();
  const tagVal = inpTag.value.trim();
  if (!tituloVal || !tagVal) return;

  const item = crearItemNodo({
    id: `id-${Date.now()}`,
    titulo: tituloVal,
    tag: tagVal,
    destacada: false,
    createdAt: new Date().toISOString(),
  });
  lista.prepend(item); // agrega al inicio
  guardarEstado();

  formAdd.reset();
  inpTitulo.focus();
});

// Delegación de eventos (eliminar y toggle sin agregar listeners por item)
lista.addEventListener('click', (e) => {
  const btn = e.target.closest('button');
  if (!btn) return;

  const li = e.target.closest('.item');
  if (!li) return;

  const action = btn.dataset.action;
  if (action === 'delete') {
    li.remove(); // eliminar nodo
  }
  if (action === 'toggle') {
    li.classList.toggle('destacada');
  }
  guardarEstado();
});

// Mini reto — Búsqueda local por título/etiqueta
buscar.addEventListener('input', () => {
  const q = buscar.value.toLowerCase().trim();
  lista.querySelectorAll('.item').forEach(li => {
    const t = li.querySelector('.item__title').textContent.toLowerCase();
    const g = li.querySelector('.pill').textContent.toLowerCase();
    li.style.display = (t.includes(q) || g.includes(q)) ? '' : 'none';
  });
});

// Opción extra: limpiar almacenamiento
btnLimpiarStorage.addEventListener('click', () => {
  localStorage.removeItem(STORAGE_KEY);
  alert('Se limpió el almacenamiento. La lista actual no se guardará.');
});
