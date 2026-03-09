const SIZE = 1000
const canvas = document.getElementById("graph")
const ctx = canvas.getContext("2d")

const xMin=-5
const xMax=5
const yMin=-5
const yMax=25

function realXToPixel(x){return ((x-xMin)/(xMax-xMin))*SIZE}
function realYToPixel(y){return SIZE-((y-yMin)/(yMax-yMin))*SIZE}
function pixelToRealX(px){return xMin+(px/SIZE)*(xMax-xMin)}

function f(expr,x){
 try{return Function("x","return "+expr)(x)}
 catch{return null}
}

function calculate(){
 const expr=document.getElementById("expr").value
 ctx.clearRect(0,0,SIZE,SIZE)
 const xAxis=realYToPixel(0)
 let pixelCount=0

 for(let px=0;px<SIZE;px++){
  const x=pixelToRealX(px)
  const y=f(expr,x)
  if(y===null) continue
  const py=realYToPixel(y)
  const top=Math.min(xAxis,py)
  const bottom=Math.max(xAxis,py)
  const h=bottom-top
  if(h>0){
   ctx.fillStyle="rgba(0,100,255,0.25)"
   ctx.fillRect(px,top,1,h)
   pixelCount+=h
  }
 }

 const areaPerPixel=((xMax-xMin)/SIZE)*((yMax-yMin)/SIZE)
 const area=pixelCount*areaPerPixel
 document.getElementById("area").innerText="Area: "+area
}

document.getElementById("expr").oninput=calculate
document.getElementById("a").oninput=calculate
document.getElementById("b").oninput=calculate

calculate()