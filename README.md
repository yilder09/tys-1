# 🎂 Tortas Y Snak's (tys-1)
> **Sistema Web de Catálogo Digital Interactivo, Control y Consulta para la Distribución Tienda a Tienda**  
> Proyecto de Investigación Aplicada con Impacto Social — **TEINCO (Semillero SIIANTEC)**

[![Next.js](https://img.shields.io/badge/Next.js-16.4-black?style=flat&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.0-61DAFB?style=flat&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=flat&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=flat&logo=tailwind-css)](https://tailwindcss.com/)
[![Vercel](https://img.shields.io/badge/Deploy-Vercel-black?style=flat&logo=vercel)](https://vercel.com/)
[![Licencia](https://img.shields.io/badge/Estado-Prototipo_Operativo-success)](#)

---

## 📌 1. Información General del Proyecto
- **Autor / Investigador:** Yilder Duvan Vargas Ruiz  
- **Programa Académico:** Ingeniería de Sistemas  
- **Semestre:** XI  
- **Institución:** Corporación Tecnológica Industrial Colombiana (TEINCO)  
- **Línea de Investigación:** Investigación Aplicada con Impacto Social / Sistemas de Información  
- **Docente Líder Semillerista:** Victor Alfonso  
- **Docente de Investigación:** Jhonathan Bocanegra  
- **Microempresa Beneficiaria:** *Tortas Y Snak's* (Mosquera, Cundinamarca — operación tienda a tienda desde 2010)

---

## 🚀 2. Descripción de la Solución
El proyecto resuelve la problemática de visibilidad digital y control de pedidos de la microempresa **Tortas Y Snak's**, que operaba tradicionalmente mediante venta presencial y canales telefónicos informales. Se desarrolló una plataforma web moderna, rápida y adaptable que incluye:
- **Landing Page Animada:** Presentación de la propuesta de valor de repostería artesanal y distribución directa.
- **Catálogo Interactivo con Búsqueda y Filtros:** Clasificación por Tortas & Pasteles, Paquete Individual y Dulces/Snacks sin recarga de página.
- **Asistente Virtual "Torti" (Chatbot Client-Side):** Motor de respuestas inteligentes en tiempo real que corre 100% en el navegador, sin costos de APIs externas.
- **Cotización y Pedido Directo a WhatsApp:** Generación de mensajes automáticos formateados con producto y presentación dirigidos a la línea oficial (`+57 312 316 2831`).
- **Panel Administrativo (/admin):** Gestión autónoma de catálogo con autenticación por clave.

---

## 🛠️ 3. Stack Tecnológico

| Capa | Tecnología | Descripción |
|---|---|---|
| **Framework Web** | Next.js 16 (App Router con Turbopack) | Arquitectura híbrida SSR/CSR y optimización de recursos. |
| **Biblioteca UI** | React 19 | Componentes funcionales y React Hooks reactivos. |
| **Lenguaje** | TypeScript | Tipado estático robusto y libre de errores en tiempo de ejecución. |
| **Estilos y Diseño** | Tailwind CSS v4 | Diseño responsivo mobile-first con paleta corporativa: Vino (`#9B2335`) y Ámbar (`#C4770A`). |
| **Iconos** | Lucide React | Iconografía vectorial ligera y accesible. |
| **Chatbot** | Motor Regex Cliente | Análisis de intención local con respuesta inmediata (< 50 ms). |
| **Despliegue & CDN** | Vercel Edge Cloud | Plataforma serverless con integración continua y SSL automático. |

---

## 📊 4. Suite de 15 Diagramas Técnicos de Ingeniería

Todos los diagramas técnicos de diseño, arquitectura y flujo se encuentran disponibles en [`docs/diagramas/`](./docs/diagramas/) y [`public/diagramas/`](./public/diagramas/):

| # | Diagrama | Enlace directo |
|---|---|---|
| **01** | Modelo Entidad-Relación (ERD) | [Ver Diagrama](./docs/diagramas/01_modelo_entidad_relacion.png) |
| **02** | Arquitectura de Software en Capas | [Ver Diagrama](./docs/diagramas/02_diagrama_arquitectura.png) |
| **03** | Flujo de Usuario y Compra por WhatsApp | [Ver Diagrama](./docs/diagramas/03_diagrama_flujo_usuario.png) |
| **04** | Componentes Frontend React | [Ver Diagrama](./docs/diagramas/04_diagrama_componentes.png) |
| **05** | Diagrama de Clases UML | [Ver Diagrama](./docs/diagramas/05_diagrama_clases_uml.png) |
| **06** | Diagrama de Despliegue en la Nube (Vercel) | [Ver Diagrama](./docs/diagramas/06_diagrama_despliegue.png) |
| **07** | Diagrama de Casos de Uso UML | [Ver Diagrama](./docs/diagramas/07_casos_de_uso.png) |
| **08** | Diagrama de Secuencia del Chatbot "Torti" | [Ver Diagrama](./docs/diagramas/08_diagrama_secuencia_chatbot.png) |
| **09** | Diagrama de Actividades del Panel Admin | [Ver Diagrama](./docs/diagramas/09_diagrama_actividades_admin.png) |
| **10** | Diagrama de Máquina de Estados del Pedido | [Ver Diagrama](./docs/diagramas/10_diagrama_estados_pedido.png) |
| **11** | Diagrama de Paquetes de Software | [Ver Diagrama](./docs/diagramas/11_diagrama_paquetes_tys1.png) |
| **12** | Topología de Red y Acceso en Mosquera | [Ver Diagrama](./docs/diagramas/12_topologia_red.png) |
| **13** | Mapa de Navegación y Sitemap UX | [Ver Diagrama](./docs/diagramas/13_sitemap_ux.png) |
| **14** | Matriz de Trazabilidad Requerimientos vs Código | [Ver Diagrama](./docs/diagramas/14_matriz_trazabilidad.png) |
| **15** | Cronograma de Sprints Ágiles Scrum | [Ver Diagrama](./docs/diagramas/15_cronograma_sprints.png) |

---

## 🏃 5. Instalación y Ejecución Local

### Prerrequisitos
- **Node.js** v18 o superior instalado ([nodejs.org](https://nodejs.org/))
- **Git** instalado ([git-scm.com](https://git-scm.com/))

### Pasos de instalación
```bash
# 1. Clonar el repositorio
git clone https://github.com/yilder09/tys-1.git

# 2. Entrar en la carpeta del proyecto
cd tys-1

# 3. Instalar las dependencias
npm install

# 4. Iniciar el servidor de desarrollo
npm run dev
```

Abre tu navegador en [http://localhost:3000](http://localhost:3000) para ver la aplicación corriendo localmente.

---

## 📂 6. Estructura del Proyecto

```text
pasteleria-catalogo/
├── docs/                      # Documentación técnica formal
│   ├── diagramas/             # Los 15 diagramas técnicos del sistema
│   └── TECNOLOGIAS_Y_METODOLOGIA.md
├── public/                    # Archivos estáticos servidos públicamente
│   ├── diagramas/             # Diagramas para consulta web
│   └── productos/             # Ilustraciones y fotos de los productos
├── src/
│   ├── app/                   # Next.js App Router (Páginas y APIs)
│   │   ├── admin/             # Panel administrativo
│   │   ├── catalogo/          # Vista del catálogo completo
│   │   ├── nosotros/          # Historia de distribución tienda a tienda
│   │   ├── layout.tsx         # Layout general y Providers
│   │   └── page.tsx           # Landing Page principal
│   ├── components/            # Componentes modulares de React
│   │   ├── ChatBot.tsx        # Asistente virtual "Torti"
│   │   ├── Navbar.tsx         # Barra de navegación
│   │   ├── ProductCard.tsx    # Tarjeta de producto con WhatsApp
│   │   └── Footer.tsx         # Pie de página institucional
│   ├── context/               # Manejo de estado global (CartContext)
│   └── lib/
│       └── data.ts            # Datos maestros y catálogo de repostería
├── next.config.ts             # Configuración de Next.js
└── package.json               # Dependencias y scripts
```

---

## 📜 7. Metodología Ágil (Scrum)
El desarrollo se ejecutó en **5 Sprints iterativos**:
1. **Sprint 1:** Diagnóstico inicial y levantamiento de requerimientos con el propietario.
2. **Sprint 2:** Diseño de interfaces (UI/UX), paleta de colores y prototipado responsive.
3. **Sprint 3:** Construcción del catálogo interactivo y del chatbot inteligente "Torti".
4. **Sprint 4:** Panel administrativo `/admin` y enlace dinámico de compras con WhatsApp.
5. **Sprint 5:** Pruebas funcionales, despliegue continuo en Vercel y documentación final de sustentación.

---

## 📄 8. Documento Institucional de Grado
El documento completo con normas APA 7.ª edición se encuentra listo para presentación en el semillero de investigación TEINCO:
- Documento Word oficial: `PRODUCTO_PROTOTIPO_TORTAS_Y_SNAKS_TEINCO.docx`

---
**Desarrollado con dedicación por Yilder Duvan Vargas Ruiz — 2026**
