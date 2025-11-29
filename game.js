const canvas=document.getElementById("game");
const ctx=canvas.getContext("2d");
const cell=24;
const cols=Math.floor(canvas.width/cell);
const rows=Math.floor(canvas.height/cell);
let snake=[];
let dir={x:1,y:0};
let nextDir={x:1,y:0};
let food={x:0,y:0};
let running=false;
let gameOver=false;
let score=0;
let elapsed=0;
let step=140;
function rnd(n){return Math.floor(Math.random()*n)}
function placeFood(){
  while(true){
    const x=rnd(cols),y=rnd(rows);
    if(!snake.some(s=>s.x===x&&s.y===y)){food={x,y};break}
  }
}
function reset(){
  snake=[{x:Math.floor(cols/2)-1,y:Math.floor(rows/2)},{x:Math.floor(cols/2),y:Math.floor(rows/2)}];
  dir={x:1,y:0};
  nextDir={x:1,y:0};
  score=0;
  step=140;
  elapsed=0;
  gameOver=false;
  document.getElementById("score").textContent=String(score);
  placeFood();
}
function setDir(nx,ny){
  if(nx===-dir.x&&ny===-dir.y)return;
  nextDir={x:nx,y:ny};
}
function drawCell(x,y,color){
  ctx.fillStyle=color;
  ctx.fillRect(x*cell,y*cell,cell,cell);
}
function draw(){
  ctx.fillStyle="#0b1020";
  ctx.fillRect(0,0,canvas.width,canvas.height);
  for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
    ctx.fillStyle=(i+j)%2?"#101735":"#0d1428";
    ctx.fillRect(i*cell,j*cell,cell,cell);
  }
  for(let i=0;i<snake.length;i++){
    const s=snake[i];
    drawCell(s.x,s.y,i===snake.length-1?"#58c1ff":"#2a86ff");
  }
  drawCell(food.x,food.y,"#f6b73c");
  if(gameOver){
    ctx.fillStyle="rgba(0,0,0,.55)";
    ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.fillStyle="#e6e8ef";
    ctx.textAlign="center";
    ctx.textBaseline="middle";
    ctx.font="700 28px system-ui";
    ctx.fillText("游戏结束",canvas.width/2,canvas.height/2-16);
    ctx.font="16px system-ui";
    ctx.fillText("按 R 重新开始",canvas.width/2,canvas.height/2+18);
  }
}
function tick(){
  dir=nextDir;
  const head=snake[snake.length-1];
  const nx=head.x+dir.x,ny=head.y+dir.y;
  if(nx<0||ny<0||nx>=cols||ny>=rows||snake.some(s=>s.x===nx&&s.y===ny)){gameOver=true;running=false;return}
  const ate=nx===food.x&&ny===food.y;
  snake.push({x:nx,y:ny});
  if(ate){
    score+=10;
    document.getElementById("score").textContent=String(score);
    step=Math.max(70,140-Math.floor(score/5));
    placeFood();
  }else{
    snake.shift();
  }
}
function loop(ts){
  if(!running){draw();requestAnimationFrame(loop);return}
  if(!last)last=ts;
  const dt=ts-last;last=ts;elapsed+=dt;
  while(elapsed>=step){tick();elapsed-=step}
  draw();
  requestAnimationFrame(loop);
}
let last=0;
function startPause(){
  if(gameOver)return;
  running=!running;
}
function restart(){
  reset();
  running=true;
}
document.addEventListener("keydown",e=>{
  const k=e.key.toLowerCase();
  if(k==="arrowup"||k==="w")setDir(0,-1);
  else if(k==="arrowdown"||k==="s")setDir(0,1);
  else if(k==="arrowleft"||k==="a")setDir(-1,0);
  else if(k==="arrowright"||k==="d")setDir(1,0);
  else if(k==="p")startPause();
  else if(k==="r")restart();
});
document.getElementById("btn-start").addEventListener("click",startPause);
document.getElementById("btn-restart").addEventListener("click",restart);
document.querySelectorAll(".touch [data-dir]").forEach(b=>{
  b.addEventListener("click",()=>{
    const d=b.getAttribute("data-dir");
    if(d==="U")setDir(0,-1);
    else if(d==="D")setDir(0,1);
    else if(d==="L")setDir(-1,0);
    else if(d==="R")setDir(1,0);
  });
});
function fitCanvas(){
  const s=Math.min(480,Math.floor(window.innerWidth*0.9));
  canvas.width=s;canvas.height=s;
}
window.addEventListener("resize",()=>{fitCanvas()});
fitCanvas();
reset();
running=true;
requestAnimationFrame(loop);
