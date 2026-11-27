# Breast Tumor Classification Using Machine Learning

A machine learning project that classifies breast tumor samples as **benign (B)** or **malignant (M)** using logistic regression. Built with scikit-learn on the Wisconsin Diagnostic Breast Cancer dataset, the model is tuned with `GridSearchCV` and exported to run directly in the browser with vanilla JavaScript—no backend server required.

> **Disclaimer:** This project is for educational and demonstration purposes only and is not intended for clinical or medical use.

---

## Features

- **In-Browser Inference:** Runs the trained logistic regression model completely offline in the browser without a Python server.
- **Reproducible ML Pipeline:** Combines `StandardScaler` and `LogisticRegression` in a single scikit-learn pipeline tuned via 5-fold `GridSearchCV`.
- **Interactive Testing:** Includes preset benign and malignant examples so you can tweak individual feature values and see how predictions respond in real time.
- **Jupyter Notebook Included:** Step-by-step walkthrough available in `breast-tumor-classification.ipynb`.

---

## Project Structure

| File | Description |
| --- | --- |
| `train.py` | Loads data, tunes the pipeline, evaluates the model, and exports parameters to JS. |
| `breast-tumor-classification.ipynb` | Interactive notebook walking through the full training and evaluation workflow. |
| `data.csv` | Wisconsin Diagnostic Breast Cancer dataset (Kaggle-compatible headers). |
| `requirements.txt` | Python dependencies required for training. |
| `Train-Windows.cmd` | One-click Windows setup and training script. |
| `dist/index.html` | Web interface with input form, prediction panel, and model metrics. |
| `dist/styles.css` | Responsive styling for desktop and mobile. |
| `dist/model-data.js` | Exported scaler parameters, weights, intercept, examples, and test results. |
| `dist/predictor.js` | JavaScript implementation of feature scaling and the sigmoid scoring formula. |
| `dist/app.js` | Handles UI events, example loading, and live prediction updates. |

---

## Quick Start (Web Demo)

The pre-trained web app works offline and requires no Python installation.

1. Clone this repository:
   ```bash
   git clone [https://github.com/](https://github.com/)<your-username>/<your-repo-name>.git
   cd <your-repo-name>
   ```
2. Open `dist/index.html` directly in your browser.
3. Try the built-in examples:
   - Click **Benign example** → **Run prediction** (outputs **Benign**).
   - Click **Malignant example** → **Run prediction** (outputs **Malignant**).
   - **Sensitivity check:** Load the benign example again, keep radius and texture unchanged, and set `concave points_mean` to `0.12`. The malignant probability jumps from ~1.7% to 52.8%, flipping the prediction.

---

## Dataset

This project uses the **Wisconsin Diagnostic Breast Cancer** dataset (**569 samples**: **357 benign**, **212 malignant**), derived from digitized images of fine needle aspirates of breast masses. Because the measurements are already extracted into CSV format, raw image files are not needed.

- [Original Dataset & Feature Definitions (UCI)](https://doi.org/10.24432/C5DW2B)
- [Kaggle Mirror](https://www.kaggle.com/datasets/uciml/breast-cancer-wisconsin-data)

Out of 30 available measurement columns, I used three core features to keep the model interpretable and easy to explore interactively:

| CSV Column | Description |
| --- | --- |
| `diagnosis` | Target label (`B` encoded as `0`, `M` encoded as `1`). |
| `radius_mean` | Mean distance from the center to points on the perimeter of cell nuclei. |
| `texture_mean` | Mean standard deviation of gray-scale values. |
| `concave points_mean` | Mean number of concave portions (inward indentations) of the contour. |

---

## How It Works

### 1. Data Split
The dataset is split using `train_test_split()` into **455 training rows** and **114 test rows**, with `stratify=labels` to preserve class proportions and `random_state=42` for reproducibility.

### 2. Feature Scaling
Features like radius (~14) and concave points (~0.05) operate on very different scales. `StandardScaler` normalizes each input inside the pipeline so cross-validation folds never leak validation statistics:

```text
scaled_value = (input_value - training_mean) / training_std
```

### 3. Hyperparameter Tuning
`GridSearchCV` evaluates five regularization strengths (`C`) using 5-fold cross-validation on the training split only. Smaller `C` values apply stronger regularization.

- `C` values of `0.1`, `1`, `10`, and `100` tied at **93.8% mean cross-validation accuracy**.
- Scikit-learn selected **`C = 0.1`** (first in the grid) and refit the pipeline on all 455 training samples.

### 4. Browser Prediction Formula
`train.py` exports the fitted scaler parameters, weights, and intercept to `dist/model-data.js`. In the browser, `predictor.js` computes the logistic regression score locally:

```text
logit = intercept
        + (radius_weight × scaled_radius)
        + (texture_weight × scaled_texture)
        + (concave_points_weight × scaled_concave_points)

malignant_score = 1 / (1 + exp(-logit))
benign_score    = 1 - malignant_score
```

Samples with a `malignant_score > 0.5` are classified as **Malignant** (scores of exactly `0.5` resolve to **Benign**, matching scikit-learn's tie behavior).

---

## Model Performance

Evaluated on the held-out test set (114 samples):

| Actual \ Predicted | Benign | Malignant |
| --- | ---: | ---: |
| **Benign** | 69 | 3 |
| **Malignant** | 8 | 34 |

- **Test Accuracy:** `90.4%` (`103 / 114`)
- **Malignant Recall:** `81.0%` (`34 / 42`)
- **False Negatives:** `8` malignant samples misclassified as benign

Reporting recall alongside accuracy highlights how errors are distributed, which is critical in binary classification problems where missed positive cases carry high cost.

---

## Retraining the Model

### Windows
1. Install 64-bit [Python 3.12](https://www.python.org/ftp/python/3.12.10/python-3.12.10-amd64.exe) if not already installed.
2. Double-click `Train-Windows.cmd`. It creates a virtual environment, installs dependencies, and runs training using `data.csv`.

### macOS / Linux
```bash
python3.12 -m venv .venv
.venv/bin/python -m pip install --only-binary=:all: -r requirements.txt
.venv/bin/python train.py --csv data.csv
```

> Omit `--csv data.csv` to train using scikit-learn's built-in copy of the dataset—both produce identical results. Once finished, refresh `dist/index.html` to load the updated `dist/model-data.js`.

### Jupyter Notebook
Open `breast-tumor-classification.ipynb` in Jupyter or upload it to Google Colab and run all cells from top to bottom. It automatically falls back to scikit-learn's built-in dataset if `data.csv` is not present.

---

## Credits & License

The included `data.csv` is sourced from the Wisconsin Diagnostic Breast Cancer dataset by William H. Wolberg, W. Nick Street, and Olvi L. Mangasarian via the UCI Machine Learning Repository, with a header row added to match Kaggle's column names.

- [Dataset Citation (UCI)](https://doi.org/10.24432/C5DW2B)
- [Dataset License (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/)