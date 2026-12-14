// Parametric torus projected onto the banner. A rotating cross-section gives
// individual contour lines their varying spacing. No network or image assets.
(()=>{
 const canvas=document.querySelector('#field');
 const ctx=canvas.getContext('2d');
 if (!ctx) return;
 const tau=Math.PI*2,cos=Math.cos,sin=Math.sin;
 function draw(){
   const w=canvas.offsetWidth,h=canvas.offsetHeight;
   if (!w || !h) return;
   const density=Math.min(3,Math.max(2,window.devicePixelRatio||1));
   canvas.width=Math.round(w*density);canvas.height=Math.round(h*density);
   ctx.setTransform(density,0,0,density,0,0);
   ctx.translate(w*.535,h*.50);ctx.rotate(-.285);
   const k=Math.min(w/560,h/205);ctx.scale(k,k);
   const point=(u,v)=>{
     const t=v+u*1.5, a=(71+13*sin(3*u+.6))*cos(t),b=43*sin(t);
     const r=176+11*cos(3*u-.25)+a*cos(1.5*u)-b*sin(1.5*u);
     const z=a*sin(1.5*u)+b*cos(1.5*u)+21*sin(3*u+1);
     return [r*cos(u),r*sin(u)*.43+z*.90, r*sin(u)*.90-z*.43];
   };
   const N=156;const polygons=[];
   for(let i=0;i<N;i++){
     const u=tau*i/N,points=[];
     for(let j=0;j<=100;j++)points.push(point(u,tau*j/100));
     polygons.push({points,z:sin(u),u});
   }
   // Translucent nested sections, with lighter winding lines crossing them.
   polygons.sort((a,b)=>a.z-b.z);
   for(const {points,u,z} of polygons){
     ctx.beginPath();points.forEach(p=>ctx.lineTo(p[0],p[1]));ctx.closePath();
     const hue=239-14*cos(u)+9*sin(2*u);
     ctx.strokeStyle='hsla('+hue+',81%,'+(53+7*cos(2*u))+'%,'+(.60+.19*z)+')';
     ctx.lineWidth=1.03;ctx.stroke();
     ctx.fillStyle='hsla('+hue+',90%,72%,.013)';ctx.fill();
   }
   for(let j=0;j<60;j++){
     ctx.beginPath();
     for(let i=0;i<=430;i++){
       const u=tau*i/430;
       const p=point(u,tau*j/60-u*1.5);ctx.lineTo(p[0],p[1]);
     }
     ctx.lineWidth=.57;ctx.strokeStyle=j%4?'rgba(73,71,222,.29)':'rgba(255,255,255,.85)';ctx.stroke();
   }
 }
 new ResizeObserver(draw).observe(canvas);draw();
})();
