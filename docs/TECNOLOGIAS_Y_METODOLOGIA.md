# Documentación Técnica del Proyecto - Tortas Y Snak's (tys-1)

**Autor:** Yilder Duvan Vargas Ruiz  
**Programa:** Ingeniería de Sistemas - TEINCO  
**Semestre:** XI  
**Repositorio Oficial:** [https://github.com/yilder09/tys-1](https://github.com/yilder09/tys-1)  

---

## 1. Metodología de Desarrollo

El proyecto adoptó la metodología ágil **Scrum**, organizada en **5 Sprints iterativos** orientados a entregables funcionales para la microempresa:
- **Sprint 1 (Semanas 1–2):** Levantamiento de requisitos, entrevistas con el propietario y definición de historias de usuario.
- **Sprint 2 (Semanas 3–4):** Diseño de la interfaz gráfica (UI/UX) y paleta corporativa (Vino `#9B2335`, Ámbar `#C4770A`).
- **Sprint 3 (Semanas 5–6):** Desarrollo del catálogo reactivo de productos y del motor del chatbot "Torti".
- **Sprint 4 (Semana 7):** Construcción del panel administrativo `/admin` y pruebas funcionales de pedido a WhatsApp.
- **Sprint 5 (Semana 8):** Despliegue continuo en Vercel Edge y documentación final TEINCO.

---

## 2. Stack Tecnológico Utilizado

### Frontend y Framework
- **Next.js 16 (App Router):** Arquitectura moderna híbrida SSR (Server-Side Rendering) y CSR (Client-Side Rendering) con Turbopack.
- **React 19:** Biblioteca base basada en componentes funcionales y hooks reactivos (`useState`, `useEffect`, `useMemo`, `useContext`).
- **TypeScript:** Tipado estático estricto para garantizar solidez en interfaces (`Producto`, `Categoria`, `CartItem`).
- **Tailwind CSS v4:** Framework de estilos utilitarios responsive mobile-first.
- **Lucide React:** Iconografía vectorial estilizada y ligera.

### Lógica de Negocio y Chatbot
- **ChatBot "Torti":** Motor conversacional basado en reglas y expresiones regulares (Regex) del lado del cliente (Client-Side). Responde en tiempo real sin requerir APIs externas pagas.
- **CartContext (Context API):** Gestión global de cotizaciones de tortas y snacks.

### Canales e Infraestructura
- **WhatsApp API Directa:** Enlace dinámico `https://wa.me/573123162831` con mensaje prellenado codificado en URL.
- **Vercel Cloud Platform:** Plataforma serverless y Edge CDN para hosting gratuito de alto rendimiento.
- **Git & GitHub:** Control de versiones en el repositorio `yilder09/tys-1`.

---

## 3. Suite de Diagramas Técnicos Incluidos

Los 15 diagramas generados se encuentran en `docs/diagramas/`:
1. `01_modelo_entidad_relacion.png` → Modelo Entidad-Relación (Base de datos y entidades).
2. `02_diagrama_arquitectura.png` → Arquitectura de software en capas JAMstack.
3. `03_diagrama_flujo_usuario.png` → Flujo completo del cliente y pedido por WhatsApp.
4. `04_diagrama_componentes.png` → Árbol y jerarquía de componentes React.
5. `05_diagrama_clases_uml.png` → Clases UML (Producto, ChatBotEngine, CartManager).
6. `06_diagrama_despliegue.png` → Despliegue en producción con GitHub y Vercel.
7. `07_casos_de_uso.png` → Casos de uso de Cliente Web y Administrador.
8. `08_diagrama_secuencia_chatbot.png` → Secuencia de interacción con el asistente "Torti".
9. `09_diagrama_actividades_admin.png` → Actividades y autenticación del panel `/admin`.
10. `10_diagrama_estados_pedido.png` → Ciclo de vida y estados de una orden de repostería.
11. `11_diagrama_paquetes_tys1.png` → Organización interna de carpetas del repositorio.
12. `12_topologia_red.png` → Topología de red de distribución en Mosquera.
13. `13_sitemap_ux.png` → Mapa de navegación y experiencia de usuario.
14. `14_matriz_trazabilidad.png` → Trazabilidad de objetivos vs requerimientos vs código.
15. `15_cronograma_sprints.png` → Cronograma de sprints Scrum.
