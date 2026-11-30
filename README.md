# Galería de los elementos

Galería de imágenes interactiva con filtrado por categorías y vista ampliada en ventana modal. Desarrollada con HTML, CSS y JavaScript nativo, sin librerías ni frameworks.

**[Ver demo en vivo]**
https://colasjv.github.io/galeria-imagenes/



## Características

- Filtrado de imágenes por categoría (agua, fuego y tierra) con opción de mostrar todas.
- Vista ampliada de cada imagen en una ventana modal.
- Cierre de la ventana modal con botón o haciendo clic fuera de la imagen.
- Diseño adaptable a distintos tamaños de pantalla.

## Tecnologías

- **HTML5** semántico
- **CSS3**: Flexbox, transiciones y diseño adaptable
- **JavaScript (ES6+)**: manipulación del DOM y gestión de eventos

## Detalles técnicos

- **Filtrado reutilizable:** una única función parametrizada, `filtrarFotos(tipo)`, gestiona todas las categorías, lo que evita duplicar código y facilita añadir categorías nuevas.
- **Separación entre categoría y estado:** cada imagen mantiene su clase de categoría de forma permanente, y la visibilidad se controla con una clase de estado independiente (`oculto`).
- **Cierre por clic exterior:** la ventana modal identifica el elemento pulsado mediante `event.target` y solo se cierra cuando el clic se produce fuera de la imagen.
- **Orden de la cascada CSS:** las clases de estado se declaran al final de la hoja de estilos para garantizar que prevalecen sobre las reglas de maquetación.

## Estructura del proyecto

```
galeria-elementos/
├── index.html
├── style.css
├── main.js
└── img/
```

## Ejecución en local

1. Clona el repositorio:
   ```
    https://github.com/colasjv/galeria-imagenes.git
   ```
2. Abre `index.html` en el navegador. No requiere instalación ni dependencias.

## Posibles mejoras

- Navegación entre imágenes dentro de la ventana modal (anterior y siguiente) y cierre con la tecla Escape.
- Carga de las imágenes desde un archivo de datos en lugar de escribirlas en el HTML.
- Animaciones de entrada al filtrar.

## Autor

**colasjv** · [GitHub] https://github.com/colasjv
