const form = document.querySelector("#prediction-form");
const inputs = [...form.querySelectorAll("input")];
const emptyResult = document.querySelector("#empty-result");
const prediction = document.querySelector("#prediction");
const referenceLabel = document.querySelector("#reference-label");
const examples = [...form.querySelectorAll("[data-example]")];
const percent = (value) => `${(value * 100).toFixed(1)}%`;

if (window.location.hostname.endsWith(".chatgpt.site")) {
  document.querySelector("#project-download").hidden = false;
  document.querySelector("#notebook-download").hidden = false;
}

inputs.forEach((input, index) => {
  const { min, max } = MODEL.features[index];
  input.min = min;
  input.max = max;
  input.title = `Dataset range: ${min} to ${max}`;
});

function clearResult() {
  prediction.hidden = true;
  emptyResult.hidden = false;
}

function showScore(label, score) {
  const rounded = percent(score);
  let display = rounded;
  // Keep a rounded value from implying an exact score of zero or one.
  if (score > 0 && rounded === "0.0%") display = "<0.1%";
  if (score < 1 && rounded === "100.0%") display = ">99.9%";
  document.querySelector(`#${label}-score`).textContent = display;
  document.querySelector(`#${label}-bar`).style.width = `${score * 100}%`;
}

function selectedExample() {
  return Object.keys(MODEL.examples).find((label) =>
    MODEL.examples[label].values.every((value, index) => value === inputs[index].valueAsNumber)
  );
}

function updateExamples() {
  const label = selectedExample();
  examples.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.example === label));
  });
}

examples.forEach((button) => {
  button.addEventListener("click", () => {
    const example = MODEL.examples[button.dataset.example];
    inputs.forEach((input, index) => {
      input.value = example.values[index];
    });
    clearResult();
    updateExamples();
  });
});

form.addEventListener("input", () => {
  clearResult();
  updateExamples();
});

form.addEventListener("reset", () => {
  clearResult();
  examples.forEach((button) => button.setAttribute("aria-pressed", "false"));
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const result = predictTumor(inputs.map((input) => input.valueAsNumber), MODEL);
  const title = document.querySelector("#prediction-label");

  title.textContent = result.label === "benign" ? "Benign" : "Malignant";
  title.dataset.label = result.label;

  const example = selectedExample();
  referenceLabel.hidden = !example;
  referenceLabel.textContent = example ? `Known label for this example: ${example}` : "";

  showScore("benign", result.benign);
  showScore("malignant", result.malignant);
  emptyResult.hidden = true;
  prediction.hidden = false;
});

updateExamples();

const { metrics, tuning } = MODEL;
if (tuning) {
  const summary = document.querySelector("#tuning-summary");
  summary.textContent = `GridSearchCV selected C = ${tuning.bestC} with ${percent(tuning.cvAccuracy)} mean validation accuracy across ${tuning.folds} folds of the training split.`;
  summary.hidden = false;
}

const [[trueBenign, falseMalignant], [falseBenign, trueMalignant]] = metrics.matrix;
const textById = {
  "test-copy": metrics.test,
  "total-rows": metrics.total,
  "accuracy": percent(metrics.accuracy),
  "accuracy-copy": `${trueBenign + trueMalignant} of ${metrics.test} test samples classified correctly.`,
  "recall": percent(metrics.malignantRecall),
  "recall-copy": `${trueMalignant} of ${falseBenign + trueMalignant} malignant test samples identified.`,
  "true-benign": trueBenign,
  "false-malignant": falseMalignant,
  "false-benign": falseBenign,
  "true-malignant": trueMalignant,
  "matrix-note": `Malignant test samples the model classified as benign: ${falseBenign}.`,
};

Object.entries(textById).forEach(([id, text]) => {
  document.getElementById(id).textContent = text;
});
