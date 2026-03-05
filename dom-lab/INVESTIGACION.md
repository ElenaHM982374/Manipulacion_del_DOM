Práctica: Manipulación del DOM — Investigación
=============================================

1) ¿Qué es el DOM y por qué se manipula con JavaScript?
-------------------------------------------------------
El DOM (Document Object Model) es una representación en forma de árbol de un documento HTML, donde cada etiqueta es un nodo con propiedades y relaciones. JavaScript manipula el DOM para leer y modificar dinámicamente contenido, estilos, atributos y estructura, permitiendo construir interfaces interactivas sin recargar la página. Esto hace posible responder a eventos del usuario, actualizar datos y mejorar la experiencia de uso en tiempo real.

Parte A — Respuestas
--------------------
1. Diferencia entre textContent e innerHTML
   - textContent establece u obtiene el texto plano de un nodo, escapando cualquier posible HTML (no se interpreta como etiquetas); es más seguro y rápido para insertar texto.
   - innerHTML interpreta la cadena como HTML y reemplaza el contenido del elemento, permitiendo insertar nodos/etiquetas; implica más coste y riesgos si se usa con entradas no confiables (XSS).

2. ¿Qué hace classList.toggle()?
   - Alterna la presencia de una clase en un elemento. Si la clase no existe, la agrega; si existe, la quita. También acepta un segundo parámetro booleano para forzar agregar (true) o quitar (false).

3. ¿Qué es dataset y para qué sirve?
   - dataset es una interfaz para acceder a los atributos data-* de un elemento (ej. data-id, data-user). Permite leer/escribir metadatos personalizados desde JavaScript de forma tipada como propiedades (element.dataset.id).

Parte B — Respuestas
--------------------
1. Diferencia entre append, prepend y appendChild
   - append: inserta uno o varios nodos o cadenas al final del elemento. Acepta Node y DOMString. No devuelve el nodo insertado.
   - prepend: inserta uno o varios nodos o cadenas al inicio del elemento. Acepta Node y DOMString.
   - appendChild: inserta un único nodo al final del elemento. Solo acepta Node y devuelve el nodo insertado. Lanza error si el argumento no es un nodo.

2. ¿Qué es delegación de eventos y por qué mejora el rendimiento?
   - Es una técnica donde se añade un único listener en un ancestro común para manejar eventos de múltiples elementos hijos (presentes o futuros), aprovechando el bubbling. Reduce la cantidad de listeners individuales, disminuye uso de memoria, simplifica el código y funciona con elementos creados dinámicamente sin volver a registrar eventos.

Mini reto — Explicación (5–8 líneas)
------------------------------------
Se implementaron dos opciones: Búsqueda y Persistencia. La barra de búsqueda filtra en tiempo real por título o etiqueta recorriendo cada .news-item y comprobando coincidencias (includes) en minúsculas; para ocultar/mostrar se usa style.display. Para persistencia, se serializa el estado de la lista en localStorage bajo la clave dom-lab:news-items, guardando id, title, tag y featured. En el arranque se restauran los elementos creando nodos con createElement (sin innerHTML) para evitar riesgos XSS. Al destacar o eliminar mediante delegación en la lista, se sincroniza el storage con el DOM. También se añadió un botón para limpiar el almacenamiento.

Fuentes recomendadas (MDN)
--------------------------
- DOM: https://developer.mozilla.org/es/docs/Web/API/Document_Object_Model
- querySelector: https://developer.mozilla.org/es/docs/Web/API/Document/querySelector
- dataset: https://developer.mozilla.org/es/docs/Web/API/HTMLElement/dataset
- textContent: https://developer.mozilla.org/es/docs/Web/API/Node/textContent
- innerHTML: https://developer.mozilla.org/es/docs/Web/API/Element/innerHTML
- classList: https://developer.mozilla.org/es/docs/Web/API/Element/classList
- setAttribute: https://developer.mozilla.org/es/docs/Web/API/Element/setAttribute
- createElement: https://developer.mozilla.org/es/docs/Web/API/Document/createElement
- append / prepend: https://developer.mozilla.org/es/docs/Web/API/Element/append
- appendChild: https://developer.mozilla.org/es/docs/Web/API/Node/appendChild
- Event delegation: https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Building_blocks/Events#event_delegation
