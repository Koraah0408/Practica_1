function setup() {
  createCanvas(600, 400);
}

function draw() {
  background("blue");
  fill("gold");

  stroke("yellow");
  strokeWeight(10);

  circle(200, 60, 100);
  stroke("black");

   strokeWeight(2);

   fill("green");
   
   rect(0, 200, 600, 200);
   textSize(50)
   text("🦫", mouseX, mouseY)
   text("🦫", 90, 250)
    text("Mataron a pepé", 90, 180)
    text("💥", 90, 250)
    text("🥹", 300, 250)
}