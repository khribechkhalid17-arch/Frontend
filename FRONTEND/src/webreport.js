
const webReport = (onPerfEntry) => {
  // On vérifie que le callback fourni est bien une fonction avant de continuer
  if (!onPerfEntry || !(onPerfEntry instanceof Function)) {
    return;
  }

  import('web-vitals')
    .then(({ getCLS, getFID, getFCP, getLCP, getTTFB }) => {
      // Cumulative Layout Shift
      getCLS(onPerfEntry);
      // First Input Delay
      getFID(onPerfEntry);
      // First Contentful Paint
      getFCP(onPerfEntry);
      // Largest Contentful Paint
      getLCP(onPerfEntry);
      // Time to First Byte
      getTTFB(onPerfEntry);
    })
    .catch((error) => {
      // Évite de faire planter l'application si le module ne peut pas être chargé
      // (ex : hors-ligne, bloqueur de script, etc.)
      console.error('webreport: impossible de charger le module web-vitals', error);
    });
};

export default webReport;
