import React, { useState } from 'react';
import axios from 'axios';

const SortVisualizer = () => {
  const [array, setArray] = useState([]);
  const [steps, setSteps] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [isSorting, setIsSorting] = useState(false);
  const [algorithm, setAlgorithm] = useState('bubble');
  const [speedMultiplier, setSpeedMultiplier] = useState(1);
  const [arraySize, setArraySize] = useState(20);
  const [highlightedIndices, setHighlightedIndices] = useState([]);
  const [sortedIndices, setSortedIndices] = useState([]);
  const [compareIndices, setCompareIndices] = useState([]);

  const speedMap = {
    1: 500,
    2: 300,
    3: 150,
    4: 75,
    5: 30
  };

  const algorithmInfo = {
    bubble: { name: 'Bubble Sort', time: 'O(n²)', space: 'O(1)' },
    selection: { name: 'Selection Sort', time: 'O(n²)', space: 'O(1)' },
    insertion: { name: 'Insertion Sort', time: 'O(n²)', space: 'O(1)' },
    merge: { name: 'Merge Sort', time: 'O(n log n)', space: 'O(n)' },
    quick: { name: 'Quick Sort', time: 'O(n log n)', space: 'O(log n)' }
  };

  const generateArray = () => {
    const arr = Array.from({ length: arraySize }, () => Math.floor(Math.random() * 100) + 1);
    setArray(arr);
    setSteps([]);
    setCurrentStep(0);
    setHighlightedIndices([]);
    setSortedIndices([]);
    setCompareIndices([]);
  };

  const startSort = async () => {
    try {
      const res = await axios.post(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/sort`, {
        array,
        algorithm,
      });
      setSteps(res.data.steps);
      setIsSorting(true);
      visualize(res.data.steps);
    } catch (error) {
      console.error('Error sorting:', error);
      alert('Failed to sort. Make sure the backend is running.');
    }
  };

  const highlightBars = (current, previous) => {
    const changed = current.reduce((acc, val, idx) => {
      if (val !== previous[idx]) acc.push(idx);
      return acc;
    }, []);
    setHighlightedIndices(changed);

    setTimeout(() => setHighlightedIndices([]), speedMap[speedMultiplier] - 10);
  };

  const visualize = (steps) => {
    let i = 0;
    const interval = setInterval(() => {
      const current = steps[i];
      const prev = i > 0 ? steps[i - 1] : current;

      setArray(current);
      setCurrentStep(i);
      highlightBars(current, prev);

      i++;
      if (i >= steps.length) {
        clearInterval(interval);
        setIsSorting(false);
        setSortedIndices(Array.from({ length: current.length }, (_, idx) => idx));
      }
    }, speedMap[speedMultiplier]);
  };

  const getBarColor = (index) => {
    if (sortedIndices.includes(index)) return '#10b981'; // Green for sorted
    if (highlightedIndices.includes(index)) return '#f97316'; // Orange for comparing
    return '#3b82f6'; // Blue default
  };

  React.useEffect(() => {
    generateArray();
  }, []);

  return (
    <div style={styles.visualizerContainer}>
      {/* Algorithm Info Card */}
      <div style={styles.infoCard}>
        <div style={styles.infoRow}>
          <span style={styles.infoLabel}>Algorithm:</span>
          <span style={styles.infoValue}>{algorithmInfo[algorithm].name}</span>
        </div>
        <div style={styles.infoRow}>
          <span style={styles.infoLabel}>Time Complexity:</span>
          <span style={styles.infoValue}>{algorithmInfo[algorithm].time}</span>
        </div>
        <div style={styles.infoRow}>
          <span style={styles.infoLabel}>Space Complexity:</span>
          <span style={styles.infoValue}>{algorithmInfo[algorithm].space}</span>
        </div>
      </div>

      {/* Controls */}
      <div style={styles.controls}>
        <div style={styles.controlGroup}>
          <label style={styles.label}>Algorithm</label>
          <select
            value={algorithm}
            onChange={(e) => setAlgorithm(e.target.value)}
            disabled={isSorting}
            style={styles.select}
          >
            <option value="bubble">Bubble Sort</option>
            <option value="selection">Selection Sort</option>
            <option value="insertion">Insertion Sort</option>
            <option value="merge">Merge Sort</option>
            <option value="quick">Quick Sort</option>
          </select>
        </div>

        <div style={styles.controlGroup}>
          <label style={styles.label}>Speed: {speedMultiplier}x</label>
          <input
            type="range"
            min="1"
            max="5"
            value={speedMultiplier}
            onChange={(e) => setSpeedMultiplier(Number(e.target.value))}
            disabled={isSorting}
            style={styles.slider}
          />
        </div>

        <div style={styles.controlGroup}>
          <label style={styles.label}>Array Size: {arraySize}</label>
          <input
            type="range"
            min="10"
            max="100"
            step="5"
            value={arraySize}
            onChange={(e) => setArraySize(Number(e.target.value))}
            disabled={isSorting}
            style={styles.slider}
          />
        </div>
      </div>

      {/* Action Buttons */}
      <div style={styles.buttonContainer}>
        <button 
          onClick={generateArray} 
          style={{...styles.button, ...styles.buttonSecondary}} 
          disabled={isSorting}
        >
          🔄 Generate New Array
        </button>
        <button 
          onClick={startSort} 
          style={{...styles.button, ...styles.buttonPrimary}} 
          disabled={isSorting || array.length === 0}
        >
          {isSorting ? '⏳ Sorting...' : '▶️ Start Sort'}
        </button>
      </div>

      {/* Visualization Area */}
      <div style={styles.barContainer}>
        {array.map((value, index) => (
          <div
            key={index}
            style={{
              ...styles.bar,
              height: `${value * 2.8}px`,
              width: `${Math.max(600 / array.length - 2, 4)}px`,
              backgroundColor: getBarColor(index),
            }}
          >
            {array.length <= 30 && (
              <span style={styles.barValue}>{value}</span>
            )}
          </div>
        ))}
      </div>

      {/* Progress Bar */}
      {steps.length > 0 && (
        <div style={styles.progressContainer}>
          <div style={styles.progressBar}>
            <div 
              style={{
                ...styles.progressFill,
                width: `${((currentStep + 1) / steps.length) * 100}%`
              }}
            />
          </div>
          <p style={styles.stepText}>
            Step {currentStep + 1} of {steps.length}
          </p>
        </div>
      )}

      {/* Legend */}
      <div style={styles.legend}>
        <div style={styles.legendItem}>
          <div style={{...styles.legendColor, backgroundColor: '#3b82f6'}} />
          <span>Unsorted</span>
        </div>
        <div style={styles.legendItem}>
          <div style={{...styles.legendColor, backgroundColor: '#f97316'}} />
          <span>Comparing</span>
        </div>
        <div style={styles.legendItem}>
          <div style={{...styles.legendColor, backgroundColor: '#10b981'}} />
          <span>Sorted</span>
        </div>
      </div>
    </div>
  );
};

const styles = {
  visualizerContainer: {
    backgroundColor: '#ffffff',
    padding: '30px',
    borderRadius: '16px',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
    margin: '0 auto',
    maxWidth: '1000px',
  },
  infoCard: {
    backgroundColor: '#f8fafc',
    padding: '20px',
    borderRadius: '12px',
    marginBottom: '25px',
    border: '2px solid #e2e8f0',
  },
  infoRow: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '10px',
  },
  infoLabel: {
    fontWeight: '600',
    color: '#475569',
  },
  infoValue: {
    fontWeight: '700',
    color: '#1e293b',
    fontFamily: 'monospace',
  },
  controls: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '20px',
    marginBottom: '25px',
  },
  controlGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  label: {
    fontWeight: '600',
    color: '#1e293b',
    fontSize: '0.9rem',
  },
  select: {
    padding: '10px',
    borderRadius: '8px',
    border: '2px solid #e2e8f0',
    fontSize: '1rem',
    backgroundColor: 'white',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  },
  slider: {
    width: '100%',
    height: '6px',
    borderRadius: '3px',
    outline: 'none',
    cursor: 'pointer',
  },
  buttonContainer: {
    display: 'flex',
    gap: '15px',
    justifyContent: 'center',
    marginBottom: '30px',
    flexWrap: 'wrap',
  },
  button: {
    padding: '12px 30px',
    fontSize: '1rem',
    fontWeight: '600',
    borderRadius: '10px',
    border: 'none',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
  },
  buttonPrimary: {
    backgroundColor: '#2563eb',
    color: 'white',
  },
  buttonSecondary: {
    backgroundColor: '#64748b',
    color: 'white',
  },
  barContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'flex-end',
    height: '320px',
    marginTop: '30px',
    gap: '2px',
    padding: '20px',
    backgroundColor: '#f8fafc',
    borderRadius: '12px',
    overflowX: 'auto',
  },
  bar: {
    borderRadius: '4px 4px 0 0',
    transition: 'all 0.3s ease',
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'center',
    position: 'relative',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  },
  barValue: {
    fontSize: '10px',
    fontWeight: 'bold',
    color: 'white',
    marginTop: '4px',
  },
  progressContainer: {
    marginTop: '25px',
  },
  progressBar: {
    width: '100%',
    height: '8px',
    backgroundColor: '#e2e8f0',
    borderRadius: '4px',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#2563eb',
    transition: 'width 0.3s ease',
  },
  stepText: {
    textAlign: 'center',
    marginTop: '10px',
    fontSize: '1rem',
    fontWeight: '600',
    color: '#475569',
  },
  legend: {
    display: 'flex',
    justifyContent: 'center',
    gap: '30px',
    marginTop: '25px',
    flexWrap: 'wrap',
  },
  legendItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '0.9rem',
    color: '#475569',
  },
  legendColor: {
    width: '20px',
    height: '20px',
    borderRadius: '4px',
  },
};

export default SortVisualizer;
