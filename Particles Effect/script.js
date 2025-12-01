const canvas = document.getElementById("c1");
const ctx = /** @type {CanvasRenderingContext2D} */ (canvas.getContext("2d"));

canvas.width=window.innerWidth;
canvas.height=window.innerHeight;
let mouse={
    x:undefined,
    y:undefined
}

let particles=[]

let hue=0
let hueStroke=0

window.addEventListener('mousemove',(event)=>{
    mouse.x=event.x
    mouse.y=event.y
    // console.log(mouse);
     initParticles(2);
})

window.addEventListener('click',(event)=>{
    mouse.x=event.x
    mouse.y=event.y

    initParticles(10);

  

})


class Particle{

    constructor(x,y,size){
        this.x=x
        this.y=y
        this.size=size
        this.moveX = Math.random()*3-1.5;
        this.moveY= Math.random()*3-1.5;
        this.color="hsl("+hue+",100%,50%)";
    }
    update(){
        this.x+=this.moveX;
        this.y+=this.moveY;
        if(this.size>0.5) this.size-=0.1;
    }

    draw(){
        ctx.fillStyle=this.color;
        ctx.beginPath();
        ctx.arc(this.x,this.y,this.size,0,Math.PI*2);
        // ctx.strokeStyle="hsl("+hueStroke+",100%,50%)";
        // ctx.lineWidth = 5;
        // ctx.stroke();
        ctx.fill();
        ctx.closePath()
    }
}




function initParticles(numOfParticles){
        for (let index = 0; index < numOfParticles; index++) {
            
            particles.push(new Particle(mouse.x,mouse.y,Math.random()*8+1))
            
        }
    }






function handleParticles(){
        for (let i = 0; i < particles.length; i++) {
            particles[i].draw();
            particles[i].update();
            for(let j=0;j<particles.length;j++){
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const distance = Math.sqrt(dx*dx+dy*dy);
                if(distance<30){
                    ctx.beginPath()
                    ctx.strokeStyle=particles[i].color
                    ctx.lineWidth = 0.4
                    ctx.moveTo(particles[i].x,particles[i].y);
                    ctx.lineTo(particles[j].x,particles[j].y);
                    ctx.stroke()
                    ctx.closePath()
                }
            }
            
            if(particles[i].size<0.5){
                particles.splice(i,1)
                i--;
            }
            
        }
    }
function animate(){
    ctx.fillStyle="rgba(0,0,0,0.2)";
    ctx.clearRect(0,0,canvas.width,canvas.height);
    // ctx.fillRect(0,0,canvas.width,canvas.height)
    handleParticles()
    hue+=2
    // hueStroke+=2
    requestAnimationFrame(animate)
}

animate()