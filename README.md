# Guía de Inicio del Proyecto

Este proyecto fue inicializado con [Create React App](https://github.com/facebook/create-react-app) y configurado con [@craco/craco](https://craco.js.org/), Tailwind CSS y componentes de shadcn/ui.

---

## 🚀 Inicio Rápido en Local

El gestor de paquetes principal de este proyecto es **Yarn** (`yarn@1.22.22`).

### 1. Instalación de Dependencias

```bash
yarn install
# o con npx si no tienes yarn instalado globalmente:
npx --yes yarn install
```

### 2. Levantar el Servidor de Desarrollo

Tienes varias alternativas para iniciar la aplicación:

#### Opción A: Usar Yarn (Recomendado)
```bash
yarn start
```
> [!TIP]
> Si recibes el error *`"yarn: El término 'yarn' no se reconoce..."`*, puedes ejecutar Yarn sin instalarlo globalmente usando `npx`:
> ```bash
> npx --yes yarn start
> ```

#### Opción B: Usar npm directamente
Como `npm` viene instalado con Node.js y los scripts delegan en `@craco/craco`, puedes ejecutar:
```bash
npm start
```

#### Opción C: Habilitar Yarn de forma permanente en tu sistema
Para poder usar `yarn` en cualquier momento sin prefijos:
- **Instalarlo globalmente vía npm:**
  ```bash
  npm install -g yarn
  ```
- **O habilitar Corepack (incluido en Node.js):**
  ```bash
  corepack enable
  ```
Una vez ejecutado cualquiera de los dos, ya puedes correr:
```bash
yarn start
```

La aplicación estará disponible en [http://localhost:3000](http://localhost:3000).

---

## 📊 Gestión de Actividades con Google Sheets

Para evitar modificar código manualmente cada vez que el cliente cambia precios, itinerarios o textos de las actividades, el proyecto cuenta con un sistema de sincronización automatizado con Google Sheets.

### 1. Plantilla de Google Sheets
- Se incluye un archivo modelo en [`public/templates/catalogo_actividades_template.csv`](public/templates/catalogo_actividades_template.csv).
- Para comenzar en Google Sheets:
  1. Crea una nueva hoja de cálculo en Google Drive y nómbrala, por ejemplo, `4 Aventuras - Catálogo de Tours`.
  2. Nombra la pestaña principal como `Tours`.
  3. Importa el archivo CSV (`Archivo` > `Importar` > `Subir` > seleccionar `catalogo_actividades_template.csv`).
  4. Comparte la hoja como lectura: haz clic en **Compartir** y selecciona **"Cualquier usuario con el enlace puede leer"** (o en `Archivo` > `Compartir` > `Publicar en la web`).

### 2. Configurar el ID en `.env`
Copia el ID de tu hoja de cálculo desde la URL del navegador:
`https://docs.google.com/spreadsheets/d/`**`1a2B3c4D5e6F...`**`/edit`

Y colócalo en tu archivo `.env`:
```env
REACT_APP_GOOGLE_SHEET_ID=tu_id_de_google_sheet_aqui
```

### 3. Sincronizar el Catálogo
Ejecuta en tu terminal:

```bash
yarn sync:catalog
# o con npm:
npm run sync:catalog
```

> [!NOTE]
> Si no se configura un ID de Google Sheets o no hay conexión a internet, el script utilizará automáticamente la plantilla local de respaldo para que el proyecto nunca se rompa.

### 4. Formato de Columnas en la Hoja
Para mantener la hoja en una sola fila por tour sin complicaciones para el cliente:
- **Columnas de Precios (en orden):**
  - `priceCOP`: Tarifa individual o precio base en COP (ej. `185.000`).
  - `priceForCouplesCOP`: Tarifa de pareja en COP para vehículos compartidos (ej. `238.000` o `4 Puestos` en Buggy).
  - `priceUSD`: Precio opcional en Dólares USD (número, ej. `46`).
  - `priceEUR`: Precio opcional en Euros EUR (número, ej. `42`). Si se deja vacío, la web lo calcula automáticamente desde el precio COP.
- **Características / Incluidos / Requisitos:** Separa cada ítem con una barra vertical `|`. Puedes incluir opcionalmente el nombre del icono de Lucide separado por `:` (ej: `Almuerzo campestre:Sandwich | Casco DOT:HardHat`). Si no se indica icono, se asigna uno automáticamente según palabras clave.
- **Itinerario:** Formato `Paso:Actividad:Descripción` separados por `|` (ej: `1:Bienvenida:Recepción y registro | 2:Ruta:Off-road por senderos`).
- **Galería:** Rutas o URLs separadas por `|` (ej: `../img/nivel 2/1.webp | ../img/nivel 2/2.webp`).

---

## 🛠️ Scripts Disponibles

En el directorio del proyecto puedes ejecutar:

### `yarn start` (o `npm start`)

Inicia la aplicación en modo de desarrollo.\
Abre [http://localhost:3000](http://localhost:3000) para verla en tu navegador.

La página se recargará automáticamente cada vez que realices cambios en el código.\
Cualquier error de compilación o de lint se mostrará directamente en la consola.

### `yarn test` (o `npm test`)

Lanza el ejecutor de pruebas en modo interactivo de observación (*watch mode*).\
Consulta la sección oficial sobre [ejecución de pruebas](https://facebook.github.io/create-react-app/docs/running-tests) para más información.

### `yarn sync:catalog` (o `npm run sync:catalog`)

Descarga y procesa la información de la hoja de Google Sheets (o plantilla local de respaldo), valida los tipos con Zod y genera los archivos de datos estáticos en `src/data/tours.generated.js` y `tours.generated.json`.

### `yarn build` (o `npm run build`)

Compila la aplicación optimizada para producción dentro de la carpeta `build/`.\
Empaqueta React correctamente en modo producción y optimiza la compilación para obtener el máximo rendimiento.

El código resultante se minifica y los nombres de los archivos incluyen hashes de caché.\
¡Tu aplicación estará lista para desplegarse!

Consulta la sección sobre [despliegue](https://facebook.github.io/create-react-app/docs/deployment) para conocer más detalles.

### `yarn eject` (o `npm run eject`)

> [!WARNING]
> **Esta es una operación unidireccional. ¡Una vez que ejecutas `eject`, no hay marcha atrás!**

Si las decisiones de configuración predeterminadas no se ajustan a tus necesidades, puedes usar `eject` en cualquier momento. Este comando desvinculará la dependencia única de compilación del proyecto.

En su lugar, copiará todos los archivos de configuración y dependencias transitivas (webpack, Babel, ESLint, etc.) directamente en tu proyecto para darte control total. Todos los comandos seguirán funcionando, pero apuntarán a las configuraciones copiadas. No suele ser necesario ejecutar `eject`, especialmente considerando que este proyecto ya cuenta con CRACO para personalizar la configuración de forma modular.

---

## 📚 Más Información

- [Documentación de Create React App](https://facebook.github.io/create-react-app/docs/getting-started)
- [Documentación oficial de React](https://reactjs.org/)
- [División de Código (Code Splitting)](https://facebook.github.io/create-react-app/docs/code-splitting)
- [Análisis del Tamaño del Bundle](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)
- [Creación de Aplicaciones Web Progresivas (PWA)](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)
- [Configuración Avanzada](https://facebook.github.io/create-react-app/docs/advanced-configuration)
- [Solución de problemas: Error al minificar en build](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
