# Configuración de Keycloak para el Backend

## Variables de Entorno Requeridas

Crea un archivo `.env` en la raíz del proyecto con las siguientes variables:

```env
# Base de datos MongoDB
MONGO_URL=mongodb://localhost:27017/corebackend

# Configuración de Keycloak
KEYCLOAK_URL=http://localhost:8080
KEYCLOAK_REALM=tu-realm
KEYCLOAK_CLIENT_ID=tu-client-id

# Puerto de la aplicación
PORT=3000
```

## Configuración de Keycloak

### 1. Crear un Realm
- Accede a la consola de administración de Keycloak
- Crea un nuevo realm o usa uno existente

### 2. Crear un Client
- En tu realm, ve a "Clients" y crea un nuevo cliente
- **Client ID**: El valor que usarás en `KEYCLOAK_CLIENT_ID`
- **Client Protocol**: openid-connect
- **Access Type**: public (para frontend) o confidential (para backend-to-backend)
- **Valid Redirect URIs**: Agrega las URIs de tu frontend
- **Web Origins**: Agrega los orígenes permitidos (ej: http://localhost:3001)

### 3. Configurar Roles
- Ve a "Realm Roles" o "Client Roles"
- Crea un rol llamado `admin` para usuarios administradores
- Asigna este rol a los usuarios que necesiten permisos de administrador

## Proteger Rutas

### Ejemplo de uso en controladores:

```typescript
import { Controller, Get, Post, UseGuards } from '@nestjs/common';
import { KeycloakAuthGuard } from '../auth/guards/keycloak-auth.guard';
import { AdminGuard } from '../auth/guards/admin.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { RolesGuard } from '../auth/guards/roles.guard';

@Controller('example')
export class ExampleController {
  
  // Ruta pública - sin autenticación
  @Get('public')
  getPublic() {
    return { message: 'Esta es una ruta pública' };
  }
  
  // Ruta protegida - requiere autenticación
  @Get('protected')
  @UseGuards(KeycloakAuthGuard)
  getProtected() {
    return { message: 'Esta ruta requiere autenticación' };
  }
  
  // Ruta de admin - requiere autenticación y rol de admin
  @Post('admin-only')
  @UseGuards(KeycloakAuthGuard, AdminGuard)
  adminOnly() {
    return { message: 'Solo administradores pueden acceder' };
  }
  
  // Ruta con roles específicos
  @Get('specific-role')
  @UseGuards(KeycloakAuthGuard, RolesGuard)
  @Roles('editor', 'moderator')
  specificRole() {
    return { message: 'Requiere rol de editor o moderador' };
  }
}
```

## Instalación y Ejecución

```bash
# Instalar dependencias
npm install

# Modo desarrollo
npm run start:dev

# Modo producción
npm run build
npm run start:prod
```

## Guards Disponibles

- **KeycloakAuthGuard**: Valida el token JWT de Keycloak
- **AdminGuard**: Verifica que el usuario tenga el rol 'admin' o 'realm-admin'
- **RolesGuard**: Verifica roles específicos usando el decorador @Roles()

## Estructura de Usuario

El usuario autenticado tendrá la siguiente estructura:

```typescript
{
  sub: string;           // ID del usuario en Keycloak
  username: string;      // Nombre de usuario
  email: string;         // Email del usuario
  roles: string[];       // Array de roles del usuario
  raw: any;             // Payload completo del JWT
}
```
