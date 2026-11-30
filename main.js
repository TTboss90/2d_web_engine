import { init,draw_sprite,createTexture  } from "./2d_engine/2d_engine.js";

var textures = {}
var animationTime = 0

async function init_function(){
    textures.fried_chicken = await createTexture(glGlobal,"./fried-chicken-breast-cheese-tomato-french-fries-ketchup-green-salad-side-view-jpg.jpg");
    textures.sample = await createTexture(glGlobal,"./sample_640×426.jpeg");
    textures.astronaut = await createTexture(glGlobal,"./astronaut-256.png");
}

function loop_function(dt){
    animationTime += 0.001;
    animationTime = animationTime%1;
    draw_sprite(textures.fried_chicken,//texture
        0.5,//size
        animationTime,animationTime//position(x,y)
    )
    draw_sprite(textures.sample,//texture
        0.5,//size
        animationTime,-0.5//position(x,y)
    )
    draw_sprite(textures.astronaut,//texture
        0.5,//size
        -0.5,animationTime//position(x,y)
    )
}

init(init_function,loop_function);
