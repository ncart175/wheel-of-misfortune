
/**@type {HTMLCanvasElement} */
const canvas = document.getElementById("myCanvas");
const ctx = canvas.getContext("2d");





const centerX = 274;
const centerY =274;
const radius = 270;
let rotation = 0;
let speed = 0;
let items = ["Electronics",
  "Kitchen",
  "Outdoor",
  "Books",
  "Fitness",
  "Games",
  "Stationery",
]
let color = [];
randomRgbColor();

startSpin();


function spinWheel() {
    
    rotation += speed;
    drawWheel();
    if (speed > 0.001) {
        speed*= 0.99;
        requestAnimationFrame(spinWheel);
    }
    else {
        speed = 0;
        let winner = getWinner();
        console.log(winner);
    }

}

function startSpin()
{
    speed = Math.random() * 0.4 + 0.2;
    spinWheel()
}


function drawSection(number){
    let startAngle = 0;
    let midAngle;
    for (let i = 1; i < number.length + 1;i++)
    {
        
        
        ctx.beginPath(); //begins a new path. 
        ctx.moveTo(centerX,centerY);
        endAngle = (i * Math.PI) / (number.length/2);  
        ctx.arc(centerX,centerY,radius,startAngle,endAngle);
        ctx.closePath();
        
        ctx.fillStyle = color[i-1];
        ctx.fill();

        
        midAngle = startAngle + (endAngle - startAngle) / 2;
        startAngle = endAngle;

        //smaller circle/radius for text.
        //c is our new label radius
        //c =.5: c * cos(midangle) = a, c * sin(midangle) = b
        //because we start at centerX,centerY and not (0,0)

        
        let labelRadius = radius * 0.55;
        let a = labelRadius * Math.cos(midAngle);
        let b = labelRadius * Math.sin(midAngle);
        let labelX = centerX + a;
        let labelY = centerY + b;


        ctx.save(); //saves the current canvas context state. Further alterations will not affect pie slices.
        
        ctx.translate(labelX, labelY);
        //sets the origin of the canvas, 
        //was relative (0,0) = global(centerX,centerY)
        //now relative (0,0) = global(labelX,labelY) 

        ctx.rotate(midAngle); 

        

        ctx.fillStyle = "black";
        let fontSize = Math.min(25, 475 / number.length);
        ctx.font = `${fontSize}px Verdana`; 
        ctx.textAlign ="center";
        ctx.textBaseline = "middle";
        ctx.fillText(number[i - 1], 0, 0); //writes text at a and b, (cos(theda),sin(theda))
        
        ctx.restore(); //restores previous context state/coordinates.
    }


}

function randomRgbColor() {
    for (let i = 0; i < items.length;i++){
    const r = Math.floor(Math.random()*256);
    const g = Math.floor(Math.random()*256);
    const b = Math.floor(Math.random()*256);
    let randomColor = `rgb(${r},${g},${b})`; //Template literals keep natural spaces and saves time, but is essentially a string.
    color.unshift(randomColor);
    }
}



function drawWheel() {

    // Clears the previous drawing before redrawing, incase of multiple calls.
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.save();

    // Move the origin to the center of the wheel.
    ctx.translate(centerX, centerY);

    // Rotate the coordinate system around the new origin.
    ctx.rotate(rotation);

    // Compensate for drawSection() using (274,274)
    // instead of (0,0) as its center.
    ctx.translate(-centerX, -centerY);

    drawSection(items);

    // Restore the original, unrotated coordinate system.
    ctx.restore();

    drawAxel();
    drawSelector();
    drawShine();
}








function drawAxel(){
ctx.beginPath();
ctx.arc(centerX,centerY,30,0, 2 * Math.PI)
ctx.closePath();
ctx.fillStyle = "white";
ctx.fill();
}

function drawSelector(){
    ctx.beginPath();
    ctx.moveTo(centerX + radius -40,centerY);
    ctx.lineTo(centerX + radius, centerY +20);
    ctx.lineTo(centerX + radius, centerY -20);
    ctx.fillStyle = "black";
    ctx.fill();
}



function drawShine(){
    ctx.beginPath();
    ctx.moveTo(centerX,centerY);
    ctx.arc(centerX,centerY,radius - 20,0,2 * Math.PI);
    ctx.fillStyle = "rgba(255, 255, 255, 0.1)";
    ctx.fill();
}

function getWinner(){
  
    let fullCircle = 2 * Math.PI;

    let sectionAngle = fullCircle / items.length; //Original angle that defines a section.
    let pointerAngle = 0;

    let calculatedPreRotateAngle = ((-rotation % fullCircle) + fullCircle) % fullCircle;
    let index = Math.floor(calculatedPreRotateAngle / sectionAngle);
    return items[index];
}

console.log(getWinner());
