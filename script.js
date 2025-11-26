// Canvas animation: Solo-Leveling inspired shadow particles + portal
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');
let W = canvas.width = innerWidth;
let H = canvas.height = innerHeight;

window.addEventListener('resize',()=>{
  W = canvas.width = innerWidth;
  H = canvas.height = innerHeight;
});

class Particle{
  constructor(){ this.reset(); }
  reset(){
    this.x = Math.random()*W;
    this.y = Math.random()*H;
    this.vx = (Math.random()-0.5)*0.6;
    this.vy = (Math.random()-0.5)*0.6;
    this.size = Math.random()*2.6+0.6;
    this.life = Math.random()*200+60;
    this.h = Math.random()*360;
  }
  update(){
    this.x += this.vx; this.y += this.vy; this.life--;
    if(this.life<=0 || this.x< -50 || this.x>W+50 || this.y<-50 || this.y>H+50) this.reset();
  }
  draw(){
    ctx.beginPath();
    ctx.globalAlpha = 0.8*(this.size/3);
    let g = ctx.createRadialGradient(this.x,this.y,0,this.x,this.y,this.size*10);
    g.addColorStop(0,'rgba(150,80,200,0.85)');
    g.addColorStop(0.3,'rgba(90,20,140,0.35)');
    g.addColorStop(1,'rgba(10,8,20,0)');
    ctx.fillStyle=g;
    ctx.arc(this.x,this.y,this.size*8,0,Math.PI*2);
    ctx.fill();
  }
}

const particles = [];
for(let i=0;i<160;i++) particles.push(new Particle());

// Portal center
const portal = {x:W*0.82,y:H*0.28,r:60,angle:0};

function drawPortal(){
  const g = ctx.createRadialGradient(portal.x,portal.y,10,portal.x,portal.y,portal.r*6);
  g.addColorStop(0,'rgba(150,90,220,0.95)');
  g.addColorStop(0.25,'rgba(120,50,200,0.45)');
  g.addColorStop(0.6,'rgba(30,6,40,0.25)');
  g.addColorStop(1,'rgba(2,2,6,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(portal.x,portal.y,portal.r*5,0,Math.PI*2);
  ctx.fill();

  // swirling rings
  for(let i=0;i<4;i++){
    ctx.beginPath();
    ctx.strokeStyle = `rgba(160,110,240,${0.12 + i*0.06})`;
    ctx.lineWidth = 2 + i;
    ctx.ellipse(portal.x,portal.y,portal.r*(1+i*1.4),portal.r*(0.6+i*1.1),portal.angle + i*0.7,0,Math.PI*2);
    ctx.stroke();
  }
}

function render(){
  ctx.clearRect(0,0,W,H);
  ctx.fillStyle = 'rgba(2,2,6,0.5)';
  ctx.fillRect(0,0,W,H);

  for(let p of particles){ p.update(); p.draw(); }

  portal.angle += 0.0025;
  drawPortal();

  // animated slashes
  const t = Date.now()/1200;
  for(let i=0;i<6;i++){
    ctx.save();
    ctx.globalAlpha = 0.06 + Math.abs(Math.sin(t+(i))) * 0.12;
    ctx.beginPath();
    ctx.moveTo(W*0.1 + Math.sin(t*1.2+i)*120, H*0.2 + Math.cos(t*0.9+i)*70);
    ctx.quadraticCurveTo(W*0.5, H*0.5 + Math.sin(t+i)*90, portal.x + Math.cos(t+i)*40, portal.y + Math.sin(t+i)*40);
    ctx.lineWidth = 6;
    ctx.strokeStyle = 'rgba(180,140,255,0.08)';
    ctx.stroke();
    ctx.restore();
  }

  requestAnimationFrame(render);
}
render();

// Small UI animations (name reveal)
const nameEl = document.querySelector('.glow-title');
if(nameEl){
  nameEl.style.opacity=0;
  nameEl.style.transform='translateY(12px)';
  setTimeout(()=>{
    nameEl.style.transition='all 700ms cubic-bezier(.2,.9,.2,1)';  
    nameEl.style.opacity=1;
    nameEl.style.transform='translateY(0)';
  },350);
}

// Contact form handler
const form = document.getElementById('contact-form');
if(form){
  form.addEventListener('submit',(e)=>{
    e.preventDefault();
    alert('Thanks! Message would be sent (demo).');
    e.target.reset();
  });
}

// Update portal position on resize
function updatePortal(){ portal.x = innerWidth*0.82; portal.y = innerHeight*0.28; }
window.addEventListener('resize', updatePortal);
