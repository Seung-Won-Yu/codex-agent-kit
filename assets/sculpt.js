// Small orthographic renderer shared by the interactive cover and PNG exporter.
// The z-buffer keeps the same silhouettes in browsers without hardware WebGL.
const Sculpture = (() => {
  const {sin,cos,PI,sqrt,hypot,max,min,abs,exp} = Math;
  const tau = PI*2;
  const clamp = v => min(1,max(0,v));
  const tables = new Map();

  // A reflected strip-light rig plus an interference tint at grazing angles.
  function material(tone) {
    if (tables.has(tone)) return tables.get(tone);
    const pixels = new Uint32Array(256*256);
    const tints = [[.87,.89,1],[1,.48,.2],[.48,1,.78],[1,.61,.88]];
    for (let p=0;p<pixels.length;p++) {
      const x=(p%256-127.5)/127.5, y=((p>>8)-127.5)/127.5;
      const z=sqrt(max(0,1-x*x-y*y));
      const u=2*x*z, v=2*y*z, w=2*z*z-1;
      const h=v+.26*u+.33*sin(w*3+u*1.4)+.05*sin(11*u);
      const strip=(a,width)=>exp(-((a/width)**2));
      const light=.02+.19*strip(h+.57,.24)+.88*strip(h+.32,.13)
        +.62*strip(h-.54,.29)+.76*strip(u+.63-.2*v,.17)*strip(w-.18,.68)
        +1.1*strip(h-.14,.037)+.89*strip(h+.83,.051)+.95*strip(u-.67+.23*v,.045)
        +.69*strip(h-1,.08)+.64*strip(z-.14,.078);
      const phase=w*6+u*3+v*4;
      const gloss=max(0,light-.76)*1.8;
      const spec=(c,k)=>Math.round(255*clamp(.019+gloss+c*light+
        (.5+.5*sin(phase+k))*(tone===0?.43:.18)*(.15+strip(h-.34,.23)+strip(u+.81,.26))));
      const [r,g,b]=tints[tone];
      pixels[p]=(255<<24)|(spec(b,1)<<16)|(spec(g,3)<<8)|spec(r,5);
    }
    tables.set(tone,pixels);
    return pixels;
  }

  // Surface coordinates, followed by normals from the local tangent plane.
  function geometry(shape, amount) {
    const n = shape===1?384:224, m=shape===1?64:112;
    const vertices = new Float32Array(n*m*6);
    const index=(i,j)=>6*((i+n)%n*m+(j+m)%m);
    const faces = new Uint16Array(n*m*6);
    let radius=0;
    for(let i=0;i<n;i++){
      const a=tau*i/n;
      for(let j=0;j<m;j++){
        const b=tau*j/m;
        let x,y,z;
        if(shape===0){
          // A soft, pinched rosette swept around a helical centre line.
          const bloom=.5+.5*cos(6*a+.68*sin(b)+.35*sin(3*a));
          const width=.18+.105*amount+.23*bloom;
          const r=.56+(.2+.26*amount)*bloom+width*cos(b);
          const t=a+.32*bloom+.115*sin(b);
          x=r*cos(t); y=r*sin(t); z=width*sin(b)+.28*sin(3*a+.18)+.09*sin(a);
        } else if(shape===1){
          const twist=b+3*a;
          const width=.28+.1*cos(twist*2)+(.026+.068*amount)*sin(44*a+2*b);
          const r=.72+width*cos(b);
          x=r*cos(a); y=r*sin(a); z=width*sin(b)+.32*sin(a*3);
        } else {
          const r=.82+.35*cos(3*a);
          const width=.20+.13*amount+.052*cos(b*3+7*a);
          x=(r+width*cos(b))*cos(2*a); y=(r+width*cos(b))*sin(2*a);
          z=.44*sin(3*a)+width*sin(b);
        }
        const k=index(i,j);
        vertices[k]=x; vertices[k+1]=y; vertices[k+2]=z;
        radius=max(radius,x*x+y*y+z*z);
        const right=index(i+1,j)/6, next=index(i,j+1)/6;
        faces[k]=k/6; faces[k+1]=right; faces[k+2]=next;
        faces[k+3]=right; faces[k+4]=index(i+1,j+1)/6; faces[k+5]=next;
      }
    }
    for(let i=0;i<n;i++) for(let j=0;j<m;j++){
      const k=index(i,j), a=index(i+1,j), b=index(i-1,j), c=index(i,j+1), d=index(i,j-1);
      const u=vertices[a]-vertices[b],v=vertices[a+1]-vertices[b+1],w=vertices[a+2]-vertices[b+2];
      const p=vertices[c]-vertices[d],q=vertices[c+1]-vertices[d+1],r=vertices[c+2]-vertices[d+2];
      const x=v*r-w*q,y=w*p-u*r,z=u*q-v*p, length=hypot(x,y,z)||1;
      vertices[k+3]=x/length; vertices[k+4]=y/length; vertices[k+5]=z/length;
    }
    return {vertices,faces,radius:sqrt(radius)};
  }

  function create(){
    let key,mesh,points,depth,frame;
    function render(size,{shape,amount,tone,yaw,pitch,roll}){
      if (!mesh || key!==shape+":"+amount) {
        key=shape+":"+amount;
        mesh=geometry(shape,amount);
        points=new Float32Array(mesh.vertices.length);
      }
      if(!depth || depth.length!==size*size) {
        depth=new Float32Array(size*size);
        frame=new Uint32Array(size*size);
      }
      frame.fill(0);
      depth.fill(-100);
      const table=material(tone);
      const {vertices,faces,radius}=mesh;
      const mid=size*.5, scale=(mid-2)/radius;
      const a=sin(yaw),b=cos(yaw),c=sin(pitch),d=cos(pitch),e=sin(roll),f=cos(roll);
      for(let k=0;k<vertices.length;k+=3){
        const x=vertices[k]*b+vertices[k+2]*a;
        const z=vertices[k+2]*b-vertices[k]*a;
        const y=vertices[k+1]*d-z*c;
        const normal=k%6!==0;
        const s=normal?127.5:scale, offset=normal?127.5:mid;
        points[k]=offset+s*(x*f-y*e);
        points[k+1]=offset+s*(y*f+x*e);
        points[k+2]=vertices[k+1]*c+z*d;
      }
      for(let t=0;t<faces.length;t+=3){
        const A=faces[t]*6,B=faces[t+1]*6,C=faces[t+2]*6;
        const x=points[A],y=points[A+1],z=points[A+2];
        const u=points[B]-x,v=points[B+1]-y,p=points[C]-x,q=points[C+1]-y;
        const det=u*q-p*v;
        if(det<=.00001) continue;
        const l=Math.ceil(x+min(0,u,p)),r=Math.floor(x+max(0,u,p));
        const top=Math.ceil(y+min(0,v,q)),bottom=Math.floor(y+max(0,v,q));
        const dz=points[B+2]-z,ez=points[C+2]-z;
        for(let j=top;j<=bottom;j++){
          for(let i=l;i<=r;i++){
            const h=((i-x)*q-(j-y)*p)/det, k=((j-y)*u-(i-x)*v)/det;
            if(h<0||k<0||h+k>1)continue;
            const at=j*size+i, height=z+dz*h+ez*k;
            if(height<=depth[at])continue;
            depth[at]=height;
            const refX=points[A+3]*(1-h-k)+points[B+3]*h+points[C+3]*k;
            const refY=points[A+4]*(1-h-k)+points[B+4]*h+points[C+4]*k;
            frame[at]=table[(Math.round(refY)<<8)+Math.round(refX)];
          }
        }
      }
      return new Uint8ClampedArray(frame.buffer);
    }
    return render;
  }
  return {create};
})();
if (typeof module !== "undefined") module.exports=Sculpture;
