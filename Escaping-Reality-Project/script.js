let rnd = (l,u) => Math.random() * (u-l) + l
let scene;
let animals = [], bulbasaur = [];

window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene");
  camera = document.querySelector("a-camera");

  for(let i = 0; i < 10; i++){
    let x = rnd(-20,20);
    let z = rnd(-20,20);
    let animal = new Animals(x,0.5,z);
    animals.push(animal)
  }
  for(let i = 0; i < 5; i++){
    let x = rnd(-20,20);
    let z = rnd(-20,20);
    let bulb = new Bulbasaur(x,0.5,z);
    bulbasaur.push(bulb)
  }

});