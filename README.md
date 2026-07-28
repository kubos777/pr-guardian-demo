# PR Guardian Demo

Repositorio de demostración para **PR Guardian**, el agente AI de code review.

Este repo contiene una app TypeScript de ejemplo. Se usa para demostrar cómo PR Guardian
detecta problemas de seguridad, estilo, rendimiento y tipos en los Pull Requests.

## Setup

```bash
npm install
npm run build
npm run lint
```

## Estructura

```
src/
├── config/       # Configuración de la app
├── services/     # Lógica de negocio
├── utils/        # Utilidades
├── types/        # Tipos compartidos
├── components/   # Componentes UI
└── index.ts      # Entry point
```

## Contribuir

Lee [CONTRIBUTING.md](./CONTRIBUTING.md) antes de abrir un PR. Todos los PRs son
revisados automáticamente por PR Guardian.

<!-- demo run 1785209688 -->
