# 🛠️ Manual de Instalación y Despliegue Técnico
**Proyecto:** Tortas Y Snak's (tys-1)  
**Autor:** Yilder Duvan Vargas Ruiz  
**Institución:** Corporación Tecnológica Industrial Colombiana (TEINCO)  
**Programa:** Ingeniería de Sistemas — Semestre XI  
**Repositorio Oficial:** [https://github.com/yilder09/tys-1](https://github.com/yilder09/tys-1)

---

## 1. Requisitos Previos del Sistema

### Hardware Recomendado
- **Procesador:** Intel Core i3 / AMD Ryzen 3 o superior (4 núcleos recomendado).
- **Memoria RAM:** Mínimo 4 GB (Recomendado 8 GB o superior para desarrollo fluido).
- **Almacenamiento:** Mínimo 2 GB de espacio libre en disco SSD.
- **Conectividad:** Conexión a Internet estable para resolución de dependencias npm y acceso a Vercel/GitHub.

### Software Requerido
- **Sistema Operativo:** Windows 10/11, macOS 12+ o distribuciones Linux (Ubuntu 20.04+).
- **Node.js:** Versión 18.17.0 LTS o superior (recomendado Node.js 20.x o 24.x).
  - Descarga oficial: [https://nodejs.org](https://nodejs.org/)
- **Gestor de paquetes:** `npm` (incluido con Node.js) o `pnpm`.
- **Git:** Versión 2.30 o superior.
  - Descarga oficial: [https://git-scm.com](https://git-scm.com/)
- **Navegador Web:** Google Chrome, Mozilla Firefox, Microsoft Edge o Safari (versiones recientes).

---

## 2. Clonación y Descarga del Código Fuente

Abra su terminal (PowerShell, CMD, Git Bash o Terminal de Linux/Mac) y ejecute:

```bash
# 1. Clonar el repositorio oficial
git clone https://github.com/yilder09/tys-1.git

# 2. Navegar al directorio raíz del proyecto
cd tys-1
```

---

## 3. Instalación de Dependencias

Ejecute en la raíz del proyecto para descargar todas las librerías del framework Next.js 16, React 19, Tailwind CSS y Lucide:

```bash
npm install
```

> **Nota para Windows PowerShell:** Si experimenta restricciones de ejecución de scripts, habilite permisos locales ejecutando como usuario actual:
> ```powershell
> Set-ExecutionPolicy RemoteSigned -Scope CurrentUser
> ```

---

## 4. Configuración de Variables de Entorno

El proyecto incluye soporte para variables locales de desarrollo. En la raíz del proyecto, cree o edite el archivo `.env.local`:

```env
# Puerto local (opcional, por defecto 3000)
PORT=3000

# Clave opcional para fallback de IA en el chatbot (el bot funciona 100% en cliente sin esto)
GEMINI_API_KEY=

# Número de WhatsApp para cotizaciones directas (Colombia)
NEXT_PUBLIC_WHATSAPP_PHONE=573123162831
```

---

## 5. Ejecución en Entorno de Desarrollo Local

Inicie el servidor de desarrollo local con compilación acelerada por Turbopack:

```bash
npm run dev
```

La consola confirmará que el servidor está listo:
```text
▲ Next.js 16.4.2 (Turbopack)
- Local:   http://localhost:3000
- Ready in 717ms
```

Abra su navegador e ingrese a:
👉 **[http://localhost:3000](http://localhost:3000)**

---

## 6. Compilación y Despliegue en Producción

### Generación del Build Optimizado Local
Para validar que la aplicación no tiene errores de compilación ni de tipado TypeScript:

```bash
npm run build
npm run start
```

### Despliegue Continuo en Vercel (Producción Gratuita)
1. Inicie sesión en [Vercel](https://vercel.com/) con su cuenta de GitHub.
2. Haga clic en **"Add New Project"** y seleccione el repositorio `yilder09/tys-1`.
3. Vercel detectará automáticamente la configuración de Next.js.
4. Haga clic en **"Deploy"**.
5. En menos de 2 minutos obtendrá una URL pública con certificado SSL HTTPS gratuito y CDN global de baja latencia. Cada `git push` a la rama `main` actualizará el sitio en producción automáticamente.
