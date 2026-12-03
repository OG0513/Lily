const garden = document.getElementById("garden");
const replay = document.getElementById("replay");

const W = 65;
const H = 30;

const flowers = [
    {x: 12, y: 9, color: "#ff65a3", center: "#ffe58a", height: 18},
    {x: 23, y: 5, color: "#bd91ff", center: "#fff1a0", height: 22},
    {x: 34, y: 10, color: "#ff9b55", center: "#fff1a0", height: 17},
    {x: 45, y: 7, color: "#70d9ff", center: "#fff1a0", height: 20},
    {x: 55, y: 12, color: "#ff75bd", center: "#fff1a0", height: 15}
];

const sleep = ms =>
    new Promise(resolve => setTimeout(resolve, ms));

let grid;

function reset() {
    grid = Array.from({length: H}, () =>
        Array.from({length: W}, () => ({
            char: " ",
            color: ""
        }))
    );
}

function draw(x, y, char, color) {
    x = Math.round(x);
    y = Math.round(y);

    if (x >= 0 && x < W && y >= 0 && y < H) {
        grid[y][x] = {char, color};
    }
}

function render() {
    garden.innerHTML = grid.map(row =>
        row.map(cell => {
            if (!cell.char.trim()) return " ";

            return `<span style="color:${cell.color}">
                ${cell.char}
            </span>`;
        }).join("")
    ).join("\n");
}

// Growing stems
function growStem(f, progress) {
    const length = Math.floor(f.height * progress);

    for (let i = 0; i < length; i++) {
        const y = f.y + i + 1;
        const x = f.x;

        draw(x, y, "|", "#55dc88");
    }

    if (progress > 0.4) {
        const leafY = f.y + Math.floor(f.height * 0.6);

        draw(f.x - 1, leafY, "\\", "#55dc88");
        draw(f.x - 2, leafY - 1, "(", "#55dc88");

        draw(f.x + 1, leafY + 2, "/", "#55dc88");
        draw(f.x + 2, leafY + 1, ")", "#55dc88");
    }
}

// Flower petals
function bloom(f, progress) {
    const petals = [
        [0, -2, "*"],
        [-2, -1, "o"],
        [2, -1, "o"],
        [-3, 0, "*"],
        [3, 0, "*"],
        [-2, 1, "o"],
        [2, 1, "o"],
        [0, 2, "*"]
    ];

    const count = Math.floor(petals.length * progress);

    for (let i = 0; i < count; i++) {
        const [dx, dy, char] = petals[i];

        draw(
            f.x + dx,
            f.y + dy,
            char,
            f.color
        );
    }

    if (progress > 0.2) {
        draw(f.x, f.y, "@", f.center);
    }
}

// Main animation
async function animate() {
    replay.disabled = true;

    reset();
    render();

    // PHASE 1: Stems grow
    for (let step = 1; step <= 20; step++) {
        const progress = step / 20;

        flowers.forEach(f =>
            growStem(f, progress)
        );

        render();
        await sleep(60);
    }

    // PHASE 2: Flowers bloom
    for (const f of flowers) {
        for (let step = 1; step <= 10; step++) {
            bloom(f, step / 10);

            render();
            await sleep(100);
        }

        await sleep(200);
    }

    // PHASE 3: Ground
    for (let x = 5; x < W - 5; x++) {
        draw(x, H - 2, x % 2 ? "'" : "`", "#55dc88");
    }

    render();

    replay.disabled = false;
}

replay.addEventListener("click", animate);

animate();
