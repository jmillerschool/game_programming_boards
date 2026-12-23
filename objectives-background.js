// =========================================================
//          BLUEPRINT BACKGROUND - OBJECTIVES PAGE
// =========================================================

// Get the canvas and drawing context
const canvas = document.getElementById("particleCanvas");

if (canvas) 
{
    const ctx = canvas.getContext("2d");

    // Grid settings
    const gridSize = 45;

    // Moving dot settings
    const dot = {
        x: gridSize * 4,
        y: gridSize * 4,
        targetX: 0,
        targetY: 0,
        speed: 1.2
    };

    // Choose a random neighboring grid point
    function chooseDestination() 
    {
        const directions = [
            { x: gridSize, y: 0 },
            { x: -gridSize, y: 0 },
            { x: 0, y: gridSize },
            { x: 0, y: -gridSize }
        ];

        const validDirections = directions.filter(direction =>
            dot.x + direction.x >= 0 &&
            dot.x + direction.x < canvas.width &&
            dot.y + direction.y >= 0 &&
            dot.y + direction.y < canvas.height
        );

        const next = validDirections[
            Math.floor(Math.random() * validDirections.length)
        ];

        dot.targetX = dot.x + next.x;
        dot.targetY = dot.y + next.y;
    }

    let offset = 0;

    // Resize canvas to fit the window
    function resizeCanvas() 
    {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    // Draw the blueprint grid
    function drawBlueprint() 
    {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Background grid lines
        ctx.strokeStyle = "rgba(113, 141, 170, 0.12)";
        ctx.lineWidth = 1;

        // Vertical lines
        for (let x = 0; x < canvas.width; x += gridSize) 
        {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, canvas.height);
            ctx.stroke();
        }

        // Horizontal lines
        for (let y = 0; y < canvas.height; y += gridSize) 
        {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(canvas.width, y);
            ctx.stroke();
        }

        // Highlight occasional grid intersections
        for (let x = 0; x < canvas.width; x += gridSize * 4) 
        {
            for (let y = 0; y < canvas.height; y += gridSize * 4) 
            {
                ctx.fillStyle = "rgba(113, 141, 170, 0.3)";
                ctx.beginPath();
                ctx.arc(x, y, 2, 0, Math.PI * 2);
                ctx.fill();
            }
        }

       // Move the dot toward its destination
        const dx = dot.targetX - dot.x;
        const dy = dot.targetY - dot.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance <= dot.speed) 
        {
            dot.x = dot.targetX;
            dot.y = dot.targetY;
            chooseDestination();
        } 
        else 
        {
            dot.x += (dx / distance) * dot.speed;
            dot.y += (dy / distance) * dot.speed;
        }

        // Draw the dot
        ctx.fillStyle = "rgba(113, 141, 170, 0.9)";
        ctx.shadowColor = "#718DAA";
        ctx.shadowBlur = 12;

        ctx.beginPath();
        ctx.arc(dot.x, dot.y, 3, 0, Math.PI * 2);
        ctx.fill();

        ctx.shadowBlur = 0;

        requestAnimationFrame(drawBlueprint);
    }


    // Start the background
    chooseDestination();
    resizeCanvas();
    drawBlueprint();

    // Resize when the browser window changes
    window.addEventListener("resize", resizeCanvas);
}

