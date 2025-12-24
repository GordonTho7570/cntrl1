const BASE_URL = 'http://localhost:8000';

const productsBody = document.getElementById('productsBody');
const message = document.getElementById('message');
const searchBtn = document.getElementById('searchBtn');
const searchId = document.getElementById('searchId');

async function getAllProducts() {
  try {
    message.textContent = 'Загрузка...';
    const res = await fetch(`${BASE_URL}/products`);
    if (!res.ok) throw new Error('Ошибка загрузки продуктов');
    const data = await res.json();
    renderProducts(data);
    message.textContent = '';
  } catch (error) {
    message.textContent = error.message;
  }
}

function renderProducts(products) {
  productsBody.innerHTML = '';

  products.forEach(product => {
    const tr = document.createElement('tr');

    const tdId = document.createElement('td');
    tdId.textContent = product.id;

    const tdTitle = document.createElement('td');
    tdTitle.textContent = product.title;

    const tdPrice = document.createElement('td');
    tdPrice.textContent = product.price;

    const tdStatus = document.createElement('td');
    tdStatus.textContent = product.status;

    const tdImage = document.createElement('td');
    const img = document.createElement('img');
    img.src = product.image;
    img.alt = product.title;
    tdImage.appendChild(img);

    const tdAction = document.createElement('td');
    const btnDelete = document.createElement('button');
    btnDelete.textContent = 'Удалить';
    btnDelete.addEventListener('click', () => deleteProduct(product.id));
    tdAction.appendChild(btnDelete);

    tr.append(tdId, tdTitle, tdPrice, tdStatus, tdImage, tdAction);
    productsBody.appendChild(tr);
  });
}

async function deleteProduct(id) {
  const ok = confirm('Удалить продукт?');
  if (!ok) return;

  try {
    const res = await fetch(`${BASE_URL}/products/${id}`, {
      method: 'DELETE'
    });
    if (!res.ok) throw new Error('Ошибка удаления продукта');
    getAllProducts();
  } catch (error) {
    alert(error.message);
  }
}

async function searchProductById() {
  const id = searchId.value.trim();
  if (!id) {
    getAllProducts();
    return;
  }

  try {
    message.textContent = 'Поиск...';
    const res = await fetch(`${BASE_URL}/products/${id}`);
    if (!res.ok) throw new Error('Продукт не найден');
    const product = await res.json();
    renderProducts([product]);
    message.textContent = '';
  } catch (error) {
    message.textContent = error.message;
  }
}

searchBtn.addEventListener('click', searchProductById);

getAllProducts();