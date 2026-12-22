# Statistics and Probability

## Looking at data

| id | Concept | Prerequisites | Status |
|---|---|---|---|
| stat-data | Data and variables | none | ✅ |
| stat-types | Categories and measurements | stat-data | ✅ |
| stat-freq | Counts and proportions | stat-data, algebra:alg-percent | ✅ |
| stat-bar | Honest bar charts | stat-types, stat-freq | ✅ |
| stat-histogram | Histograms | stat-types, stat-freq | ✅ |
| stat-shape | The shape of data | stat-histogram | ✅ |

## Center and spread

| id | Concept | Prerequisites | Status |
|---|---|---|---|
| stat-mean | The mean | stat-data, algebra:alg-order | ✅ |
| stat-weighted | Weighted averages | stat-mean, stat-freq | ✅ |
| stat-median | The median | stat-data | ✅ |
| stat-center | Mean or median? | stat-mean, stat-median, stat-shape | ✅ |
| stat-quartile | Quartiles and percentiles | stat-median, stat-freq | ✅ |
| stat-box | Box plots and outliers | stat-quartile | ✅ |
| stat-sd | Standard deviation | stat-mean, algebra:alg-root | ✅ |
| stat-zscore | Z-scores | stat-sd | ✅ |

## Two variables together

| id | Concept | Prerequisites | Status |
|---|---|---|---|
| stat-twoway | Two-way tables | stat-types, stat-freq | ✅ |
| stat-scatter | Scatterplots | stat-types, algebra:alg-axes | ✅ |
| stat-corr | Correlation | stat-scatter, stat-zscore | ✅ |
| stat-fitline | The line of best fit | stat-corr, algebra:alg-line | ✅ |
| stat-residual | Residuals | stat-fitline | ✅ |
| stat-rsquared | R-squared | stat-residual | ✅ |
| stat-cause | Correlation is not causation | stat-corr | ✅ |
| stat-simpson | Simpson's paradox | stat-twoway, stat-weighted, stat-cause | ✅ |

## Collecting data

| id | Concept | Prerequisites | Status |
|---|---|---|---|
| stat-sample | Populations and samples | stat-data | ✅ |
| stat-bias | Biased samples | stat-sample | ✅ |
| stat-random | Random sampling | stat-bias | ✅ |
| stat-experiment | Experiments and control groups | stat-cause, stat-random | ✅ |

## Probability

| id | Concept | Prerequisites | Status |
|---|---|---|---|
| stat-chance | What a probability means | stat-freq | ✅ |
| stat-space | Outcomes and events | stat-chance | ✅ |
| stat-complement | The chance it does not happen | stat-space | ✅ |
| stat-addrule | Either one: the addition rule | stat-space | ✅ |
| stat-counting | Counting outcomes | stat-space, algebra:alg-count | ✅ |
| stat-conditional | Conditional probability | stat-space, stat-twoway | ✅ |
| stat-multiply | Both: the multiplication rule | stat-conditional | ✅ |
| stat-independent | Independent events | stat-multiply | ✅ |
| stat-atleast | At least one | stat-complement, stat-independent | ✅ |
| stat-bayes | Bayes' rule | stat-multiply, stat-addrule | ✅ |
| stat-baserate | Base rates and false alarms | stat-bayes | ✅ |

## Random variables

| id | Concept | Prerequisites | Status |
|---|---|---|---|
| stat-rv | Random variables | stat-space, stat-histogram | ✅ |
| stat-expected | Expected value | stat-rv, stat-weighted | ✅ |
| stat-rvspread | Spread of a random variable | stat-expected, stat-sd | ✅ |
| stat-combine | Adding random variables | stat-rvspread, stat-independent | ✅ |
| stat-lln | The law of large numbers | stat-expected | ✅ |
| stat-fallacy | The gambler's fallacy | stat-lln, stat-independent | ✅ |

## Counting successes

| id | Concept | Prerequisites | Status |
|---|---|---|---|
| stat-binomial | The binomial distribution | stat-rv, stat-independent, algebra:alg-binomial | ✅ |
| stat-binmean | Mean and spread of a binomial | stat-binomial, stat-combine | ✅ |
| stat-geometric | Waiting for the first success | stat-expected, stat-independent, algebra:alg-geom | ✅ |
| stat-poisson | The Poisson distribution | stat-binmean, algebra:alg-natural | ✅ |

## The bell curve

| id | Concept | Prerequisites | Status |
|---|---|---|---|
| stat-density | Density curves | stat-rv | ✅ |
| stat-densityint | (calc) Density curves as integrals | stat-density, calculus:definite-integral | ✅ |
| stat-normal | The normal distribution | stat-density, stat-zscore | ✅ |
| stat-rule68 | The 68–95–99.7 rule | stat-normal | ✅ |
| stat-normarea | Normal probabilities | stat-rule68, stat-complement | ✅ |
| stat-invnorm | From a probability back to a value | stat-normarea, algebra:alg-formula | ✅ |
| stat-normcheck | Does the bell curve fit? | stat-rule68, stat-shape | ✅ |

## How samples vary

| id | Concept | Prerequisites | Status |
|---|---|---|---|
| stat-statistic | Statistics and parameters | stat-sample, stat-mean | ✅ |
| stat-sampdist | Sampling distributions | stat-statistic, stat-random, stat-rvspread | ✅ |
| stat-se | Standard error | stat-sampdist, stat-combine | ✅ |
| stat-clt | The central limit theorem | stat-se, stat-normal | ✅ |
| stat-propdist | How sample percentages vary | stat-clt, stat-binmean | ✅ |

## Confidence intervals

| id | Concept | Prerequisites | Status |
|---|---|---|---|
| stat-ci | Confidence intervals | stat-clt, stat-rule68, algebra:alg-interval | ✅ |
| stat-tdist | The t distribution | stat-ci | ✅ |
| stat-cimean | Interval for a mean | stat-tdist | ✅ |
| stat-ciprop | Interval for a percentage | stat-ci, stat-propdist | ✅ |
| stat-samplesize | How big a sample do I need? | stat-ciprop, algebra:alg-radical | ✅ |
| stat-bootstrap | The bootstrap | stat-ci, stat-quartile | ✅ |

## Testing a claim

| id | Concept | Prerequisites | Status |
|---|---|---|---|
| stat-hypo | The null hypothesis | stat-sampdist | ✅ |
| stat-pvalue | P-values | stat-hypo, stat-normarea | ✅ |
| stat-signif | Statistical significance | stat-pvalue | ✅ |
| stat-errors | False alarms and misses | stat-signif, stat-conditional | ✅ |
| stat-power | Power | stat-errors, stat-se | ✅ |
| stat-proptest | Testing a percentage | stat-signif, stat-propdist | ✅ |
| stat-ttest | Testing a mean | stat-signif, stat-tdist | ✅ |
| stat-paired | Before and after: paired data | stat-ttest | ✅ |
| stat-twogroup | Comparing two groups | stat-ttest, stat-experiment | ✅ |
| stat-chisq | The chi-square test | stat-signif, stat-independent | ✅ |
| stat-effect | Big or just significant? | stat-twogroup | ✅ |
| stat-multi | Testing too many things | stat-errors, stat-atleast | ✅ |

## Models and prediction

| id | Concept | Prerequisites | Status |
|---|---|---|---|
| stat-leastsq | (calc) Why least squares works | stat-residual, calculus:optimization | ✅ |
| stat-slopetest | Is the slope real? | stat-residual, stat-ttest | ✅ |
| stat-curves | Curved fits | stat-rsquared, algebra:alg-fit | ✅ |
| stat-logfit | Straightening a curve with logs | stat-curves, algebra:alg-natural | ✅ |
| stat-multireg | More than one predictor | stat-rsquared, stat-cause | ✅ |
| stat-overfit | Overfitting | stat-multireg | ✅ |
| stat-holdout | Training and test data | stat-overfit, stat-random | ✅ |
| stat-crossval | Cross-validation | stat-holdout | ✅ |
| stat-leakage | Data leakage | stat-holdout | ✅ |
| stat-odds | Odds and log-odds | stat-complement, algebra:alg-natural | ✅ |
| stat-logistic | Logistic regression | stat-odds, stat-multireg | ✅ |
| stat-confusion | Grading yes-or-no predictions | stat-logistic, stat-holdout, stat-baserate | ✅ |
