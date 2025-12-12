// SISTEMA DE FACTURACIÓN PARA TIENDA

// MÓDULO DE ENTRADA DE DATOS (simulación de readline)
const readline = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
});

// Función para preguntar al usuario
const preguntar = (texto) => new Promise(resolve => {
    readline.question(texto, respuesta => resolve(respuesta));
});

// Arreglo para almacenar los productos ingresados
let productos = [];

// IVA actual (16%)
const IVA_PORCENTAJE = 0.16;


// FUNCIONES PRINCIPALES

 // 1. Ingreso de productos

async function ingresarProducto() {
    console.log(" INGRESO DE PRODUCTO ");

    const nombre = await preguntar("Nombre del producto: ");
    const precio = parseFloat(await preguntar("Precio unitario: "));
    const cantidad = parseInt(await preguntar("Cantidad: "), 10);

    if (isNaN(precio) || isNaN(cantidad) || precio <= 0 || cantidad <= 0) {
        console.log("Datos inválidos. No se agregó el producto.");
        return;
    }

    const producto = {
        nombre,
        precio,
        cantidad,
        subtotal: precio * cantidad
    };

    productos.push(producto);
    console.log(`✅ Producto "${nombre}" agregado.`);
}


 // 2. Calcular subtotal de la compra

function calcularSubtotal() {
    return productos.reduce((sum, prod) => sum + prod.subtotal, 0);
}

/**
 * 3. Calcular IVA
 */
function calcularIVA(subtotal) {
    return subtotal * IVA_PORCENTAJE;
}

/**
 * 4. Aplicar descuento según monto
 * Reglas de ejemplo:
 * - Más de $1000: 15%
 * - Más de $500: 10%
 * - Más de $200: 5%
 * - Menos de $200: 0%
 */
function aplicarDescuento(subtotal) {
    if (subtotal > 1000) return 0.15;
    if (subtotal > 500) return 0.10;
    if (subtotal > 200) return 0.05;
    return 0;
}

// 5. Mostrar resumen de la compra

function mostrarResumen() {
    if (productos.length === 0) {
        console.log("No hay productos en la factura.");
        return;
    }

    console.log("=================================");
    console.log("RESUMEN DE FACTURA");
    console.log("=================================");

    productos.forEach((prod, index) => {
        console.log(`${index + 1}. ${prod.nombre}`);
        console.log(`   Cantidad: ${prod.cantidad} x $${prod.precio.toFixed(2)} = $${prod.subtotal.toFixed(2)}`);
    });

    const subtotal = calcularSubtotal();
    const descuentoPorcentaje = aplicarDescuento(subtotal);
    const descuentoMonto = subtotal * descuentoPorcentaje;
    const subtotalConDescuento = subtotal - descuentoMonto;
    const iva = calcularIVA(subtotalConDescuento);
    const total = subtotalConDescuento + iva;

    console.log("---------------------------------");
    console.log(`Subtotal:               $${subtotal.toFixed(2)}`);
    if (descuentoMonto > 0) {
        console.log(`Descuento (${descuentoPorcentaje * 100}%):      -$${descuentoMonto.toFixed(2)}`);
        console.log(`Subtotal con descuento: $${subtotalConDescuento.toFixed(2)}`);
    }
    console.log(`IVA (${IVA_PORCENTAJE * 100}%):              $${iva.toFixed(2)}`);
    console.log(`TOTAL A PAGAR:          $${total.toFixed(2)}`);
    console.log("=================================");
}

/**
 * 6. Menú principal
 */
async function menu() {
    let opcion;
    do {
        console.log("== MENÚ PRINCIPAL ==");
        console.log("1. Agregar producto");
        console.log("2. Ver resumen de factura");
        console.log("3. Salir");
        
        opcion = await preguntar("Seleccione una opción: ");

        switch (opcion) {
            case '1':
                await ingresarProducto();
                break;
            case '2':
                mostrarResumen();
                break;
            case '3':
                console.log("¡Gracias por usar el sistema de facturación!");
                break;
            default:
                console.log("Opción no válida.");
        }
    } while (opcion !== '3');
    readline.close();
}

// ============================================
// INICIO DEL PROGRAMA
// ============================================
console.log("🛒 SISTEMA DE FACTURACIÓN PARA TIENDA");
console.log("IVA actual: 16%");
console.log("Descuentos aplicables según monto total.");
menu();