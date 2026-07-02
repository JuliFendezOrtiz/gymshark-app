# Arquitectura — Gymshark Training & Community App

Este documento describe la arquitectura técnica de la aplicación. Complementa los documentos de producto (`../../context_gymshark.md`) y la demo (`../../transcripcion_demo_gymshark.md`).

## 1. Visión General

La app sigue una arquitectura **feature-first** sobre React Native + TypeScript, con un estado global gestionado por Redux Toolkit y una capa de datos basada en RTK Query. El diseño prioriza el **offline-first** en el flujo de entrenamiento y el **tiempo real** en los retos.

```mermaid
graph TD
    UI[Pantallas y Componentes] --> Hooks[Hooks de feature]
    Hooks --> RTKQ[RTK Query - apiSlice]
    Hooks --> Slices[Redux Slices]
    RTKQ --> Backend[(Backend REST API)]
    Slices --> Store[(Redux Store)]
    Sync[SyncEngine] --> WDB[(WatermelonDB)]
    Sync --> RTKQ
    WS[LeaderboardSocket] --> Slices
    WS --> WSBackend[(WebSocket Gateway)]
```

## 2. Capas

| Capa | Responsabilidad | Ubicación |
|------|-----------------|-----------|
| Presentación | Pantallas y componentes | `src/features/**/screens`, `src/components` |
| Lógica de feature | Hooks que orquestan estado y datos | `src/features/**/hooks` |
| Estado | Slices de Redux | `src/features/**/*Slice.ts` |
| Datos remotos | Endpoints RTK Query | `src/api` |
| Persistencia local | WatermelonDB (offline-first) | `src/database` |
| Servicios | WebSocket, sync, auth, paywall, observabilidad | `src/services` |

## 3. Flujos Clave

### 3.1. Entrenamiento offline-first

1. Al iniciar un workout, la sesión se descarga y se guarda localmente.
2. Cada serie registrada (`recordSet`) hace un **optimistic update** en Redux y se encola en `pending_sync` (WatermelonDB) vía `SyncEngine.enqueue`.
3. `SyncEngine` escucha la conectividad (`NetInfo`). Al recuperar conexión, vacía la cola contra `POST /training/sessions/sync`.
4. **Política de conflictos:** gana el cliente, porque refleja lo que el usuario hizo en el gimnasio.
5. Al completar la sesión, `completeSession` invalida el tag `TodayWorkout`, refrescando la home automáticamente.

### 3.2. Feed de comunidad

- Scroll infinito con **paginación por cursor** (`getFeed`), con `merge` que deduplica y concatena páginas.
- `FlatList` optimizada con `getItemLayout`.
- Likes con **optimistic update** y rollback (`toggleLike`).
- Imágenes responsive desde CDN con `FastImage` + placeholder `blurhash`.

### 3.3. Retos en tiempo real

- `LeaderboardSocket` mantiene un WebSocket con **backoff exponencial** (1s→30s) y **fallback a polling** cada 30s.
- `useLeaderboard` fuerza reconexión y refetch cuando la app vuelve a primer plano.
- El slice re-ordena y re-rankea el leaderboard ante cada evento.

### 3.4. Paywall y entitlements

- `canAccessContent` decide en cliente **solo** qué mostrar (contenido vs. paywall).
- El backend valida siempre el acceso al pedir el `playbackUrl` real.

### 3.5. Cross-sell con la tienda

- Tras completar un workout o reto, `getRecommendations` devuelve productos contextuales.
- El tap abre la tienda vía **deep link** (app nativa si está instalada, si no, web).

## 4. Decisiones Transversales

- **Aliases de módulos** (`@features`, `@services`, …) para imports limpios.
- **i18n** con `i18next` (en, es, de).
- **Accesibilidad**: roles, labels y estados en todos los componentes interactivos.
- **Observabilidad**: Sentry (errores) y trazas de rendimiento.
- **Testing**: Jest + RNTL (unit) y Detox (e2e) para los flujos críticos.

## 5. Estructura de Carpetas

Ver el `README.md` raíz para el árbol completo del proyecto.
