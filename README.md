# Product Dashboard - Prueba Técnica Fullstack

Dashboard gerencial de productos con gestión de inventario, autenticación JWT y administración de usuarios. Este documento ha sido optimizado para Obsidian, incorporando diagramas de Mermaid que detallan la arquitectura y funcionamiento.

---

## 📋 Tabla de Contenidos

- [Visualización de Arquitectura (Mermaid)](#-visualización-de-arquitectura)
- [Stack Tecnológico](#-stack-tecnológico)
- [Requisitos Previos](#-requisitos-previos)
- [Ejecución e Instalación](#-ejecución-e-instalación)
- [Credenciales de Prueba](#-credenciales-de-prueba)
- [API Endpoints](#-api-endpoints)
- [Características](#-características)

---

## 🏗️ Visualización de Arquitectura

A continuación se detallan los esquemas estructurales del proyecto utilizando diagramas integrados. 

### 1. Arquitectura de Infraestructura (Docker)
El proyecto utiliza Docker Compose para orquestar de manera aislada el cliente, la API y la base de datos.

```mermaid
graph TD
    subgraph Cliente ["👤 Entorno del Usuario"]
        Browser["Navegador Web (React UI)"]
    end
    
    subgraph Docker ["🐳 Docker Environment (Monorepo)"]
        Frontend["📦 Frontend Container\n(React + Vite)\nPort: 5173 / 80(Prod)"]
        Backend["⚙️ Backend Container\n(Node.js + Express)\nPort: 4000"]
        MongoDB[("🗄️ MongoDB Container\n(Mongo v7)\nPort: 27017")]
        
        Frontend -- "Llamadas HTTP REST\n(Axios Interceptors)" --> Backend
        Backend -- "Mongoose ODM / TCP" --> MongoDB
    end
    
    Browser -- "HTTP(S)" --> Frontend
    
    classDef container fill:#003366,stroke:#333,stroke-width:2px,color:#fff;
    classDef db fill:#005522,stroke:#333,stroke-width:2px,color:#fff;
    class Frontend,Backend container;
    class MongoDB db;
```

### 2. Diagrama Entidad-Relación (ERD)
Modelos de dominio principales administrados en la base de datos NoSQL mediante Mongoose.

```mermaid
erDiagram
    USER {
        ObjectId _id PK
        string email UK "Correo único"
        string password "Cifrado con bcrypt"
        string name "Nombre completo"
        string role "Enum: ADMIN | USER"
        boolean active "Soft delete / Acceso"
        string refreshToken "Para emisión de JWT"
        date creationAt
        date updatedAt
    }
    
    PRODUCT {
        ObjectId _id PK
        string title "Requerido"
        string description "Requerido"
        number price "Decimal/Float"
        string category "Enum limitado"
        array images "Lista de URLs"
        number stock "Cantidades enteras"
        string status "active | inactive"
        string sku "Inventario unico"
        date creationAt
        date updatedAt
    }
```

### 3. Flujo de Autenticación (JWT Oauth Pattern)
Cómo se gestionan y validan las sesiones entre el Frontend (React) y Backend.

```mermaid
sequenceDiagram
    participant UI as Browser (React + Zustand)
    participant API as Backend (Express Auth)
    participant DB as MongoDB

    UI->>API: POST /api/auth/login {email, password}
    API->>DB: Query User por email
    DB-->>API: User Data + Hashed Password
    API->>API: bcrypt.compare(password, hashedPw)
    
    alt Credenciales válidas
        API->>API: Firma AccessToken (15m) & RefreshToken (7d)
        API->>DB: Almacena RefreshToken en BD
        DB-->>API: OK
        API-->>UI: 200 OK + {accessToken, refreshToken, userData}
        UI->>UI: Guarda Tokens en LocalStorage y Estado
    else Credenciales inválidas
        API-->>UI: 401 Unauthorized
    end
    
    Note over UI,API: Middleware Protected Route
    
    UI->>API: GET /api/users (Incluye Auth Header: Bearer AccessToken)
    API->>API: Verifica firma JWT y Checkea Rol "ADMIN"
    alt Token Expirado (403/401)
        UI->>API: POST /api/auth/refresh {refreshToken}
        API->>DB: Verifica si RefreshToken existe y es válido
        DB-->>API: Retorna UserID
        API->>API: Genera nuevo AccessToken
        API-->>UI: 200 OK + Nuevo {accessToken}
    end
```

---

## 🚀 Stack Tecnológico

### Backend
- **Core:** Node.js 20 LTS, TypeScript, Express
- **BD:** MongoDB 7, Mongoose ODM
- **Seguridad:** JWT (Access/Refresh strategy), bcryptjs

### Frontend
- **Core:** React 18 (Hooks), Zustand (Estado)
- **UI:** Material UI v5, Nivo (Gráficos Interactivos)
- **Hooks & Data:** React Hook Form, Axios, Day.js, Decimal.js

---

## 📦 Requisitos Previos

- **Docker:** >= 20.x y **Docker Compose:** >= 2.x
- **Node.js:** >= 20.x y **pnpm:** >= 8.x (Solo para intalaciones locales fuera del container)

---

## ⚙️ Ejecución e Instalación

El proyecto se gestiona 100% mediante Docker Compose. No necesitas ejecutar instalar nada localmente. La base de datos se autopoblará detectando si existen usuarios.

### Modo Desarrollo (Hot-Reloading activo)
```bash
docker compose -f docker-compose.yml -f docker-compose.dev.yml --profile dev up --build
```
> El Backend expone en `http://localhost:4000` y Frontend en `http://localhost:5173`.

### Modo Producción
```bash
docker compose -f docker-compose.yml -f docker-compose.prod.yml --profile prod up --build -d
```
> El Frontend estará servido tras un Nginx en `http://localhost:80`.

### Apagar Entorno
```bash
docker compose down -v
```

---

## 🔐 Credenciales de Prueba

La BD se puebla automáticamente. Utiliza las siguientes cuentas en la ruta `/login`:

- **Administrador** (Acceso completo, crear y gestión de usuarios):
  - **Email:** `admin@dashboard.com`
  - **Password:** `Admin1234!`
  
- **Usuario Normal** (Solo lectura):
  - **Email:** `user@dashboard.com`
  - **Password:** `User1234!`

---

## 🌐 API Endpoints Principales

| Recurso | Método | Endpoint | Permiso Requerido | Acción |
| :--- | :--- | :--- | :--- | :--- |
| **Auth** | POST | `/api/auth/login` | Público | Autenticarse y recibir tokens JWT |
| **Auth** | POST | `/api/auth/refresh`| Público | Renovar Accesstoken expirado |
| **Products** | GET | `/api/products` | USER / ADMIN | Listar inventario (offset, limit, search) |
| **Products** | POST | `/api/products` | ADMIN | Insertar un nuevo producto |
| **Users** | GET | `/api/users` | ADMIN | Listar usuarios plataforma |
| **Users** | PATCH| `/api/users/:id/toggle-active` | ADMIN | Activa/Desactiva credenciales |

Una colección de Postman con ejemplos concretos está disponible en la carpeta `/postman` del repositorio.

---
*Desarrollado como Prueba Técnica Fullstack.*
