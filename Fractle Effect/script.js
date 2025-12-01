const canvas = document.getElementById("c1");
const ctx = /** @type {CanvasRenderingContext2D } */(canvas.getContext('2d'));
const randomiseBtn = document.getElementById("randomise");
console.log(ctx);



window.addEventListener('load',()=>{

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const size = canvas.width<canvas.height? canvas.width*0.25:canvas.height*0.25
    const maxBranchLevel = 4
    const branches = 2
    let sides=5
    let spread = 0.5
    let scale = 0.5  
   
    let color = 'hsl('+Math.random()*360+',100%,50%)';
    
    
    
    
    ctx.fillStyle="green";
    // ctx.fillRect(0,0,canvas.width,canvas.height)
    ctx.shadowColor="rgba(0,0,0,0.7)";
    ctx.shadowOffsetX=10;
    ctx.shadowOffsetY=5;
    ctx.shadowBlur = 5;
    
    ctx.lineWidth=10
    ctx.lineCap='round'

    function drawBranch(level){
        if (level>maxBranchLevel) return;
        ctx.beginPath()
        ctx.moveTo(0,0)
        ctx.lineTo(size,0);
        ctx.stroke()

        for (let i = 0; i < branches; i++) {
            ctx.save()

            ctx.translate(size-(size/branches)*i,0)
            ctx.scale(scale,scale)
            
            ctx.save()
            ctx.rotate(spread)
            drawBranch(level+1)
            ctx.restore()


            ctx.save()
            ctx.rotate(-spread)
            drawBranch(level+1)
            ctx.restore()


            ctx.restore()
            
        }
    }
    
    


    function drawFractle(){
        ctx.save()
        ctx.strokeStyle=color;
        ctx.translate(canvas.width/2,canvas.height/2)
        
        for (let i = 0; i < sides; i++) {
            drawBranch(0)
            ctx.rotate((Math.PI*2)/sides)
        }
        ctx.restore()
    }


   
drawFractle()


function randomise(){
    ctx.clearRect(0,0,canvas.width,canvas.height)
    sides=Math.floor(Math.random()*7+2)
    spread = Math.random()*2.9+0.1
    scale = Math.random()*0.2+0.4
    color = 'hsl('+Math.random()*360+',100%,50%)';
    drawFractle()
}

randomiseBtn.addEventListener('click',()=>{
    randomise()
})

})