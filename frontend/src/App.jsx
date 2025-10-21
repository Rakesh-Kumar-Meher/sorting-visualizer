import React from 'react';
import SortVisualizer from './components/SortVisualizer';

function App() {
  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <div style={styles.headerContent}>
          <h1 style={styles.title}>
            <span style={styles.icon}>📊</span>
            Sorting Algorithm Visualizer
          </h1>
          <p style={styles.subtitle}>
            Interactive visualization of classic sorting algorithms
          </p>
        </div>
      </header>
      <main style={styles.main}>
        <SortVisualizer />
      </main>
      <footer style={styles.footer}>
        <p>Built with React & Node.js | © 2025</p>
      </footer>
    </div>
  );
}

const styles = {
  container: {
    fontFamily: "'Inter', 'Segoe UI', sans-serif",
    backgroundColor: '#f1f5f9',
    minHeight: '100vh',
    padding: '20px',
  },
  header: {
    textAlign: 'center',
    padding: '40px 20px',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    borderRadius: '16px',
    color: 'white',
    marginBottom: '30px',
    boxShadow: '0 10px 40px rgba(102, 126, 234, 0.4)',
  },
  headerContent: {
    maxWidth: '800px',
    margin: '0 auto',
  },
  title: {
    margin: '0',
    fontSize: '2.5rem',
    fontWeight: '700',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '15px',
  },
  icon: {
    fontSize: '2.5rem',
  },
  subtitle: {
    marginTop: '15px',
    fontSize: '1.2rem',
    fontWeight: '300',
    opacity: '0.95',
  },
  main: {
    maxWidth: '1100px',
    margin: '0 auto',
  },
  footer: {
    textAlign: 'center',
    marginTop: '50px',
    padding: '20px',
    color: '#64748b',
    fontSize: '0.9rem',
  },
};

export default App;
