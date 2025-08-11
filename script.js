// Array de productos
let productos = [
    { nombre: "Shampoo Cubre canas color negro de 400 ml", precioCompra: 4.75, precioVenta: 7.00, stock: 20 },
    { nombre: "Plancha plateada Sonar de 480 grados", precioCompra: 8.00, precioVenta: 15.00, stock: 8 },
    { nombre: "NIÑAS - moños", precioCompra: 0.50, precioVenta: 1.00, stock: 50 },
    { nombre: "NIÑAS - liga", precioCompra: 0.50, precioVenta: 1.00, stock: 60 },
    { nombre: "NIÑAS - peinilla", precioCompra: 1.75, precioVenta: 3.00, stock: 30 },
    { nombre: "Rubor pequeño", precioCompra: 1.00, precioVenta: 2.00, stock: 15 },
    { nombre: "Perfume para el cabello", precioCompra: 1.00, precioVenta: 2.00, stock: 25 },
    { nombre: "Set Brochas", precioCompra: 1.65, precioVenta: 3.00, stock: 10 },
    { nombre: "Mini planchas", precioCompra: 1.75, precioVenta: 3.00, stock: 12 },
    { nombre: "Set rizador y esponjas", precioCompra: 2.50, precioVenta: 4.00, stock: 8 },
    { nombre: "Kit pestañas", precioCompra: 11.00, precioVenta: 13.00, stock: 18 },
    { nombre: "Espuma limpiadora", precioCompra: 1.57, precioVenta: 3.00, stock: 22 },
    { nombre: "Limpiador facial", precioCompra: 0.95, precioVenta: 2.00, stock: 15 },
    { nombre: "Exfoliantes", precioCompra: 1.45, precioVenta: 3.00, stock: 20 },
    { nombre: "Mascarilla para ojos", precioCompra: 0.12, precioVenta: 0.50, stock: 25 },
    { nombre: "Mascarilla de leche", precioCompra: 0.14, precioVenta: 0.50, stock: 18 },
    { nombre: "Parches para puntos negros", precioCompra: 0.14, precioVenta: 0.50, stock: 30 },
    { nombre: "Sombras de ojos", precioCompra: 1.10, precioVenta: 3.00, stock: 12 },
    { nombre: "Kit rimel y delineador", precioCompra: 1.17, precioVenta: 3.00, stock: 15 },
    { nombre: "Plancha sonar", precioCompra: 6.52, precioVenta: 10.00, stock: 10 },
    { nombre: "Cepillo secadora 5 en 1", precioCompra: 8.00, precioVenta: 15.00, stock: 6 },
    { nombre: "Tinta de labios", precioCompra: 0.48, precioVenta: 1.00, stock: 20 },
    { nombre: "Shampoo wellice - ALOE VERA", precioCompra: 1.09, precioVenta: 3.00, stock: 25 },
    { nombre: "Shampoo wellice - MENTA", precioCompra: 1.09, precioVenta: 3.00, stock: 25 },
    { nombre: "Kit perfume y crema", precioCompra: 2.39, precioVenta: 5.00, stock: 12 },
    { nombre: "Secadora sdona 12 en 1", precioCompra: 11.30, precioVenta: 20.00, stock: 5 },
    { nombre: "Perfilador de cejas", precioCompra: 0.33, precioVenta: 1.00, stock: 30 },
    { nombre: "Capsula facial de hielo", precioCompra: 1.25, precioVenta: 3.00, stock: 40 },
    { nombre: "Jabon liquido para manos", precioCompra: 1.25, precioVenta: 2.00, stock: 35 },
    { nombre: "Mascarillas faciales comprimidas", precioCompra: 2.50, precioVenta: 3.50, stock: 20 },
    { nombre: "Set de diadema + muñequera + vincha", precioCompra: 2.95, precioVenta: 4.50, stock: 15 },
    { nombre: "Lapiz delineador de labios SAS", precioCompra: 0.55, precioVenta: 1.00, stock: 25 },
    { nombre: "Rubor en polvo infallible dupe de L'oreal", precioCompra: 1.10, precioVenta: 3.00, stock: 18 },
    { nombre: "Splash para dama pequeño", precioCompra: 1.15, precioVenta: 2.50, stock: 20 },
    { nombre: "Kit de 5 productos de maquillaje", precioCompra: 4.30, precioVenta: 7.00, stock: 8 },
    { nombre: "Serum para el crecimiento de pestañas", precioCompra: 1.19, precioVenta: 3.00, stock: 15 },
    { nombre: "Labial en barra matte dupe de maybelline", precioCompra: 0.70, precioVenta: 2.00, stock: 22 },
    { nombre: "Fijador de maquillaje fixer de sas 16H", precioCompra: 2.85, precioVenta: 4.00, stock: 18 },
    { nombre: "Lip balm con color S.F.R color", precioCompra: 0.70, precioVenta: 2.00, stock: 30 },
    { nombre: "Mascarillas de velo", precioCompra: 0.15, precioVenta: 0.50, stock: 25 },
    { nombre: "Set de brochas de sombras", precioCompra: 1.75, precioVenta: 4.00, stock: 12 },
    { nombre: "Bloqueador solar de sas en spray", precioCompra: 2.35, precioVenta: 5.00, stock: 15 },
    { nombre: "Base liquida dupe de infallible de L'oreal", precioCompra: 1.75, precioVenta: 4.00, stock: 10 },
    { nombre: "Set de 3 esponjas borlas", precioCompra: 0.60, precioVenta: 1.75, stock: 30 },
    { nombre: "Aceite reparador de cabello para puntas", precioCompra: 2.25, precioVenta: 3.50, stock: 20 },
    { nombre: "Base coreana cushion", precioCompra: 3.75, precioVenta: 6.00, stock: 15 },
    { nombre: "Rodillo + piedra de cuarzo", precioCompra: 1.15, precioVenta: 3.00, stock: 25 },
    { nombre: "Bloqueador solar con color de sas", precioCompra: 2.75, precioVenta: 5.00, stock: 18 },
    { nombre: "Base liquida super stay de maybelline", precioCompra: 1.75, precioVenta: 4.00, stock: 12 },
    { nombre: "Pegamento salón pro original 30 ml", precioCompra: 0.85, precioVenta: 1.50, stock: 40 },
    { nombre: "Desmaquillante", precioCompra: 1.95, precioVenta: 3.00, stock: 30 },
    { nombre: "Combo skincare de colágeno", precioCompra: 10.55, precioVenta: 20.00, stock: 10 }
];


let productosFiltrados = [];
let carrito = [];

// Mostrar productos
function mostrarProductos() {
    const contenedor = document.getElementById("productos");
    contenedor.innerHTML = "";

    productosFiltrados.forEach((p, index) => {
        const div = document.createElement("div");
        div.classList.add("producto");
        div.setAttribute("data-index", index);
        
        if (p.stock === 0) div.classList.add("sin-stock");
        if (p.destacado) div.classList.add("destacado");
        if (p.nuevo) div.classList.add("nuevo");

        // Calcular descuento si aplica
        const descuento = p.precioCompra > p.precioVenta 
            ? Math.round(((p.precioCompra - p.precioVenta) / p.precioCompra * 100)) 
            : 0;

        div.innerHTML = `
            <div class="producto-img-container">
                <img class="producto-img" src="${p.imagen || 'img/default.jpg'}" 
                     alt="${p.nombre}" 
                     onerror="this.src='img/default.jpg'">
                <div class="producto-img-text">
                    <p>${p.nombre}</p>
                </div>
                ${p.destacado ? '<span class="product-tag">Destacado</span>' : ''}
                ${p.nuevo ? '<span class="product-tag">Nuevo</span>' : ''}
                ${descuento > 0 ? `<span class="product-tag">${descuento}% OFF</span>` : ''}
            </div>
            <div class="producto-info">
                <h3>${p.nombre}</h3>
                <div class="product-price">
                    <span class="price-sale">$${p.precioVenta.toFixed(2)}</span>
                    ${p.precioCompra > p.precioVenta ? 
                        `<span class="price-original">$${p.precioCompra.toFixed(2)}</span>` : ''}
                </div>
                <p class="stock-info ${p.stock > 0 ? 'in-stock' : ''}">
                    ${p.stock > 0 ? `Disponible: ${p.stock} unidades` : 'Agotado'}
                </p>
                <div class="acciones-producto">
                    ${p.stock > 0 
                        ? `<input type="number" min="1" max="${p.stock}" value="1" id="cantidad-${index}">
                           <button class="btn btn-sell" onclick="agregarAlCarrito(${index})">
                             <i class="fas fa-cart-plus"></i> Vender
                           </button>` 
                        : `<button disabled class="btn btn-sell disabled">
                             <i class="fas fa-ban"></i> Agotado
                           </button>`
                    }
                    <button class="btn btn-edit" onclick="mostrarFormularioEdicion(${index})">
                        <i class="fas fa-pencil-alt"></i>
                    </button>
                    <button class="btn btn-delete" onclick="eliminarProducto(${index})">
                        <i class="fas fa-trash-alt"></i>
                    </button>
                </div>
            </div>
        `;
        
        contenedor.appendChild(div);
        
        // Efecto de aparición escalonada
        setTimeout(() => {
            div.style.opacity = 0;
            div.style.transform = "translateY(20px)";
            div.style.transition = "all 0.5s cubic-bezier(0.22, 0.61, 0.36, 1)";
            
            setTimeout(() => {
                div.style.opacity = 1;
                div.style.transform = "translateY(0)";
            }, 50);
        }, index * 100);
    });
}

// Filtrar productos
function filtrarProductos() {
    const busqueda = document.getElementById("busqueda").value.toLowerCase();
    productosFiltrados = busqueda === "" ? [...productos] : productos.filter(p => 
        p.nombre.toLowerCase().includes(busqueda) ||
        p.categoria.toLowerCase().includes(busqueda)
    );
    mostrarProductos();
}

// Configurar filtros por categoría
function setupCategoryFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remover clase active de todos los botones
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Añadir clase active al botón clickeado
            button.classList.add('active');
            
            const category = button.dataset.category;
            
            if (category === 'all') {
                productosFiltrados = [...productos];
            } else {
                productosFiltrados = productos.filter(p => p.categoria === category);
            }
            
            mostrarProductos();
        });
    });
}

// Mostrar formulario de edición
function mostrarFormularioEdicion(index) {
    const producto = productos[index];
    const productoDiv = document.querySelector(`.producto[data-index="${index}"]`);
    
    productoDiv.innerHTML = `
        <form class="form-edicion-producto" onsubmit="guardarCambios(${index}); return false;">
            <div class="form-group">
                <label>Nombre del Producto</label>
                <input type="text" value="${producto.nombre}" required>
            </div>
            
            <div class="form-row">
                <div class="form-group">
                    <label>Precio Compra</label>
                    <input type="number" step="0.01" value="${producto.precioCompra}" required>
                </div>
                <div class="form-group">
                    <label>Precio Venta</label>
                    <input type="number" step="0.01" value="${producto.precioVenta}" required>
                </div>
            </div>
            
            <div class="form-row">
                <div class="form-group">
                    <label>Stock</label>
                    <input type="number" value="${producto.stock}" required>
                </div>
                <div class="form-group">
                    <label>Categoría</label>
                    <select>
                        <option value="hair" ${producto.categoria === 'hair' ? 'selected' : ''}>Cabello</option>
                        <option value="makeup" ${producto.categoria === 'makeup' ? 'selected' : ''}>Maquillaje</option>
                        <option value="skincare" ${producto.categoria === 'skincare' ? 'selected' : ''}>Cuidado Facial</option>
                        <option value="tools" ${producto.categoria === 'tools' ? 'selected' : ''}>Herramientas</option>
                    </select>
                </div>
            </div>
            
            <div class="form-group">
                <button type="button" class="img-upload-btn" onclick="seleccionarImagen(${index})">
                    <i class="fas fa-image"></i> Seleccionar Imagen
                </button>
                <input type="hidden" id="imagen-${index}" value="${producto.imagen || ''}">
                ${producto.imagen ? `
                <div class="image-preview">
                    <img src="${producto.imagen}" alt="Imagen actual">
                    <span>Imagen actual</span>
                </div>
                ` : ''}
            </div>
            
            <div class="form-actions">
                <button type="button" class="btn btn-cancel" onclick="mostrarProductos()">
                    <i class="fas fa-times"></i> Cancelar
                </button>
                <button type="submit" class="btn btn-save">
                    <i class="fas fa-save"></i> Guardar
                </button>
            </div>
        </form>
    `;
}

// Seleccionar imagen local
function seleccionarImagen(index) {
    const fileInput = document.getElementById('file-input');
    fileInput.value = '';
    
    fileInput.onchange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                document.getElementById(`imagen-${index}`).value = event.target.result;
                
                // Mostrar preview de la imagen
                const preview = document.createElement('div');
                preview.innerHTML = `
                    <div class="image-preview">
                        <img src="${event.target.result}" alt="Preview">
                        <span>Imagen seleccionada</span>
                    </div>
                `;
                
                const existingPreview = document.querySelector(`.producto[data-index="${index}"] .image-preview`);
                if (existingPreview) {
                    existingPreview.replaceWith(preview);
                } else {
                    document.querySelector(`.producto[data-index="${index}"] .form-group`).appendChild(preview);
                }
            };
            reader.readAsDataURL(file);
        }
    };
    fileInput.click();
}

// Guardar cambios
function guardarCambios(index) {
    const form = document.querySelector(`.producto[data-index="${index}"] form`);
    const inputs = form.querySelectorAll("input");
    const select = form.querySelector("select");
    
    productos[index] = {
        nombre: inputs[0].value,
        precioCompra: parseFloat(inputs[1].value),
        precioVenta: parseFloat(inputs[2].value),
        stock: parseInt(inputs[3].value),
        imagen: document.getElementById(`imagen-${index}`).value || '',
        categoria: select.value,
        destacado: productos[index].destacado || false,
        nuevo: productos[index].nuevo || false
    };

    productosFiltrados = [...productos];
    mostrarProductos();
    showNotification('Producto actualizado correctamente', 'success');
}

// Eliminar producto
function eliminarProducto(index) {
    if (confirm('¿Estás seguro de eliminar este producto?')) {
        const productoEliminado = productos.splice(index, 1)[0];
        productosFiltrados = [...productos];
        mostrarProductos();
        showNotification(`"${productoEliminado.nombre}" eliminado`, 'warning');
    }
}

// Agregar al carrito
function agregarAlCarrito(index) {
    const cantidadInput = document.getElementById(`cantidad-${index}`);
    const cantidad = parseInt(cantidadInput.value);
    const producto = productos[index];

    if (cantidad > producto.stock) {
        showNotification('No hay suficiente stock', 'error');
        cantidadInput.focus();
        return;
    }

    if (cantidad <= 0) {
        showNotification('La cantidad debe ser mayor a cero', 'error');
        cantidadInput.focus();
        return;
    }

    producto.stock -= cantidad;
    
    // Buscar si el producto ya está en el carrito
    const itemIndex = carrito.findIndex(item => item.nombre === producto.nombre);
    
    if (itemIndex >= 0) {
        // Actualizar cantidad si ya existe
        carrito[itemIndex].cantidad += cantidad;
        carrito[itemIndex].totalVenta += cantidad * producto.precioVenta;
        carrito[itemIndex].ganancia += cantidad * (producto.precioVenta - producto.precioCompra);
    } else {
        // Añadir nuevo item al carrito
        carrito.push({
            nombre: producto.nombre,
            cantidad,
            precioUnitario: producto.precioVenta,
            totalVenta: cantidad * producto.precioVenta,
            ganancia: cantidad * (producto.precioVenta - producto.precioCompra)
        });
    }

    actualizarCarrito();
    mostrarProductos();
    showNotification(`${cantidad} ${producto.nombre} añadido(s) al carrito`, 'success');
    animateCart();
}

// Actualizar carrito
function actualizarCarrito() {
    const lista = document.getElementById("lista-carrito");
    lista.innerHTML = "";
    let total = 0;
    let gananciaTotal = 0;

    carrito.forEach((item, index) => {
        const li = document.createElement("li");
        
        li.innerHTML = `
            <div class="cart-item">
                <div class="cart-item-info">
                    <span class="cart-item-name">${item.nombre}</span>
                    <span class="cart-item-price">$${item.precioUnitario.toFixed(2)} c/u</span>
                </div>
                <div class="cart-item-actions">
                    <button class="cart-item-qty minus" onclick="updateCartItem(${index}, -1)">
                        <i class="fas fa-minus"></i>
                    </button>
                    <span class="cart-item-qty">${item.cantidad}</span>
                    <button class="cart-item-qty plus" onclick="updateCartItem(${index}, 1)">
                        <i class="fas fa-plus"></i>
                    </button>
                    <span class="cart-item-total">$${item.totalVenta.toFixed(2)}</span>
                    <button class="cart-item-remove" onclick="removeCartItem(${index})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `;
        
        lista.appendChild(li);
        total += item.totalVenta;
        gananciaTotal += item.ganancia;
    });

    document.getElementById("total").textContent = total.toFixed(2);
    document.getElementById("ganancia").textContent = gananciaTotal.toFixed(2);
    document.getElementById("cart-counter").textContent = carrito.reduce((sum, item) => sum + item.cantidad, 0);
}

// Actualizar cantidad en carrito
function updateCartItem(index, change) {
    const item = carrito[index];
    const productIndex = productos.findIndex(p => p.nombre === item.nombre);
    
    if (productIndex >= 0) {
        const producto = productos[productIndex];
        
        // Verificar stock si estamos aumentando la cantidad
        if (change > 0 && item.cantidad >= producto.stock) {
            showNotification('No hay suficiente stock', 'error');
            return;
        }
        
        // Verificar que no sea menor a 1
        if (item.cantidad + change < 1) {
            removeCartItem(index);
            return;
        }
        
        // Actualizar cantidades
        item.cantidad += change;
        item.totalVenta = item.cantidad * item.precioUnitario;
        item.ganancia = item.cantidad * (item.precioUnitario - producto.precioCompra);
        
        // Actualizar stock del producto
        producto.stock -= change;
        
        actualizarCarrito();
        mostrarProductos();
    }
}

// Eliminar item del carrito
function removeCartItem(index) {
    const item = carrito[index];
    const productIndex = productos.findIndex(p => p.nombre === item.nombre);
    
    if (productIndex >= 0) {
        // Devolver el stock
        productos[productIndex].stock += item.cantidad;
    }
    
    carrito.splice(index, 1);
    actualizarCarrito();
    mostrarProductos();
    showNotification('Producto removido del carrito', 'warning');
}

// Mostrar/ocultar carrito
function toggleCart() {
    const modal = document.getElementById("cart-modal");
    modal.classList.toggle("show");
}

// Finalizar venta y generar factura PDF
function finalizarVenta() {
    if (carrito.length === 0) {
        showNotification('El carrito está vacío', 'error');
        return;
    }
    
    if (confirm('¿Confirmar venta de los productos en el carrito?')) {
        generarFacturaPDF();
        const totalVenta = carrito.reduce((sum, item) => sum + item.totalVenta, 0);
        carrito = [];
        actualizarCarrito();
        mostrarProductos();
        showNotification(`Venta realizada por $${totalVenta.toFixed(2)}. Factura generada`, 'success');
    }
}

// Generar factura en PDF
function generarFacturaPDF() {
    // Configuración del documento PDF
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    
    // Información de la tienda
    const tiendaNombre = "Variedades Meche";
    const tiendaCorreo = "ugpmercedes1983@hotmail.es";
    const tiendaTelefono = "0988438198";
    const tiendaDireccion = "Coop municipal barrio 9 de octubre calle Morona Santiago e Imbabura";
    
    // Configuración de estilos
    const mainColor = [255, 107, 139]; // Color primario de tu tienda
    
    // Encabezado de la factura
    doc.setFontSize(20);
    doc.setTextColor(...mainColor);
    doc.text(tiendaNombre, 105, 20, { align: 'center' });
    
    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text(`Dirección: ${tiendaDireccion}`, 105, 28, { align: 'center' });
    doc.text(`Teléfono: ${tiendaTelefono} | Email: ${tiendaCorreo}`, 105, 32, { align: 'center' });
    
    // Línea decorativa
    doc.setDrawColor(...mainColor);
    doc.setLineWidth(0.5);
    doc.line(20, 38, 190, 38);
    
    // Título de factura
    doc.setFontSize(16);
    doc.setTextColor(40);
    doc.text('FACTURA', 105, 48, { align: 'center' });
    
    // Información de la factura
    const fecha = new Date();
    const fechaStr = fecha.toLocaleDateString();
    const horaStr = fecha.toLocaleTimeString();
    
    doc.setFontSize(10);
    doc.text(`Fecha: ${fechaStr} ${horaStr}`, 20, 55);
    doc.text(``, 20, 60);
    
    // Tabla de productos
    const headers = [["Producto", "Cantidad", "P. Unitario", "Subtotal"]];
    const data = carrito.map(item => [
        item.nombre,
        item.cantidad,
        `$${item.precioUnitario.toFixed(2)}`,
        `$${item.totalVenta.toFixed(2)}`
    ]);
    
    // Total
    const totalVenta = carrito.reduce((sum, item) => sum + item.totalVenta, 0);
    const totalGanancia = carrito.reduce((sum, item) => sum + item.ganancia, 0);
    
    data.push([
        { content: "TOTAL", colSpan: 3, styles: { fontStyle: 'bold', halign: 'right' } },
        { content: `$${totalVenta.toFixed(2)}`, styles: { fontStyle: 'bold' } }
    ]);
    
    // Generar la tabla
    doc.autoTable({
        startY: 65,
        head: headers,
        body: data,
        theme: 'grid',
        headStyles: {
            fillColor: mainColor,
            textColor: 255,
            fontStyle: 'bold'
        },
        alternateRowStyles: {
            fillColor: [255, 238, 242]
        },
        styles: {
            cellPadding: 3,
            fontSize: 9,
            valign: 'middle'
        },
        columnStyles: {
            0: { cellWidth: 'auto' },
            1: { cellWidth: 20, halign: 'center' },
            2: { cellWidth: 30, halign: 'right' },
            3: { cellWidth: 30, halign: 'right' }
        }
    });
    
    // Información adicional
    const finalY = doc.lastAutoTable.finalY + 10;
    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text(``, 20, finalY);
    doc.text("¡Gracias por su compra!", 105, finalY + 20, { align: 'center' });
    
    // Pie de página
    doc.setFontSize(8);
    doc.setTextColor(150);
    doc.text("Sistema de gestión Variedades Meche - Todos los derechos reservados", 105, 285, { align: 'center' });
    
    // Guardar el PDF
    doc.save(`Factura_VariedadesMeche_${fechaStr.replace(/\//g, '-')}.pdf`);
}

// Animación del carrito
function animateCart() {
    const cartIcon = document.querySelector('.cart-icon');
    cartIcon.style.transform = 'scale(1.2)';
    
    setTimeout(() => {
        cartIcon.style.transform = 'scale(1)';
    }, 300);
}

// Mostrar formulario para añadir producto
function showAddProductForm() {
    const modal = document.getElementById('add-product-modal');
    modal.style.display = 'flex';
    setTimeout(() => {
        modal.classList.add('show');
    }, 10);
}

// Cerrar modal de añadir producto
function closeAddProductModal() {
    const modal = document.getElementById('add-product-modal');
    modal.classList.remove('show');
    setTimeout(() => {
        modal.style.display = 'none';
    }, 300);
}

// Seleccionar imagen para nuevo producto
function selectImageForNewProduct() {
    const fileInput = document.getElementById('file-input');
    fileInput.value = '';
    
    fileInput.onchange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                document.getElementById('new-product-image').value = event.target.result;
                
                // Mostrar preview
                const previewContainer = document.getElementById('image-preview-container');
                previewContainer.innerHTML = `
                    <div class="image-preview">
                        <img src="${event.target.result}" alt="Preview">
                        <span>Imagen seleccionada</span>
                    </div>
                `;
            };
            reader.readAsDataURL(file);
        }
    };
    fileInput.click();
}

// Añadir nuevo producto
function addNewProduct(event) {
    event.preventDefault();
    
    const nombre = document.getElementById('new-product-name').value;
    const precioCompra = parseFloat(document.getElementById('new-product-buy').value);
    const precioVenta = parseFloat(document.getElementById('new-product-sell').value);
    const stock = parseInt(document.getElementById('new-product-stock').value);
    const categoria = document.getElementById('new-product-category').value;
    const imagen = document.getElementById('new-product-image').value || '';
    const destacado = document.getElementById('new-product-featured').checked;
    const nuevo = document.getElementById('new-product-new').checked;
    
    // Validaciones
    if (!nombre || isNaN(precioCompra) || isNaN(precioVenta) || isNaN(stock)) {
        showNotification('Por favor complete todos los campos correctamente', 'error');
        return;
    }
    
    if (precioCompra < 0 || precioVenta < 0) {
        showNotification('Los precios no pueden ser negativos', 'error');
        return;
    }
    
    if (stock < 0) {
        showNotification('El stock no puede ser negativo', 'error');
        return;
    }
    
    if (precioVenta < precioCompra) {
        if (!confirm('El precio de venta es menor que el de compra. ¿Desea continuar?')) {
            return;
        }
    }
    
    // Crear nuevo producto
    const nuevoProducto = {
        nombre,
        precioCompra,
        precioVenta,
        stock,
        categoria,
        imagen,
        destacado,
        nuevo
    };
    
    // Añadir a la lista de productos
    productos.push(nuevoProducto);
    productosFiltrados = [...productos];
    
    // Mostrar cambios
    mostrarProductos();
    closeAddProductModal();
    showNotification('Producto añadido con éxito', 'success');
    
    // Desplazarse al nuevo producto
    setTimeout(() => {
        const productosElements = document.querySelectorAll('.producto');
        if (productosElements.length > 0) {
            productosElements[productosElements.length - 1].scrollIntoView({
                behavior: 'smooth',
                block: 'nearest'
            });
        }
    }, 500);
}

// Mostrar notificación
function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-icon">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-times-circle' : 'fa-exclamation-circle'}"></i>
        </div>
        <div class="notification-content">
            <h4>${type === 'success' ? 'Éxito' : type === 'error' ? 'Error' : 'Aviso'}</h4>
            <p>${message}</p>
        </div>
        <button class="notification-close" onclick="this.parentElement.remove()">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 5000);
}

// Inicialización
document.addEventListener('DOMContentLoaded', () => {
    // Asegurar que todos los productos tienen las propiedades necesarias
    productos = productos.map(p => ({ 
        ...p, 
        imagen: p.imagen || '', 
        categoria: p.categoria || 'hair',
        destacado: p.destacado || false,
        nuevo: p.nuevo || false
    }));
    
    productosFiltrados = [...productos];
    mostrarProductos();
    setupCategoryFilters();
});
