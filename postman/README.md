# Colección de Postman - Product Dashboard API

## Importar Colección Base

1. Abre Postman
2. Click en **Import**
3. Selecciona `Product-Dashboard.postman_collection.json`
4. La colección se importará con la estructura base

## Variables de Entorno

La colección incluye estas variables:
- `baseUrl`: `http://localhost:4000`
- `accessToken`: Se actualiza automáticamente al hacer login
- `refreshToken`: Se actualiza automáticamente al hacer login

## Endpoints Disponibles

### 🔐 Autenticación

#### 1. Register User
```
POST {{baseUrl}}/api/auth/register
```
**Body (JSON):**
```json
{
  "email": "test@example.com",
  "password": "Test1234!",
  "name": "Test User",
  "role": "USER"
}
```

#### 2. Login ADMIN
```
POST {{baseUrl}}/api/auth/login
```
**Body (JSON):**
```json
{
  "email": "admin@dashboard.com",
  "password": "Admin1234!"
}
```
**⚠️ Importante:** Guarda el `accessToken` y `refreshToken` de la respuesta

#### 3. Login USER
```
POST {{baseUrl}}/api/auth/login
```
**Body (JSON):**
```json
{
  "email": "user@dashboard.com",
  "password": "User1234!"
}
```

#### 4. Refresh Token
```
POST {{baseUrl}}/api/auth/refresh
```
**Body (JSON):**
```json
{
  "refreshToken": "{{refreshToken}}"
}
```

#### 5. Logout
```
POST {{baseUrl}}/api/auth/logout
Authorization: Bearer {{accessToken}}
```

---

### 📦 Productos

**⚠️ Todos los endpoints requieren autenticación (Bearer Token)**

#### 1. List Products (Paginado)
```
GET {{baseUrl}}/api/products?offset=0&limit=10
Authorization: Bearer {{accessToken}}
```

**Query Params opcionales:**
- `offset`: Número (default: 0)
- `limit`: Número (default: 10)
- `search`: String (búsqueda por título)
- `dateFrom`: ISO Date (filtro desde fecha)
- `dateTo`: ISO Date (filtro hasta fecha)

**Ejemplo con filtros:**
```
GET {{baseUrl}}/api/products?offset=0&limit=10&search=laptop&dateFrom=2026-01-01&dateTo=2026-12-31
```

#### 2. Get Product by ID
```
GET {{baseUrl}}/api/products/:id
Authorization: Bearer {{accessToken}}
```

#### 3. Create Product (Solo ADMIN)
```
POST {{baseUrl}}/api/products
Authorization: Bearer {{accessToken}}
```
**Body (JSON):**
```json
{
  "title": "Nuevo Producto de Prueba",
  "description": "Descripción detallada del producto",
  "price": 299.99,
  "category": "Electrónicos",
  "images": ["https://picsum.photos/seed/test/400/300"],
  "stock": 50,
  "sku": "TEST-001"
}
```

**Categorías válidas:**
- `Electrónicos`
- `Ropa`
- `Hogar`
- `Alimentos`
- `Deportes`

#### 4. Update Product (Solo ADMIN)
```
PUT {{baseUrl}}/api/products/:id
Authorization: Bearer {{accessToken}}
```
**Body (JSON):**
```json
{
  "title": "Producto Actualizado",
  "description": "Descripción actualizada",
  "price": 349.99,
  "category": "Electrónicos",
  "images": ["https://picsum.photos/seed/updated/400/300"],
  "stock": 75,
  "sku": "TEST-001-UPD"
}
```

#### 5. Delete Product (Solo ADMIN)
```
DELETE {{baseUrl}}/api/products/:id
Authorization: Bearer {{accessToken}}
```

---

### 👥 Usuarios

**⚠️ Todos los endpoints requieren rol ADMIN**

#### 1. List Users
```
GET {{baseUrl}}/api/users?offset=0&limit=10
Authorization: Bearer {{accessToken}}
```

**Query Params opcionales:**
- `offset`: Número (default: 0)
- `limit`: Número (default: 10)
- `active`: Boolean (filtro por estado)

#### 2. Get User by ID
```
GET {{baseUrl}}/api/users/:id
Authorization: Bearer {{accessToken}}
```

#### 3. Create User
```
POST {{baseUrl}}/api/users
Authorization: Bearer {{accessToken}}
```
**Body (JSON):**
```json
{
  "email": "newuser@example.com",
  "password": "NewUser123!",
  "name": "Nuevo Usuario",
  "role": "USER"
}
```

**Roles válidos:**
- `ADMIN`
- `USER`

#### 4. Update User
```
PUT {{baseUrl}}/api/users/:id
Authorization: Bearer {{accessToken}}
```
**Body (JSON):**
```json
{
  "name": "Usuario Actualizado",
  "role": "ADMIN"
}
```

#### 5. Toggle User Active
```
PATCH {{baseUrl}}/api/users/:id/toggle-active
Authorization: Bearer {{accessToken}}
```

---

### ❤️ Health Check

#### Health
```
GET {{baseUrl}}/health
```
**No requiere autenticación**

---

## Flujo de Trabajo Recomendado

### 1. Autenticación
1. Ejecuta **Login ADMIN** o **Login USER**
2. Copia el `accessToken` de la respuesta
3. Pégalo en la variable `{{accessToken}}` de la colección
4. Copia el `refreshToken` y guárdalo en `{{refreshToken}}`

### 2. Probar Endpoints
- Los endpoints de productos funcionan con ambos roles
- Los endpoints de usuarios solo funcionan con rol ADMIN
- Si el token expira, usa **Refresh Token**

### 3. Tests Automáticos

Cada endpoint puede incluir tests en la pestaña "Tests" de Postman:

**Ejemplo de test básico:**
```javascript
pm.test("Status code is 200", function () {
    pm.response.to.have.status(200);
});

pm.test("Response has data", function () {
    var jsonData = pm.response.json();
    pm.expect(jsonData.status).to.eql("success");
});
```

**Test para guardar token automáticamente:**
```javascript
// En el endpoint de Login
var jsonData = pm.response.json();
pm.collectionVariables.set("accessToken", jsonData.data.accessToken);
pm.collectionVariables.set("refreshToken", jsonData.data.refreshToken);
```

---

## Códigos de Estado HTTP

- `200 OK`: Operación exitosa
- `201 Created`: Recurso creado exitosamente
- `400 Bad Request`: Datos inválidos
- `401 Unauthorized`: No autenticado o token inválido
- `403 Forbidden`: No autorizado (rol insuficiente)
- `404 Not Found`: Recurso no encontrado
- `409 Conflict`: Recurso duplicado (ej: email ya existe)
- `500 Internal Server Error`: Error del servidor

---

## Notas Importantes

1. **Autenticación:** Todos los endpoints (excepto auth y health) requieren el header:
   ```
   Authorization: Bearer {{accessToken}}
   ```

2. **Tokens:** 
   - Access Token expira en 15 minutos
   - Refresh Token expira en 7 días
   - Usa el endpoint de refresh para renovar

3. **Roles:**
   - `USER`: Solo puede ver productos
   - `ADMIN`: Puede crear/editar/eliminar productos y gestionar usuarios

4. **Paginación:**
   - Usa `offset` y `limit` para paginar resultados
   - La respuesta incluye `total` para calcular páginas

5. **Validaciones:**
   - Email debe ser válido
   - Password mínimo 6 caracteres
   - Precio y stock deben ser >= 0
   - Categoría debe ser una de las válidas

---

## Troubleshooting

### Error 401: Unauthorized
- Verifica que el token esté en el header
- El token puede haber expirado, usa refresh

### Error 403: Forbidden
- El usuario no tiene permisos (requiere rol ADMIN)
- Haz login con `admin@dashboard.com`

### Error 404: Not Found
- Verifica que el ID del recurso sea correcto
- El producto/usuario puede haber sido eliminado

### Error 409: Conflict
- El email ya está registrado
- Usa otro email o actualiza el existente

---

**Desarrollado con ❤️ para la prueba técnica fullstack**
