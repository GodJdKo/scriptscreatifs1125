let img1,img2,img3,img4,img5,imag;
let listeFiltre=[]
let imagechoisie
let clickSound;
let fragWidth;
let fragHeight;
let currentFilterIndex = 0;


function preload(){
loco=loadImage('img/loco.jpeg');

tic=loadSound('sound/tic.wav');
hum=loadSound('sound/hum.wav'); hum.setVolume(0);
ding1=loadSound('sound/ding1.m4a');
ding2=loadSound('sound/ding2.m4a');
ding3=loadSound('sound/ding3.m4a');
ding4=loadSound('sound/ding4.m4a');
ding5=loadSound('sound/ding5.m4a');
clickSound=ding4;
imag=loco;
fragWidth=fragHeight=200;

}


function setup() {



    createCanvas(windowWidth,windowHeight);
    imag.resize(windowWidth,0);

textAlign(CENTER);
textSize(32);
stroke(0);
strokeWeight(2);
noFill();
text ('cliquez pour construire, shift+cliquez pour détruire',windowWidth/2, windowHeight-100);

    
    for (let i=0; i<3; i++){
    let copie=imag.get();
        listeFiltre[i]=copie;
}   
    listeFiltre[0].filter(BLUR,5)
    listeFiltre[1].filter(THRESHOLD,random(0.4,0.6))
    listeFiltre[2].filter(INVERT)

    imagechoisie=listeFiltre[currentFilterIndex]

    prevMouseX = mouseX;  
    prevMouseY = mouseY;
}

function draw() {

}


function mouseClicked(){
        if (keyIsDown('16')){
ding2.rate(random(0.9,1.3));
ding2.play();
fill(255);
noStroke();
rect(mouseX-fragWidth/2,mouseY-fragHeight/2,fragWidth,fragHeight);


   
} else {
     let frag=imagechoisie.get(mouseX-fragWidth/2,mouseY-fragHeight/2,fragWidth,fragHeight);
    image(frag,mouseX-fragWidth/2,mouseY-fragHeight/2,fragWidth,fragHeight);



    clickSound.play();
    clickSound.rate(random(0.9,1.3));
    clickSound.setVolume(random(0.7,1))

    currentFilterIndex = (currentFilterIndex + 1) % listeFiltre.length;
    imagechoisie = listeFiltre[currentFilterIndex];
}
}

