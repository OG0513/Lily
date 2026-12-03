
const garden = document.getElementById("garden");
const replay = document.getElementById("replay");

// ==========================================
// 1. MAIN SETTINGS — CHANGE THESE VALUES
// ==========================================

const W = 75;
const H = 34;

const SPEED = 100;       // Lower = faster growth
const BLOOM_SPEED = 120; // Lower = faster blooming

const flowers = [
    {
        x: 12, y: 8,
        height: 22,
        curve: -2,
        color: "#ff4f9a",
        center: "#ffe99b",
        type: "rose"
    },
    {
        x: 25, y: 5,
        height: 25,
        curve: 2,
        color: "#b78aff",
        center: "#fff0a0",
        type: "daisy"
    },
    {
        x: 38, y: 9,
        height: 21,
        curve: -1,
        color: "#ff9a58",
        center: "#fff1a0",
        type: "rose"
    },
    {
        x: 51, y: 6,
        height: 24,
        curve: 2,
        color: "#6edaff",
        center: "#fff1a0",
        type: "daisy"
    },
    {
        x: 64, y: 11,
        height: 19,
        curve: -2,
        color: "#ff75bd",
        center: "#fff0a0",
        type: "rose"
    }
];

// ==========================================
// 2. FLOWER SHAPES
// ==========================================

const rosePetals = [
    [0,-4,"."],
    [-1,-3,"@"],[0,-3,"@"],[1,-3,"@"],
    [-3,-2,"@"],[-2,-2,"@"],[0,-2,"@"],[2,-2,"@"],[3,-2,"@"],
    [-4,-1,"@"],[-2,-1,"@"],[2,-1,"@"],[4,-1,"@"],
    [-4,0,"@"],[-2,0,"@"],[2,0,"@"],[4,0,"@"],
    [-3,1,"@"],[-2,1,"@"],[2,1,"@"],[3,1,"@"],
    [-2,2,"@"],[-1,2,"@"],[0,2,"@"],[1,2,"@"],[2,2,"@"],
    [-1,3,"@"],[0,3,"@"],[1,3,"@"],
    [0,4,"."]
];

const daisyPetals = [
    [0,-5,"*"],
    [-1,-4,"*"],[0,-4,"*"],[1,-4,"*"],
    [-2,-3,"*"],[-1,-3,"*"],[1,-3,"*"],[2,-3,"*"],
    [-4,-2,"*"],[-3,-2,"*"],[3,-2,"*"],[4,-2,"*"],
    [-5,-1,"*"],[5,-1,"*"],
    [-5,0,"*"],[5,0,"*"],
    [-4,1,"*"],[-3,1,"*"],[3,1,"*"],[4,1,"*"],
    [-2,2,"*"],[-1,2,"*"],[1,2,"*"],[2,2,"*"],
    [-1,3,"*"],[0,3,"*"],[1,3,"*"],
    [0,4,"*"]
];

// ==========================================
// 3. DRAWING SYSTEM
// ==========================================

let grid;

function reset() {
    grid = Array.from({length:H}, () =>
        Array.from({length:W}, () => ({
            char:" ",
            color:""
        }))
    );

    // Background stars
    for(let i=0;i<30;i++){
        const x = Math.floor(Math.random()*W);
        const y = Math.floor(Math.random()*(H-5));

        draw(x,y,"·","#273b32");
    }
}

function draw(x,y,char,color) {
    x = Math.round(x);
    y = Math.round(y);

    if(x>=0 && x<W && y>=0 && y<H){
        grid[y][x] = {char,color};
    }
}

function render() {
    garden.innerHTML = grid.map(row =>
        row.map(cell => {
            if(cell.char === " ") return " ";

            return `<span style="color:${cell.color}">
                ${cell.char}
            </span>`;
        }).join("")
    ).join("\n");
}

function sleep(ms){
    return new Promise(resolve => setTimeout(resolve,ms));
}

// ==========================================
// 4. CURVED STEMS
// ==========================================

function stemX(f, progress) {
    return f.x + f.curve * progress * progress;
}

function drawStem(f, progress) {

    const length = Math.floor(f.height*progress);

    for(let i=0;i<length;i++){

        const p = i/f.height;
        const x = stemX(f,p);
        const y = f.y+i+1;

        draw(
            x,
            y,
            i%2 ? "│" : "┃",
            "#52d58b"
        );
    }

    // Detailed leaves
    if(progress > 0.35){

        const positions = [0.42,0.68];

        positions.forEach((p,index)=>{

            if(progress < p+0.15) return;

            const x = stemX(f,p);
            const y = f.y+Math.floor(f.height*p);

            draw(x-1,y,"╱","#64ed9e");
            draw(x-2,y-1,"(","#64ed9e");
            draw(x-3,y-1,"~","#64ed9e");

            draw(x+1,y+1,"╲","#64ed9e");
            draw(x+2,y+2,")","#64ed9e");
            draw(x+3,y+2,"~","#64ed9e");
        });
    }
}

// ==========================================
// 5. FLOWER BLOOMING
// ==========================================

function bloom(f,progress){

    const petals =
        f.type === "rose"
        ? rosePetals
        : daisyPetals;

    const count = Math.floor(
        petals.length*progress
    );

    for(let i=0;i<count;i++){

        const [dx,dy,char] = petals[i];

        draw(
            f.x+dx,
            f.y+dy,
            char,
            f.color
        );
    }

    // Flower centre
    if(progress>0.35){

        draw(f.x,f.y,"●",f.center);

        draw(
            f.x-1,
            f.y,
            "·",
            "#fff6c4"
        );

        draw(
            f.x+1,
            f.y,
            "·",
            "#fff6c4"
        );
    }
}

// ==========================================
// 6. SPARKLE EFFECT
// ==========================================

function addSparkles(){

    for(let i=0;i<18;i++){

        const x = Math.floor(Math.random()*W);
        const y = Math.floor(Math.random()*(H-8));

        draw(
            x,
            y,
            Math.random()>0.5 ? "✦" : "·",
            "#b8f5d5"
        );
    }
}

// ==========================================
// 7. GROUND
// ==========================================

function drawGround(){

    for(let x=2;x<W-2;x++){

        if(Math.random()>0.3){

            draw(
                x,
                H-2,
                Math.random()>0.5 ? "'" : "`",
                "#48b879"
            );
        }
    }
}

// ==========================================
// 8. MAIN ANIMATION
// ==========================================

async function animate(){

    replay.disabled = true;
    replay.textContent = "GROWING...";

    reset();
    render();

    // STEP 1: Stems grow
    for(let step=1;step<=30;step++){

        const progress = step/30;

        flowers.forEach(f=>{
            drawStem(f,progress);
        });

        render();
        await sleep(SPEED);
    }

    // STEP 2: Flowers bloom one by one
    for(const f of flowers){

        for(let step=1;step<=20;step++){

            const progress = step/20;

            bloom(f,progress);

            render();
            await sleep(BLOOM_SPEED);
        }

        await sleep(180);
    }

    // STEP 3: Ground appears
    drawGround();

    // STEP 4: Final sparkles
    addSparkles();

    render();

    replay.disabled = false;
    replay.textContent = "GROW AGAIN";
}

replay.addEventListener("click",animate);

animate();
