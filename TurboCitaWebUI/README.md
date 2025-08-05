# TurboCita Web UI

Aplicación web para gestión de clientes y vehículos desarrollada con React, TypeScript y Material-UI.

## 🚀 Características

- **Arquitectura Modular**: Sigue el patrón de arquitectura modular con separación clara de responsabilidades
- **TypeScript**: Desarrollo con tipado estático para mayor robustez
- **Material-UI**: Interfaz de usuario moderna y responsive
- **React Router**: Navegación entre páginas
- **Formularios Validados**: Validación en tiempo real de formularios
- **Notificaciones**: Sistema de notificaciones para feedback al usuario

## 📁 Estructura del Proyecto

```
src/
├── core/                    # Lógica de negocio y servicios
│   ├── constants/          # Constantes del sistema
│   ├── services/           # Servicios de API
│   └── types/              # Tipos TypeScript
├── features/               # Módulos de características
│   ├── clientes/          # Gestión de clientes
│   └── vehiculos/         # Gestión de vehículos
├── shared/                 # Componentes compartidos
│   ├── components/         # Componentes reutilizables
│   │   ├── Layout/        # Componentes de layout
│   │   └── UI/            # Componentes de UI
└── App.tsx                # Componente principal
```

## 🛠️ Tecnologías Utilizadas

- **React 19.1.0**: Biblioteca de interfaz de usuario
- **TypeScript 5.8.3**: Superset de JavaScript con tipado estático
- **Material-UI 5.15.0**: Biblioteca de componentes de Material Design
- **React Router 6.20.0**: Enrutamiento de la aplicación
- **Vite 7.0.4**: Herramienta de construcción rápida

## 🚀 Instalación y Ejecución

### Prerrequisitos

- Node.js (versión 18 o superior)
- npm o yarn

### Instalación

1. Clonar el repositorio:
```bash
git clone <url-del-repositorio>
cd TurboCitaWebUI
```

2. Instalar dependencias:
```bash
npm install
```

3. Ejecutar en modo desarrollo:
```bash
npm run dev
```

4. Construir para producción:
```bash
npm run build
```

## 📋 Funcionalidades

### Gestión de Clientes
- Registro de nuevos clientes
- Validación de formularios
- Campos requeridos: nombres, apellidos, tipo de documento, número de documento, dirección, sexo, celular
- Campo opcional: correo electrónico

### Gestión de Vehículos
- Registro de vehículos de clientes
- Validación de formularios
- Campos requeridos: nombres, apellidos, tipo de documento, número de documento, tipo de vehículo, placa

## 🎨 Interfaz de Usuario

- **Sidebar**: Navegación lateral con opciones de Clientes y Vehículos
- **Formularios**: Diseño limpio y responsive
- **Notificaciones**: Feedback visual para acciones del usuario
- **Tema**: Diseño consistente con Material Design

## 🔧 Configuración

### Variables de Entorno

Crear archivo `.env` en la raíz del proyecto:

```env
VITE_API_URL=http://localhost:3001/api
```

## 📝 Scripts Disponibles

- `npm run dev`: Ejecuta el servidor de desarrollo
- `npm run build`: Construye la aplicación para producción
- `npm run preview`: Previsualiza la build de producción
- `npm run lint`: Ejecuta el linter

## 🤝 Contribución

1. Fork el proyecto
2. Crear una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abrir un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 👥 Autores

- **Tu Nombre** - *Desarrollo inicial* - [TuUsuario](https://github.com/TuUsuario)

## 🙏 Agradecimientos

- Material-UI por los componentes de interfaz
- React Team por el framework
- TypeScript Team por el sistema de tipos
