import { translateCategory } from './traducciones.js';

const BASE_URL = "https://fakestoreapi.com";

function applyTranslation(data) {
    if (Array.isArray(data)) {
       
        return data.map(product => ({
            ...product,
            category: translateCategory(product.category)
        }));
    } else if (data && data.category) {
   
        data.category = translateCategory(data.category);
        return data;
    }
    return data;
}


export async function obtenerProductos () {
    try{
        const response = await fetch(`${BASE_URL}/products`,{
            method: "GET"
        });

        const data = await response.json();
        const translatedData = applyTranslation(data); 

        console.log(`✅ Los productos son: `);
        console.log(JSON.stringify(translatedData, null, 2)); 

    }catch(error){
        console.error("💥 Error al obtener todos los productos:", error.message);
    }
}


export async function obtenerProducto(resource) {
    try{
        const response = await fetch(`${BASE_URL}/${resource}`,{
            method: "GET"
        });

        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();
        const translatedData = applyTranslation(data); 

        console.log(`✅ La información del producto es: `);
        console.log(JSON.stringify(translatedData, null, 2));

    }catch(error){
        console.error("💥 Error al obtener el producto:", error.message);
    }
}


export async function agregarProducto(producto) {
    try{
        const response = await fetch(`${BASE_URL}/products`, {
            method: "POST",
            headers: {
                "Content-Type" : "application/json" 
            },
            body: JSON.stringify(producto)
        });

        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();
        console.log("✅ Producto agregado de manera exitosa:");
        console.log(JSON.stringify(data, null, 2));

    }catch(error){
        console.error("💥 Error al agregar producto:", error.message);
    }
}


export async function eliminarProducto(resource) {
    try{
        const response = await fetch(`${BASE_URL}/${resource}`,{
            method: "DELETE"
        });
        
        if (!response.ok) {
             throw new Error(`Error HTTP: ${response.status} ${response.statusText}`);
        }
        
        const data = await response.json(); 
        console.log("✅ Producto eliminado con éxito:");
        console.log(JSON.stringify(data, null, 2));

    }catch(error){
        console.error("💥 Error al eliminar producto:", error.message);
    }
}

export async function actualizarProducto(producto) {
    try{
        const response = await fetch(`${BASE_URL}/products/${producto.id}`,{
            method: "PUT",
            headers: {
               "Content-Type" : "application/json"
            },
            body: JSON.stringify(producto)
        });

        if (!response.ok) {
             throw new Error(`Error HTTP: ${response.status} ${response.statusText}`);
        }
        
        const data = await response.json();
        console.log("✅ Producto actualizado con éxito:");
        console.log(JSON.stringify(data, null, 2));

    }catch(error){
        console.error("💥 Error al actualizar producto:", error.message);
    }

}