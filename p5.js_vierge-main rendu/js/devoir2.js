let tex
let clickSound;
let fragWidth;
let fragHeight;
let frag;
let imag;
let wordBoxes;
let pitch;
let intensity;




function preload(){
    tex = loadImage('img/texboch.JPEG');
    
    
    tic = loadSound('sound/tic.wav');
    hum = loadSound('sound/hum.wav'); 
    hum.setVolume(0);
    ding1 = loadSound('sound/ding1.m4a');
    ding2 = loadSound('sound/ding2.m4a');
    ding3 = loadSound('sound/ding3.m4a');
    ding4 = loadSound('sound/ding4.m4a');
    ding5 = loadSound('sound/ding5.m4a');
    clickSound = ding1;
    imag = tex;
    frameRate(30);

    sliderOpacity = createSlider(0.7, 0.9, 0.7, 0.01);
    sliderOpacity.position(windowHeight/2, windowWidth/50);
    sliderOpacity.size(windowWidth/3);
    sliderPitch = createSlider(3, 20, 5, 1);
    sliderPitch.position(windowHeight/2, windowWidth/30);
    sliderPitch.size(windowWidth/3);




}




function setup() {

    createCanvas(windowWidth,windowHeight);

    wordHeight = 58;
    line1 = 371;
    line2 = 430; 
    line3 = 546; //line3+wordHeight=604
    
    // Initialize frag with the first word box

    frag = imag.get(408, line1, 184, wordHeight);

    function altererImg(img,seuil){ //ajout d'un paramètre seuil
   img.loadPixels(); // charge les pixels du canvas
  for (let i = 0; i < img.pixels.length; i += 4) {
   let r =img.pixels[i];
    let v =img.pixels[i+1];
    let b =img.pixels[i+2];
    let a =img.pixels[i+3];

    if(r<seuil){ // on compare une couche à ce seuil
        img.pixels[i+3]=0; //rendre les pixels transparents
    }
  }
  img.updatePixels(); // applique les modifs
}

altererImg(imag,100); // appel de la fonction avec un seuil de 100
    wordBoxes = [

    {x:408, y:line1, w:184, h:wordHeight},
    {x:609, y:line1, w:154, h:wordHeight},
    {x:768, y:line1, w:90, h:wordHeight},
    {x:874, y:line1, w:86, h:wordHeight},
    {x:960, y:line1, w:269, h:wordHeight},
    {x:1234, y:line1, w:344, h:wordHeight},
    {x:1579, y:line1, w:176, h:wordHeight},
    {x:1759, y:line1, w:112, h:wordHeight},
    {x:1873, y:line1, w:93, h:wordHeight},
    {x:314, y:line2, w:266, h:wordHeight},
    {x:584, y:line2, w:277, h:wordHeight},
    {x:868, y:line2, w:237, h:wordHeight},
    {x:1410, y:line2, w:126, h:wordHeight},
    {x:1554, y:line2, w:85, h:wordHeight},
    {x:1736, y:line2, w:99, h:wordHeight},
    {x:1934, y:line2, w:192, h:wordHeight},
    {x:315, y:line3, w:156, h:wordHeight},
    {x:469, y:line3, w:102, h:wordHeight},
    {x:571, y:line3, w:135, h:wordHeight},
    {x:708, y:line3, w:84, h:wordHeight},
    {x:794, y:line3, w:103, h:wordHeight},
    {x:896, y:line3, w:298, h:wordHeight},
    {x:1193, y:line3, w:508, h:wordHeight},

    ];

    

}



function draw() {
    intensity = sliderOpacity.value();
    pitch = sliderPitch.value();
    // Change word every second (30 frames at frameRate(30))
    if (frameCount % pitch === 0) {
        filter(BLUR, 0);
        filter(THRESHOLD, 0.9);
        i = int(random(wordBoxes.length));
        frag = imag.get(wordBoxes[i].x, wordBoxes[i].y, wordBoxes[i].w, wordBoxes[i].h);
        // print (frameRate());
            
    }


   // print (intensity)


    for (let s=0; s<2; s++) {
        tint(255, 200);
                
        image(frag, 0, 0, windowWidth, windowHeight);

    }

   if (frameCount % 1 === 0) {
        //rect(0, 0, windowWidth, windowHeight);
       //fill (255, 30);
        filter(BLUR, 5);
        filter(THRESHOLD, intensity);

   }





}

 








