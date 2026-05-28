import { texts } from '../data/localization.js';
    actions.forEach(action=> {

      const btn = this.add.rectangle(
        640,
        action.y,
        420,
        70,
        0x7c3aed,
        0.8
      )
      .setInteractive();

      this.add.text(640,action.y,action.label,{
        fontSize:'28px',
        color:'#ffffff'
      }).setOrigin(0.5);

      btn.on('pointerdown', ()=> {

        this.scene.start('MinigameScene', {
          type: action.type
        });
      });
    });
  }

  update(){

    const t = this.t;

    this.moneyText.setText(
      `${t.money}: $${window.gameData.money}`
    );

    this.energyText.setText(
      `${t.energy}: ${window.gameData.energy}`
    );

    this.followText.setText(
      `${t.followers}: ${window.gameData.followers}`
    );

    this.levelText.setText(
      `${t.level}: ${window.gameData.level}`
    );

    if(window.gameData.money >= 200){
      window.gameData.level = 2;
    }

    if(window.gameData.money >= 1000){
      window.gameData.level = 3;
    }

    if(window.gameData.followers >= 3000){
      window.gameData.level = 4;
    }

    if(window.gameData.followers >= 10000){
      window.gameData.level = 5;
    }
  }
}