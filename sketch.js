let chickens = [];
let selected = [];

function setup() {
  createCanvas(800, 700);
  generateChicken();
  generateChicken();
}

function draw() {
  background(245);

  for (let c of chickens) {
    updateChicken(c);
    drawChicken(c);
  }

  drawUI();
}

// === ADN ===
function createDNA() {
  return {
    bodySize: random(80, 150),
    color: [random(255), random(255), random(255)],
    eyeType: floor(random(4)),
    wingType: floor(random(4)),
    hatType: floor(random(5)),
    accessory: floor(random(4)),
    legLength: random(40, 90),
    chaos: random() > 0.85,
    name: generateName()
  };
}

// === NOM ===
function generateName() {
  let a = ["Coco", "Nug", "Zaza", "Poule", "Koko"];
  let b = ["tron", "max", "zilla", "ette", "9000"];
  return random(a) + random(b);
}

// === CREATION ===
function generateChicken() {
  let dna = createDNA();

  chickens.push({
    dna: dna,
    x: random(width),
    y: random(height),
    vx: random(-1,1),
    vy: random(-1,1),
    selected: false
  });
}

// === REPRODUCTION 🧬 ===
function breed(c1, c2) {
  let d1 = c1.dna;
  let d2 = c2.dna;

  let childDNA = {
    bodySize: random([d1.bodySize, d2.bodySize]),
    color: [
      (d1.color[0]+d2.color[0])/2,
      (d1.color[1]+d2.color[1])/2,
      (d1.color[2]+d2.color[2])/2
    ],
    eyeType: random([d1.eyeType, d2.eyeType]),
    wingType: random([d1.wingType, d2.wingType]),
    hatType: random([d1.hatType, d2.hatType]),
    accessory: random([d1.accessory, d2.accessory]),
    legLength: random([d1.legLength, d2.legLength]),
    chaos: random() > 0.9,
    name: "Baby-" + generateName()
  };

  chickens.push({
    dna: childDNA,
    x: width/2,
    y: height/2,
    vx: random(-1,1),
    vy: random(-1,1),
    selected: false
  });
}

// === UPDATE ===
function updateChicken(c) {
  c.x += c.vx;
  c.y += c.vy;

  if (c.x < 0 || c.x > width) c.vx *= -1;
  if (c.y < 0 || c.y > height) c.vy *= -1;
}

// === DRAW ===
function drawChicken(c) {
  let d = c.dna;

  push();
  translate(c.x, c.y);

  if (c.selected) {
    stroke(0,255,0);
    strokeWeight(2);
  } else noStroke();

  fill(d.color);
  ellipse(0, 0, d.bodySize, d.bodySize*0.8);

  // tête
  ellipse(0, -d.bodySize*0.5, d.bodySize*0.5);

  // oeil
  fill(0);
  ellipse(-5, -d.bodySize*0.5, 5);

  // bec
  fill(255,150,0);
  triangle(10, -d.bodySize*0.5, 25, -d.bodySize*0.48, 10, -d.bodySize*0.45);

  // mutation
  if (d.chaos) {
    fill(255,0,0);
    ellipse(random(-20,20), random(-20,20), 10);
  }

  pop();

  // nom
  fill(0);
  textSize(10);
  textAlign(CENTER);
  text(d.name, c.x, c.y + d.bodySize);
}

// === INTERACTION ===
function mousePressed() {
  for (let c of chickens) {
    let d = dist(mouseX, mouseY, c.x, c.y);
    if (d < c.dna.bodySize/2) {
      c.selected = !c.selected;

      if (c.selected) selected.push(c);
      else selected = selected.filter(x => x !== c);
    }
  }
}

// === UI ===
function drawUI() {
  fill(0);
  textSize(14);
  textAlign(LEFT);

  text("N = nouveau poulet", 10, 20);
  text("B = reproduction", 10, 40);
  text("Clic = sélectionner", 10, 60);
}

// === CONTROLES ===
function keyPressed() {
  if (key === 'n') generateChicken();

  if (key === 'b' && selected.length >= 2) {
    breed(selected[0], selected[1]);
    selected = [];
  }
}