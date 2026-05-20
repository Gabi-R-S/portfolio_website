const canvas = document.getElementById('canvas');

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener('resize', resizeCanvas);

points=[] // [x, y, v_x, v_y]
links= [] // [p1, p2, time_left]

number_of_points = 100;
max_number_of_links_per_point = 3;
max_number_of_links_total=number_of_points*2;


// slow down velocities at init
function init_points() {
    for (let i = 0; i < number_of_points; i++) {
        points.push([Math.random() * canvas.width, Math.random() * canvas.height, (Math.random() - 0.5) * 0.3, (Math.random() - 0.5) * 0.3]);
    }
}

const LINK_STRENGTH = 0.008;
const DAMPING = 0.995;
const IMPULSE_STRENGTH = 0.4;
const IMPULSE_CHANCE = 0.003;
const LINK_CHANCE = 0.002;

const LINK_DURATION = () => Math.floor(Math.random() * 180) + 60; // 1–4s at 60fps

let mouseX = canvas.width / 2;
let mouseY = canvas.height / 2;

canvas.addEventListener('mousemove', e => {
    const rect = canvas.getBoundingClientRect();
    mouseX = e.clientX - rect.left;
    mouseY = e.clientY - rect.top;
});

function updatePoints() {
    for (let i = 0; i < points.length; i++) {
        points[i][4] = 0;
    }

    for (let i = 0; i < links.length; i++) {
        const p1 = points[links[i][0]];
        const p2 = points[links[i][1]];

        const dx = p2[0] - p1[0];
        const dy = p2[1] - p1[1];

        p1[2] += dx * LINK_STRENGTH;
        p1[3] += dy * LINK_STRENGTH;
        p2[2] -= dx * LINK_STRENGTH;
        p2[3] -= dy * LINK_STRENGTH;

        points[links[i][0]][4]++;
        points[links[i][1]][4]++;

        links[i][2]--;
        if (links[i][2] <= 0) {
            links.splice(i, 1);
            i--;
        }
    }

    for (let i = 0; i < points.length; i++) {
        // random impulse, biased away from mouse
        if (Math.random() < IMPULSE_CHANCE) {
            const dx = points[i][0] - mouseX;
            const dy = points[i][1] - mouseY;
            const dist = Math.sqrt(dx * dx + dy * dy) || 1;
            // closer to mouse = stronger kick
            const strength = IMPULSE_STRENGTH * (1 - Math.min(dist / 400, 1));
            points[i][2] += (dx / dist) * strength + (Math.random() - 0.5);
            points[i][3] += (dy / dist) * strength + (Math.random() - 0.5);
        }

        // try to form a new link
        if (Math.random() < LINK_CHANCE
            && links.length < max_number_of_links_total
            && (points[i][4] || 0) < max_number_of_links_per_point) {

            // pick a random candidate that also has room
            const candidate = Math.floor(Math.random() * points.length);
            if (candidate !== i
                && (points[candidate][4] || 0) < max_number_of_links_per_point
                && !links.some(l => (l[0] === i && l[1] === candidate) || (l[0] === candidate && l[1] === i))) {
                links.push([i, candidate, LINK_DURATION()]);
            }
        }

        points[i][2] *= DAMPING;
        points[i][3] *= DAMPING;

        points[i][0] += points[i][2];
        points[i][1] += points[i][3];

        if (points[i][0] < 0)            { points[i][0] = 0;            points[i][2] *= -1; }
        if (points[i][0] > canvas.width)  { points[i][0] = canvas.width;  points[i][2] *= -1; }
        if (points[i][1] < 0)            { points[i][1] = 0;            points[i][3] *= -1; }
        if (points[i][1] > canvas.height) { points[i][1] = canvas.height; points[i][3] *= -1; }
    }
}
function drawPoints() {
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = 'rgba(180, 180, 180, 0.2)';
    ctx.lineWidth = 0.5;
    for (let i = 0; i < links.length; i++) {
        const p1 = points[links[i][0]];
        const p2 = points[links[i][1]];
        ctx.beginPath();
        ctx.moveTo(p1[0], p1[1]);
        ctx.lineTo(p2[0], p2[1]);
        ctx.stroke();
    }

    ctx.fillStyle = 'rgba(160, 160, 160, 0.4)';
    for (let i = 0; i < points.length; i++) {
        ctx.beginPath();
        ctx.arc(points[i][0], points[i][1], 1.5, 0, Math.PI * 2);
        ctx.fill();
    }
}



function loop() {
  updatePoints();
  drawPoints();
  setTimeout(loop, 10);
}

init_points();
loop();