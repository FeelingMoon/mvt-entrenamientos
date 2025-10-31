# 🏃 Registro de Entrenamientos - My Virtual Trainer

Aplicación web para el registro, edición y visualización de entrenamientos en tiempo real. Desarrollada con Vue 3, TypeScript y Firebase Firestore.

## 🌐 Demo en Vivo

**Aplicación desplegada:** [https://mvt-entrenamientos.web.app](https://mvt-entrenamientos.web.app)

## 📋 Descripción del Proyecto

Esta aplicación permite a los usuarios:

- Registrar entrenamientos con fecha, duración y distancia
- Editar entrenamientos existentes
- Eliminar entrenamientos
- Visualizar el historial en tiempo real
- Interfaz moderna con diseño tipo cards

## 🛠️ Tecnologías Utilizadas

- **Vue 3** - Framework JavaScript progresivo
- **TypeScript** - Tipado estático para JavaScript
- **Firebase Firestore** - Base de datos en tiempo real
- **Firebase Hosting** - Hosting para aplicaciones web
- **Vite** - Build tool de nueva generación
- **ESLint + Prettier** - Linting y formateo de código

## 📦 Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:

- **Node.js** versión 18.x o superior ([Descargar](https://nodejs.org/))
- **npm** (viene con Node.js)
- **Git** ([Descargar](https://git-scm.com/))
- Una cuenta de **Firebase** ([Crear cuenta](https://firebase.google.com/))

Verificar instalaciones:

```bash
node --version
npm --version
git --version
```

## 🚀 Instalación

### 1. Clonar el repositorio

```bash
git clone https://github.com/tu-usuario/mvt-entrenamientos.git
cd mvt-entrenamientos
```

### 2. Instalar dependencias

```bash
npm install
```

## ⚙️ Configuración

### 1. Crear proyecto en Firebase

1. Ve a [Firebase Console](https://console.firebase.google.com/)
2. Haz clic en "Agregar proyecto"
3. Nombre del proyecto: `mvt-entrenamientos` (o el que prefieras)
4. Deshabilita Google Analytics (opcional)
5. Haz clic en "Crear proyecto"

### 2. Configurar Firestore Database

1. En el menú lateral, ve a **"Firestore Database"**
2. Haz clic en **"Crear base de datos"**
3. Selecciona **"Comenzar en modo de prueba"**
4. Elige la ubicación más cercana (ej: `us-central`)
5. Haz clic en **"Habilitar"**

### 3. Obtener credenciales de Firebase

1. En la página principal del proyecto, haz clic en el ícono **web** `</>`
2. Registra tu app con el nombre: `MVT Web App`
3. **NO** marques "Firebase Hosting" (se configurará después)
4. Haz clic en **"Registrar app"**
5. **Copia** el objeto `firebaseConfig` que aparece

### 4. Configurar credenciales en el proyecto

Abre el archivo `src/firebase/config.ts` y reemplaza con tus credenciales:

```typescript
import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: 'TU_API_KEY',
  authDomain: 'TU_PROJECT_ID.firebaseapp.com',
  projectId: 'TU_PROJECT_ID',
  storageBucket: 'TU_PROJECT_ID.appspot.com',
  messagingSenderId: 'TU_MESSAGING_SENDER_ID',
  appId: 'TU_APP_ID',
}

const db = getFirestore(initializeApp(firebaseConfig))

export { db }
```

### 5. Instalar Firebase CLI

```bash
npm install -g firebase-tools
```

### 6. Iniciar sesión en Firebase

```bash
firebase login
```

Se abrirá tu navegador para autenticarte con tu cuenta de Google.

### 7. Inicializar Firebase en el proyecto

```bash
firebase init
```

Selecciona las siguientes opciones:

```
? Which Firebase features do you want to set up?
❯ ◉ Firestore
  ◉ Hosting

? Please select an option:
❯ Use an existing project

? Select a default Firebase project:
❯ tu-proyecto-id

? What file should be used for Firestore Rules?
❯ firestore.rules (presiona Enter)

? What file should be used for Firestore indexes?
❯ firestore.indexes.json (presiona Enter)

? What do you want to use as your public directory?
❯ dist (IMPORTANTE: escribe "dist")

? Configure as a single-page app?
❯ Yes

? Set up automatic builds and deploys with GitHub?
❯ No

? File dist/index.html already exists. Overwrite?
❯ No
```

## 💻 Desarrollo Local

### Iniciar servidor de desarrollo

```bash
npm run dev
```

La aplicación estará disponible en: `http://localhost:5173/`

### Otros comandos útiles

```bash
# Compilar para producción
npm run build

# Previsualizar build de producción
npm run preview

# Ejecutar linter
npm run lint

# Formatear código
npm run format
```

## 🚀 Despliegue a Producción

### 1. Compilar el proyecto

```bash
npm run build
```

Este comando genera la carpeta `dist/` con los archivos optimizados.

### 2. Desplegar a Firebase Hosting

```bash
firebase deploy
```

O solo desplegar hosting:

```bash
firebase deploy --only hosting
```

### 3. Obtener URL de la aplicación

Después del despliegue, verás una salida similar a:

```
✔ Deploy complete!

Hosting URL: https://tu-proyecto-id.web.app
```

### Despliegues posteriores

Para actualizar la aplicación después de hacer cambios:

```bash
npm run build && firebase deploy
```

## 📁 Estructura del Proyecto

```
mvt-entrenamientos/
├── src/
│   ├── assets/
│   │   ├── app.css                       # CSS que da estilo a la ventana principal de la app
│   │   ├── base.css                      # CSS padre del principal, autogenerado con el proyecto
│   │   ├── formularioe.css               # CSS que da estilo al componente del formulario
│   │   ├── listae.css                    # CSS que da estilo al componente de la lista
│   │   ├── logo.ico                      # Logo de la aplicación generado con Gemini AI
│   │   └── main.css                      # CSS principal, autogenerado (Hereda de base.css)
│   ├── components/
│   │   ├── FormularioEntrenamiento.vue   # Formulario de registro/edición
│   │   └── ListaEntrenamientos.vue       # Lista de entrenamientos
│   ├── composables/
│   │   └── useEntrenamientos.ts          # Lógica de negocio (CRUD)
│   ├── firebase/
│   │   └── config.ts                     # Configuración de Firebase
│   ├── types/
│   │   └── entrenamiento.ts              # Interfaces TypeScript
│   ├── App.vue                           # Componente principal
│   └── main.ts                           # Punto de entrada
├── public/                               # Archivos estáticos
├── firebase.json                         # Configuración Firebase
├── firestore.rules                       # Reglas de seguridad Firestore
├── firestore.indexes.json                # Índices de Firestore
├── package.json                          # Dependencias del proyecto
├── tsconfig.json                         # Configuración TypeScript
├── vite.config.ts                        # Configuración Vite
└── README.md                             # Este archivo
```

## 🔒 Reglas de Seguridad de Firestore

El archivo `firestore.rules` contiene las reglas de seguridad:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /entrenamientos/{document=**} {
      allow read, write: if true;
    }
  }
}
```

**⚠️ Nota:** Estas reglas permiten acceso público. Para producción real, considera implementar autenticación.

Para desplegar cambios en las reglas:

```bash
firebase deploy --only firestore:rules
```

## ✨ Funcionalidades

- ✅ **Crear entrenamientos:** Formulario con validación de campos obligatorios
- ✅ **Editar entrenamientos:** Cargar datos en el formulario para modificarlos
- ✅ **Eliminar entrenamientos:** Confirmación antes de eliminar
- ✅ **Listado en tiempo real:** Actualización automática con `onSnapshot`
- ✅ **Diseño responsive:** Cards con hover effects
- ✅ **Ordenamiento:** Entrenamientos ordenados por fecha (más recientes primero)
- ✅ **Interfaz moderna:** Gradientes, glassmorphism y animaciones

## 🧪 Pruebas

Para probar la aplicación localmente:

1. Inicia el servidor: `npm run dev`
2. Abre `http://localhost:5173/`
3. Registra un entrenamiento con:
   - Fecha: selecciona cualquier fecha
   - Duración: ejemplo `45` minutos
   - Distancia: ejemplo `5` km
4. Verifica que aparece en la lista
5. Prueba editar haciendo clic en el ícono ✏️
6. Prueba eliminar haciendo clic en el ícono 🗑️

## 🐛 Solución de Problemas

### Error: "Module not found"

```bash
# Reinstalar dependencias
rm -rf node_modules package-lock.json
npm install
```

### Error de Firebase: "Permission denied"

Verifica que las reglas de Firestore permitan lectura/escritura en la colección `entrenamientos`.

### Build falla

```bash
# Limpiar caché y rebuild
rm -rf dist node_modules/.vite
npm run build
```

### Firebase deploy falla

```bash
# Re-login en Firebase
firebase logout
firebase login
firebase deploy
```

## 📝 Notas Adicionales

- El proyecto usa **Vue 3 Composition API** con `<script setup>`
- **TypeScript** para tipado estático
- **Firebase Firestore v9** (sintaxis modular)
- **Vite** como build tool

## 📄 Licencia

Este proyecto está bajo la Licencia MIT.

## 👤 Autor

**Johan Felipe Silva Cavieles**

- GitHub: [@FeelingMoon](https://github.com/FeelingMoon)

## 🙏 Agradecimientos

- [Vue.js](https://vuejs.org/)
- [Firebase](https://firebase.google.com/)
- [Vite](https://vitejs.dev/)

---
