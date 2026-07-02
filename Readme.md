# Gymshark Training & Community App

> Producto digital de Gymshark: entrenamiento personalizado, comunidad, retos gamificados y contenido exclusivo. Construido con **React Native + TypeScript**.

Esta aplicación es la implementación del producto descrito en los documentos de contexto y la demo:
- `../context_gymshark.md`
- `../transcripcion_demo_gymshark.md`

---

## 🏋️ Qué es

La **Gymshark Training & Community App** transforma la marca de un retailer de ropa deportiva a un ecosistema de fitness. Combina:

- **Train** — Planes de entrenamiento personalizados y registro de sesiones (offline-first).
- **Community** — Feed social con scroll infinito, likes, comentarios y seguir usuarios.
- **Challenges** — Retos individuales y colectivos con ranking en tiempo real (WebSocket).
- **Content** — Contenido exclusivo con paywall por membresía (free / premium / premium plus).
- **Shop** — Integración con la tienda mediante cross-sell contextual y deep linking.

---

## 🧱 Stack Tecnológico

| Capa | Tecnología |
|------|-----------|
| Framework | React Native 0.74 + TypeScript |
| Estado | Redux Toolkit + RTK Query |
| Persistencia offline | WatermelonDB + AsyncStorage |
| Navegación | React Navigation (deep linking) |
| Tiempo real | WebSocket + fallback polling |
| Media | Cloudflare Stream (vídeo) + FastImage (imágenes) |
| i18n | i18next + react-i18next |
| Testing | Jest + React Native Testing Library + Detox (e2e) |
| Observabilidad | Sentry + Firebase Performance |

---

## 📁 Estructura del Proyecto

```
gymshark-app/
├── src/
│   ├── api/            # RTK Query endpoints (training, community, challenges, shop, user)
│   ├── app/            # Store de Redux y hooks tipados
│   ├── components/     # Componentes reutilizables (common, training, community...)
│   ├── features/       # Slices y pantallas por dominio
│   │   ├── onboarding/
│   │   ├── training/
│   │   ├── community/
│   │   ├── challenges/
│   │   ├── content/
│   │   └── shop/
│   ├── database/       # Modelos y esquema de WatermelonDB (offline-first)
│   ├── navigation/     # Navegadores y deep linking
│   ├── services/       # WebSocket, sync, analytics, paywall
│   ├── hooks/          # Hooks personalizados
│   ├── i18n/           # Internacionalización (en, es, de)
│   ├── theme/          # Tokens de diseño
│   ├── types/          # Tipos compartidos
│   └── utils/          # Utilidades
├── __tests__/          # Tests unitarios
├── e2e/                # Tests end-to-end (Detox)
└── ...config files
```

---

## 🚀 Puesta en Marcha

```bash
# Instalar dependencias
npm install

# iOS
cd ios && pod install && cd ..
npm run ios

# Android
npm run android

# Tests
npm test
npm run test:e2e
```

---

## 🌐 Entornos

| Entorno | API Base URL |
|---------|--------------|
| DEV | https://dev-api.gymshark-app.com |
| PRE | https://pre-api.gymshark-app.com |
| PROD | https://api.gymshark-app.com |

---

## 📊 Observabilidad

- **Sentry** para captura de errores.
- **Firebase Performance** para métricas de arranque y carga.
- North Star Metric: **Weekly Active Trainers** (usuarios que completan ≥1 entrenamiento/semana).

---

## 🧪 Calidad

- Tests unitarios con Jest y React Native Testing Library.
- Tests end-to-end con Detox para los flujos críticos: onboarding, completar entrenamiento, unirse a un reto.
- Linting con ESLint + Prettier.

---

## 📄 Licencia

Propiedad de Gymshark. Uso interno.
