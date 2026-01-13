class Bulbasaur {
  constructor(x,y,z){
    this.x = x;
    this.y = y;
    this.z = z;
    this.obj = document.createElement("a-gltf-model");
    this.obj.setAttribute("gltf-model","#bulbasaur");
    this.obj.setAttribute("animation-mixer","");
    this.obj.setAttribute("position",{x:this.x,y:this.y,z:this.z});
    this.obj.addEventListener("click",()=>{
      this.float = true;
    })
    scene.append(this.obj);
  }
}