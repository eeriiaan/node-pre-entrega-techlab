// Mapeo de categorías en inglés (de FakeStore) a español.
export const CATEGORY_TRANSLATIONS = {
    "electronics": "Electrónica",
    "jewelery": "Joyería",
    "men's clothing": "Ropa de Hombre",
    "women's clothing": "Ropa de Mujer"
    // Puedes agregar más traducciones aquí si FakeStore tuviera más categorías
};

// Función para traducir una sola categoría
export const translateCategory = (englishCategory) => {
    // Busca la traducción, si no existe, devuelve la original en inglés
    return CATEGORY_TRANSLATIONS[englishCategory] || englishCategory;
};