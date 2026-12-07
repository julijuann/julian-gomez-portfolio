// Apply the saved theme before first paint. Dark is the default.
try {
  const saved = localStorage.getItem('julian-theme');
  if (saved === 'light' || saved === 'dark') document.documentElement.dataset.theme = saved;
} catch (_) { /* Storage is optional. */ }
