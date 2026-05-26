const personas = {
  recruiter: {
    kicker: "Best fit signal",
    title: "Early AI talent with strong learning velocity.",
    body:
      "Joshika brings Python, Java, C, machine learning fundamentals, and a practical project mindset. She is looking for opportunities where she can turn academic foundations into production-like experience.",
    tags: ["Python", "Flask", "Machine Learning", "Space Tech"]
  },
  engineer: {
    kicker: "How she builds",
    title: "Comfortable moving from concepts to working interfaces.",
    body:
      "Her projects show full-stack thinking, GUI event handling, authentication, SQLite-backed storage, and clear application flows. She understands the value of useful inputs, reliable processing, and readable outputs.",
    tags: ["Java Swing", "SQLite", "HTML/CSS", "OOP"]
  },
  mentor: {
    kicker: "Growth edge",
    title: "Curious, structured, and ready for deeper mentorship.",
    body:
      "Joshika is drawn to applied AI, space science, drones, remote sensing, and GIS. She will benefit most from internships that pair real datasets with feedback, iteration, and engineering discipline.",
    tags: ["Analytical", "Leadership", "Problem Solving", "Time Management"]
  }
};

const tabs = document.querySelectorAll(".persona-tab");
const personaKicker = document.querySelector("#personaKicker");
const personaTitle = document.querySelector("#personaTitle");
const personaBody = document.querySelector("#personaBody");
const personaTags = document.querySelector("#personaTags");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const selected = personas[tab.dataset.persona];

    tabs.forEach((item) => {
      const isActive = item === tab;
      item.classList.toggle("active", isActive);
      item.setAttribute("aria-selected", String(isActive));
    });

    personaKicker.textContent = selected.kicker;
    personaTitle.textContent = selected.title;
    personaBody.textContent = selected.body;
    personaTags.replaceChildren(
      ...selected.tags.map((tag) => {
        const chip = document.createElement("span");
        chip.textContent = tag;
        return chip;
      })
    );
  });
});

const canvas = document.querySelector("#signalCanvas");
const context = canvas.getContext("2d");
let width = 0;
let height = 0;
let nodes = [];
let pointer = { x: 0, y: 0, active: false };

function resizeCanvas() {
  const ratio = window.devicePixelRatio || 1;
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = Math.floor(width * ratio);
  canvas.height = Math.floor(height * ratio);
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  context.setTransform(ratio, 0, 0, ratio, 0, 0);

  const count = Math.max(34, Math.floor((width * height) / 26000));
  nodes = Array.from({ length: count }, (_, index) => ({
    x: (index * 137.5) % width,
    y: (index * 91.7) % height,
    vx: Math.sin(index) * 0.18,
    vy: Math.cos(index * 1.4) * 0.18,
    radius: 1.8 + (index % 3) * 0.7
  }));
}

function draw() {
  context.clearRect(0, 0, width, height);
  context.lineWidth = 1;

  nodes.forEach((node, index) => {
    node.x += node.vx;
    node.y += node.vy;

    if (node.x < -20) node.x = width + 20;
    if (node.x > width + 20) node.x = -20;
    if (node.y < -20) node.y = height + 20;
    if (node.y > height + 20) node.y = -20;

    for (let nextIndex = index + 1; nextIndex < nodes.length; nextIndex += 1) {
      const next = nodes[nextIndex];
      const distance = Math.hypot(node.x - next.x, node.y - next.y);
      if (distance < 145) {
        context.strokeStyle = `rgba(37, 99, 235, ${0.14 - distance / 1400})`;
        context.beginPath();
        context.moveTo(node.x, node.y);
        context.lineTo(next.x, next.y);
        context.stroke();
      }
    }

    if (pointer.active) {
      const pointerDistance = Math.hypot(node.x - pointer.x, node.y - pointer.y);
      if (pointerDistance < 170) {
        context.strokeStyle = `rgba(228, 88, 88, ${0.2 - pointerDistance / 900})`;
        context.beginPath();
        context.moveTo(node.x, node.y);
        context.lineTo(pointer.x, pointer.y);
        context.stroke();
      }
    }

    context.fillStyle = index % 4 === 0 ? "rgba(15, 139, 110, 0.48)" : "rgba(20, 33, 61, 0.26)";
    context.beginPath();
    context.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
    context.fill();
  });

  requestAnimationFrame(draw);
}

window.addEventListener("resize", resizeCanvas);
window.addEventListener("pointermove", (event) => {
  pointer = { x: event.clientX, y: event.clientY, active: true };
});
window.addEventListener("pointerleave", () => {
  pointer.active = false;
});

resizeCanvas();
draw();
