const canvas = document.getElementById("canvas1");
const ctx = canvas.getContext("2d");

canvas.width=window.innerWidth;
canvas.height=window.innerHeight;
console.log(ctx);
const mouse={
    x:undefined,
    y:undefined
}

window.addEventListener("resize",()=>{
    canvas.width=window.innerWidth;
    canvas.height=window.innerHeight;
   
})

// ctx.fillRect(10,10,100,100)
window.addEventListener("click",(event)=>{
    mouse.x=event.x;
    mouse.y=event.y;
    drawCircle();
})

window.addEventListener("mousemove",(event)=>{
       mouse.x=event.x;
    mouse.y=event.y;
    drawCircle(); 
})
function drawCircle(){

    ctx.fillStyle="#9C2007";
    ctx.beginPath();
    ctx.arc(mouse.x,mouse.y,502,0,Math.PI*2)
    ctx.fill()
}