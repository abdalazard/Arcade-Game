src
├── app
│   ├── layout.tsx
│   └── page.tsx         // Tela principal do jogo (menu, canvas, etc.)
│   └── globals.css      // Estilos globais (pode copiar do seu HTML)
├── components           // Componentes React (Menu, HUD, Botões)
│   ├── GameCanvas.tsx
│   ├── HUD.tsx
│   └── MainMenu.tsx
├── game                 // ❤️ TODA A LÓGICA DO JOGO ESTARÁ AQUI
│   ├── core             // O motor principal do jogo
│   │   ├── GameLoop.ts
│   │   └── InputController.ts
│   ├── objects          // Classes para os objetos do jogo
│   │   ├── Player.ts
│   │   ├── Luminite.ts
│   │   ├── Umbra.ts
│   │   ├── Platform.ts
│   │   └── LightVortex.ts
│   ├── scenes           // Lógica de cada fase/nível
│   │   └── levels.ts    // Definições dos níveis (como seu `levelsData`)
│   └── utils            // Funções utilitárias
│       └── constants.ts // Constantes como GRAVITY, PLAYER_SPEED, etc.
└── hooks                // Hooks customizados
    └── useGameStorage.ts // Hook para salvar/carregar dados (localStorage -> Supabase)