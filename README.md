# Pocket Gridiron

Prototipo arcade de fútbol americano con arte pixelado original. La primera versión incluye un ejercicio de carrera local con defensores fijos.

## Inicio rápido

Usa Node.js 24 y npm desde la raíz del repositorio.

```sh
npm ci
npm run dev
```

Abre la dirección que muestra Vite (normalmente http://localhost:5173). Para probar en un iPhone conectado a la misma red de confianza, ejecuta `npm run dev -w @pg/client -- --host 0.0.0.0` y abre la URL de red en Safari. Usa el teléfono en horizontal.

Pulsa **Entrenar**. El aro amarillo señala al corredor azul. Mantén el dedo o el botón del ratón sobre el campo y desplázalo para indicar la dirección. Suelta para detenerte. Busca un hueco entre los defensores rojos y recorre las 55 yardas hasta la zona derecha. **Reiniciar** restaura la formación inicial.

## Desarrollo

- `npm test` ejecuta las pruebas de Vitest.
- `npm run typecheck` comprueba todos los espacios de trabajo.
- `npm run build` comprueba TypeScript y genera el cliente en `apps/client/dist`.
- `npm run server` inicia el servidor opcional de diagnóstico en http://127.0.0.1:3001/health. El entrenamiento funciona sin él.

El manifiesto web y los iconos están en `apps/client/public`. Para añadir la app a la pantalla de inicio de iOS, sirve la compilación desde la raíz de un sitio HTTPS y usa Compartir en Safari. Todavía requiere conexión para cargar.

Consulta la [arquitectura](docs/arquitectura.md) para extender la simulación. El proyecto no incluye partidos completos ni conexión multijugador.
