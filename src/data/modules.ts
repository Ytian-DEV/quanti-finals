import { ModuleContent } from '../types';

export const MODULES: ModuleContent[] = [
  {
    id: 'M1',
    code: 'M1',
    title: 'Foundations of Hypothesis Testing',
    shortDesc: 'H0/H1, alpha, p-value, Type I & II errors, 5-step procedure, tails, and parametric assumptions.',
    tags: ['M1.1', 'M1.2', 'M1.3', 'M1.4'],
    learningOutcomes: [
      'Explain the logic of statistical inference and sampling variability.',
      'State null (H0) and alternative (H1) hypotheses formally and set alpha before collecting data.',
      'Apply the p-value decision rule and distinguish Type I vs. Type II errors and statistical power.',
      'Verify core parametric assumptions (Shapiro-Wilk and Levene\'s test) before selecting a test.',
    ],
    sections: [
      {
        title: 'Statistical Inference & Sampling Variability',
        summary:
          'Statistical inference uses sample data to draw probability-based conclusions about an unknown population parameter while quantifying the risk of error.',
        bullets: [
          'Sampling variability is the natural variation in statistics (e.g., sample means) when different random samples are drawn from the same population.',
          'Even under identical conditions, no two random samples are exactly the same — hypothesis testing determines whether an observed difference is real or merely sampling noise.',
        ],
      },
      {
        title: 'Null (H0) vs. Alternative (H1) Hypotheses',
        summary:
          'Every hypothesis test pits a default no-effect baseline against a research claim.',
        bullets: [
          'Null Hypothesis (H0): The no-effect or no-difference claim; assumed true until evidence shows otherwise. Always stated as equality (e.g., μ1 = μ2 or μ = μ0).',
          'Alternative Hypothesis (H1 or Ha): The research claim; what we expect to find. Stated as inequality: μ1 ≠ μ2 (two-tailed) or μ1 > μ2 / μ1 < μ2 (one-tailed).',
        ],
      },
      {
        title: 'Significance Level (α) & The p-Value',
        summary:
          'α is the maximum probability of wrongly rejecting H0 that a researcher accepts, set strictly before data collection.',
        bullets: [
          'Changing α after seeing the results is p-hacking and invalidates the test.',
          'α = 0.05 means: "I accept a 5% chance of falsely claiming an effect exists."',
          'Lower α → stricter standard → harder to reject H0 → fewer false positives (Type I) but more false negatives (Type II).',
          'p-Value: The probability of obtaining a test statistic as extreme as, or more extreme than, the one observed in the sample, assuming H0 is true.',
          'Decision Rule: If p < α → Reject H0 (statistically significant). If p ≥ α → Fail to Reject H0 (not statistically significant; note Prof. Tejara\'s slides sometimes write "Accept Ho" informally for retaining H0).',
        ],
        table: {
          headers: ['Significance Level', 'Strictness', 'Typical Domain'],
          rows: [
            ['α = 0.01', 'Very strict', 'Medical, safety-critical systems'],
            ['α = 0.05', 'Standard', 'Most IT / CS empirical research'],
            ['α = 0.10', 'Lenient', 'Exploratory / early pilot work'],
          ],
        },
      },
      {
        title: 'Type I & Type II Errors and Statistical Power',
        summary:
          'Two decision errors are possible depending on the unknown ground truth of H0.',
        bullets: [
          'Type I Error (α) — False Positive: Rejecting H0 when H0 is actually true ("Claiming an effect that doesn\'t exist", e.g., deploying Algorithm A thinking it is faster when it is not).',
          'Type II Error (β) — False Negative: Failing to reject H0 when H0 is actually false ("Missing a real effect", e.g., failing to detect a genuinely more accurate ML model).',
          'Power = 1 − β (True Positive): Probability of correctly rejecting a false H0.',
          'Trade-off: Decreasing α reduces Type I error but increases Type II error (β). You cannot minimize both simultaneously without increasing sample size (n).',
        ],
        table: {
          headers: ['Decision \\ Reality', 'H0 is TRUE (No effect)', 'H0 is FALSE (Effect exists)'],
          rows: [
            ['Reject H0', 'Type I Error (α) — False Positive', 'Correct Decision — True Positive (Power = 1 − β)'],
            ['Fail to Reject H0', 'Correct Decision — True Negative (1 − α)', 'Type II Error (β) — False Negative'],
          ],
        },
      },
      {
        title: 'The 5-Step Hypothesis Testing Procedure & Tails',
        summary:
          'Prof. Tejara\'s standardized workflow used across every test in CSci 154.',
        bullets: [
          'Step 1 — State the hypotheses: Write H0 (always equality) and H1 (one-tailed or two-tailed).',
          'Step 2 — Set the significance level (α): Choose before analyzing data (standard α = 0.05).',
          'Step 3 — Select the appropriate test & compute the test statistic (t, F, W, H, r, or χ²).',
          'Step 4 — Compare p-value to α and state the statistical decision (Reject H0 vs. Fail to Reject H0).',
          'Step 5 — State the conclusion in plain-language context referencing the test, statistic, p-value, and variables.',
          'Two-Tailed (Default): H1 uses ≠; critical region is split equally (α/2 in each tail). Use unless prior literature justifies a direction.',
          'One-Tailed (Directional): H1 uses > or <; full α sits in one tail (higher power in that direction, zero ability to detect an effect in the opposite direction).',
        ],
      },
      {
        title: 'Core Parametric Assumptions & Alternatives',
        summary:
          'Parametric tests (t-test, ANOVA, Pearson r) rely on distributional assumptions; always verify with Shapiro-Wilk (normality) and Levene\'s test (equal variance).',
        table: {
          headers: ['Assumption Violated', 'Recommended Alternative'],
          rows: [
            ['Normality (small n)', 'Use non-parametric test (Wilcoxon, Mann-Whitney, Kruskal-Wallis)'],
            ['Normality (large n ≥ 30)', 'Central Limit Theorem applies — parametric test is generally robust'],
            ['Unequal variances (Levene p < 0.05)', 'Use Welch\'s t-test (equal_var=False) instead of Student\'s t-test'],
            ['Ordinal scale data (Likert)', 'Use Spearman correlation or Wilcoxon / Mann-Whitney / Kruskal-Wallis'],
            ['Dependent observations', 'Use Paired t-test, Wilcoxon signed-rank, or mixed-effects model'],
          ],
        },
        callout: {
          kind: 'tip',
          title: 'Assumption Check Decision Rule',
          body: 'For BOTH Shapiro-Wilk (normality) and Levene\'s test (homogeneity of variance), H0 assumes the condition holds (normal / equal variances). Therefore, p ≥ 0.05 means the assumption is MET! A p < 0.05 means the assumption is VIOLATED.',
        },
      },
    ],
    workedExamples: [],
    examTips: [
      'Remember: p < 0.05 on Shapiro-Wilk means data is NOT normal — switch to a non-parametric test if n < 30.',
      'Remember: p < 0.05 on Levene\'s test means variances are NOT equal — pass equal_var=False to ttest_ind().',
      'Only increasing sample size (n) can reduce both Type I (α) and Type II (β) error simultaneously.',
    ],
  },
  {
    id: 'M2',
    code: 'M2',
    title: 'Parametric Tests: T-Tests',
    shortDesc: 'One-sample, paired-sample, and independent-sample t-tests with Shapiro-Wilk and Levene checks.',
    tags: ['M2.1', 'M2.2', 'M2.3'],
    learningOutcomes: [
      'Distinguish One-Sample, Paired-Samples, and Independent-Samples t-tests by design and degrees of freedom.',
      'Check normality (Shapiro-Wilk) and equal variance (Levene\'s test) before running t-tests.',
      'Adjust SciPy two-sided p-values (p_value / 2) for one-tailed paired/sample hypotheses when appropriate.',
      'Write formal hypotheses and contextual conclusions from Python SciPy outputs.',
    ],
    sections: [
      {
        title: 'One-Sample t-Test',
        summary:
          'Tests whether the mean of a single sample (x̄) differs significantly from a known or hypothesized population mean (μ0), such as an SLA benchmark or national average.',
        bullets: [
          'Assumptions: Interval/ratio scale, normality (Shapiro-Wilk p ≥ 0.05 or n ≥ 30), independent observations, and μ0 known from theory/standards (not estimated from the same data).',
          'Hypotheses: H0: μ = μ0 | H1: μ ≠ μ0 (two-tailed) or μ < μ0 / μ > μ0 (one-tailed).',
          'Degrees of freedom: df = n − 1. SciPy function: stats.ttest_1samp(data, popmean=mu0).',
        ],
      },
      {
        title: 'Paired-Samples t-Test',
        summary:
          'Tests whether the mean of within-subject differences (d = x1 − x2) is significantly different from zero (e.g., same subjects measured before and after a treatment).',
        bullets: [
          'Always has MORE statistical power than an independent t-test for the same data because it controls individual subject differences.',
          'Assumptions: Paired design, interval/ratio scale, normality of the differences d (not raw scores), independence of pairs.',
          'Degrees of freedom: df = n_pairs − 1. SciPy function: stats.ttest_rel(before, after).',
          'One-tailed note: In older SciPy defaults, ttest_rel returns a two-tailed p-value — for a directional claim in the expected sign, divide p_value / 2 (or pass alternative="less"/"greater").',
        ],
      },
      {
        title: 'Independent-Samples t-Test',
        summary:
          'Tests whether two completely separate, unrelated groups have significantly different population means (no subject appears in both groups).',
        bullets: [
          'Must test Homogeneity of Variance (σ1² ≈ σ2²) using Levene\'s test first: stats.levene(group1, group2).',
          'If Levene p ≥ 0.05 → equal variances hold → Student\'s t-test: stats.ttest_ind(g1, g2, equal_var=True), df = n1 + n2 − 2.',
          'If Levene p < 0.05 → unequal variances → Welch\'s t-test: stats.ttest_ind(g1, g2, equal_var=False).',
        ],
      },
      {
        title: 'Comparing the Three T-Tests',
        summary:
          'Side-by-side reference matrix directly from Prof. Tejara\'s summary slide.',
        table: {
          headers: ['Feature', 'One-Sample', 'Independent', 'Paired'],
          rows: [
            ['Groups compared', '1 sample vs. μ0', '2 separate groups', '1 group, 2 conditions'],
            ['Relationship', 'Independent', 'Independent (across groups)', 'Dependent (same subject)'],
            ['What is tested?', 'x̄ vs. μ0', 'x̄1 vs. x̄2', 'Mean difference d̄ vs. 0'],
            ['Degrees of freedom', 'n − 1', 'n1 + n2 − 2 (Student\'s) / Welch', 'n_pairs − 1'],
            ['Equal variance check?', 'Not applicable', 'Yes (Levene\'s test)', 'Not required'],
            ['Relative power', '—', 'Lower (between-subject noise)', 'Higher (controls subject diff)'],
            ['SciPy call', 'ttest_1samp(x, popmean=μ0)', 'ttest_ind(g1, g2, equal_var=...)', 'ttest_rel(before, after)'],
          ],
        },
      },
    ],
    workedExamples: [
      {
        id: 'ex-3-2-1',
        badge: 'Example 3.2.1',
        title: 'One-Sample t-Test: CS Weekly Study Hours vs. National Average',
        scenario:
          'A university wants to check if their Computer Science students spend the same average weekly study hours as the national average (40 hours). A random sample of 7 students is taken.',
        dataTable: {
          headers: ['Student', '1', '2', '3', '4', '5', '6', '7'],
          rows: [['No. of Hours', 42, 38, 45, 40, 43, 37, 41]],
        },
        researchQuestion:
          'Is there a significant difference between the students\' study hours and the national average of 40 hours?',
        hypotheses: {
          h0: 'There is no significant difference between the number of hours spent by the sample students and the national average (μ = 40).',
          h1: 'There is a significant difference in the number of hours spent by the sample students and the national average (μ ≠ 40).',
        },
        pythonSteps: [
          {
            label: '1. Shapiro-Wilk Normality Check',
            code: `from scipy import stats\nimport pandas as pd\n\ndf = pd.read_csv("3.2.1.csv")\nhours = df['No. of Hours']\n\nshapiro_statistic, shapiro_p_value = stats.shapiro(hours)\nprint(f"Shapiro statistic = {shapiro_statistic:.3f}")\nprint(f"Shapiro p-value   = {shapiro_p_value:.4f}")`,
            output: `Shapiro statistic = 0.982\nShapiro p-value   = 0.9673`,
          },
          {
            label: '2. One-Sample t-Test (popmean = 40)',
            code: `t_statistic, p_value = stats.ttest_1samp(hours, popmean=40)\nprint(f"T statistic = {t_statistic:.3f}")\nprint(f"p-value     = {p_value:.4f}")`,
            output: `T statistic = 0.812\np-value     = 0.4481`,
          },
        ],
        resultSummary: {
          alpha: '0.05',
          statistic: 't = 0.812 (Shapiro p = 0.9673 ≥ 0.05, normality met)',
          pValue: '0.4481',
          decision: 'Fail to Reject H0 (Accept H0)',
          conclusion:
            'There is sufficient evidence to conclude that there is no significant difference between the number of hours spent by the sample students in studying and the national average of 40 hours.',
        },
      },
      {
        id: 'ex-3-2-2',
        badge: 'Example 3.2.2',
        title: 'Paired-Samples t-Test: Python Bootcamp Coding Speed',
        scenario:
          'A group of 5 Computer Science students took a coding speed test (problems solved in 1 hour) before and after attending a Python Bootcamp.',
        dataTable: {
          headers: ['Student No.', 'Before', 'After'],
          rows: [
            [1, 12, 18],
            [2, 14, 20],
            [3, 15, 19],
            [4, 10, 15],
            [5, 13, 17],
          ],
        },
        researchQuestion:
          'Did the Python Bootcamp significantly improve students\' coding performance?',
        hypotheses: {
          h0: 'There is no significant difference in the mean coding performance of the students before and after the bootcamp.',
          h1: 'There is a significant increase in the mean coding performance of the students after the bootcamp (one-tailed).',
        },
        pythonSteps: [
          {
            label: 'Paired-Samples t-Test (One-Tailed via p_value / 2)',
            code: `from scipy import stats\nimport pandas as pd\n\ndf = pd.read_csv("3.2.2.csv")\nbefore = df['Before']\nafter = df['After']\n\nt_statistic, p_value = stats.ttest_rel(before, after)\nprint(f"T statistic = {t_statistic:.3f}")\nprint(f"p-value     = {p_value/2:.4f}")`,
            output: `T statistic = -11.180\np-value     = 0.0002`,
          },
        ],
        resultSummary: {
          alpha: '0.05',
          statistic: 't = -11.180',
          pValue: '0.0002 (one-tailed)',
          decision: 'Reject H0',
          conclusion:
            'There is sufficient evidence to conclude that there is a significant increase in the mean coding performance of students after the bootcamp.',
        },
      },
      {
        id: 'ex-3-2-3',
        badge: 'Example 3.2.3',
        title: 'Independent-Samples t-Test: Traditional vs. Online Class',
        scenario:
          'Two different teaching methods (Traditional vs. Online) are used in a Computer Science course. After the semester, the exam scores of 6 students per class are compared.',
        dataTable: {
          headers: ['Student No.', 'Traditional Class', 'Online Class'],
          rows: [
            [1, 78, 84],
            [2, 72, 88],
            [3, 80, 90],
            [4, 75, 85],
            [5, 70, 87],
            [6, 74, 89],
          ],
        },
        researchQuestion:
          'Is there a significant difference in exam performance between students taught traditionally and those taught online?',
        hypotheses: {
          h0: 'There is no significant difference in the mean performance of the students taught using traditional and online class.',
          h1: 'There is a significant difference in the mean performance of the students taught using traditional and online class.',
        },
        pythonSteps: [
          {
            label: '1. Levene\'s Test for Equal Variances',
            code: `levene_statistic, levene_p_value = stats.levene(traditional, online)\nprint(f"Levene statistic = {levene_statistic:.3f}")\nprint(f"Levene p-value   = {levene_p_value:.4f}")`,
            output: `Levene statistic = 1.047\nLevene p-value   = 0.3304`,
          },
          {
            label: '2. Independent-Samples t-Test (equal_var=True)',
            code: `t_statistic, p_value = stats.ttest_ind(traditional, online, equal_var=True)\nprint(f"T statistic = {t_statistic:.3f}")\nprint(f"p-value     = {p_value:.4f}")`,
            output: `T statistic = -6.907\np-value     = 0.0000`,
          },
        ],
        resultSummary: {
          alpha: '0.05',
          statistic: 't = -6.907 (Levene p = 0.3304 ≥ 0.05, equal variances assumed)',
          pValue: '0.0000',
          decision: 'Reject H0',
          conclusion:
            'There is sufficient evidence to conclude that there is a significant difference in the mean performance of the students taught using traditional and online class.',
        },
      },
    ],
    examTips: [
      'Always verify Shapiro-Wilk first for small samples (n < 30), and run Levene\'s test ONLY for independent-samples designs (not one-sample or paired).',
      'Watch for one-tailed paired t-test problems where ttest_rel(before, after) returns a negative t-statistic (meaning after > before) and you divide the two-sided p-value by 2.',
    ],
  },
  {
    id: 'M3',
    code: 'M3',
    title: 'One-Way ANOVA & Post-Hoc Tests',
    shortDesc: 'Multiple comparison FWER inflation, F-statistic variance ratio, and Tukey HSD post-hoc analysis.',
    tags: ['M3.1', 'M3.2', 'M3.3'],
    learningOutcomes: [
      'Explain why running multiple t-tests inflates the Type I error rate (FWER).',
      'Compute and interpret the One-Way ANOVA F-statistic variance ratio.',
      'Perform Levene\'s check, ANOVA F-test, and Tukey\'s HSD post-hoc pairwise comparisons.',
    ],
    sections: [
      {
        title: 'Why ANOVA? The Multiple Comparison Problem',
        summary:
          'Comparing 3+ groups using separate pairwise t-tests inflates the familywise Type I error rate (FWER) far above α = 0.05.',
        bullets: [
          'For 3 algorithms (DT, RF, SVM), there are 3 pairs: DT vs. RF, RF vs. SVM, DT vs. SVM.',
          'At α = 0.05 per test, the probability of at least one false positive is 1 − (0.95)³ = ~14.3% (not 5%!).',
          'One-Way ANOVA tests all k groups simultaneously in a single test, maintaining the overall Type I error rate at exactly α = 0.05.',
        ],
        formula: {
          label: 'Familywise Error Rate (FWER) Inflation',
          expression: 'P(at least one false positive) = 1 − (1 − α)^m',
          legend: 'where m = k(k − 1) / 2 is the number of pairwise comparisons among k groups',
        },
      },
      {
        title: 'ANOVA vs. T-Test & The F-Statistic',
        summary:
          'ANOVA compares variance BETWEEN groups to variance WITHIN groups using an F-ratio.',
        formula: {
          label: 'F-Statistic Formula',
          expression: 'F = MS_between / MS_within = [SS_between / (k − 1)] / [SS_within / (N − k)]',
          legend: 'k = number of groups · N = total observations · SS = sum of squares · MS = mean square',
        },
        table: {
          headers: ['Feature', 'T-Test', 'ANOVA'],
          rows: [
            ['Groups compared', '2', '2 or more (typically 3+)'],
            ['Test statistic', 't', 'F (variance ratio)'],
            ['Question answered', 'Are these 2 means different?', 'Are ANY of these k means different?'],
            ['Type I error control', 'Inflates with multiple tests', 'Maintained at α for all groups'],
            ['Identifies which groups differ?', 'Yes (only 2 groups)', 'No — requires a post-hoc test'],
          ],
        },
      },
      {
        title: 'Post-Hoc Tests: Tukey\'s HSD',
        summary:
          'ANOVA is an omnibus test — a significant F-test only tells you that AT LEAST ONE mean differs, not which pairs.',
        bullets: [
          'Post-Hoc Test: Follow-up procedure performed ONLY after a significant ANOVA (p < α) to pinpoint which specific pairs of groups differ while controlling FWER at α.',
          'Tukey\'s HSD (Honestly Significant Difference): Most widely used post-hoc test; compares all pairwise means and requires approximately equal group sizes.',
          'In statsmodels (`pairwise_tukeyhsd`), look at the `reject` column (`True` = significant pair difference, `False` = not significant) and `p-adj` (< 0.05).',
        ],
        callout: {
          kind: 'warning',
          title: 'Crucial Exam Rule',
          body: 'If the One-Way ANOVA p-value is ≥ α (Fail to Reject H0), do NOT run or interpret a Tukey HSD post-hoc test — there is no overall difference to break down!',
        },
      },
    ],
    workedExamples: [
      {
        id: 'ex-3-3-1',
        badge: 'Example 3.3.1',
        title: 'One-Way ANOVA + Tukey HSD: Comparing 3 ML Classifiers',
        scenario:
          'A team of data scientists is evaluating Logistic Regression, Support Vector Machine, and Random Forest on a new dataset. Each algorithm ran 5 times on different random splits and F1-scores were recorded.',
        dataTable: {
          headers: ['Run ID', 'Logistic Regression', 'Support Vector Machine', 'Random Forest'],
          rows: [
            [1, 0.82, 0.88, 0.91],
            [2, 0.8, 0.85, 0.89],
            [3, 0.83, 0.87, 0.93],
            [4, 0.79, 0.86, 0.9],
            [5, 0.81, 0.89, 0.92],
          ],
        },
        researchQuestion:
          'At 5% level of significance, is there a significant difference in the mean F1-score among the three machine learning algorithms?',
        hypotheses: {
          h0: 'There is no significant difference in the mean F1 score among Logistic Regression, Support Vector Machine, and Random Forest classifiers.',
          h1: 'At least one mean F1 score is significantly different from the others.',
        },
        pythonSteps: [
          {
            label: '1. Levene\'s Test for Homogeneity of Variances',
            code: `levene_statistic, levene_p_value = stats.levene(*group_data)\nprint(f"Levene's Test Statistic: {levene_statistic:.4f}")\nprint(f"Levene's Test P-Value:   {levene_p_value:.4f}")`,
            output: `Levene's Test Statistic: 0.0000\nLevene's Test P-Value:   1.0000`,
          },
          {
            label: '2. One-Way ANOVA (stats.f_oneway)',
            code: `f_statistic, anova_p_value = stats.f_oneway(*group_data)\nprint(f"F-Statistic:   {f_statistic:.4f}")\nprint(f"ANOVA P-Value: {anova_p_value:.4f}")`,
            output: `F-Statistic:   50.6667\nANOVA P-Value: 0.0000`,
          },
          {
            label: '3. Tukey-HSD Post-Hoc Test',
            code: `tukey_result = pairwise_tukeyhsd(endog=all_values, groups=all_groups, alpha=0.05)\nprint(tukey_result)`,
            output: `             group1                 group2 meandiff  p-adj   lower   upper  reject\n----------------------------------------------------------------------------------\nLogistic_Regression          Random_Forest      0.1    0.0  0.0733  0.1267    True\nLogistic_Regression Support_Vector_Machine     0.06 0.0002  0.0333  0.0867    True\n      Random_Forest Support_Vector_Machine    -0.04 0.0046 -0.0667 -0.0133    True`,
          },
        ],
        resultSummary: {
          alpha: '0.05',
          statistic: 'F = 50.6667 (Levene p = 1.0000 ≥ 0.05)',
          pValue: '0.0000',
          decision: 'Reject H0',
          conclusion:
            'There is enough evidence to conclude that there is a significant difference in the mean F1-scores among the three machine learning algorithms.',
          postHoc:
            'Tukey HSD shows reject = True for all 3 pairs (p-adj = 0.0, 0.0002, and 0.0046), meaning the difference lies across all three machine learning algorithms.',
        },
      },
    ],
    examTips: [
      'Always state ANOVA H1 as "At least one group mean is significantly different from the others" — never claim ALL means differ in H1.',
      'Be ready to compute FWER = 1 − (0.95)^m for 3, 4, or 5 groups (remember m = k(k−1)/2 pairs!).',
      'Check the `reject` column in Tukey HSD carefully: some pairs may be True while another pair is False.',
    ],
  },
  {
    id: 'M4',
    code: 'M4',
    title: 'Pearson Correlation',
    shortDesc: 'Measuring linear strength and direction (−1 to +1) between two continuous quantitative variables.',
    tags: ['M4.1', 'M4.2'],
    learningOutcomes: [
      'Define Pearson correlation coefficient (r) and its valid range [−1, +1].',
      'Classify correlation strength using the 5-tier rubric (Very weak to Very strong).',
      'Execute and interpret stats.pearsonr() hypothesis tests in context.',
    ],
    sections: [
      {
        title: 'Correlation Analysis & Pearson r',
        summary:
          'Correlation analysis measures the strength and direction of a linear relationship between two continuous quantitative variables.',
        bullets: [
          'Pearson Correlation Coefficient (r): A dimensionless value between −1 and +1.',
          'Sign (+ or −) indicates direction: positive means both increase together; negative means as one increases, the other decreases.',
          'Absolute magnitude |r| indicates strength: closer to 1 (or −1) means stronger linear relationship; 0 means no linear relationship.',
          'SciPy call: corr, p_value = stats.pearsonr(x, y).',
        ],
      },
      {
        title: 'Strength of Relationship Scale',
        summary:
          'Standard interpretation scale taught by Prof. Tejara (apply to |r| or |r_s|).',
        table: {
          headers: ['|r| Value Range', 'Level of Correlation'],
          rows: [
            ['0.00 – 0.19', 'Very weak'],
            ['0.20 – 0.39', 'Weak'],
            ['0.40 – 0.59', 'Moderate'],
            ['0.60 – 0.79', 'Strong'],
            ['0.80 – 1.00', 'Very Strong'],
          ],
        },
        callout: {
          kind: 'note',
          title: 'Remember Correlation ≠ Causation & Linearity Only',
          body: 'Pearson r only measures LINEAR association between continuous (interval/ratio) variables. For ordinal data, outliers, or curved monotonic trends, use Spearman Rank Correlation (M5).',
        },
      },
    ],
    workedExamples: [
      {
        id: 'ex-3-4-1',
        badge: 'Example 3.4.1',
        title: 'Pearson Correlation: Development Effort vs. Critical Bugs',
        scenario:
          'A software development team collected man-hours of development effort and critical bugs found after release for 12 recently completed software modules.',
        dataTable: {
          headers: ['Development effort (man-hours)', 'Critical bugs found'],
          rows: [
            [120, 8],
            [150, 5],
            [90, 12],
            [180, 4],
            [110, 9],
            [160, 6],
            [100, 10],
            [190, 3],
            [130, 7],
            [140, 6],
            [80, 15],
            [170, 5],
          ],
        },
        researchQuestion:
          'At a 5% level of significance, can it be concluded that there is a relationship between man-hours and the number of critical bugs found?',
        hypotheses: {
          h0: 'There is no relationship between the development effort and the number of critical bugs found (ρ = 0).',
          h1: 'There is a relationship between the development effort and the number of critical bugs found (ρ ≠ 0).',
        },
        pythonSteps: [
          {
            label: 'Pearson Correlation (stats.pearsonr)',
            code: `import pandas as pd\nimport scipy.stats as stats\n\ndf = pd.read_csv('3.4.1.csv')\neffort = df['Development effort (man-hours)']\nbugs = df['Critical bugs found']\n\ncorr, p_value = stats.pearsonr(effort, bugs)\nprint(f"Pearson correlation coefficient = {corr:.3f}")\nprint(f"p-value = {p_value:.4f}")`,
            output: `Pearson correlation coefficient = -0.950\np-value = 0.0000`,
          },
        ],
        resultSummary: {
          alpha: '0.05',
          statistic: 'r = -0.950',
          pValue: '0.0000',
          decision: 'Reject H0',
          conclusion:
            'There is sufficient evidence to conclude that there is a very strong negative relationship between the development effort and the number of critical bugs found at 5% level of significance with a correlation coefficient of -0.95.',
        },
      },
    ],
    examTips: [
      'When writing conclusions for correlation, include BOTH strength ("very strong") and direction ("negative") alongside the r value and significance level.',
      'Even if r = -0.75 looks large, check the p-value first! If p ≥ α on a tiny sample, you must Fail to Reject H0.',
    ],
  },
  {
    id: 'M5',
    code: 'M5',
    title: 'Non-Parametric Tests',
    shortDesc: 'Rank-based counterparts: Wilcoxon signed-rank, Mann-Whitney U, Kruskal-Wallis H, and Spearman r_s.',
    tags: ['M5.1', 'M5.2', 'M5.3', 'M5.4'],
    learningOutcomes: [
      'Identify the 5 scenarios where parametric tests are invalid and non-parametric tests are required.',
      'Map every parametric test to its exact non-parametric counterpart.',
      'Perform and interpret Wilcoxon signed-rank, Mann-Whitney U, Kruskal-Wallis H, and Spearman rank correlation.',
    ],
    sections: [
      {
        title: 'When Parametric Tests Are Not Valid',
        summary:
          'Non-parametric tests make no assumptions about the population distribution; they convert raw values to ranks and test whether rank distributions differ.',
        bullets: [
          '1. Data violates normality — Shapiro-Wilk gives p < 0.05 AND sample size n < 30.',
          '2. Ordinal scale data (Likert ratings 1–5 or 1–10, severity levels) — means are not meaningful.',
          '3. Data has severe outliers that cannot be removed.',
          '4. Very small samples (n < 15) where normality cannot be reliably verified.',
          '5. Data includes censored values (e.g., timeouts reported as "≥ 5000 ms").',
        ],
      },
      {
        title: 'Parametric vs. Non-Parametric Counterparts',
        summary:
          'Know this 1-to-1 mapping table cold for multiple-choice and test-selection exam items.',
        table: {
          headers: ['Parametric Test', 'Non-Parametric Alternative', 'SciPy Function'],
          rows: [
            ['One-sample t-test', 'Wilcoxon signed-rank test', 'stats.wilcoxon(x - median_0)'],
            ['Paired t-test', 'Wilcoxon signed-rank test', 'stats.wilcoxon(before, after, alternative=...)'],
            ['Independent t-test', 'Mann-Whitney U test', 'stats.mannwhitneyu(g1, g2, alternative=...)'],
            ['One-way ANOVA', 'Kruskal-Wallis H test', 'stats.kruskal(g1, g2, g3)'],
            ['Pearson correlation', 'Spearman rank correlation', 'stats.spearmanr(x, y)'],
          ],
        },
        callout: {
          kind: 'tip',
          title: 'Watch the `alternative="less"` Direction in Paired Wilcoxon!',
          body: 'In Example 5.2 (`stats.wilcoxon(before, after, alternative="less")`), `before` is first and `after` is second. Testing if `after` improved (after > before) means `before - after < 0`, so `alternative="less"` tests whether the first array is stochastically less than the second!',
        },
      },
      {
        title: 'Core Mechanics of Each Non-Parametric Test',
        summary:
          'How each rank-based test operates on medians, ranks, or monotonic trends.',
        bullets: [
          'Wilcoxon Signed-Rank Test: Used for one-sample median tests (subtract hypothesized median first: `df - hypothesized_median`) and paired before/after ordinal or non-normal data.',
          'Mann-Whitney U Test: Compares two independent groups; tests whether values from Group 1 tend to be larger or smaller than Group 2 without normality.',
          'Kruskal-Wallis H Test: Compares k ≥ 3 independent groups by comparing mean ranks of each group; requires no normality or equal-variance assumption.',
          'Spearman Rank Correlation (r_s): Computes Pearson\'s r on the ranks of x and y; measures the strength of ANY monotonic relationship (not just linear).',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ex-5-1',
        badge: 'Wilcoxon 1-Sample',
        title: 'Wilcoxon Signed-Rank (One-Sample): Bug-Fixing Median Time',
        scenario:
          'A Computer Science instructor claims students can fix a programming bug in a median time of 30 minutes using a debugging technique. Sample times (minutes) are recorded.',
        dataTable: {
          headers: ['Student', '1', '2', '3', '4', '5', '6', '7', '8', '9'],
          rows: [['Bug-Fixing Time (min)', 25, 28, 32, 35, 27, 31, 29, 34, 26]],
        },
        researchQuestion: 'Is the median bug-fixing time significantly different from 30 minutes?',
        hypotheses: {
          h0: 'The median bug-fixing time is 30 minutes.',
          h1: 'The median bug-fixing time is not equal to 30 minutes.',
        },
        pythonSteps: [
          {
            label: 'Subtract Hypothesized Median & Run Wilcoxon',
            code: `hypothesized_median = 30\nadjusted_data = df - hypothesized_median\nstatistic, p_value = stats.wilcoxon(adjusted_data)\nprint(f"Wilcoxon Statistic: {statistic}")\nprint(f"P-value: {p_value}")`,
            output: `Wilcoxon Statistic: [27.5]\nP-value: [1.]`,
          },
        ],
        resultSummary: {
          alpha: '0.05',
          statistic: 'W = 27.5',
          pValue: '1.0',
          decision: 'Fail to Reject H0 (Accept H0)',
          conclusion:
            'There is not enough evidence to conclude that the median bug-fixing time differs from 30 minutes.',
        },
      },
      {
        id: 'ex-5-2',
        badge: 'Wilcoxon Paired',
        title: 'Wilcoxon Signed-Rank (Paired): UI Usability Redesign',
        scenario:
          'Ten users rated UI usability (1–10 scale, ordinal) before and after a redesign. Assume the data is non-normal.',
        dataTable: {
          headers: ['User', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10'],
          rows: [
            ['Before', 5, 4, 6, 7, 3, 5, 6, 4, 8, 5],
            ['After', 7, 8, 7, 6, 7, 8, 9, 5, 6, 9],
          ],
        },
        researchQuestion: 'Is the redesign a significant improvement?',
        hypotheses: {
          h0: 'The median usability rating after the redesign is less than or equal to the median rating before (no significant improvement).',
          h1: 'The median usability rating after the redesign is greater than the median rating before (significant improvement).',
        },
        pythonSteps: [
          {
            label: 'Paired Wilcoxon (alternative="less" since before < after)',
            code: `W_stat, p_val = stats.wilcoxon(before, after, alternative="less")\nprint(f"p = {p_val:.4f}")`,
            output: `p = 0.0176`,
          },
        ],
        resultSummary: {
          alpha: '0.05',
          statistic: 'Paired Wilcoxon',
          pValue: '0.0176',
          decision: 'Reject H0',
          conclusion:
            'There is enough evidence to conclude that the median usability rating after the redesign is greater than the median rating before the redesign.',
        },
      },
      {
        id: 'ex-5-3',
        badge: 'Mann-Whitney U',
        title: 'Mann-Whitney U Test: System A vs. System B Usability',
        scenario:
          'Ten students were randomly assigned to two independent groups (5 used System A, 5 used System B) and rated usability on a 1–10 ordinal scale.',
        dataTable: {
          headers: ['System A', '8', '9', '7', '10', '8'],
          rows: [['System B', 6, 7, 5, 6, 7]],
        },
        researchQuestion:
          'Is there a significant difference in the usability ratings between System A and System B?',
        hypotheses: {
          h0: 'There is no significant difference in the median usability ratings between System A and System B.',
          h1: 'There is a significant difference in the median usability ratings between System A and System B.',
        },
        pythonSteps: [
          {
            label: 'Mann-Whitney U Test',
            code: `W_stat, p_val = stats.mannwhitneyu(sysA, sysB, alternative="two-sided")\nprint(f"p = {p_val:.4f}")`,
            output: `p = 0.0192`,
          },
        ],
        resultSummary: {
          alpha: '0.05',
          statistic: 'Mann-Whitney U',
          pValue: '0.0192',
          decision: 'Reject H0',
          conclusion:
            'There is enough evidence to conclude that there is a significant difference in the median usability ratings between System A and System B.',
        },
      },
      {
        id: 'ex-5-4',
        badge: 'Kruskal-Wallis H',
        title: 'Kruskal-Wallis H Test: 3 Mobile Application Interfaces',
        scenario:
          'Thirty students were randomly assigned to three independent groups (10 each: Traditional A, Modern B, AI-Assisted C) and rated satisfaction on a 1–10 ordinal scale.',
        dataTable: {
          headers: ['Interface', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10'],
          rows: [
            ['Traditional (A)', 5, 6, 4, 5, 6, 5, 4, 6, 5, 4],
            ['Modern (B)', 7, 8, 6, 7, 8, 7, 6, 9, 8, 7],
            ['AI-Assisted (C)', 8, 9, 7, 8, 9, 10, 8, 9, 7, 9],
          ],
        },
        researchQuestion:
          'Is there a significant difference in user satisfaction among the three mobile application interfaces?',
        hypotheses: {
          h0: 'There is no significant difference in user satisfaction among the three mobile application interfaces.',
          h1: 'There is a significant difference in user satisfaction among the three mobile application interfaces.',
        },
        pythonSteps: [
          {
            label: 'Kruskal-Wallis H Test',
            code: `H_stat, p_val = stats.kruskal(A, B, C)\nprint(f"p = {p_val:.5f}")`,
            output: `p = 0.00003`,
          },
        ],
        resultSummary: {
          alpha: '0.05',
          statistic: 'Kruskal-Wallis H',
          pValue: '0.00003',
          decision: 'Reject H0',
          conclusion:
            'There is enough evidence to conclude that there is a significant difference in the median user satisfaction ratings among the three mobile application interfaces.',
        },
      },
      {
        id: 'ex-5-5',
        badge: 'Spearman r_s',
        title: 'Spearman Rank Correlation: Practice Hours vs. Programming Score',
        scenario:
          'Ten students recorded weekly programming practice hours (X) and took a 0–100 programming assessment (Y).',
        dataTable: {
          headers: ['Student', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10'],
          rows: [
            ['Practice Hours (X)', 2, 5, 3, 8, 4, 1, 7, 6, 2, 9],
            ['Score (Y)', 65, 78, 70, 92, 75, 55, 88, 82, 60, 95],
          ],
        },
        researchQuestion:
          'Is there a significant relationship between the number of hours spent practicing programming and programming performance?',
        hypotheses: {
          h0: 'There is no significant relationship between programming practice hours and programming performance.',
          h1: 'There is a significant relationship between programming practice hours and programming performance.',
        },
        pythonSteps: [
          {
            label: 'Spearman Rank Correlation (stats.spearmanr)',
            code: `rs, p_val = stats.spearmanr(X, y)\nprint(f"rs = {rs:.3f}")\nprint(f"p  = {p_val:.4f}")`,
            output: `rs = 0.997\np  = 0.0000`,
          },
        ],
        resultSummary: {
          alpha: '0.05',
          statistic: 'r_s = 0.997',
          pValue: '0.0000',
          decision: 'Reject H0',
          conclusion:
            'There is enough evidence to conclude that there is a positive strong (r_s = 0.997) relationship between programming practice hours and programming performance.',
        },
      },
    ],
    examTips: [
      'Always check the scale (Likert / ordinal = non-parametric!) AND sample size / Shapiro-Wilk (p < 0.05 with n < 30 = non-parametric!).',
      'Censored values like "≥ 5000 ms" cannot be averaged into a valid mean — use a rank-based non-parametric test.',
    ],
  },
  {
    id: 'M6',
    code: 'M6',
    title: 'Regression Analysis',
    shortDesc: 'Simple & multiple linear regression, predictive equations, R², Adj R², RMSE, MAE, and OLS tables.',
    tags: ['M6.1', 'M6.2', 'M6.3'],
    learningOutcomes: [
      'Build and interpret Simple Linear Regression equations (Ŷ = β0 + β1x) and make predictions.',
      'Interpret R², Adjusted R², RMSE, and MAE to evaluate model fit and error sensitivity.',
      'Read statsmodels OLS regression summary tables (overall F-test p-value vs. individual predictor p-values).',
    ],
    sections: [
      {
        title: 'Simple & Multiple Linear Regression Equations',
        summary:
          'Regression models the relationship between a continuous dependent variable (Y) and one or more continuous independent predictors (x).',
        formula: {
          label: 'Simple vs. Multiple Regression Equations',
          expression: 'Simple: Ŷ = β0 + β1x   |   Multiple: Ŷ = β0 + β1x1 + β2x2 + ... + βkxk',
          legend: 'Ŷ = predicted Y · β0 = Y-intercept (when all x = 0) · βi = slope / weight holding other predictors constant',
        },
        bullets: [
          'Slope (β1) interpretation: For every one-unit increase in x, the predicted value Ŷ changes by β1 units (holding all other predictors constant in multiple regression).',
          'Intercept (β0) interpretation: The predicted value of Y when all independent variables equal 0.',
        ],
      },
      {
        title: 'Model Evaluation Metrics: R², RMSE, and MAE',
        summary:
          'How much variance the model explains vs. how large its prediction errors are.',
        bullets: [
          'Coefficient of Determination (R²): Proportion of variance in Y explained by the model. R² = 1 is perfect prediction; R² = 0 explains nothing.',
          'Adjusted R²: Penalizes adding predictors that do not genuinely improve the model (preferred when evaluating Multiple Linear Regression).',
          'Root Mean Square Error (RMSE): Average distance between observed Y and predicted Ŷ in the same units as Y. Lower RMSE = better fit. Penalizes large errors more heavily.',
          'Mean Absolute Error (MAE): Average absolute magnitude of forecast errors. MAE is LESS sensitive to large outlier errors than RMSE.',
        ],
        callout: {
          kind: 'note',
          title: 'Watch Out in `stats.linregress`',
          body: 'In `scipy.stats.linregress(x, y)`, the third return value is `r` (correlation coefficient), so R-squared is `r ** 2`! (Note: Prof. Tejara\'s slide 14 printed `r` directly as 0.9975, where `r**2 = 0.995` — in exam questions, always read the labeled R-squared / Adj. R-squared value from the output provided.)',
        },
      },
      {
        title: 'Reading a `statsmodels` OLS Regression Summary',
        summary:
          'A Multiple Linear Regression output gives TWO levels of hypothesis tests: overall model significance and individual predictor significance.',
        bullets: [
          'Overall Model Significance: Look at `Prob (F-statistic)`. If < α (e.g., 9.52e-11 < 0.05), the model as a whole is statistically significant.',
          'Individual Predictor Significance: Look at each row\'s `P>|t|` column. Predictors with P>|t| < α are statistically significant; predictors with P>|t| ≥ α (e.g., 0.217) are NOT statistically significant holding others constant.',
          'Equation construction: Use the `coef` column (`const` is β0, each variable\'s `coef` is its βi).',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ex-4-1-1',
        badge: 'Example 4.1.1',
        title: 'Simple Linear Regression: Cyclomatic Complexity vs. Maintenance Hours',
        scenario:
          'A team of software engineers wants to predict average monthly maintenance hours (Y) from a module\'s Cyclomatic Complexity (X) using data from 10 modules.',
        dataTable: {
          headers: ['Cyclomatic Complexity (X)', 'Average Monthly Maintenance (Y, hours)'],
          rows: [
            [15, 10],
            [22, 14],
            [10, 8],
            [30, 18],
            [18, 12],
            [25, 16],
            [12, 9],
            [35, 20],
            [20, 13],
            [28, 17],
          ],
        },
        researchQuestion:
          'Build a predictive model, predict maintenance hours when Cyclomatic Complexity is 27, and assess model performance.',
        hypotheses: {
          h0: 'Cyclomatic Complexity has no significant linear effect on monthly maintenance hours (β1 = 0).',
          h1: 'Cyclomatic Complexity has a significant linear effect on monthly maintenance hours (β1 ≠ 0).',
        },
        pythonSteps: [
          {
            label: '1. Fit Simple Linear Regression (stats.linregress)',
            code: `slope, intercept, r, p, std_err = stats.linregress(x, y)\nprint(f"Regression Equation: y = {slope:.2f}x + {intercept:.2f}")\nprint(f"Coefficient (slope): {slope:.2f}")\nprint(f"Intercept: {intercept:.2f}")\nprint(f"R-squared: {r:.4f}")\nprint(f"P-value: {p:.4f}")`,
            output: `Regression Equation: y = 0.50x + 3.01\nCoefficient (slope): 0.50\nIntercept: 3.01\nR-squared: 0.9975\nP-value: 0.0000`,
          },
          {
            label: '2. Compute RMSE & MAE',
            code: `y_pred = slope * x + intercept\nrmse = np.sqrt(mean_squared_error(y, y_pred))\nmae = mean_absolute_error(y, y_pred)\nprint(f"Root Mean Squared Error (RMSE): {rmse:.2f}")\nprint(f"Mean Absolute Error (MAE): {mae:.2f}")`,
            output: `Root Mean Squared Error (RMSE): 0.27\nMean Absolute Error (MAE): 0.18`,
          },
        ],
        resultSummary: {
          alpha: '0.05',
          statistic: 'Slope = 0.50, Intercept = 3.01, R² = 0.9975, RMSE = 0.27, MAE = 0.18',
          pValue: '0.0000',
          decision: 'Reject H0 (Highly statistically significant)',
          conclusion:
            '99.75% of the variability in average monthly maintenance hours is explained by Cyclomatic Complexity. Every +1 unit in complexity increases predicted maintenance by 0.50 hours (30 minutes).',
          predictionSteps: [
            'Maintenance_Hours = 0.50 * Cyclomatic_Complexity + 3.01',
            'For Cyclomatic_Complexity = 27: (0.50 * 27) + 3.01 = 13.50 + 3.01 = 16.51 hours',
          ],
        },
      },
      {
        id: 'ex-4-1-2',
        badge: 'Example 4.1.2',
        title: 'Multiple Linear Regression: Software Project Completion Time',
        scenario:
          'A software firm collected data from 15 past projects to predict Project Completion Time (Days) from Team Size, Average Developer Experience (years), and Number of Features.',
        dataTable: {
          headers: ['Team Size', 'Avg Experience (yrs)', 'Features', 'Completion Time (Days)'],
          rows: [
            [5, 4, 20, 45],
            [8, 3, 35, 70],
            [4, 6, 15, 30],
            [7, 5, 40, 75],
            [6, 2, 25, 55],
            [9, 7, 45, 80],
            [3, 3, 10, 25],
            [10, 6, 50, 90],
            [5, 8, 22, 40],
            [7, 4, 30, 60],
            [4, 5, 18, 38],
            [8, 3, 38, 72],
            [6, 6, 28, 50],
            [9, 5, 42, 85],
            [5, 7, 20, 42],
          ],
        },
        researchQuestion:
          'Predict completion time for a new project with 7 developers, 5 years developer experience, and 35 features, and evaluate all predictors.',
        hypotheses: {
          h0: 'None of the predictors (team size, developer experience, number of features) significantly predict project completion time.',
          h1: 'At least one predictor significantly predicts project completion time.',
        },
        pythonSteps: [
          {
            label: '1. Fit OLS Model (statsmodels)',
            code: `X = data[['Team Size(number of developers)', 'Average developer experience(years)', 'Number of features']]\ny = data['Project Completion Time (Days)']\nX_const = sm.add_constant(X)\nmodel = sm.OLS(y, X_const).fit()\nprint(model.summary())`,
            output: `R-squared: 0.988 | Adj. R-squared: 0.984 | F-statistic: 290.0 | Prob (F-statistic): 9.52e-11\n---------------------------------------------------------------------------\n                                      coef   std err      t   P>|t|\nconst                              10.1576     3.835  2.649   0.023\nTeam Size(number of developers)     2.1277     1.625  1.309   0.217\nAverage developer experience(years)-1.2238     0.417 -2.932   0.014\nNumber of features                  1.3492     0.286  4.724   0.001`,
          },
          {
            label: '2. Compute RMSE & MAE',
            code: `y_pred = model.predict(X_const)\nrmse = np.sqrt(mean_squared_error(y, y_pred))\nmae = mean_absolute_error(y, y_pred)\nprint(f"RMSE: {rmse:.2f} | MAE: {mae:.2f}")`,
            output: `RMSE: 2.23 | MAE: 1.88`,
          },
        ],
        resultSummary: {
          alpha: '0.05',
          statistic: 'F = 290.0, R² = 0.988, Adj. R² = 0.984, RMSE = 2.23, MAE = 1.88',
          pValue: '9.52e-11 (overall); Features p=0.001, Exp p=0.014, Team Size p=0.217',
          decision: 'Reject H0 (Overall model significant)',
          conclusion:
            '98.8% (98.4% adjusted) of variability is explained. Number of features (+1.35 days/feature, p=0.001) and developer experience (-1.22 days/year, p=0.014) are significant predictors; team size (p=0.217) is NOT statistically significant at α=0.05.',
          predictionSteps: [
            'Project_Completion_Time = 2.13 * Team_Size - 1.22 * Avg_Developer_Experience + 1.35 * Number_of_Features + 10.16',
            '= (2.13 * 7) - (1.22 * 5) + (1.35 * 35) + 10.16',
            '= 14.91 - 6.10 + 47.25 + 10.16 = 66.22 days',
          ],
        },
      },
    ],
    examTips: [
      'Practice substituting x values into Ŷ = β0 + β1x1 + ... carefully — check negative signs on coefficients!',
      'Know how to interpret BOTH an individual non-significant predictor (p ≥ 0.05 → "does not significantly contribute when other variables are held constant") AND the overall F-test.',
    ],
  },
];
