/* The same StandardScaler and logistic regression math used by scikit-learn. */
function predictTumor(values, model) {
  let logit = model.intercept;

  values.forEach((value, index) => {
    const standardized = (value - model.means[index]) / model.scales[index];
    logit += standardized * model.coefficients[index];
  });

  const malignant = 1 / (1 + Math.exp(-logit));

  return {
    benign: 1 - malignant,
    malignant: malignant,
    // scikit-learn resolves an exact score of 0.5 in favor of class 0, benign.
    label: malignant > model.threshold ? "malignant" : "benign",
  };
}
