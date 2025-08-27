# 📚 Buscador de Libros

Una aplicación móvil híbrida desarrollada con React Native y Expo que permite buscar libros usando la Google Books API, ver detalles completos y gestionar una lista de favoritos con almacenamiento local.

## ✨ Características

### 🔍 Búsqueda de Libros
- Búsqueda en tiempo real usando la Google Books API
- Interfaz moderna y responsiva
- Indicadores de carga y manejo de errores
- Resultados con información básica (título, autor, portada, rating)

### 📖 Detalles del Libro
- Vista detallada con toda la información disponible
- Descripción completa del libro
- Información de publicación (fecha, editorial, páginas)
- Categorías y rating del libro
- Diseño visual atractivo con imágenes de alta calidad

### ❤️ Sistema de Favoritos
- Agregar/quitar libros de favoritos
- Almacenamiento local usando SQLite
- Lista de favoritos persistente
- Navegación fluida entre pantallas

### 🎨 Diseño Moderno
- Interfaz clean y moderna
- Esquema de colores atractivo
- Navegación por pestañas intuitiva
- Animaciones suaves y transiciones
- Soporte para modo oscuro/claro

## 🛠️ Tecnologías Utilizadas

- **React Native** - Framework de desarrollo móvil
- **Expo** - Plataforma de desarrollo y despliegue
- **TypeScript** - Tipado estático para JavaScript
- **React Navigation** - Navegación entre pantallas
- **Expo SQLite** - Base de datos local
- **Google Books API** - Fuente de datos de libros
- **Expo Vector Icons** - Iconografía

## 📦 Instalación y Configuración

### Prerrequisitos
- Node.js (versión 18 o superior)
- npm o yarn
- Expo CLI
- Android Studio (para emulador Android) o Xcode (para iOS)

### Pasos de Instalación

1. **Clonar el repositorio**
   ```bash
   git clone <url-del-repositorio>
   cd AppBuscardorLibros
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Iniciar el servidor de desarrollo**
   ```bash
   npm start
   ```

4. **Ejecutar en dispositivo**
   - **Android**: `npm run android`
   - **iOS**: `npm run ios`
   - **Web**: `npm run web`

## 📱 Funcionalidades Detalladas

### Pantalla de Búsqueda
- Campo de búsqueda con icono
- Botón de búsqueda activo/inactivo
- Lista de resultados con scroll infinito
- Estados de carga, error y resultados vacíos
- Navegación directa a detalles

### Pantalla de Detalles
- Header con navegación y botón de favoritos
- Imagen del libro con shadow effects
- Información organizada en secciones
- Botón de favoritos con estado visual
- Scroll vertical para contenido extenso

### Pantalla de Favoritos
- Lista de libros favoritos guardados
- Botón para eliminar todos los favoritos
- Pull-to-refresh para actualizar
- Estado vacío con call-to-action
- Navegación a detalles desde favoritos

## 🗃️ Estructura del Proyecto

```
src/
├── components/          # Componentes reutilizables
│   ├── BookCard.tsx    # Tarjeta de libro
│   ├── LoadingSpinner.tsx
│   └── ErrorMessage.tsx
├── hooks/              # Hooks personalizados
│   └── useFavorites.ts # Hook para manejar favoritos
├── navigation/         # Configuración de navegación
│   └── AppNavigator.tsx
├── screens/            # Pantallas principales
│   ├── SearchScreen.tsx
│   ├── BookDetailScreen.tsx
│   └── FavoritesScreen.tsx
├── services/           # Servicios y APIs
│   ├── googleBooksService.ts
│   └── databaseService.ts
└── types/              # Definiciones de TypeScript
    ├── book.ts
    └── navigation.ts
```

## 🔄 API y Almacenamiento

### Google Books API
- Endpoint: `https://www.googleapis.com/books/v1/volumes`
- Búsqueda por términos generales
- Obtención de detalles específicos por ID
- Manejo de errores y respuestas vacías

### Base de Datos Local (SQLite)
- Tabla `favorites` para almacenar libros favoritos
- Campos: id, title, authors, description, publishedDate, etc.
- Operaciones CRUD completas
- Persistencia entre sesiones

## 🎯 Características Implementadas

✅ **Consumo de API compleja** (Google Books API)  
✅ **Integración con almacenamiento local** (SQLite)  
✅ **Navegación entre múltiples pantallas**  
✅ **Manejo de errores y estados de carga**  
✅ **Diseño moderno y responsivo**  
✅ **TypeScript para type safety**  
✅ **Arquitectura escalable y mantenible**  

## 🚀 Funcionalidades Futuras

- [ ] Filtros avanzados de búsqueda
- [ ] Categorías de favoritos
- [ ] Modo offline con cache
- [ ] Compartir libros en redes sociales
- [ ] Sistema de reseñas personales
- [ ] Sincronización en la nube
- [ ] Notificaciones push
- [ ] Modo lectura nocturno

## 🐛 Solución de Problemas

### Errores Comunes

1. **Error de red al buscar libros**
   - Verificar conexión a internet
   - Comprobar que la API de Google Books esté disponible

2. **Base de datos no inicializada**
   - Reiniciar la aplicación
   - Verificar permisos de almacenamiento

3. **Problemas de navegación**
   - Verificar que React Navigation esté correctamente instalado
   - Comprobar tipos de TypeScript

## 📄 Licencia

Este proyecto está bajo la Licencia 0BSD - ver el archivo LICENSE para detalles.

## 👨‍💻 Desarrollador

Desarrollado como proyecto académico para demostrar:
- Integración con APIs externas
- Manejo de almacenamiento local
- Navegación en aplicaciones móviles
- Diseño de interfaces modernas
- Arquitectura de aplicaciones escalables

---

**¡Disfruta explorando y descubriendo nuevos libros! 📚✨**
