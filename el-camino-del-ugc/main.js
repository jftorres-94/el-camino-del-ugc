import BootScene from './scenes/BootScene.js';
import MenuScene from './scenes/MenuScene.js';
import CharacterScene from './scenes/CharacterScene.js';
import GameScene from './scenes/GameScene.js';
import MinigameScene from './scenes/MinigameScene.js';

const config = {
  type: Phaser.AUTO,
  parent: 'game-container',
  width: 1280,
  height: 720,
  backgroundColor: '#f7f4ff',
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH
  },
  scene: [
    BootScene,
    MenuScene,
    CharacterScene,
    GameScene,
    MinigameScene
  ]
};

window.gameData = {
  language: 'es',
  player: null,
  money: 0,
  energy: 100,
  followers: 0,
  level: 1,
  inventory: []
};

window.saveGame = () => {
  localStorage.setItem(
    'ugc-save',
    JSON.stringify(window.gameData)
  );
};

window.loadGame = () => {
  const save = localStorage.getItem('ugc-save');

  if(save){
    window.gameData = JSON.parse(save);
  }
};

window.loadGame();

new Phaser.Game(config);