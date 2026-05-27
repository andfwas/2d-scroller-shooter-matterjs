const Matter = require('matter-js');

// Create an engine
let engine = Matter.Engine.create();

// Create a renderer. We will use the Pixi.js for rendering in this example
let render = Matter.Render.create({
    element: document.body,
    engine: engine,
    options: {
        width: 800,
        height: 600,
        wireframes: false
    }
});

// Create a ground
let ground = Matter.Bodies.rectangle(400, 610, 810, 60, { isStatic: true });

// Add the ground to the world
Matter.World.add(engine.world, [ground]);

// Create a character
let character = Matter.Bodies.rectangle(200, 200, 40, 80);

// Add the character to the world
Matter.World.add(engine.world, [character]);

// Run the engine
Matter.Engine.run(engine);

// Run the renderer
Matter.Render.run(render);

// Controls
document.addEventListener('keydown', function(event) {
    switch (event.keyCode) {
        case 37: // Left arrow
            Matter.Body.setVelocity(character, {x: -5, y: 0});
            break;
        case 39: // Right arrow
            Matter.Body.setVelocity(character, {x: 5, y: 0});
            break;
        case 32: // Space bar
            Matter.Body.setVelocity(character, {x: 0, y: -10});
            break;
    }
});
