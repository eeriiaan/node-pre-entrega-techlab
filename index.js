import { agregarProducto, eliminarProducto, obtenerProducto, obtenerProductos } from "./fakestoreAPI.js"

const argumentos = process.argv.slice(2);

const [method, resource, title, price, category] = argumentos;

if (method === "GET" && resource === "products"){
    obtenerProductos();

} else if(method === "GET" && resource && resource.includes("products/")){
    obtenerProducto(resource);

} else if (method === "POST" && resource === "products" && argumentos.length >= 5){
    const producto = {
        title: title,
        price: parseFloat(price), 
    };
    agregarProducto(producto);


} else if (method === "DELETE" && resource && resource.includes("products/")) {
    eliminarProducto(resource);


} else{
    console.log("❌ Comando erróneo o incompleto.");
    console.log("Uso:");
    console.log("- Consultar todos: npm run start GET products");
    console.log("- Consultar uno: npm run start GET products/<id>");
    console.log("- Crear: npm run start POST products <title> <price> <category>");
    console.log("- Eliminar: npm run start DELETE products/<id>");
}