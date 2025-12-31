export function explode(canvas, count = 80) {
  if (!canvas) return
  const ctx = canvas.getContext('2d')
  const w = canvas.width = canvas.clientWidth
  const h = canvas.height = canvas.clientHeight
  const parts = []
  for (let i=0;i<count;i++){
    parts.push({
      x: w/2 + (Math.random()-0.5)*200,
      y: h/2 + (Math.random()-0.5)*100,
      vx: (Math.random()-0.5)*6,
      vy: (Math.random()*-6)-2,
      r: Math.random()*6+4,
      c: ['#FF595E','#FFCA3A','#8AC926','#1982C4','#6A4C93'][Math.floor(Math.random()*5)],
      life: Math.random()*60+60
    })
  }
  let raf
  function frame(){
    ctx.clearRect(0,0,w,h)
    parts.forEach(p=>{
      p.x += p.vx; p.y += p.vy; p.vy += 0.15; p.life--
      ctx.beginPath(); ctx.fillStyle = p.c; ctx.ellipse(p.x,p.y,p.r,p.r,0,0,Math.PI*2); ctx.fill()
    })
    for (let i=parts.length-1;i>=0;i--) if (parts[i].life<=0) parts.splice(i,1)
    if (parts.length>0) raf = requestAnimationFrame(frame)
  }
  frame()
}