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

## 📊 Gestión de Catálogo y Combos con Google Sheets

Para evitar modificar código manualmente cada vez que el cliente cambia precios, itinerarios, combos o textos de las actividades, el proyecto cuenta con un sistema de sincronización automatizado con Google Sheets que alimenta tanto las actividades como los combos de la plataforma.

### 1. Plantillas de Google Sheets
En la carpeta [`public/templates/`](public/templates/) se incluyen dos archivos modelo listos para usar:
1. **Actividades (`Tours`)**: [`public/templates/catalogo_actividades_template.csv`](public/templates/catalogo_actividades_template.csv)
2. **Combos y Paquetes (`Combos`)**: [`public/templates/catalogo_combos_template.csv`](public/templates/catalogo_combos_template.csv)

#### Configuración de la hoja en Google Sheets:
1. Crea una hoja de cálculo en Google Drive y nómbrala, por ejemplo, `4 Aventuras - Catálogo y Combos`.
2. Crea dos pestañas con los nombres exactos:
   - **`Tours`**: Importa allí el archivo `catalogo_actividades_template.csv`.
   - **`Combos`**: Importa allí el archivo `catalogo_combos_template.csv`.
3. Comparte la hoja como lectura: haz clic en **Compartir** y selecciona **"Cualquier usuario con el enlace puede leer"** (o en `Archivo` > `Compartir` > `Publicar en la web`).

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
> Si no se configura un ID de Google Sheets o no hay conexión a internet, el script utilizará automáticamente las plantillas locales de respaldo (`catalogo_actividades_template.csv` y `catalogo_combos_template.csv`) para que el proyecto nunca se rompa.

### 4. Formato de Columnas y Reglas de Precios

#### Secuencia de Precios (6 columnas):
Tanto en la pestaña `Tours` como en `Combos`, las columnas de precios siguen este orden estricto:
1. **`priceCOP`**: Tarifa base o individual en Pesos Colombianos (obligatorio, ej. `185.000` o `40.000`).
2. **`priceForCouplesCOP`**: Tarifa para parejas en COP en vehículos compartidos (ej. `238.000` o `CUATRIMOTO BÁSICO`).
3. **`priceUSD`**: Tarifa individual en Dólares USD (opcional). Si se deja vacía, se calcula automáticamente (`priceCOP / 3184`).
4. **`priceForCouplesUSD`**: Tarifa manual para parejas en Dólares USD (opcional). Si se deja vacía, se calcula automáticamente (`priceForCouplesCOP / 3184`).
5. **`priceEUR`**: Tarifa individual en Euros EUR (opcional). Si se deja vacía, se calcula automáticamente (`priceCOP / 3576`).
6. **`priceForCouplesEUR`**: Tarifa manual para parejas en Euros EUR (opcional). Si se deja vacía, se calcula automáticamente (`priceForCouplesCOP / 3576`).

#### Columnas Específicas de Combos (`Combos`):
- **`toursPermitidos`**: IDs de los tours o rutas de cuatrimoto vinculadas al combo, separados por barra vertical (ej. `2` o `2 | 4`). Esto restringe y guía la selección del vehículo en el modal de reserva.
- **`servicePermitidos`**: IDs de servicios adicionales vinculados.

#### Formato de Listas y Campos Complejos:
- **Características / Incluidos / Requisitos:** Separa cada ítem con una barra vertical `|`. Puedes incluir opcionalmente el icono de Lucide separado por `:` (ej: `Almuerzo campestre:Sandwich | Casco DOT:HardHat`). Si no se indica icono, se asigna uno automáticamente por palabras clave.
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

Descarga y procesa la información de Google Sheets (pestañas `Tours` y `Combos`) o plantillas locales de respaldo, valida los tipos con Zod y genera los archivos de datos estáticos en `src/data/tours.generated.js`, `tours.generated.json`, `combos.generated.js` y `combos.generated.json`.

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
