import { texts } from '../data/localization.js';
      this.checkTiming();
    });
  }

  getTitle(){

    switch(this.type){

      case 'record':
        return this.t.record;

      case 'edit':
        return this.t.edit;

      case 'profile':
        return this.t.profile;
    }
  }

  checkTiming(){

    const distance = Math.abs(
      this.cursor.x - this.target.x
    );

    if(distance <= 80){

      const reward = Phaser.Math.Between(20,80);
      const followers = Phaser.Math.Between(30,120);

      window.gameData.money += reward;
      window.gameData.followers += followers;
      window.gameData.energy -= 10;

      this.add.text(640,620,
        `${this.t.success} +$${reward}`,
        {
          fontSize:'32px',
          color:'#86efac'
        }
      ).setOrigin(0.5);

    } else {

      window.gameData.energy -= 5;

      this.add.text(640,620,
        this.t.fail,
        {
          fontSize:'32px',
          color:'#fca5a5'
        }
      ).setOrigin(0.5);
    }

    window.saveGame();

    this.time.delayedCall(1800, ()=> {
      this.scene.start('GameScene');
    });
  }
}