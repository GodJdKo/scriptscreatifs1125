
let clickSound;
let breakSound;
let HlfoDir = 0;
let VlfoDir=0;
let h=0;
let v=0;
//PARAMETRES-------------------------------------------------
let taille=100;
let vitesse=30;
//-----------------------------------------------------------
let HlfoDir2=0;
let VlfoDir2=0;
let h2=0;
let v2=0;
let taille2=taille/2;



function setup() {
    frameRate(30);
    createCanvas(windowWidth,windowHeight);
    

}

function preload(){


    crane = loadImage('img/crane.JPEG');

    kick = loadSound('sound/909kick.mp3');
    snare = loadSound('sound/909snare.mp3');
    hat = loadSound('sound/909hat.mp3');




}

    


function setup() {

    frameRate(3000);
    createCanvas(windowWidth,windowHeight);
    background(0);

}



function draw() {


 
    

//OSCILLATION HORIZONTALE------------------------------------------------

////////tape à gauche KICK
    if (h<=0){
        HlfoDir = 0;
        kick.rate(0.9);
        kick.play();
        frag = crane.get (360,530, 300,325);
        image (frag,0,0,windowWidth,windowHeight);
        filter (THRESHOLD,random(0.2,0.8));
    }
//tape à droite KICK
    if (h>=windowWidth){
        HlfoDir = 1;
        kick.rate(1);
        kick.play();
        frag = crane.get (360,530, 300,325);
        // image (frag,0,0,windowWidth,windowHeight);
        // filter (THRESHOLD,random(0.2,0.8));
    }

    if (HlfoDir == 0){
        h += 10;
    }
    
    if (HlfoDir == 1){
        h -= 10;
    }



print ('h=' + h);

////////tape à gauche HAT
    if (h2<=0){
        HlfoDir2 = 0;
        hat.rate(0.9);
        hat.play();
        image (frag,0,0,windowWidth,windowHeight);
        filter (THRESHOLD,random(0.2,0.8));

    }
//tape à droite HAT
    if (h2>=windowWidth){
        HlfoDir2 = 1;
        hat.rate(1);
        hat.play();
        image (frag,0,0,windowWidth,windowHeight);
        filter (THRESHOLD,random(0.2,0.8));
    }

    if (HlfoDir2 == 0){
        h2 += vitesse;
    }
    
    if (HlfoDir2 == 1){
        h2 -= vitesse;
    }


//OSCILLATION VERTICALE------------------------------------------------

//tape en bas SNARE
    if (v<=0){
        VlfoDir = 0;
        snare.rate(1,1);
        snare.play();
        kick.play();
        filter (INVERT)
        filter (THRESHOLD,random(0.2,0.8));
    }
//tape en haut SNARE
    if (v>=windowHeight){
        VlfoDir = 1;
        snare.rate(1);
        snare.play();
        kick.play();
        filter (INVERT)
        filter (THRESHOLD,random(0.2,0.8));
    }

    if (VlfoDir == 0){
        v += 10;
    }
    
    if (VlfoDir == 1){
        v -= 10;
    }

print ('v=' + v);

////////tape en haut HAT
    if (v2<=0){
        VlfoDir2 = 0;
        hat.rate(0.9);
        hat.play();
    }
//tape en bas HAT
    if (v2>=windowHeight){
        VlfoDir2 = 1;
        hat.rate(1);
        hat.play();
    }

    if (VlfoDir2 == 0){
        v2 += vitesse;
    }
    
    if (VlfoDir2 == 1){
        v2 -= vitesse;
    }


//image (crane,h,v,50,50);
background (0, 20);



image (frag,h,v,taille,taille);
image (frag,h2,v2,taille2,taille2);


}
