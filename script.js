const owner = 'nopeyalharith';
const projects = [
  {name:'CNN3D — Interactive Neural Network Visualizer',repo:'CNN3D--Interactive-3D-Convolutional-Neural-Network-Visualizer',category:['deep-learning'],tag:'INTERACTIVE / DEEP LEARNING',description:'An in-browser 3D CNN visualizer: draw digits, inspect activations, and explore how a small neural network learns.',tools:['JavaScript','three.js','CNN'],symbol:'3D'},
  {name:'Cat vs Dog — CNN, MobileNetV2 & K-Means',repo:'Cat-vs-Dog-Image-Classification--Supervised-CNN-MobileNetV2-vs-Unsupervised-K-Means-',category:['deep-learning','machine-learning'],tag:'COMPUTER VISION / MODEL COMPARISON',description:'Compares custom CNNs, transfer learning and unsupervised clustering for image classification; a collaborative UTM project.',tools:['TensorFlow','MobileNetV2','PCA'],symbol:'CV'},
  {name:'Heart Disease Prediction',repo:'Heart-Disease-Prediction-Using-Machine-Learning',category:['machine-learning'],tag:'PREDICTIVE ANALYTICS / HEALTHCARE',description:'A supervised learning study comparing Logistic Regression, Random Forest and SVM for heart disease classification.',tools:['Python','scikit-learn','Pandas'],symbol:'ML'},
  {name:'Diabetes Prediction with ANN',repo:'Diabetes-Prediction-Using-Machine-Learning',category:['machine-learning','deep-learning'],tag:'NEURAL NETWORKS / HEALTHCARE',description:'A binary classification workflow with preprocessing, class weighting and an artificial neural network built in Keras.',tools:['TensorFlow','Keras','Python'],symbol:'NN'},
  {name:'Delivery Optimization — GA vs Binary PSO',repo:'Delivery-Parcel-Optimization--Genetic-Algorithm-vs-Binary-PSO',category:['optimization'],tag:'COMPUTATIONAL INTELLIGENCE / OPTIMIZATION',description:'Compares Genetic Algorithms and Binary Particle Swarm Optimization on a constrained parcel selection problem.',tools:['Python','Genetic Algorithm','PSO'],symbol:'GA'},
  {name:'Medical Insurance Cost Regression',repo:'Multiple-Linear-Regression-Analysis-of-Medical-Insurance-Costs-Using-Python',category:['machine-learning'],tag:'REGRESSION / DATA SCIENCE',description:'Uses multiple linear regression, exploratory analysis and statistical diagnostics to study insurance charges.',tools:['Python','Statsmodels','Pandas'],symbol:'R²'},
  {name:'Hands-on Introduction to Deep Learning',repo:'Hands-on-Introduction-to-Deep-Learning',category:['deep-learning'],tag:'LEARNING / DEEP LEARNING',description:'A repository documenting hands-on work and experiments while exploring deep learning foundations.',tools:['Deep Learning','Experiments'],symbol:'DL'}
];
const grid = document.getElementById('project-grid');
function renderProjects(filter='all') {
  const visible = projects.filter(p => filter === 'all' || p.category.includes(filter));
  grid.innerHTML = visible.map((p,i) => `<article class="project-card" style="cursor:pointer" onclick="if(!event.target.closest('a')) location.href='project-${projects.indexOf(p)+1}.html'"><div class="project-art" aria-hidden="true"><span class="art-symbol">${p.symbol}</span></div><div class="project-card-content"><div class="project-meta">${String(i+1).padStart(2,'0')} / ${p.tag}</div><h3><a href="project-${projects.indexOf(p)+1}.html" style="color:inherit;text-decoration:none">${p.name}</a></h3><p>${p.description}</p><div class="project-tags">${p.tools.map(t=>`<span>${t}</span>`).join('')}</div><a class="project-link" href="project-${projects.indexOf(p)+1}.html">View project details <span aria-hidden="true">→</span></a><a class="project-link" href="https://github.com/${owner}/${encodeURIComponent(p.repo)}" target="_blank" rel="noopener noreferrer" aria-label="View ${p.name} on GitHub">View repository <span aria-hidden="true">↗</span></a></div></article>`).join('');
}
renderProjects();
document.querySelectorAll('.filter').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('.filter').forEach(b => {b.classList.remove('active');b.setAttribute('aria-pressed','false');});
  button.classList.add('active');button.setAttribute('aria-pressed','true');renderProjects(button.dataset.filter);
}));
document.getElementById('year').textContent = new Date().getFullYear();
