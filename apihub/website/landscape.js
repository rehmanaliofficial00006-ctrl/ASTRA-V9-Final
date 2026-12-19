// A single, deterministic paint on each theme change. No external images or render loop.
function landscape(canvas, theme) {
  const c = canvas.getContext('2d')
  if (!c) return
  const {id, sky, bg, mode} = theme
  const [top, mid, horizon, sun, far, near, deep] = sky
  const night = mode === 'dark'
  const tau = 2*Math.PI
  let seed = id.charCodeAt(0)*91 + id.length
  const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647
  c.setTransform(1.8,0,0,1.8,0,0)
  function gradient(y, end, ...palette) {
    const g = c.createLinearGradient(0,y,0,end)
    palette.forEach((col,i) => g.addColorStop(i/(palette.length-1),col))
    return g
  }
  function circle(x,y,r,color) {
    c.beginPath(); c.arc(x,y,r,0,tau); c.fillStyle=color; c.fill()
  }
  function halo(x,y,r,col) {
    const g=c.createRadialGradient(x,y,0,x,y,r)
    g.addColorStop(0,col); g.addColorStop(1,col.slice(0,7)+'00')
    circle(x,y,r,g)
  }
  function path(points,color,width) {
    c.beginPath()
    for(const [x,y] of points) c.lineTo(x,y)
    if(width){c.lineWidth=width; c.strokeStyle=color; c.stroke()}
    else{c.closePath(); c.fillStyle=color; c.fill()}
  }
  function pine(x,y,h,col) {
    c.fillStyle=col
    c.fillRect(x-h*.012,y-h,h*.024,h)
    for(let i=1;i<9;i++) {
      const w=h*(.022*i+.025)*(.7+rand()*.5), v=y-h+i*.096*h
      path([[x,v-.15*h],[x+w,v+.068*h],[x,v],[x-w,v+.068*h]],col)
    }
  }
  function palm(x,y,h) {
    c.save(); c.translate(x,y); c.scale(h/120,h/120)
    path([[-5,0],[9,-76],[23,-120],[13,-76],[4,0]],deep)
    c.translate(22,-117)
    for(let i=0;i<9;i++){
      c.save(); c.rotate(-.85+i*.25)
      const side=i%2?1:-1
      for(let j=0;j<32;j++){
        const t=j/31, x=side*t*64, y=42*t*t-25*t
        path([[x,y],[x+side*4,y],[x+side*9,y+4+rand()*Math.sin(Math.PI*t)*12]],deep)
      }
      c.restore()
    }
    c.restore()
  }
  function cloud(x,y,s) {
    c.save();c.translate(x,y);c.scale(s,s)
    c.beginPath();c.moveTo(-66,0);c.bezierCurveTo(-58,-2,-59,-18,-32,-11)
    c.bezierCurveTo(-21,-34,11,-35,18,-13);c.bezierCurveTo(43,-24,38,-1,70,0)
    c.fillStyle='#fffdf1'; c.fill(); c.restore()
  }
  function birds() {
    for(let i=0;i<7;i++){
      const x=230+rand()*117, y=138+rand()*45, w=2+rand()*5
      path([[x-w,y-2],[x-w/2,y-1],[x,y+1],[x+w/2,y-2],[x+w,y-3]],deep,1.1)
    }
  }
  c.fillStyle=gradient(0,270,bg,top,mid,horizon)
  c.fillRect(0,0,800,400)
  const x=id==='blossom'?368:442, y=id==='vapor'?194:167
  if(night) {
    for(let i=0;i<430;i++){
      const xx=rand()*800, yy=rand()*245, sz=rand()**5*1.2+.15
      c.globalAlpha=rand()*.75+.18
      circle(xx,yy,sz,'#ffffff')
      if(sz>1.26) {
        path([[xx-4,yy],[xx+4,yy]],'#fff9',.6)
        path([[xx,yy-4],[xx,yy+4]],'#fff9',.6)
      }
    }
    c.globalAlpha=1
  }
  if(id==='boreal'){
    for(let layer=0;layer<2;layer++){
      for(let i=0;i<800;i++){
        const h=120+45*Math.sin(i/105)+29*Math.cos(i/53)+layer*48
        c.globalAlpha=.18+rand()*.13
        c.fillStyle=gradient(h-145,h+15,'#14467700',layer?'#00d4d785':'#67f2be45',layer?'#3bf0f0':'#baff89','#7affbd00')
        c.fillRect(i,h-145,1.2,160)
      }
    }
    c.globalAlpha=1
  }
  if(id==='cobalt') {
    for(let i=0;i<800;i+=32) path([[i,12],[i,400]],'#86daff22',.8)
    for(let i=0;i<400;i+=32) path([[0,i],[800,i]],'#86daff22',.8)
    for(let r=22;r<=115;r+=20){
      c.beginPath(); c.arc(x,y,r,0,tau);c.strokeStyle='#96e5ff89';c.stroke()
    }
    path([[x-130,y],[x+130,y]],sun,.8)
    path([[x,y-130],[x,y+130]],sun,.8)
  } else if(id==='vapor') {
    halo(x,y,173,'#fa49968a')
    c.save();c.beginPath();c.arc(x,y,94,0,tau);c.clip()
    c.fillStyle=gradient(100,273,sun,'#ff766a','#fa327c')
    c.fillRect(x-100,100,200,59)
    for(let i=0;i<12;i++)c.fillRect(x-100,159+i*10,200,9-i*.64)
    c.restore()
  } else if(id==='orbit'||id==='eclipse') {
    const orbit=id==='orbit', r=orbit?67:74
    halo(x,y,153,orbit?'#c29dfca6':'#fac46c9c')
    circle(x,y,r+2,orbit?'#d4ccff':sun)
    const g=c.createRadialGradient(x-21,y+21,10,x-21,y+21,99)
    g.addColorStop(0,orbit?'#2a2466':deep);g.addColorStop(.63,orbit?'#4f41aa':deep)
    g.addColorStop(.92,orbit?'#a89dff':'#2c251e');g.addColorStop(1,orbit?'#f0ccff':'#d6aa67')
    circle(x,y,r,g)
    if(orbit){
      c.save();c.translate(x,y);c.rotate(-.34)
      for(let i=0;i<22;i++){
        c.beginPath();c.ellipse(0,0,111+i*1.9,13+i*.22,0,-1.02,Math.PI+1.02)
        c.strokeStyle=i===0||i===16?'#fff6fb':'#cdc5ff70'
        c.lineWidth=i===16?1.6:1; c.stroke()
      }
      c.restore()
      for(let i=0;i<4;i++){
        const xx=[172,305,600,645][i],yy=[106,68,94,145][i]
        const line=c.createLinearGradient(xx,yy,xx+100,yy-52)
        line.addColorStop(0,'#fffeff');line.addColorStop(1,'#ebddff00')
        path([[xx,yy],[xx+100,yy-52]],line,1)
        halo(xx,yy,6,'#ffffffa8')
      }
    }else{
      halo(x+48,y+55,41,'#ffedbc')
      for(let r=84;r<145;r+=15){
        c.beginPath(); c.arc(x,y,r,0,tau);c.strokeStyle='#fdf0c447';c.lineWidth=.7;c.stroke()
      }
    }
  }else{
    const r=id==='boreal'?22:id==='paper'?59:66
    if(id!=='paper')halo(x,y,r*2.2,'#fff5ce73')
    circle(x,y,r,sun)
    if(!night)birds()
  }
  if(id==='pop'||id==='peach'||id==='lagoon') {
    cloud(146,181,.85); cloud(611,120,.83); cloud(657,135,.53); cloud(379,198,.62)
  }
  if(id==='vapor') {
    for(let k=0;k<2;k++){
      for(let i=0;i<800;){
        const w=8+rand()*33, h=19+Math.abs(x-i)*.22*rand()+rand()*28, v=285-h
        c.fillStyle=k?deep:near;c.fillRect(i,v,w,h)
        if(rand()>.7)c.fillRect(i+w/2,v-17,1.5,17)
        for(let u=3;u<w-3;u+=5)for(let a=v+4;a<280;a+=7){
          if(rand()<.35){c.fillStyle=rand()>.5?'#e776bc':'#8267e6';c.fillRect(i+u,a,2,3)}
        }
        i+=w
      }
    }
    c.fillStyle=gradient(280,400,near,deep,bg);c.fillRect(0,280,800,120)
    for(let i=-20;i<20;i++)path([[x+i*14,280],[x+i*90,400]],'#ee61d684',1)
    for(let i=0;i<11;i++)path([[0,280+i*i*1.5],[800,280+i*i*1.5]],'#ee61d684',1)
  } else if(id==='peach'||id==='pop'){
    ;[far,near,deep,near,deep].forEach((col,i)=>{
      const points=[]
      for(let j=0;j<=800;j+=2)points.push([j,238+i*32+Math.sin(j/105+i*2.33)*30+Math.cos(j/62+i)*8])
      path([...points,[800,400],[0,400]],id==='pop'?col:gradient(209+i*32,329+i*32,col,i<1?near:deep))
    })
    if(id==='pop'){
      for(const [a,b,r] of [[327,188,18],[590,88,12],[223,115,11],[536,168,8]]){
        path([[a,b-r],[a+r*.25,b-r*.24],[a+r,b],[a+r*.25,b+r*.24],[a,b+r],[a-r*.25,b+r*.24],[a-r,b],[a-r*.25,b-r*.24]],deep)
      }
    }
  }else{
    // Three ranges, with trees along the foreground and a reflective valley.
    for(let layer=0;layer<3;layer++){
      const pts=[], col=[far,near,deep][layer]
      let noise=0
      for(let i=0;i<=800;i+=2){
        noise=noise*.84+(rand()-.5)*5
        const value=245+layer*40-Math.abs(i-416)*(.16+layer*.05)+Math.sin(i/44+layer*2.5)*16+11*Math.sin(i/23+layer)+noise
        pts.push([i,value])
      }
      if(id==='cobalt') {
        path([...pts,[800,400],[0,400]],deep)
        for(let j=1;j<10;j++)path(pts.map(([a,b])=>[a,b+j*6]),'#5fcdff77',.75)
        path(pts,far,1.7)
      }else {
        path([...pts,[800,400],[0,400]],gradient(148+layer*20,327+layer*34,col,layer===2?deep:mid))
        if(layer===2 && ['orbit','boreal','paper','blossom','eclipse'].includes(id)){
          for(const [i,v] of pts) pine(i,v+6,7+rand()*Math.abs(i-416)*.12,deep)
        }
      }
      if(layer===0){
        c.fillStyle=gradient(252,400,horizon,mid,deep);c.fillRect(0,252,800,148)
        for(let j=0;j<255;j++){
          const yy=rand()*117,xx=x+((rand()-.5)*(65+yy*1.4))
          c.fillStyle='#fffbea82';c.fillRect(xx,253+yy,rand()*18+2,rand()*1.7)
        }
      }
    }
    if(id==='lagoon'){palm(92,345,184);palm(129,350,116);palm(687,345,155)}
    if(id==='blossom'){
      function branch(a,b,d,length){
        const xx=a+Math.cos(d)*length, yy=b+Math.sin(d)*length
        path([[a,b],[xx,yy]],deep,length/10)
        if(length<19){
          for(let i=0;i<7;i++)circle(xx+rand()*21-10,yy+rand()*18-9,2+rand()*4,['#ff9aba','#feccdf','#fff7ee'][i%3])
        }else for(const dd of [-.62,.17,.65]) branch(xx,yy,d+dd,length*(.53+rand()*.17))
      }
      branch(67,314,-1.02,118)
      for(let i=0;i<44;i++)circle(235+rand()*414,119+rand()*171,1+rand()*2,'#ffdcea')
    }
    if(id==='boreal'||id==='orbit') for(let i=0;i<19;i++)pine(14+rand()*237,344,52+rand()*110,deep)
  }
  if(night){ c.fillStyle=gradient(318,400,bg+'00',bg);c.fillRect(0,318,800,82) }
}
