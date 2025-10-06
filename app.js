console.log('Tu Peguita cargada correctamente');

if ('serviceWorker' in navigator) {
  window.addEventListener('load', async () => {
    try {
      await navigator.serviceWorker.register('/service-worker.js');
      console.log('✅ Service Worker registrado');
    } catch (err) {
      console.error('❌ Error al registrar Service Worker:', err);
    }
  });
}