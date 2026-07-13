// Import Matter.js modules
const { Engine, Render, Runner, Bodies, Composite, Mouse, MouseConstraint, Events, Body } = Matter;

// State management
let engine, render, runner;
let walls = {};
let trashBodies = [];
let selectedBody = null;
let contributions = [];

// DOM Elements
const container = document.getElementById('canvas-container');
const btnShake = document.getElementById('btn-shake');
const btnClear = document.getElementById('btn-clear-selection');
const statCount = document.getElementById('stat-count');
const statContributors = document.getElementById('stat-contributors');

// Inspector DOM Elements
const inspectorPlaceholder = document.getElementById('inspector-placeholder');
const inspectorContent = document.getElementById('inspector-content');
const inspectorAvatar = document.getElementById('inspector-avatar');
const inspectorUsername = document.getElementById('inspector-username');
const inspectorGithub = document.getElementById('inspector-github-link');
const inspectorType = document.getElementById('inspector-type');
const inspectorColorDot = document.getElementById('inspector-color-dot');
const inspectorShape = document.getElementById('inspector-shape');
const inspectorText = document.getElementById('inspector-text');

// Initialize the application
async function init() {
  setupPhysics();
  await loadContributions();
  setupEventListeners();
}

// Set up the Matter.js physics environment
function setupPhysics() {
  const width = container.clientWidth;
  const height = container.clientHeight;

  // Create engine
  engine = Engine.create({
    gravity: { y: 1 } // Standard gravity
  });

  // Create renderer
  render = Render.create({
    element: container,
    engine: engine,
    options: {
      width: width,
      height: height,
      wireframes: false,
      background: 'transparent',
      pixelRatio: window.devicePixelRatio || 1
    }
  });

  Render.run(render);

  // Create runner
  runner = Runner.create();
  Runner.run(runner, engine);

  // Add bounding walls
  updateWalls(width, height);

  // Add mouse control
  const mouse = Mouse.create(render.canvas);
  const mouseConstraint = MouseConstraint.create(engine, {
    mouse: mouse,
    constraint: {
      stiffness: 0.1,
      render: { visible: false }
    }
  });

  Composite.add(engine.world, mouseConstraint);
  
  // Keep the mouse in sync with rendering
  render.mouse = mouse;

  // Listen for clicks on physics bodies
  Events.on(mouseConstraint, 'mousedown', (event) => {
    if (mouseConstraint.body) {
      const body = mouseConstraint.body;
      if (body.contributionData) {
        selectItem(body);
      }
    }
  });
}

// Create or update bounding walls
function updateWalls(width, height) {
  const wallOptions = { 
    isStatic: true,
    render: { fillStyle: 'transparent' }
  };
  const thickness = 100;

  // Remove existing walls if they exist
  if (walls.floor) Composite.remove(engine.world, Object.values(walls));

  walls = {
    floor: Bodies.rectangle(width / 2, height + thickness / 2, width + 100, thickness, wallOptions),
    left: Bodies.rectangle(-thickness / 2, height / 2, thickness, height + 100, wallOptions),
    right: Bodies.rectangle(width + thickness / 2, height / 2, thickness, height + 100, wallOptions),
    ceiling: Bodies.rectangle(width / 2, -thickness / 2, width + 100, thickness, wallOptions)
  };

  Composite.add(engine.world, Object.values(walls));
}

// Fetch compiled trash data and add them as physical items
async function loadContributions() {
  try {
    const response = await fetch('./trash-data.json');
    if (!response.ok) {
      throw new Error('Failed to load trash data');
    }
    contributions = await response.json();
  } catch (error) {
    console.error('Error loading contributions, using fallback sample:', error);
    contributions = [
      {
        username: "danny",
        trashType: "text",
        content: "Hello, World! Welcome to Project Trashbin! This is my first piece of digital trash.",
        color: "#00f0ff",
        shape: "circle"
      }
    ];
  }

  // Update Stats
  statCount.textContent = contributions.length;
  const uniqueContributors = new Set(contributions.map(c => c.username)).size;
  statContributors.textContent = uniqueContributors;

  // Spawn trash bodies into the simulation
  spawnTrashItems(contributions);
}

// Spawn bodies
function spawnTrashItems(items) {
  const width = container.clientWidth;
  
  items.forEach((item, index) => {
    // Generate a random spawn position near the top center
    const x = width / 2 + (Math.random() - 0.5) * (width * 0.4);
    const y = -50 - (index * 40); // Stagger spawning so they fall in sequence

    let body;
    const size = 32 + Math.min(item.content.length / 5, 24); // Scale size based on content length

    const bodyOptions = {
      restitution: 0.5, // Bounciness
      friction: 0.1,
      frictionAir: 0.01,
      render: {
        fillStyle: item.color,
        strokeStyle: '#05060b',
        lineWidth: 3
      }
    };

    if (item.shape === 'box') {
      body = Bodies.rectangle(x, y, size * 1.5, size, bodyOptions);
    } else {
      body = Bodies.circle(x, y, size / 2, bodyOptions);
    }

    // Attach metadata to the physical body
    body.contributionData = item;
    trashBodies.push(body);
  });

  Composite.add(engine.world, trashBodies);
}

// Select an item and display details in the inspector
function selectItem(body) {
  selectedBody = body;
  const data = body.contributionData;

  // Reset visual effects of other bodies (optional, we keep it simple here)
  
  // Show inspector content
  inspectorPlaceholder.classList.add('hidden');
  inspectorContent.classList.remove('hidden');
  btnClear.classList.remove('hidden');

  // Fill contributor info
  inspectorUsername.textContent = data.username;
  inspectorGithub.href = `https://github.com/${data.username}`;
  // Load GitHub profile image dynamically
  inspectorAvatar.src = `https://github.com/${data.username}.png`;
  inspectorAvatar.onerror = () => {
    inspectorAvatar.src = 'https://cdnjs.cloudflare.com/ajax/libs/octicons/8.5.0/svg/mark-github.svg';
  };

  // Fill content and styling details
  inspectorType.textContent = data.trashType;
  inspectorColorDot.style.backgroundColor = data.color;
  inspectorShape.textContent = data.shape;
  
  // Display text content
  inspectorText.textContent = data.content;
}

// Clear selected item
function clearSelection() {
  selectedBody = null;
  inspectorPlaceholder.classList.remove('hidden');
  inspectorContent.classList.add('hidden');
  btnClear.classList.add('hidden');
}

// Shake the bin by applying a force to all items
function shakeBin() {
  trashBodies.forEach(body => {
    const forceMagnitude = 0.02 * body.mass;
    const forceX = (Math.random() - 0.5) * forceMagnitude;
    const forceY = -Math.random() * forceMagnitude * 1.5; // Upward force

    Body.applyForce(body, body.position, { x: forceX, y: forceY });
  });
}

// Setup event listeners
function setupEventListeners() {
  btnShake.addEventListener('click', shakeBin);
  btnClear.addEventListener('click', clearSelection);

  // Handle window resizing
  window.addEventListener('resize', () => {
    const width = container.clientWidth;
    const height = container.clientHeight;

    // Resize canvas
    render.canvas.width = width;
    render.canvas.height = height;
    render.options.width = width;
    render.options.height = height;

    // Update walls to match new dimensions
    updateWalls(width, height);
  });
}

// Start the application
init();

// Expose state for browser console debugging/hacking
window.trashbin = {
  getEngine: () => engine,
  getRender: () => render,
  getTrashBodies: () => trashBodies,
  selectItem,
  clearSelection,
  shakeBin
};
