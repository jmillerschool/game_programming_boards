// =========================================================
//          BLUEPRINT BACKGROUND - ABOUT PAGE
// =========================================================

// Get the canvas and drawing context
const canvas = document.getElementById("particleCanvas");

if (canvas)
{
    const ctx = canvas.getContext("2d");

    // Particle settings
    const particleCount = 65;
    const particles = [];

    // Resize canvas to fit the window
    function resizeCanvas()
    {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    // Create individual particles
    function createParticles()
    {
        particles.length = 0;

        for (let i = 0; i < particleCount; i++)
        {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                size: Math.random() * 2 + 0.8,
                speedY: Math.random() * 0.4 + 0.1,
                speedX: (Math.random() - 0.5) * 0.3,
                opacity: Math.random() * 0.4 + 0.2
            });
        }
    }

    // Draw and animate the particles
    function drawParticles()
    {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach(particle =>
        {
            // Move particles slowly
            particle.y -= particle.speedY;
            particle.x += particle.speedX;

            // Reset particles when they leave the screen
            if (particle.y < -10)
            {
                particle.y = canvas.height + 10;
                particle.x = Math.random() * canvas.width;
            }

            if (particle.x < -10)
            {
                particle.x = canvas.width + 10;
            }

            if (particle.x > canvas.width + 10)
            {
                particle.x = -10;
            }

            // Draw the particle
            ctx.beginPath();
            ctx.arc(
                particle.x,
                particle.y,
                particle.size,
                0,
                Math.PI * 2
            );

            ctx.fillStyle = `rgba(181, 201, 222, ${particle.opacity})`;
            ctx.shadowColor = "#718DAA";
            ctx.shadowBlur = 8;
            ctx.fill();

            ctx.shadowBlur = 0;
        });

        requestAnimationFrame(drawParticles);
    }

    // Start the background
    resizeCanvas();
    createParticles();
    drawParticles();

    // Adjust when browser window changes
    window.addEventListener("resize", () =>
    {
        resizeCanvas();
        createParticles();
    });
}