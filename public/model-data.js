const MODEL = {
  "features": [
    {
      "name": "mean radius",
      "min": 6.981,
      "max": 28.11
    },
    {
      "name": "mean texture",
      "min": 9.71,
      "max": 39.28
    },
    {
      "name": "mean concave points",
      "min": 0.0,
      "max": 0.2012
    }
  ],
  "means": [
    14.166076923076924,
    19.417692307692306,
    0.0490145978021978
  ],
  "scales": [
    3.575145842966192,
    4.285935362007162,
    0.03964233748792279
  ],
  "coefficients": [
    1.2618669672352611,
    0.7284994737541484,
    1.7603119179012818
  ],
  "intercept": -0.6043024501833099,
  "threshold": 0.5,
  "examples": {
    "benign": {
      "values": [
        11.41,
        10.82,
        0.02623
      ],
      "malignantScore": 0.017120513298887467
    },
    "malignant": {
      "values": [
        20.94,
        23.56,
        0.131
      ],
      "malignantScore": 0.9978308011382182
    }
  },
  "tuning": {
    "bestC": 0.1,
    "cvAccuracy": 0.9384615384615385,
    "folds": 5
  },
  "metrics": {
    "total": 569,
    "train": 455,
    "test": 114,
    "benign": 357,
    "malignant": 212,
    "accuracy": 0.9035087719298246,
    "malignantRecall": 0.8095238095238095,
    "matrix": [
      [
        69,
        3
      ],
      [
        8,
        34
      ]
    ]
  }
};
