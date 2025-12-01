const canvas = document.getElementById("c1");
const ctx = /** @type {CanvasRenderingContext2D} */ (canvas.getContext("2d"));

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
console.log(ctx);

let gradient = ctx.createLinearGradient(0,0,canvas.width,canvas.height);
gradient.addColorStop(0,'rgba(16, 180, 60, 1)');
gradient.addColorStop(0.2,'rgba(16, 155, 180, 1)');
gradient.addColorStop(0.4,'rgba(16, 41, 180, 1)');
gradient.addColorStop(0.6,'rgba(139, 16, 180, 1)');
gradient.addColorStop(0.8,'rgba(180, 16, 30, 1)');
gradient.addColorStop(1,'rgba(180, 38, 16, 1)');



class Letter{
    constructor(x,y,fontSize,canvasHeight){
        this.x = x;
        this.y = y;
        this.fontSize= fontSize
        this.letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyzあいうえおアイウエオｱｲｳｴｵ0123456789!@#$%^&*()_+-=[]{}|;:',.<>/?☯⚛⚙✴✳✪✯✰";
        this.canvasHeight = canvasHeight;
        this.text=''
    }
    draw(context){
        this.text = this.letters.charAt(Math.floor(Math.random()*this.letters.length))
        // console.log(this.text);
        
        
        context.fillText(this.text,this.x*this.fontSize+20,this.y*this.fontSize)
        if(this.y*this.fontSize > this.canvasHeight && Math.random()>0.98){
            this.y=0
        }else{
            this.y+=1;
        }
    }
}


class Effect{
    constructor(canvasWidth,canvasHeight){
        this.canvasHeight=canvasHeight;
        this.canvasWidth=canvasWidth;
        this.fontSize = 25;
        this.columns = this.canvasWidth/this.fontSize;
        this.letters = []
        this.#init()
        // console.log(this.letters);
        
    }
    #init(){
        for (let i = 0; i < this.columns; i++) {
            this.letters.push(new Letter(i,Math.random()*this.canvasHeight,this.fontSize,this.canvasHeight))
            
        }
    }
    resize(width,height){
        this.canvasWidth=width;
        this.canvasHeight=height;
        this.columns = this.canvasWidth/this.fontSize;
        this.letters = []
        this.#init();
    }
}


const effect = new Effect(canvas.width,canvas.height)

let lastTime=0
let fps=100
let nextFrame=1000/fps
let timer=0

function animate(timeStamp){
    const timeDelta=timeStamp-lastTime;
    lastTime = timeStamp
    // console.log(timer);
    
    if(timer>nextFrame){
        ctx.fillStyle="rgba(0,0,0,0.09)";
        ctx.textAlign='center'
        ctx.fillRect(0,0,canvas.width,canvas.height);
        ctx.fillStyle=gradient;
        ctx.font = effect.fontSize+'px monospace';
        effect.letters.forEach(element=>element.draw(ctx))
        timer=0    
    }else{
        timer+=timeDelta
    }
    requestAnimationFrame(animate)
}

animate(0)


window.addEventListener('resize',(event)=>{
    canvas.width=window.innerWidth;
    canvas.height=window.innerHeight;
    effect.resize(canvas.width,canvas.height)
})