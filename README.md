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
