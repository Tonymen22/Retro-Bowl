# Arquitectura del entrenamiento

- **packages/game-core** mantiene la formación, los límites del campo y el resultado. Solo usa TypeScript y matemáticas estándar. Cada llamada a `step` consume un destino opcional en yardas y modifica un estado de entrenamiento durante 1/60 s.
- **apps/client** usa Phaser y Canvas. Genera texturas una vez a partir de dibujos propios y reutiliza los fotogramas de reposo y carrera. El cliente convierte el puntero a coordenadas del mundo y avanza el reloj antes de dibujar. La cámara sigue al portador y deja espacio delante de él.
- **apps/server** ejecuta TypeScript directamente con Node 24. El endpoint de diagnóstico lee la frecuencia del núcleo y devuelve el reloj inicial sin iniciar una partida.
- **packages/protocol** define los primeros tipos de entrada y reloj. Una futura integración con Socket.IO podrá validar entradas en el servidor, ejecutar allí el mismo núcleo y devolver instantáneas a ambos clientes. Los tipos por sí solos no validan datos externos.

## Coordenadas y tiempo

La línea de gol izquierda está en x = 0 y la derecha en x = 100. Las zonas de anotación se extienden diez yardas hacia cada extremo. El eje y abarca 53⅓ yardas. El ejercicio termina al cruzar la línea derecha o acercarse a menos de 1,85 yardas de un defensor. Los compañeros no bloquean.

El cliente proyecta cada yarda en 10 píxeles horizontales y 3,6 verticales. Ordena los sprites por la posición de los pies. Mantiene 270 píxeles de altura lógica y ajusta el ancho al área segura. El reloj acumula fracciones de paso y limita la recuperación a 250 ms por cuadro tras una pausa. La equivalencia a distintas frecuencias de renderizado presupone las mismas entradas por paso.

## Verificación

GitHub Actions instala desde el archivo de bloqueo, ejecuta Vitest y compila en cada push y pull request. Para revisar manualmente, alterna entre menú y entrenamiento, prueba una carrera frontal y otra por la banda, cambia la orientación y comprueba que los botones siguen accesibles.
