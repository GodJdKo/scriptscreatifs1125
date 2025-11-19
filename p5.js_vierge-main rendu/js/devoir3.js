let tex
let clickSound;
let fragHeight;
let frag;
let imag;
let i = 0;
let nes360;
let prevposX;
let LimageWidth;
let RimageWidth;
let j=0;
let lfoDir = 0;


function setup() {
    frameRate(30);
    createCanvas(windowWidth,windowHeight);

}

function preload(){

    nesF = loadImage('img/NESfront.JPEG');
    nesL = loadImage('img/NESleft.JPEG');
    nesR = loadImage('img/NESright.JPEG');
    nesB = loadImage('img/NESback.JPEG');
    

    nes360 = [nesF, nesL, nesB, nesR];

    tic = loadSound('sound/tic.wav');
    hum = loadSound('sound/hum.wav'); 
    hum.setVolume(0.2);
    ding1 = loadSound('sound/ding1.m4a');
    ding2 = loadSound('sound/ding2.m4a');
    ding3 = loadSound('sound/ding3.m4a');
    ding4 = loadSound('sound/ding4.m4a');
    ding5 = loadSound('sound/ding5.m4a');
    clickSound = ding1;
    breakSound = ding5;
    imag = tex;
    LimageWidth=(windowWidth);
    RimageWidth=(windowWidth);

    frameRate(30);

}

    


function setup() {

    frameRate(30);
    createCanvas(windowWidth,windowHeight);

  //  image(nesF, 0, 0, windowWidth, 0); 
  

}



function draw() {

   // print ('Frame rate:', frameRate());

}

function mouseClicked() {

   prevposX = mouseX;
   //filter(THRESHOLD,0.2)
   
}

function draw() {




//tape à gauche
    if (j<=0){
        lfoDir = 0;
        i = (i + 1) % nes360.length;
        tic.rate(0.4);
        tic.play();
    }
//tape à droite
    if (j>=windowWidth){
        lfoDir = 1;
        i = (i + 1) % nes360.length;
        tic.rate(0.3);
        tic.play();
    }

    if (lfoDir == 0){
        j += 20;
    }
    

    if (lfoDir == 1){
        j -= 20;
    }

    print(j);



let wobble = noise(20*frameCount*0.1);

        LimageWidth = j+wobble;
        RimageWidth = j-wobble;

        //tint(255, 0, 0);
        image (nes360[i], 0, 0, LimageWidth, (windowHeight));

    //si balayage vers la droite
    if (lfoDir == 0){
      // Ajouter fragments seulement quand l'image est presque invisible (très compressée)
      if (LimageWidth <= 50){ // seulement quand l'image est presque complètement compressée
        // Calculer l'index de la prochaine image avec modulo pour boucler de 3 à 0
        let nextIdx = (i + 1) % nes360.length;
        let currentIdx = i;
        
        for (let k = 0; k < 15; k++){ // plus de fragments car moins de temps pour les afficher
          let echelle = random(20, 60); 
          // Générer position pour le fragment
          let randomX = random(RimageWidth, width);
          let randomY = random(0, height);
          
          tint(255, 255, 0);
          // Blend les deux images
          let offsetX = random(-15, 15);
          let offsetY = random(-15, 15);
          
          // Fragment de l'image actuelle - blend modifie l'image directement
          nes360[currentIdx].blend(nes360[currentIdx], 
            randomX-RimageWidth, randomY, echelle, echelle, 
            randomX+offsetX-RimageWidth, randomY+offsetY, echelle, echelle, 
            BLEND);
            
          // Fragment de l'image suivante - blend modifie l'image directement
          nes360[nextIdx].blend(nes360[nextIdx], 
            randomX-RimageWidth, randomY, echelle, echelle, 
            randomX+offsetX-RimageWidth, randomY+offsetY, echelle, echelle, 
            BLEND);          noTint();
        }
      }
}

        image(nes360[(i+1) % nes360.length],RimageWidth, 0, windowWidth-RimageWidth, (windowHeight));

   //si balayage vers la gauche
   if (lfoDir == 1){
       // Ajouter fragments seulement quand l'image est presque invisible
      if (windowWidth - RimageWidth <= 50){ // seulement quand l'image est presque complètement compressée
        // Calculer index précédent avec modulo pour boucler de 0 à 3
        let prevIdx = (i - 1 + nes360.length) % nes360.length;
        let currentIdx = i;
        let nextIdx = (i + 1) % nes360.length;
        
        for (let k = 0; k < 10; k++){
          let echelle = random(20, 60); 
          let randomX = random(RimageWidth, width);
           let randomY = random(0, height);
           let srcIdx = prevIdx; // utiliser l'image précédente comme source
           tint(255, 255, 0);
           // Prendre des morceaux de l'image précédente et les placer aléatoirement
           let offsetX = random(-15, 15);
           let offsetY = random(-15, 15);
           // Modifier directement l'image source avec blend
           nes360[nextIdx].blend(nes360[nextIdx], 
               randomX-RimageWidth, randomY, echelle, echelle, 
               randomX+offsetX-RimageWidth, randomY+offsetY, echelle, echelle, 
               BLEND);
           noTint();

           }
       }
   }

   //effet de rupture
   if (j-50>=windowWidth){

       if (frameCount%1==0){
           breakSound.rate(random(1.5,1.8));
           breakSound.play();
            let canv = document.querySelector('canvas');
                if (frameCount % 2 == 0){
                canv.style.filter = 'saturate(9000%)';
                filter(INVERT);
                }  
     } 
   } else {
    let canv = document.querySelector('canvas');
    canv.style.filter = 'saturate(100%)';
   } 
}
