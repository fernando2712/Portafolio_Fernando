# Guía de Despliegue en Hostinger (`public_html`)

El portafolio **VERDANT** es un sitio web estático convencional (HTML5, CSS3, JavaScript ES6+, SVG y Canvas) con rutas 100% relativas. No requiere Node.js, Docker, bases de datos externas ni configuración de servidor backend.

## Pasos para subirlo a Hostinger Premium Web Hosting

1. **Accede a hPanel:**
   - Inicia sesión en tu cuenta de Hostinger y entra a **Sitios web** → **Administrar**.
2. **Abre el Administrador de Archivos:**
   - En el panel lateral busca **Archivos** → **Administrador de archivos**.
   - Ingresa a la carpeta **`public_html`**.
3. **Limpia archivos previos (opcional):**
   - Si existe un archivo `default.php` o una versión anterior de prueba que ya no necesites, elimínalo o respáldalo antes de subir el nuevo sitio.
4. **Sube el paquete de producción:**
   - Haz clic en **Subir** (icono de nube/flecha hacia arriba) y selecciona el archivo **`CV_VERDANT_Hostinger.zip`**.
5. **Extrae el archivo ZIP:**
   - Haz clic derecho sobre `CV_VERDANT_Hostinger.zip` → **Extract**.
   - Especifica `.` (la carpeta actual `public_html`) como destino para que `index.html`, `css/`, `js/`, `data/` y `assets/` queden directamente en la raíz de `public_html`.
6. **Verifica el sitio en vivo:**
   - Abre tu dominio en el navegador (en computadora y celular).
   - Comprueba que cargan las secciones, el selector de tema oscuro/claro, las capturas de proyectos, las ventanas modales y la vista previa/descarga de `assets/docs/CV_Harvard.pdf`.

> **Compatibilidad local y en la nube:**  
> Al utilizar rutas relativas y scripts compatibles sin dependencias de servidor, el sitio funciona tanto al abrir `index.html` directamente en tu computadora como al subirlo a Hostinger (`http://` o `https://`).
