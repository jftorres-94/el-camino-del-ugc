import { texts } from '../data/localization.js';

    const lang = window.gameData.language;
    const t = texts[lang];

    this.add.rectangle(640,360,1280,720,0xf5f3ff);

    this.add.text(640,80,t.selectCharacter,{
      fontSize:'42px',
      color:'#312e81'
    }).setOrigin(0.5);

    const characters = [
      {
        name:'Sofía',
        color:0xf9a8d4
      },
      {
        name:'Lucas',
        color:0x93c5fd
      },
      {
        name:'Ava',
        color:0xfcd34d
      }
    ];

    characters.forEach((char,index)=> {

      const x = 320 + index * 320;

      const card = this.add.rectangle(
        x,
        360,
        240,
        320,
        char.color,
        0.8
      )
      .setInteractive();

      this.add.text(x,250,'🎬',{
        fontSize:'82px'
      }).setOrigin(0.5);

      this.add.text(x,360,char.name,{
        fontSize:'32px',
        color:'#111827'
      }).setOrigin(0.5);

      this.add.text(x,420,t.intro,{
        fontSize:'16px',
        color:'#111827',
        align:'center',
        wordWrap:{ width:180 }
      }).setOrigin(0.5);

      card.on('pointerdown', ()=> {

        window.gameData.player = char;
        window.saveGame();

        this.scene.start('GameScene');
      });
    });
  }
}