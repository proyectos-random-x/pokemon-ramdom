# 🎮 ¡Adivina el Pokémon! - Un Juego con React y Vite

¡Hola! 👋 ¡Bienvenido a este pequeño pero divertido proyecto! Hemos creado un juego simple para adivinar Pokémon utilizando tecnologías modernas de desarrollo web. Es una excelente oportunidad para que explores y aprendas cómo funciona **React**.

Este proyecto fue creado pensando en estudiantes y entusiastas que quieren ver un ejemplo práctico y sencillo de cómo se conectan las diferentes partes de una aplicación React.

## 🚀 Tecnologías Utilizadas

Este proyecto está construido con un conjunto de herramientas modernas que son muy populares en el mundo del desarrollo front-end:

- **React:** Una biblioteca para construir interfaces de usuario interactivas.
- **Vite:** Un entorno de desarrollo increíblemente rápido que te permite ver tus cambios al instante.
- **TypeScript:** Un superconjunto de JavaScript que añade tipos estáticos, ayudando a prevenir errores antes de que ocurran.
- **pnpm:** Un gestor de paquetes rápido y eficiente en el uso del espacio en disco.

---

## 🏁 Empezando: Tu Guía de Instalación

Para poder ejecutar este proyecto en tu computadora, solo necesitas seguir unos simples pasos.

### Prerrequisitos

Asegúrate de tener instalado lo siguiente en tu sistema:
1.  **Node.js:** Es el entorno que nos permite ejecutar JavaScript fuera del navegador. Puedes descargarlo desde [nodejs.org](https://nodejs.org/).
2.  **pnpm:** Es nuestro gestor de paquetes. Después de instalar Node.js, puedes instalar `pnpm` abriendo tu terminal y ejecutando:
    ```bash
    npm install -g pnpm
    ```

### Pasos de Instalación

1.  **Clona el Repositorio:** Primero, descarga todo el código fuente. Puedes hacerlo usando `git` o descargando el archivo ZIP desde GitHub.
    ```bash
    git clone https://github.com/tu-usuario/vite-react.git
    ```
    *(Reemplaza `tu-usuario` con el nombre de usuario correcto o la URL del repositorio)*

2.  **Entra en la Carpeta del Proyecto:**
    ```bash
    cd vite-react
    ```

3.  **Instala las Dependencias:** Este comando leerá el archivo `package.json` y descargará todas las bibliotecas necesarias para que el proyecto funcione.
    ```bash
    pnpm install
    ```

¡Y eso es todo! Con estos pasos, ya tienes todo listo para empezar a jugar y a modificar el código.

---

## 🛠️ Uso y Modificación

Ahora que tienes todo instalado, ¡es hora de la acción!

### Iniciar el Servidor de Desarrollo

Para ver la aplicación en tu navegador, ejecuta el siguiente comando:
```bash
pnpm run dev
```
Este comando iniciará un servidor local (generalmente en `http://localhost:5173`). Abre esa dirección en tu navegador y verás el juego funcionando.

**¡Lo mejor de todo!** Gracias a Vite, cada vez que guardes un cambio en un archivo, la página se actualizará automáticamente. ¡Así puedes ver los resultados de tus modificaciones al instante!

### ¿Quieres ver cómo funciona el Linting?

El "linting" es el proceso de revisar el código en busca de errores de estilo o programación. Para ejecutar el linter, usa:
```bash
pnpm run lint
```

---

## 📂 Estructura del Proyecto

Entender cómo están organizados los archivos es clave para poder modificar el proyecto. Aquí te explicamos las carpetas y archivos más importantes:

-   `vite-react/`
    -   `public/`: Aquí van los archivos estáticos que no se procesan, como el ícono de Vite (`vite.svg`).
    -   `src/`: ¡La carpeta más importante! Aquí vive todo el código de nuestra aplicación.
        -   `assets/`: Contiene recursos como imágenes o logos (`react.svg`).
        -   `components/`: ¡El corazón de React! Aquí guardamos pequeñas piezas reutilizables de la interfaz.
            -   `pokemon-display.tsx`: Muestra la imagen del Pokémon (oculta al principio).
            -   `pokemon-form.tsx`: El formulario donde escribes tu respuesta.
            -   `pokemon-result.tsx`: Muestra si tu respuesta fue correcta o no.
            -   `spinner.tsx`: Un ícono de carga que aparece mientras se obtiene un nuevo Pokémon.
        -   `hooks/`: Contiene nuestros "Custom Hooks", que son funciones especiales para encapsular y reutilizar lógica.
            -   `use-game-manager.ts`: ¡La mente del juego! Gestiona toda la lógica: pedir un Pokémon, comprobar la respuesta, etc.
        -   `services/`: Se encarga de la comunicación con servicios externos, como la API de Pokémon.
            -   `pokemon.service.ts`: Contiene la función para obtener un Pokémon aleatorio.
        -   `types/`: Define las "formas" de nuestros datos usando TypeScript.
            -   `pokemon.interface.ts`: Describe cómo es un objeto Pokémon (qué propiedades tiene).
        -   `App.tsx`: Es el componente principal que une a todos los demás componentes.
        -   `main.tsx`: Es el punto de entrada. Aquí le decimos a React dónde debe renderizar nuestra aplicación en el HTML.
    -   `index.html`: La única página HTML. La aplicación de React se "monta" dentro de esta página.
    -   `package.json`: Define el proyecto, sus dependencias y los comandos que podemos ejecutar.
    -   `tsconfig.json`: Archivo de configuración para TypeScript.

---

## 🚀 Despliegue (Deploy)

¿Has hecho cambios geniales y quieres compartir tu versión del juego con el mundo? ¡Genial! Para ello, necesitas "construir" una versión optimizada de tu aplicación.

1.  **Construye la Aplicación:**
    ```bash
    pnpm run build
    ```
    Este comando creará una nueva carpeta llamada `dist/` con todos los archivos optimizados (HTML, CSS, JS) listos para producción.

2.  **Sube tu Proyecto:**
    El contenido de la carpeta `dist/` es lo que necesitas para subir a un servicio de hosting. Algunas opciones gratuitas y muy fáciles de usar para proyectos como este son:
    -   [Vercel](https://vercel.com/)
    -   [Netlify](https://www.netlify.com/)
    -   [GitHub Pages](https://pages.github.com/)

Simplemente arrastra y suelta la carpeta `dist` en su plataforma, ¡y listo!

---

¡Esperamos que disfrutes explorando y modificando este proyecto! Es una base excelente para experimentar y seguir aprendiendo sobre el ecosistema de React. ¡Diviértete! 🎉