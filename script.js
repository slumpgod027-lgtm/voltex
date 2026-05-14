const canvas =
document.getElementById("chart");

const ctx =
canvas.getContext("2d");

function drawGraph(){

ctx.clearRect(
0,
0,
canvas.width,
canvas.height);

ctx.strokeStyle =
"rgba(255,255,255,0.08)";

for(let i=0;i<10;i++){

ctx.beginPath();

ctx.moveTo(0,i*35);

ctx.lineTo(canvas.width,i*35);

ctx.stroke();
}

ctx.strokeStyle =
"#00d9ff";

ctx.lineWidth = 3;

ctx.beginPath();

for(let i=0;i<values.length;i++){

const x =
i * 100 + 60;

const y =
canvas.height - values[i];

if(i === 0){

ctx.moveTo(x,y);

}else{

ctx.lineTo(x,y);
}
}

ctx.stroke();

for(let i=0;i<values.length;i++){

const x =
i * 100 + 60;

const y =
canvas.height - values[i];

ctx.beginPath();

ctx.fillStyle =
"#00d9ff";

ctx.shadowColor =
"#00d9ff";

ctx.shadowBlur = 15;

ctx.arc(
x,
y,
6,
0,
Math.PI*2);

ctx.fill();

ctx.fillStyle =
"white";

ctx.font =
"16px Arial";

ctx.fillText(
Math.floor(values[i]) + "W",
x - 18,
y - 15);
}

for(let i=0;i<values.length;i++){

values[i] +=
Math.random()*14 - 7;
}
}

drawGraph();

setInterval(drawGraph,1000);