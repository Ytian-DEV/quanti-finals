import { useState } from 'react';
import {
  CONCLUSION_TEMPLATES,
  GoalType,
  PairingType,
  resolveRecommendedTest,
  ScaleNormality,
} from '../../data/cheatsheet';
import { DataTableCard } from '../shared/DataTableCard';

export function CheatsheetView() {
  const [goal, setGoal] = useState<GoalType>('compare_two');
  const [scale, setScale] = useState<ScaleNormality>('normal_continuous');
  const [pairing, setPairing] = useState<PairingType>('independent');

  const [groupsK, setGroupsK] = useState<number>(3);
  const [alphaVal, setAlphaVal] = useState<number>(0.05);

  const recommendation = resolveRecommendedTest(goal, scale, pairing);

  const pairwiseTests = (groupsK * (groupsK - 1)) / 2;
  const fwerPercent = ((1 - Math.pow(1 - alphaVal, pairwiseTests)) * 100).toFixed(1);

  return (
    <div className="space-y-6 pb-20">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white">
          Test Selector &amp; Quick Cheatsheet
        </h1>
        <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
          Interactive decision tools, FWER calculator, Python SciPy references, and conclusion templates.
        </p>
      </div>

      {/* Top Interactive Tools Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Interactive Test Selector */}
        <section className="rounded-2xl border border-neutral-200 bg-white p-6 lg:col-span-7 dark:border-neutral-800 dark:bg-[#141414]">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-neutral-900 dark:text-white">
              Interactive Statistical Test Selector
            </h2>
            <span className="rounded-full border border-neutral-200 px-2.5 py-0.5 font-mono text-[11px] text-neutral-500 dark:border-neutral-800">
              Decision Tool
            </span>
          </div>

          <div className="mt-4 space-y-4">
            {/* Step 1 */}
            <div>
              <div className="font-mono text-[11px] font-medium text-neutral-500">
                1. What is your research goal?
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {(
                  [
                    ['compare_one', '1 Sample vs. Known μ0'],
                    ['compare_two', 'Compare 2 Groups'],
                    ['compare_many', 'Compare 3+ Groups'],
                    ['relationship', 'Measure Correlation'],
                    ['predict', 'Predict Y from X(s)'],
                  ] as [GoalType, string][]
                ).map(([val, label]) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setGoal(val)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition cursor-pointer ${
                      goal === val
                        ? 'bg-[#111111] text-white dark:bg-white dark:text-[#111111]'
                        : 'border border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50 dark:border-neutral-800 dark:bg-[#111111] dark:text-neutral-300 dark:hover:bg-neutral-800'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2 */}
            {goal !== 'predict' && (
              <div>
                <div className="font-mono text-[11px] font-medium text-neutral-500">
                  2. Data scale &amp; normality (Shapiro-Wilk)
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setScale('normal_continuous')}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition cursor-pointer ${
                      scale === 'normal_continuous'
                        ? 'bg-[#111111] text-white dark:bg-white dark:text-[#111111]'
                        : 'border border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50 dark:border-neutral-800 dark:bg-[#111111] dark:text-neutral-300 dark:hover:bg-neutral-800'
                    }`}
                  >
                    Continuous &amp; Normal (p ≥ 0.05 or n ≥ 30)
                  </button>
                  <button
                    type="button"
                    onClick={() => setScale('nonnormal_or_ordinal')}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition cursor-pointer ${
                      scale === 'nonnormal_or_ordinal'
                        ? 'bg-[#111111] text-white dark:bg-white dark:text-[#111111]'
                        : 'border border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50 dark:border-neutral-800 dark:bg-[#111111] dark:text-neutral-300 dark:hover:bg-neutral-800'
                    }`}
                  >
                    Ordinal (Likert) / Non-Normal / Outliers / n &lt; 15
                  </button>
                </div>
              </div>
            )}

            {/* Step 3 */}
            {goal === 'compare_two' && (
              <div>
                <div className="font-mono text-[11px] font-medium text-neutral-500">
                  3. Are the two groups independent or paired?
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setPairing('independent')}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition cursor-pointer ${
                      pairing === 'independent'
                        ? 'bg-[#111111] text-white dark:bg-white dark:text-[#111111]'
                        : 'border border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50 dark:border-neutral-800 dark:bg-[#111111] dark:text-neutral-300 dark:hover:bg-neutral-800'
                    }`}
                  >
                    Independent (2 separate groups)
                  </button>
                  <button
                    type="button"
                    onClick={() => setPairing('paired')}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition cursor-pointer ${
                      pairing === 'paired'
                        ? 'bg-[#111111] text-white dark:bg-white dark:text-[#111111]'
                        : 'border border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50 dark:border-neutral-800 dark:bg-[#111111] dark:text-neutral-300 dark:hover:bg-neutral-800'
                    }`}
                  >
                    Paired (same subjects before/after)
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Output Recommendation */}
          <div className="mt-6 rounded-xl border border-neutral-200 bg-neutral-50/90 p-4 dark:border-neutral-800 dark:bg-neutral-900/50">
            <div className="font-mono text-[10px] uppercase tracking-wider text-neutral-400">
              Recommended Test
            </div>
            <div className="mt-1 text-base font-semibold text-neutral-900 dark:text-white">
              {recommendation.parametricName}
            </div>
            <div className="mt-1 text-xs text-neutral-600 dark:text-neutral-400">
              <span className="font-medium text-neutral-800 dark:text-neutral-200">Counterpart: </span>
              {recommendation.nonParametricName}
            </div>
            <div className="mt-3 rounded-lg border border-neutral-200 bg-white px-3 py-2 font-mono text-xs text-neutral-800 dark:border-neutral-800 dark:bg-[#111111] dark:text-emerald-300">
              {recommendation.scipyParametric}
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
              {recommendation.whenToUse} {recommendation.assumptionNotes}
            </p>
          </div>
        </section>

        {/* FWER Multiple Comparison Calculator */}
        <section className="rounded-2xl border border-neutral-200 bg-white p-6 lg:col-span-5 dark:border-neutral-800 dark:bg-[#141414]">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-neutral-900 dark:text-white">
              FWER Inflation Calculator
            </h2>
            <span className="rounded-full border border-neutral-200 px-2.5 py-0.5 font-mono text-[11px] text-neutral-500 dark:border-neutral-800">
              ANOVA Logic
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-neutral-500 dark:text-neutral-400">
            See why running separate pairwise t-tests instead of One-Way ANOVA inflates false positives.
          </p>

          <div className="mt-5 space-y-4">
            <div>
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-neutral-700 dark:text-neutral-300">
                  Number of groups (k)
                </span>
                <span className="font-mono font-semibold text-neutral-900 dark:text-white">
                  k = {groupsK}
                </span>
              </div>
              <input
                type="range"
                min={2}
                max={8}
                value={groupsK}
                onChange={(e) => setGroupsK(Number(e.target.value))}
                className="mt-2 w-full accent-neutral-900 dark:accent-white cursor-pointer"
              />
            </div>

            <div>
              <div className="text-xs font-medium text-neutral-700 dark:text-neutral-300">
                Per-test α
              </div>
              <div className="mt-2 flex gap-2">
                {[0.01, 0.05, 0.1].map((a) => (
                  <button
                    key={a}
                    type="button"
                    onClick={() => setAlphaVal(a)}
                    className={`rounded-full px-3 py-1 font-mono text-xs transition cursor-pointer ${
                      alphaVal === a
                        ? 'bg-[#111111] text-white dark:bg-white dark:text-[#111111]'
                        : 'border border-neutral-200 bg-white text-neutral-700 dark:border-neutral-800 dark:bg-[#111111] dark:text-neutral-300'
                    }`}
                  >
                    α = {a.toFixed(2)}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-3.5 dark:border-neutral-800 dark:bg-neutral-900/50">
                <div className="font-mono text-[10px] uppercase text-neutral-400">
                  Pairwise t-tests (m)
                </div>
                <div className="mt-1 font-mono text-2xl font-semibold text-neutral-900 dark:text-white">
                  {pairwiseTests}
                </div>
              </div>
              <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-3.5 dark:border-rose-900/60 dark:bg-rose-950/30">
                <div className="font-mono text-[10px] uppercase text-rose-600 dark:text-rose-400">
                  False Positive Risk
                </div>
                <div className="mt-1 font-mono text-2xl font-semibold text-rose-700 dark:text-rose-300">
                  {fwerPercent}%
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-neutral-200 bg-neutral-50/80 px-3.5 py-2.5 font-mono text-[11px] text-neutral-600 dark:border-neutral-800 dark:bg-neutral-900/40 dark:text-neutral-400">
              1 − (1 − {alphaVal})^{pairwiseTests} = {fwerPercent}% vs. ANOVA {(alphaVal * 100).toFixed(0)}%
            </div>
          </div>
        </section>
      </div>

      {/* Reference Tables Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-[#141414]">
          <h3 className="mb-3 text-base font-semibold text-neutral-900 dark:text-white">
            Parametric vs. Non-Parametric Counterparts
          </h3>
          <DataTableCard
            table={{
              headers: ['Parametric Test', 'Non-Parametric Alternative', 'SciPy Call'],
              rows: [
                ['One-sample t-test', 'Wilcoxon signed-rank', 'stats.wilcoxon(x - m0)'],
                ['Paired t-test', 'Wilcoxon signed-rank', 'stats.wilcoxon(before, after)'],
                ['Independent t-test', 'Mann-Whitney U', 'stats.mannwhitneyu(g1, g2)'],
                ['One-way ANOVA', 'Kruskal-Wallis H', 'stats.kruskal(g1, g2, g3)'],
                ['Pearson r', 'Spearman r_s', 'stats.spearmanr(x, y)'],
              ],
            }}
          />
        </div>

        <div className="rounded-2xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-[#141414]">
          <h3 className="mb-3 text-base font-semibold text-neutral-900 dark:text-white">
            Correlation Strength Rubric (|r| or |r_s|)
          </h3>
          <DataTableCard
            table={{
              headers: ['Value Range', 'Level of Correlation', 'Direction Note'],
              rows: [
                ['0.00 – 0.19', 'Very weak', '+ positive / − negative'],
                ['0.20 – 0.39', 'Weak', '+ positive / − negative'],
                ['0.40 – 0.59', 'Moderate', '+ positive / − negative'],
                ['0.60 – 0.79', 'Strong', '+ positive / − negative'],
                ['0.80 – 1.00', 'Very Strong', '+ positive / − negative'],
              ],
            }}
          />
        </div>
      </div>

      {/* Conclusion Templates */}
      <section className="rounded-2xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-[#141414]">
        <h3 className="text-base font-semibold text-neutral-900 dark:text-white">
          Professor-Style Written Conclusion Templates
        </h3>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          {CONCLUSION_TEMPLATES.map((item, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-neutral-200 bg-neutral-50/70 p-4 dark:border-neutral-800 dark:bg-neutral-900/40"
            >
              <div className="font-mono text-xs font-semibold text-neutral-900 dark:text-white">
                {item.label}
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
                {item.template}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
