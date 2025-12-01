faceW=300;
faceH=300;
outeyeL=75;
outeyeR=75;
ineyeL=50;
ineyeR=50;
mouthSize=100;
mouthEn = 0;
mouthSt=180;
noseW=20;
noseH=30;
earW = 30;
earH = 90;
// ineyeL=10
// ineyeR=10


colors= ["#gray","#FFB8D1","#orange", "#81523F","beige"];

faceC=colors[0];

eyeColors = ["black", "blue", "green", "gold"];
eyeColor = "black";

go=false;

//background fishies
function drawFish(x, y, size) {
  push();
  translate(x, y);
  scale(size);
  noStroke();
  fill(211, 248, 247);
  ellipse(0, 0, 40, 20);
  triangle(-20, 0, -30, -10, -30, 10);
  pop();
}

function setup() {
  createCanvas(500,500);
  angleMode (DEGREES);
}


function keyPressed(){
  if(key==='c'){
    go=true;
  }
}

function keyReleased(){
  if(key==='c'){
    go=false;
  }
}

function draw() {
  background(162, 214, 236);
 // scale(0.5);
  face(250,250);

  if(go){
    randFace();

  }
  for (let y = 0; y < height; y += 60) {
  for (let x = 0; x < width; x += 80) {
  let offset = (y % 120 === 0) ? 0 : 40; 
    drawFish(x + offset, y, 0.5);
  }
}

}
function catMouth(x, y, size) {
  stroke("pink");
  strokeWeight(4);
  noFill();
  
  // Left side arc
  arc(x - size * 0.2, y, size * 0.5, size * 0.5, 45, 135);
  
  // Right side arc
  arc(x + size * 0.2, y, size * 0.5, size * 0.5, 45, 135);
  
  // Middle line (the vertical split)
  line(x, y, x, y + size * 0.5);
}

function randFace(){
  faceW= int(random(250,450));
  faceH= int(random(250,450));
  outeyeL= int(random(75,150));
  outeyeR= int(random(75,150));
  ineyeL= int(random(45,74));
  ineyeR= int(random(45,74));
  mouthSize= int(random(50,200));
  mouthSt= int(random(1-95))
    if (mouthSt < 180){
    mouthEn = 180 - mouthSt;
  earW = int(random(40, 80));
  earH = int(random(60, 100));
  eyeColors = ["black", "blue", "green", "gold"]
eyeColor = random(eyeColors);

    }

  noseW= int(random(10,50)); 
  noseH= int(random(10,50));
  let pos=int(random(0,5));
  print (pos);
  faceC=colors[pos];
}
function face(x,y){
  noStroke();
   push();
  fill (faceC);
  ellipse (x,y,faceW,faceH);
  pop();

  //eyes
  push();
  fill ("white");
  ellipse (x-50,y-50, outeyeL,outeyeL);
  ellipse (x+50,y -50, outeyeR,outeyeR);
  pop();

   push();
  fill (eyeColor);
  ellipse (x-50,y -50, ineyeL, ineyeL);
  ellipse (x+50,y -50, ineyeR, ineyeR);
 
  // nose
  push();
  stroke("pink");
  fill("pink");
  ellipse(x, y, noseW, noseH);

  pop();

  //mouth

  push();
  stroke("pink");
  noFill();
  strokeWeight(15);
  arc(x,y+75,mouthSize,mouthSize, mouthSt, mouthEn);
  
  //ear
 push();
  noStroke();
 fill(faceC);
 triangle(x - faceW / 2 + 30, y - faceH / 2 + 20,
  x - faceW / 2 + 60, y - faceH / 2 - earH,
  x - faceW / 2 + 90, y - faceH / 2 + 20);

 triangle(x + faceW / 2 - 30, y - faceH / 2 + 20,
 x + faceW / 2 - 60, y - faceH / 2 - earH,
 x + faceW / 2 - 90, y - faceH / 2 + 20);
pop();
  
  //bow
  push();
   noStroke();
  fill("pink");
 
  //let bow = y + faceH;
  let bow = y + faceH / 2 + 10;
  let bowSize = 40;

  triangle(x - 10, bow, x - 20 - bowSize, bow - bowSize, x - 20 - bowSize, bow + bowSize);
  triangle(x + 10, bow, x + 20 + bowSize, bow - bowSize, x + 20 + bowSize, bow + bowSize);
  ellipse(x, bow, 30, 30);
  
//whiskers
  push();
  stroke(50);
  strokeWeight(2);
  line(x - 30, y + 10, x - 100, y);
  line(x - 30, y + 15, x - 100, y + 10);
  line(x - 30, y + 20, x - 100, y + 20);

  line(x + 30, y + 10, x + 100, y);
  line(x + 30, y + 15, x + 100, y + 10);
  line(x + 30, y + 20, x + 100, y + 20);
  
  pop();



  // arc(x+25,y+50,mouthSize,mouthSize, mouthSt, mouthEn);
  // arc(x-25,y+50, mouthSize,mouthSize, mouthSt, mouthEn);



}