# Docker - Backend con Keycloak Externo

## 📋 Requisitos previos

- ✅ Keycloak corriendo (en contenedor o local)
- ✅ MongoDB Atlas (cluster en la nube)
- ✅ Docker instalado

## ⚙️ Configuración

1. **Crea el archivo `.env`** en la raíz del proyecto:

```env
# MongoDB Atlas
MONGO_URL=mongodb+srv://admintest:Udla@clusterudla01.grlj6.mongodb.net/AuthAdmin

# Keycloak (ajusta según tu configuración)
# Si Keycloak está en localhost:
KEYCLOAK_URL=http://host.docker.internal:8080
# O si está en otra red Docker llamada "keycloak-network":
# KEYCLOAK_URL=http://keycloak:8080

KEYCLOAK_REALM=AdminDevSoft
KEYCLOAK_CLIENT_ID=frontend-core

PORT=3000
```

2. **Si tu Keycloak está en otra red Docker:**

Edita `docker-compose.yml` y descomenta/ajusta:
```yaml
networks:
  default:
    external: true
    name: tu-red-de-keycloak
```

## 🚀 Iniciar el backend

```bash
# Construir la imagen
docker-compose build

# Iniciar el contenedor
docker-compose up -d

# Ver logs
docker-compose logs -f
```

## 📋 Comandos útiles

```bash
# Ver estado
docker-compose ps

# Detener
docker-compose down

# Reiniciar después de cambios
docker-compose up -d --build

# Ver logs en tiempo real
docker-compose logs -f backend
```

## 🧪 Probar el backend

```bash
# Health check
curl http://localhost:3000/health

# Ruta pública
curl http://localhost:3000/pilots

# Ruta protegida (debe dar 401 sin token)
curl http://localhost:3000/protected
```

## 🌐 URLs

- **Backend:** http://localhost:3000
- **Keycloak:** (tu URL existente)
- **MongoDB:** (MongoDB Atlas en la nube)

## 🔧 Solución de problemas

### El backend no se conecta a Keycloak:

**Si Keycloak está en localhost:**
```env
KEYCLOAK_URL=http://host.docker.internal:8080
```

**Si Keycloak está en otro contenedor Docker:**
1. Verifica el nombre de la red: `docker network ls`
2. Conecta el backend a esa red en `docker-compose.yml`
3. Usa el nombre del contenedor: `http://nombre-contenedor-keycloak:8080`

### Error de conexión a MongoDB:

Verifica que la URL de MongoDB Atlas incluya:
- Usuario y contraseña correctos
- Nombre de la base de datos
- IP del contenedor en la whitelist de Atlas

## 📦 Despliegue en producción

Para producción, considera:

1. **Variables de entorno seguras** (no usar .env en el repo)
2. **HTTPS** para Keycloak
3. **Network policies** apropiadas
4. **Health checks** configurados
5. **Logs centralizados**

## 🔄 Actualizar el backend

```bash
# 1. Detén el contenedor
docker-compose down

# 2. Haz tus cambios en el código

# 3. Rebuild y reinicia
docker-compose up -d --build
```
