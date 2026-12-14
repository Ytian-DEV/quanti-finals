export interface TestRecommendation {
  parametricName: string;
  nonParametricName: string;
  scipyParametric: string;
  scipyNonParametric: string;
  whenToUse: string;
  assumptionNotes: string;
}

export type GoalType = 'compare_one' | 'compare_two' | 'compare_many' | 'relationship' | 'predict';
export type ScaleNormality = 'normal_continuous' | 'nonnormal_or_ordinal';
export type PairingType = 'independent' | 'paired';

export function resolveRecommendedTest(
  goal: GoalType,
  scale: ScaleNormality,
  pairing: PairingType
): TestRecommendation {
  if (goal === 'predict') {
    return {
      parametricName: 'Simple or Multiple Linear Regression',
      nonParametricName: 'Spearman Rank Correlation (for monotonic trend only)',
      scipyParametric: 'stats.linregress(x, y) or sm.OLS(y, sm.add_constant(X)).fit()',
      scipyNonParametric: 'stats.spearmanr(x, y)',
      whenToUse: 'Use Simple Linear Regression for 1 continuous predictor; Multiple Linear Regression for 2+ continuous predictors.',
      assumptionNotes: 'Check overall Prob (F-statistic) < α and individual predictor P>|t| < α; evaluate fit via R², Adj R², RMSE, and MAE.',
    };
  }

  if (goal === 'relationship') {
    return scale === 'normal_continuous'
      ? {
          parametricName: 'Pearson Correlation (r)',
          nonParametricName: 'Spearman Rank Correlation (r_s)',
          scipyParametric: 'stats.pearsonr(x, y)',
          scipyNonParametric: 'stats.spearmanr(x, y)',
          whenToUse: 'Measures the strength and direction (−1 to +1) of a LINEAR relationship between two continuous variables.',
          assumptionNotes: 'Use Spearman instead if data is ordinal, has severe outliers, or shows a curved monotonic trend.',
        }
      : {
          parametricName: 'Spearman Rank Correlation (r_s) — Recommended',
          nonParametricName: 'Counterpart to Pearson Correlation',
          scipyParametric: 'stats.spearmanr(x, y)',
          scipyNonParametric: 'stats.pearsonr(x, y) [if continuous & linear]',
          whenToUse: 'Computes Pearson r on ranks; detects ANY monotonic relationship without requiring normality.',
          assumptionNotes: 'Ideal for ordinal ratings, ranked data, or continuous variables with severe outliers.',
        };
  }

  if (goal === 'compare_one') {
    return scale === 'normal_continuous'
      ? {
          parametricName: 'One-Sample t-Test',
          nonParametricName: 'Wilcoxon Signed-Rank Test (One-Sample)',
          scipyParametric: 'stats.ttest_1samp(data, popmean=mu0)',
          scipyNonParametric: 'stats.wilcoxon(data - median0)',
          whenToUse: 'Compares 1 sample mean against a known benchmark or standard μ0.',
          assumptionNotes: 'Run stats.shapiro(data) first if n < 30. If Shapiro-Wilk p < 0.05, switch to Wilcoxon.',
        }
      : {
          parametricName: 'Wilcoxon Signed-Rank Test (One-Sample) — Recommended',
          nonParametricName: 'Counterpart to One-Sample t-Test',
          scipyParametric: 'stats.wilcoxon(data - median0)',
          scipyNonParametric: 'stats.ttest_1samp(data, popmean=mu0)',
          whenToUse: 'Tests whether a sample median differs from a hypothesized median when data is non-normal, ordinal, or small (n < 15).',
          assumptionNotes: 'Subtract the hypothesized median before passing to stats.wilcoxon().',
        };
  }

  if (goal === 'compare_two') {
    if (pairing === 'paired') {
      return scale === 'normal_continuous'
        ? {
            parametricName: 'Paired-Samples t-Test',
            nonParametricName: 'Wilcoxon Signed-Rank Test (Paired)',
            scipyParametric: 'stats.ttest_rel(before, after)',
            scipyNonParametric: 'stats.wilcoxon(before, after, alternative=...) ',
            whenToUse: 'Compares two measurements on the SAME subjects (before/after or matched pairs).',
            assumptionNotes: 'Check Shapiro-Wilk on the differences (d = x1 − x2). Higher statistical power than independent t-test.',
          }
        : {
            parametricName: 'Wilcoxon Signed-Rank Test (Paired) — Recommended',
            nonParametricName: 'Counterpart to Paired-Samples t-Test',
            scipyParametric: 'stats.wilcoxon(before, after, alternative="two-sided" | "less" | "greater")',
            scipyNonParametric: 'stats.ttest_rel(before, after)',
            whenToUse: 'Used for before/after ordinal Likert ratings or when within-subject differences violate normality.',
            assumptionNotes: 'Remember: if testing whether after > before, before - after < 0, so use alternative="less".',
          };
    }
    return scale === 'normal_continuous'
      ? {
          parametricName: 'Independent-Samples t-Test',
          nonParametricName: 'Mann-Whitney U Test',
          scipyParametric: 'stats.ttest_ind(g1, g2, equal_var=True|False)',
          scipyNonParametric: 'stats.mannwhitneyu(g1, g2, alternative="two-sided")',
          whenToUse: 'Compares means of 2 separate, unrelated groups.',
          assumptionNotes: 'Check stats.levene(g1, g2) first! If Levene p ≥ 0.05 use equal_var=True (Student); if p < 0.05 use equal_var=False (Welch).',
        }
      : {
          parametricName: 'Mann-Whitney U Test — Recommended',
          nonParametricName: 'Counterpart to Independent-Samples t-Test',
          scipyParametric: 'stats.mannwhitneyu(g1, g2, alternative="two-sided")',
          scipyNonParametric: 'stats.ttest_ind(g1, g2)',
          whenToUse: 'Tests whether ranks/values from Group 1 tend to differ from Group 2 when ordinal, skewed, or small.',
          assumptionNotes: 'No normality or equal-variance assumption required.',
        };
  }

  // compare_many (3+ groups)
  return scale === 'normal_continuous'
    ? {
        parametricName: 'One-Way ANOVA + Tukey HSD Post-Hoc',
        nonParametricName: 'Kruskal-Wallis H Test',
        scipyParametric: 'stats.f_oneway(g1, g2, g3) + pairwise_tukeyhsd(...)',
        scipyNonParametric: 'stats.kruskal(g1, g2, g3)',
        whenToUse: 'Simultaneously compares k ≥ 3 independent group means while keeping Type I error at α.',
        assumptionNotes: 'Run Levene\'s test first. Only run Tukey HSD if the overall ANOVA p-value < α.',
      }
    : {
        parametricName: 'Kruskal-Wallis H Test — Recommended',
        nonParametricName: 'Counterpart to One-Way ANOVA',
        scipyParametric: 'stats.kruskal(g1, g2, g3)',
        scipyNonParametric: 'stats.f_oneway(g1, g2, g3)',
        whenToUse: 'Tests whether k ≥ 3 independent groups come from the same distribution using mean ranks.',
        assumptionNotes: 'No normality or equal-variance assumption required; ideal for Likert ratings across 3+ interfaces.',
      };
}

export const CONCLUSION_TEMPLATES = [
  {
    label: 'Reject H0 (Difference Found)',
    template:
      'At α = 0.05, since the p-value (p = [value]) is less than α, we reject H0. There is sufficient statistical evidence to conclude that there is a significant [difference / increase / decrease] in [variable] between [groups / condition].',
  },
  {
    label: 'Fail to Reject H0 (No Difference)',
    template:
      'At α = 0.05, since the p-value (p = [value]) is greater than or equal to α, we fail to reject H0. There is not enough statistical evidence to conclude that there is a significant difference in [variable] between [groups / benchmark].',
  },
  {
    label: 'ANOVA + Tukey HSD',
    template:
      'At α = 0.05, One-Way ANOVA yielded F = [F] with p = [p] < 0.05, so we reject H0 and conclude at least one group mean differs. Tukey HSD post-hoc comparisons reveal that [Pair(s) with reject=True] differ significantly, whereas [Pair(s) with reject=False] do not.',
  },
  {
    label: 'Correlation (Pearson r / Spearman r_s)',
    template:
      'At α = 0.05, with [r / r_s] = [value] and p = [p] < 0.05, we reject H0. There is sufficient evidence to conclude a [very weak / weak / moderate / strong / very strong] [positive / negative] [linear / monotonic] relationship between [X] and [Y].',
  },
  {
    label: 'Regression Interpretation',
    template:
      'The regression model is statistically significant overall (Prob(F) = [p] < 0.05) and explains [R²×100]% of the variance in [Y] (RMSE = [rmse], MAE = [mae]). Holding other predictors constant, [Predictor] significantly predicts [Y] (p = [p_i] < 0.05, slope = [b_i]), while [NS Predictor] is not significant (p = [p_ns] ≥ 0.05).',
  },
];
