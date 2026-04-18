'use client';
import { useState } from 'react';
import styles from './Calculator.module.css';

const DEPARTMENTS = ['Lithography', 'Etch', 'CMP', 'Diffusion', 'Metrology'];
const MACHINES = {
  Lithography: ['ASML NXE:3600D', 'Canon FPA-8000', 'Nikon NSR-S636E'],
  Etch:        ['Lam Research Flex', 'Applied Materials Centura', 'Tokyo Electron Tactras'],
  CMP:         ['Applied Materials Mirra', 'Ebara FREX300', 'Entegris CMP Tool'],
  Diffusion:   ['Kokusai HiKet', 'TEL Alpha-8SE', 'Thermco Systems'],
  Metrology:   ['KLA Surfscan SP5', 'Nova Integrated Metrology', 'Onto Innovation Atlas'],
};

const DEFAULT = {
  dept: 'Lithography', machine: 'ASML NXE:3600D', process: 'Exposure', fab: '',
  yield: 92, defectRate: 3.2, throughput: 180, scrapRate: 2.1, downtime: 4.5,
  costPerWafer: 4200, volume: 8000, excursionCost: 120000,
};

function StepDot({ n, current }) {
  const cls = n < current ? styles.dotDone : n === current ? styles.dotActive : styles.dotPending;
  return <div className={`${styles.dot} ${cls}`}>{n}</div>;
}

export default function Calculator() {
  const [step, setStep]     = useState(1);
  const [inputs, setInputs] = useState(DEFAULT);
  const [result, setResult] = useState(null);
  const set = (k, v) => setInputs(p => ({ ...p, [k]: v }));

  const calculate = () => {
    const yieldImp   = ((100 - inputs.yield) * 0.35).toFixed(1);
    const scrapRed   = (inputs.scrapRate * 0.42).toFixed(1);
    const dtRed      = (inputs.downtime * 0.28).toFixed(1);
    const monthly    = Math.round((inputs.volume / 12) * inputs.costPerWafer * (yieldImp / 100) * 0.6 + inputs.excursionCost * 0.3);
    setResult({ yieldImp, scrapRed, dtRed, monthly, annual: monthly * 12 });
    setStep(3);
  };

  const fi = (label, key, step = 1, placeholder = '') => (
    <div key={key}>
      <label className="field-label">{label}</label>
      <input type="number" value={inputs[key]} step={step} placeholder={placeholder}
        onChange={e => set(key, parseFloat(e.target.value) || 0)} />
    </div>
  );

  return (
    <div className="page-wrapper">
      <h1>ROI Calculator</h1>
      <p className="subtitle">Estimate your savings based on actual process parameters.</p>

      {/* Step indicators */}
      <div className={styles.steps}>
        {['Context', 'Operations & Cost', 'Results'].map((label, i) => (
          <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <StepDot n={i + 1} current={step} />
            <span className={`${styles.stepLabel} ${step === i + 1 ? styles.stepLabelActive : ''}`}>{label}</span>
            {i < 2 && <div className={styles.stepLine} />}
          </div>
        ))}
      </div>

      {/* Step 1 */}
      {step === 1 && (
        <div className={styles.calcCard}>
          <div className="two-col-equal">
            <div>
              <label className="field-label">Department</label>
              <select value={inputs.dept} onChange={e => { set('dept', e.target.value); set('machine', MACHINES[e.target.value][0]); }}>
                {DEPARTMENTS.map(d => <option key={d}>{d}</option>)}
              </select>
            </div>
            <div>
              <label className="field-label">Machine / Tool</label>
              <select value={inputs.machine} onChange={e => set('machine', e.target.value)}>
                {(MACHINES[inputs.dept] || []).map(m => <option key={m}>{m}</option>)}
              </select>
            </div>
            <div>
              <label className="field-label">Process Step</label>
              <input value={inputs.process} onChange={e => set('process', e.target.value)} placeholder="e.g. Exposure, Etch, Polish" />
            </div>
            <div>
              <label className="field-label">Fab / Site</label>
              <input value={inputs.fab} onChange={e => set('fab', e.target.value)} placeholder="e.g. Fab A — Singapore" />
            </div>
          </div>
          <div className="btn-row" style={{ marginTop: '1.25rem' }}>
            <button className="btn-primary" onClick={() => setStep(2)}>Next: Operations →</button>
          </div>
        </div>
      )}

      {/* Step 2 */}
      {step === 2 && (
        <div className={styles.calcCard}>
          <p className={styles.sectionLabel}>Operational Parameters</p>
          <div className="three-col">
            {fi('Current Yield (%)', 'yield', 0.1)}
            {fi('Defect Rate (%)', 'defectRate', 0.1)}
            {fi('Throughput (w/day)', 'throughput', 1)}
            {fi('Scrap Rate (%)', 'scrapRate', 0.1)}
            {fi('Downtime (hrs/wk)', 'downtime', 0.5)}
          </div>
          <p className={styles.sectionLabel}>Business Inputs</p>
          <div className="three-col">
            {fi('Cost per Wafer ($)', 'costPerWafer', 100)}
            {fi('Monthly Volume', 'volume', 100)}
            {fi('Cost of Excursion ($)', 'excursionCost', 1000)}
          </div>
          <div className="btn-row" style={{ marginTop: '0.5rem' }}>
            <button className="btn-secondary" onClick={() => setStep(1)}>← Back</button>
            <button className="btn-primary" onClick={calculate}>Calculate Savings →</button>
          </div>
        </div>
      )}

      {/* Step 3 — Results */}
      {step === 3 && result && (
        <div>
          <div className={styles.resultGrid}>
            <div className={styles.resultCard}>
              <p className={styles.resultLabel}>Monthly Savings</p>
              <p className={styles.resultValue}>${result.monthly.toLocaleString()}</p>
              <p className={styles.resultSub}>estimated</p>
            </div>
            <div className={`${styles.resultCard} ${styles.resultHighlight}`}>
              <p className={styles.resultLabel}>Annual Savings</p>
              <p className={styles.resultValue}>${result.annual.toLocaleString()}</p>
              <p className={styles.resultSub}>estimated</p>
            </div>
            <div className={styles.resultCard}>
              <p className={styles.resultLabel}>Yield Improvement</p>
              <p className={styles.resultValue}>+{result.yieldImp}%</p>
              <p className={styles.resultSub}>projected</p>
            </div>
            <div className={styles.resultCard}>
              <p className={styles.resultLabel}>Downtime Reduction</p>
              <p className={styles.resultValue}>{result.dtRed} hrs</p>
              <p className={styles.resultSub}>per week</p>
            </div>
          </div>

          <div className={styles.summaryCard}>
            <p className={styles.summaryTitle}>Summary for {inputs.machine}</p>
            <p className={styles.summaryItem}>• Scrap reduction of <strong>{result.scrapRed}%</strong> projected based on current {inputs.scrapRate}% scrap rate</p>
            <p className={styles.summaryItem}>• Faster defect detection reduces manual inspection overhead</p>
            <p className={styles.summaryItem}>• Estimated ROI payback period: <strong>3–5 months</strong></p>
          </div>

          <div className="btn-row">
            <button className="btn-primary">Request Consultation →</button>
            <button className="btn-secondary" onClick={() => { setStep(1); setResult(null); setInputs(DEFAULT); }}>Recalculate</button>
            <button className="btn-secondary">Export PDF</button>
          </div>
        </div>
      )}
    </div>
  );
}
