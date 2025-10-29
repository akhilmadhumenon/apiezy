import React, { useRef, useEffect } from 'react';

const AnimatedBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    let particleCount = 100;
    const connectDistance = 100;
    const mouse = { x: -200, y: -200, radius: 150 };

    class Particle {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      color: string;

      constructor() {
        this.x = Math.random() * (canvas.width || window.innerWidth);
        this.y = Math.random() * (canvas.height || window.innerHeight);
        this.size = Math.random() * 2 + 1;
        this.speedX = (Math.random() * 1.5 - 0.75);
        this.speedY = (Math.random() * 1.5 - 0.75);
        this.color = Math.random() > 0.5 ? 'rgba(255, 139, 75, 0.6)' : 'rgba(125, 203, 255, 0.6)';
      }

      update() {
        const canvasWidth = canvas.width || window.innerWidth;
        const canvasHeight = canvas.height || window.innerHeight;

        if (this.x > canvasWidth || this.x < 0) this.speedX = -this.speedX;
        if (this.y > canvasHeight || this.y < 0) this.speedY = -this.speedY;
        
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < mouse.radius) {
            const forceDirectionX = dx / distance;
            const forceDirectionY = dy / distance;
            const maxDistance = mouse.radius;
            const force = (maxDistance - distance) / maxDistance;
            const directionX = forceDirectionX * force * this.size * 0.5;
            const directionY = forceDirectionY * force * this.size * 0.5;
            this.x -= directionX;
            this.y -= directionY;
        } else {
            this.x += this.speedX;
            this.y += this.speedY;
        }
      }

      draw() {
        if (!ctx) return;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const init = () => {
      // Adjust particle count based on canvas area for consistent density
      particleCount = Math.max(50, Math.floor((canvas.width * canvas.height) / 20000));
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
      }
    };
    
    const handleResize = () => {
      if (canvas.parentElement) {
        canvas.width = canvas.parentElement.clientWidth;
        canvas.height = canvas.parentElement.clientHeight;
        init(); // Re-initialize particles on resize
      }
    };
    
    // Use ResizeObserver to detect parent element's size changes
    const resizeObserver = new ResizeObserver(() => {
        handleResize();
    });

    if (canvas.parentElement) {
        resizeObserver.observe(canvas.parentElement);
    }
    
    const handleMouseMove = (event: MouseEvent) => {
      mouse.x = event.clientX;
      mouse.y = event.clientY;
    };
    window.addEventListener('mousemove', handleMouseMove);

    const connect = () => {
        if (!ctx) return;
        let opacityValue = 1;
        for (let a = 0; a < particles.length; a++) {
            for (let b = a; b < particles.length; b++) {
                const dx = particles[a].x - particles[b].x;
                const dy = particles[a].y - particles[b].y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < connectDistance) {
                    opacityValue = 1 - (distance / connectDistance);
                    ctx.strokeStyle = `rgba(125, 203, 255, ${opacityValue * 0.25})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(particles[a].x, particles[a].y);
                    ctx.lineTo(particles[b].x, particles[b].y);
                    ctx.stroke();
                }
            }
        }
    };
    
    const animate = () => {
      if (!ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        p.update();
        p.draw();
      }
      connect();
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      if (canvas.parentElement) {
        resizeObserver.unobserve(canvas.parentElement);
      }
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full z-0" />;
};

export default AnimatedBackground;