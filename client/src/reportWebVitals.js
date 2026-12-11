const reportWebVitals = (onPerfEntry) => {
  if (onPerfEntry && onPerfEntry instanceof Function && typeof performance !== 'undefined') {
    onPerfEntry({ name: 'navigation-ready', value: performance.now() });
  }
};

export default reportWebVitals;
