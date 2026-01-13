class Animals { 
  constructor(x,y,z){
    this.x = x;
    this.y = y;
    this.z = z;
    this.obj = document.createElement("a-gltf-model");
    this.obj.setAttribute("gltf-model","#animals");
    //this.obj.setAttribute("animation-mixer","");
    this.obj.setAttribute("position",{x:this.x,y:this.y,z:this.z});
    scene.append(this.obj);
  }
}