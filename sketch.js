const MODEL_URL = "https://teachablemachine.withgoogle.com/models/5ttA0s7p7/";

let classifier;
let video;
let label = "Loading...";
let confidence = 0;
let lastSpoken = "";
let soundEnabled = false;

function preload() {
  classifier = ml5.imageClassifier(MODEL_URL + "model.json");
}

function setup() {
  createCanvas(640, 480);
  video = createCapture(VIDEO);
  video.size(640, 480);
  video.hide();
  classifyVideo();
}

function classifyVideo() {
  classifier.classify(video, gotResult);
}

function draw() {
  background(0);
  image(video, 0, 0);

  fill(255);
  textSize(28);
  textAlign(CENTER, BOTTOM);
  text(`${label} (${nf(confidence * 100, 1, 1)}%)`, width / 2, height - 20);

  if (!soundEnabled) {
    textSize(18);
    text("Tap or click screen once to enable voice", width / 2, 35);
  }
}

function mousePressed() {
  soundEnabled = true;
}

function touchStarted() {
  soundEnabled = true;
}

function speakLetter(textToSpeak) {
  if (!soundEnabled) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(textToSpeak);
  window.speechSynthesis.speak(utterance);
}

function gotResult(results, error) {
  if (error) {
    console.error(error);
    return;
  }
  const top = Array.isArray(results) ? results[0] : results;
  label = top.label;
  confidence = top.confidence ?? top.confidenceScore ?? 0;

  if (confidence > 0.85 && label !== lastSpoken) {
    lastSpoken = label;
    speakLetter(label);
  }

  classifyVideo();
}https://bdeshna1985-dev.github.io/1asl/