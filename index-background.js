//  ========================================================================
//                             INDEX PAGE
// ==========================================================================

// Get the canvas and drawing context
const canvas = document.getElementById("particleCanvas");

if (canvas) 
{
    const ctx = canvas.getContext("2d");

    // Mouse position
    const mouse = 
    {
        x: null,
        y: null,
        radius: 120
    };

    // Particle settings
    const particles = [];
    const particleCount = 65;

    // Resize canvas to fit its section
    function resizeCanvas() 
    {
        const section = canvas.parentElement;

        canvas.width = section.clientWidth;
        canvas.height = section.clientHeight;
    }

    // Create particles
    class Particle 
    {
        constructor() 
        {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;

            this.size = Math.random() * 2 + 1;

            this.speedX = (Math.random() - 0.5) * 0.5;
            this.speedY = (Math.random() - 0.5) * 0.5;
        }

        // Move particles
        update() 
        {
            this.x += this.speedX;
            this.y += this.speedY;

            // Bounce off the edges
            if (this.x < 0 || this.x > canvas.width) 
            {
                this.speedX *= -1;
            }

            if (this.y < 0 || this.y > canvas.height) 
            {
                this.speedY *= -1;
            }

            // Mouse interaction
            if (mouse.x !== null && mouse.y !== null) 
            {
                const dx = this.x - mouse.x;
                const dy = this.y - mouse.y;

                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < mouse.radius && distance > 0) 
                {
                    const force = (mouse.radius - distance) / mouse.radius;

                    this.x += (dx / distance) * force * 3;
                    this.y += (dy / distance) * force * 3;
                }
            }
        }

        // Draw particles
        draw() 
        {
            ctx.fillStyle = "#B5C9DE";
            ctx.shadowBlur = 10;
            ctx.shadowColor =   "#718DAA";

            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();

            ctx.shadowBlur = 0;
        }
    }

    // Create the particle collection
    function createParticles() 
    {
        particles.length = 0;

        for (let i = 0; i < particleCount; i++) 
        {
            particles.push(new Particle());
        }
    }

    // Connect nearby particles
    function connectParticles() 
    {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) 
            {

                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;

                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 110) 
                {
                    ctx.strokeStyle =
                            `rgba(113, 141, 170, ${1 - distance / 110})`;

                    ctx.lineWidth = 0.6;

                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }
    }

    // Animation loop
    function animate() 
    {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach(particle => 
        {
            particle.update();
            particle.draw();
        });

        connectParticles();

        requestAnimationFrame(animate);
    }

    // Track mouse movement
    canvas.parentElement.addEventListener("mousemove", event => 
    {
        const rect = canvas.getBoundingClientRect();

        mouse.x = event.clientX - rect.left;
        mouse.y = event.clientY - rect.top;
    });

    // Reset mouse when it leaves the section
    canvas.parentElement.addEventListener("mouseleave", () => 
    {
        mouse.x = null;
        mouse.y = null;
    });

    // Start everything
    resizeCanvas();
    createParticles();
    animate();

    // Resize when browser window changes
    window.addEventListener("resize", () => 
    {
        resizeCanvas();
        createParticles();
    });


}

