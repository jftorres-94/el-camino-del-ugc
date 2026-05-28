export default class BootScene extends Phaser.Scene {

  constructor(){
    super('BootScene');
  }

  preload(){

    this.load.image(
      'bg',
      'https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=1200&auto=format&fit=crop'
    );
  }

  create(){

    this.scene.start('MenuScene');
  }
}