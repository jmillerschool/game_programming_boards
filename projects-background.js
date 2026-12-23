// =========================================================
//              3D WIREFRAME BACKGROUND FOR PROJECTS PAGE
// ===========================================================

function startWireframe(canvas, ctx) 
{
    let angle = 0;
    let tilt = 0;

    function resizeCanvas() 
    {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    function drawWireframe() 
    {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Position and size of the wireframe sphere
        const radius = Math.min(canvas.width, canvas.height) * 0.32;
        const centerX = canvas.width * 0.72;
        const centerY = canvas.height * 0.5;

        const longitudeLines = 14;
        const latitudeLines = 10;
        const segments = 40;

        // Rotate the sphere slowly
        angle += 0.0008;
        tilt += 0.0004;

        function project(x, y, z) 
        {
            // Rotate horizontally
            const rotatedX = x * Math.cos(angle) - z * Math.sin(angle);
            const rotatedZ = x * Math.sin(angle) + z * Math.cos(angle);

            // Tilt vertically
            const rotatedY = y * Math.cos(tilt) - rotatedZ * Math.sin(tilt);
            const finalZ = y * Math.sin(tilt) + rotatedZ * Math.cos(tilt);

            return{
                x: centerX + rotatedX * radius,
                y: centerY + rotatedY * radius,
                depth: finalZ
            };
        }

        ctx.strokeStyle = "rgba(113, 141, 170, 0.35)";
        ctx.lineWidth = 1;

        // Draw horizontal latitude lines
        for (let lat = 1; lat < latitudeLines; lat++) 
        {
            const phi = (Math.PI * lat) / latitudeLines;

            ctx.beginPath();

            for (let i = 0; i <= segments; i++) 
            {
                const theta = (Math.PI * 2 * i) / segments;

                const x = Math.sin(phi) * Math.cos(theta);
                const y = Math.cos(phi);
                const z = Math.sin(phi) * Math.sin(theta);

                const point = project(x, y, z);

                if (i === 0) 
                {
                    ctx.moveTo(point.x, point.y);
                } 
                else 
                {
                    ctx.lineTo(point.x, point.y);
                }
            }
            ctx.stroke();
        }

        // Draw vertical longitude lines
        for (let lon = 0; lon < longitudeLines; lon++) 
        {
            const theta = (Math.PI * 2 * lon) / longitudeLines;

            ctx.beginPath();

            for (let i = 0; i <= segments; i++) 
            {
                const phi = (Math.PI * i) / segments;

                const x = Math.sin(phi) * Math.cos(theta);
                const y = Math.cos(phi);
                const z = Math.sin(phi) * Math.sin(theta);

                const point = project(x, y, z);

                if (i === 0) 
                {
                    ctx.moveTo(point.x, point.y);
                } 
                else 
                {
                    ctx.lineTo(point.x, point.y);
                }
            }

            ctx.stroke();
        }

        requestAnimationFrame(drawWireframe);
    }

    resizeCanvas();
    drawWireframe();

    window.addEventListener("resize", resizeCanvas);
}

const canvas = document.getElementById("particleCanvas");

if (canvas) {
    const ctx = canvas.getContext("2d");
    startWireframe(canvas, ctx);
}