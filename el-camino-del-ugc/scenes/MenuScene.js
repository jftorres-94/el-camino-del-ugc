import { texts } from '../data/localization.js';
  create(){

    const lang = window.gameData.language;
    const t = texts[lang];

    this.add.image(640,360,'bg')
      .setDisplaySize(1280,720)
      .setAlpha(0.45);

    this.add.rectangle(640,360,1280,720,0x1e1b4b,0.45);

    this.add.text(640,150,t.gameTitle,{
      fontSize:'56px',
      fontStyle:'bold',
      color:'#ffffff'
    }).setOrigin(0.5);

    this.add.text(640,220,t.subtitle,{
      fontSize:'24px',
      color:'#e9d5ff'
    }).setOrigin(0.5);

    const startButton = this.add.rectangle(
      640,
      420,
      320,
      80,
      0xffffff,
      0.2
    )
    .setStrokeStyle(2,0xffffff)
    .setInteractive();

    this.add.text(640,420,t.start,{
      fontSize:'32px',
      color:'#ffffff'
    }).setOrigin(0.5);

    startButton.on('pointerdown', ()=> {
      this.scene.start('CharacterScene');
    });

    const esBtn = this.add.rectangle(540,560,120,50,0xffffff,0.2)
      .setInteractive();

    const enBtn = this.add.rectangle(740,560,120,50,0xffffff,0.2)
      .setInteractive();

    this.add.text(540,560,'ES',{
      fontSize:'26px',
      color:'#fff'
    }).setOrigin(0.5);

    this.add.text(740,560,'EN',{
      fontSize:'26px',
      color:'#fff'
    }).setOrigin(0.5);

    esBtn.on('pointerdown', ()=> {
      window.gameData.language = 'es';
      this.scene.restart();
    });

    enBtn.on('pointerdown', ()=> {
      window.gameData.language = 'en';
      this.scene.restart();
    });
  }
}