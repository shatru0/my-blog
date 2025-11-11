import * as PIXI from 'pixi.js';

// Create Pixi Application
const app = new PIXI.Application();

await app.init({ background: '#1099bb', resizeTo: window });

document.body.appendChild(app.canvas);

// Add Pixi canvas to container
document.getElementById('pixi-container').appendChild(app.view);

// Create a rectangle
const rectangle = new PIXI.Graphics();
rectangle.beginFill(0xff0000);
rectangle.drawRect(0, 0, 100, 50);
rectangle.endFill();

// Set initial position
rectangle.x = 50;
rectangle.y = 50;

// Add rectangle to stage
app.stage.addChild(rectangle);

// Movement speed
let dx = 2;
let dy = 2;

// Animation loop
app.ticker.add(() => {
  rectangle.x += dx;
  rectangle.y += dy;

  // Bounce off edges
  if (rectangle.x + rectangle.width > app.screen.width || rectangle.x < 0) dx *= -1;
  if (rectangle.y + rectangle.height > app.screen.height || rectangle.y < 0) dy *= -1;
});

