// Función para cargar ventas desde JSON
const cargarVentas = async () => {
  try {
    const res = await fetch('ventas.json');
    const ventas = await res.json();
    return ventas;
  } catch (error) {
    console.error("Error al cargar ventas:", error);
    return [];
  }
};

// Función para renderizar la tabla de ventas
const renderTablaVentas = (ventas) => {
  const tbody = document.querySelector('#tablaVentas tbody');
  tbody.innerHTML = '';

  ventas.map(venta => {
    const tr = document.createElement('tr');
    const total = venta.cantidad * venta.precio;
    tr.innerHTML = `
      <td>${venta.vendedor}</td>
      <td>${venta.producto}</td>
      <td>${venta.cantidad}</td>
      <td>$${venta.precio}</td>
      <td>$${total}</td>
    `;
    tbody.appendChild(tr);
  });
};

// Función para calcular ventas totales
const calcularVentasTotales = (ventas) => {
  const total = ventas.reduce((acc, venta) => acc + venta.cantidad * venta.precio, 0);
  document.getElementById('ventasTotales').textContent = total;
};

// Función para mostrar productos más vendidos
const productosMasVendidos = (ventas) => {
  const productoMap = {};

  ventas.forEach(({ producto, cantidad }) => {
    productoMap[producto] = (productoMap[producto] || 0) + cantidad;
  });

  const productosOrdenados = Object.entries(productoMap)
    .sort((a, b) => b[1] - a[1]);

  const ul = document.getElementById('productosMasVendidos');
  ul.innerHTML = '';
  productosOrdenados.forEach(([producto, cantidad]) => {
    const li = document.createElement('li');
    li.textContent = `${producto} - ${cantidad} vendidos`;
    ul.appendChild(li);
  });
};

// Función para llenar select de vendedores
const llenarFiltroVendedores = (ventas) => {
  const select = document.getElementById('vendedorFiltro');
  const vendedores = [...new Set(ventas.map(v => v.vendedor))];
  vendedores.forEach(vendedor => {
    const option = document.createElement('option');
    option.value = vendedor;
    option.textContent = vendedor;
    select.appendChild(option);
  });

  select.addEventListener('change', () => {
    const filtro = select.value;
    const ventasFiltradas = filtro ? ventas.filter(v => v.vendedor === filtro) : ventas;
    renderTablaVentas(ventasFiltradas);
    calcularVentasTotales(ventasFiltradas);
    productosMasVendidos(ventasFiltradas);
  });
};

// Función principal
const init = async () => {
  const ventas = await cargarVentas();
  renderTablaVentas(ventas);
  calcularVentasTotales(ventas);
  productosMasVendidos(ventas);
  llenarFiltroVendedores(ventas);
};

// Inicializar dashboard
init();