const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

// Set canvas size
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Center of the solar system
let centerX = canvas.width / 2;
let centerY = canvas.height / 2;

/* =========================================================
   OBJECT DEFINITIONS
   ========================================================= */

// Sun object
const sun = {
    x: centerX,
    y: centerY,
    radius: 50,
    color: "yellow"
};

// Planet 1
const planet1 = {
    orbitRadius: 150,
    radius: 20,
    angle: 0,
    speed: 0.01,
    color: "deepskyblue"
};

// Planet 2
const planet2 = {
    orbitRadius: 250,
    radius: 30,
    angle: 0,
    speed: 0.005,
    color: "orange"
};

/* =========================================================
   APPLICATION STAGE
   =========================================================
   Handles:
   - Animation logic
   - Planet movement
   - Updating orbit angles
========================================================= */

function updatePlanets() {

    // Update orbit angles
    planet1.angle += planet1.speed;
    planet2.angle += planet2.speed;
}

/* =========================================================
   GEOMETRY STAGE
   =========================================================
   Handles:
   - Coordinate calculations
   - Orbit positioning
   - Transformations
========================================================= */

function drawSun() {

    // Define sun geometry
    ctx.beginPath();
    ctx.arc(sun.x, sun.y, sun.radius, 0, Math.PI * 2);

    /* =====================================================
       RASTERIZATION STAGE
       =====================================================
       Converts geometry into visible pixels
    ===================================================== */

    ctx.fillStyle = sun.color;
    ctx.fill();
    ctx.closePath();
}

function drawOrbit(radius) {

    // Orbit path geometry
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);

    // Rasterization of orbit line
    ctx.strokeStyle = "rgba(255,255,255,0.2)";
    ctx.stroke();

    ctx.closePath();
}

function drawPlanet(planet) {

    /* =====================================================
       GEOMETRY STAGE
       =====================================================
       Calculate planet position using circular motion
    ===================================================== */

    const x = centerX + Math.cos(planet.angle) * planet.orbitRadius;
    const y = centerY + Math.sin(planet.angle) * planet.orbitRadius;

    // Create planet geometry
    ctx.beginPath();
    ctx.arc(x, y, planet.radius, 0, Math.PI * 2);

    /* =====================================================
       RASTERIZATION STAGE
       =====================================================
       Render the planet to the screen
    ===================================================== */

    ctx.fillStyle = planet.color;
    ctx.fill();

    ctx.closePath();
}

/* =========================================================
   STAR BACKGROUND
   ========================================================= */

const stars = [];

for (let i = 0; i < 200; i++) {

    stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2
    });
}

function drawStars() {

    for (let star of stars) {

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);

        ctx.fillStyle = "white";
        ctx.fill();

        ctx.closePath();
    }
}

/* =========================================================
   MAIN ANIMATION LOOP
   ========================================================= */

function animate() {

    // Clear previous frame
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw background stars
    drawStars();

    // Update application logic
    updatePlanets();

    // Draw orbit paths
    drawOrbit(planet1.orbitRadius);
    drawOrbit(planet2.orbitRadius);

    // Draw objects
    drawSun();
    drawPlanet(planet1);
    drawPlanet(planet2);

    // Repeat animation
    requestAnimationFrame(animate);
}

// Start animation
animate();

/* =========================================================
   RESPONSIVE CANVAS
   ========================================================= */

window.addEventListener("resize", () => {

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    centerX = canvas.width / 2;
    centerY = canvas.height / 2;

    sun.x = centerX;
    sun.y = centerY;
});