// NODE_PATH must include sharp when it is not installed locally.
const sharp=require("sharp");
const render=require("../assets/sculpt.js").create();
async function generate(){
  const size=1440;
  for(const [shape,name] of ["bloom","coil","knot"].entries()){
    const pixels=render(size,{shape,tone:0,pitch:.45,yaw:-.33,roll:.2,amount:.6});
    await sharp(Buffer.from(pixels),{raw:{width:size,height:size,channels:4}})
      .resize(800).webp({quality:86}).toFile("assets/"+name+".webp");
  }
}
generate().catch(e=>{console.error(e);process.exitCode=1;});
