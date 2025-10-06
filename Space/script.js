// Starry background animation
const canvas = document.getElementById('stars');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas(); // Set initial size
window.addEventListener('resize', resizeCanvas);

const stars = Array(150).fill().map(() => ({
  x: Math.random() * canvas.width,
  y: Math.random() * canvas.height,
  r: Math.random() * 1.5,
  d: Math.random() * 0.5
}));

function drawStars() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = 'white';
  stars.forEach(star => {
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
    ctx.fill();
  });
}

function twinkleStars() {
  stars.forEach(star => {
    star.x += star.d;
    star.y += star.d;
    if (star.x > canvas.width) star.x = 0;
    if (star.y > canvas.height) star.y = 0;
  });
}

function animateStars() {
  drawStars();
  twinkleStars();
  requestAnimationFrame(animateStars);
}

animateStars();

// Planet facts
const planetData = {
  Mercury: {
    name: "Mercury",
    description: "Mercury is the smallest planet and closest to the Sun.",
  },
  Venus: {
    name: "Venus",
    description: "Venus has a thick atmosphere and is the hottest planet.",
  },
  Earth: {
    name: "Earth",
    description: "Our home planet. The only one known to support life.",
  },
  Mars: {
    name: "Mars",
    description: "The red planet, known for its iron oxide dust.",
  },
  Jupiter: {
    name: "Jupiter",
    description: "The largest planet in our solar system.",
  },
  Saturn: {
    name: "Saturn",
    description: "Famous for its beautiful ring system.",
  },
  Uranus: {
    name: "Uranus",
    description: "An ice giant with a tilted axis.",
  },
  Neptune: {
    name: "Neptune",
    description: "A windy, blue planet farthest from the Sun.",
  }
};

document.querySelectorAll('.planet').forEach(button => {
  button.addEventListener('click', () => {
    const planet = button.getAttribute('data-planet');
    const info = planetData[planet];
    const infoBox = document.getElementById('planet-info');
    infoBox.innerHTML = `<h2>${info.name}</h2><p>${info.description}</p>`;
  });
});
