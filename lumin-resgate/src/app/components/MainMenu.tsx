// src/components/MainMenu.tsx

import { levelsData } from "../game/scenes/levels";

interface MainMenuProps {
  onStartGame: (levelIndex: number) => void;
}

const MainMenu = ({ onStartGame }: MainMenuProps) => {
  return (
    <div id="initialScreen">
      <h1>Lumin: Resgate em Silvabril</h1>
      <div className="level-selection">
        <h2>Selecionar Nível</h2>
        <div id="levelButtonsContainer">
          {levelsData.map((level, index) => (
            <button
              key={index}
              className="level-button"
              onClick={() => onStartGame(index)}
            >
              {`Nível ${index + 1}: ${level.name}`}
            </button>
          ))}
        </div>
      </div>
      <p style={{ marginTop: '20px', fontSize: '0.9em' }}>
        Use as setas para mover, <span className="key-hint">Espaço</span> para pular, e <span className="key-hint">X</span> para o Pulso de Luz.
      </p>
    </div>
  );
};

export default MainMenu;