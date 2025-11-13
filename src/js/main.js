// ======== REFERENCIAS ========
const caja = document.getElementById('caja');
const sobres = [
  document.getElementById('sobre1'),
  document.getElementById('sobre2'),
  document.getElementById('sobre3'),
  document.getElementById('sobre4'),
  document.getElementById('sobre5')
];

// Posiciones relativas alrededor de la caja
const posiciones = [
  { x: -150, y: -50 },
  { x: 150,  y: -50 },
  { x: -100, y: 100 },
  { x: 100,  y: 100 },
  { x: 0,    y: -120 }
];

let sobresCreados = false;
let listenersAttached = false;

// ======== ANIMACIONES DE SOBRES ========
function colocarSobresEnCentro() {
  const cajaRect = caja.getBoundingClientRect();
  const mitadW = 60; // coincide con width: 120px
  const mitadH = 60;

  sobres.forEach((sobre) => {
    if (!sobre) return;
    const startLeft = cajaRect.left + cajaRect.width / 2 - mitadW;
    const startTop  = cajaRect.top  + cajaRect.height / 2 - mitadH;
    Object.assign(sobre.style, {
      position: 'absolute',
      left: `${startLeft}px`,
      top: `${startTop}px`
    });
  });
}

function abrirSobres() {
  colocarSobresEnCentro();
  sobres.forEach((sobre, i) => {
    if (!sobre) return;
    const offset = posiciones[i] || { x: 0, y: -120 };
    Object.assign(sobre.style, {
      display: 'block',
      pointerEvents: 'auto',
      zIndex: 100,
      opacity: '1',
      transition: 'transform 0.6s cubic-bezier(.2,.8,.2,1), opacity 0.4s',
      transform: 'translate(0,0)'
    });

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        sobre.style.transform = `translate(${offset.x}px, ${offset.y}px)`;
      });
    });
  });
  sobresCreados = true;
}

function cerrarSobres() {
  sobres.forEach((sobre) => {
    if (!sobre) return;
    Object.assign(sobre.style, {
      transform: 'translate(0,0)',
      opacity: '0',
      pointerEvents: 'none'
    });
  });

  setTimeout(() => {
    sobres.forEach((sobre) => {
      if (!sobre) return;
      sobre.style.display = 'none';
      sobre.style.zIndex = '';
    });
    sobresCreados = false;
  }, 650);
}

// ======== HOJAS FLOTANTES ========
const hojasContenido = [
  `<h2>📦 Projects</h2>
   <p>
     Este semestre en <strong>Computación Gráfica</strong> realizamos y aprendimos muchas cosas nuevas:
     desde crear un <em>modelo en 3D</em>, animarlo, montar una <em>escena completa</em> y hasta desarrollar un <em>pequeño juego</em>.
   </p>
   <p>
     Yo, como estudiante, realicé mis propios trabajos aplicando todo lo aprendido.
   </p>
   <p style="margin-top: 1rem;">
      para ver mis proyectos, visita mi página completa:
   </p>
   <a href="https://majoguvi1225-rgb.github.io/Computacion-Grafica/" target="_blank" class="cv-link">🌐 Ver mis proyectos completos</a>`,

 
   `<h2>⚙️ Skills</h2>
 <p>
   En este curso aprendimos a utilizar distintos programas y herramientas muy útiles en el mundo de la 
   <strong>computación gráfica</strong>.
 </p>
 <p>
   Entre ellos están:
 </p>

 <ul class="lista-skills">
   <li><strong>🧊 MagicaVoxel:</strong> para crear y diseñar modelos en 3D con estilo voxel.</li>
   <li><strong>🕺 Mixamo:</strong> donde aprendimos a animar nuestros propios modelos 3D.</li>
   <li><strong>🌐 Three.js:</strong> una librería de JavaScript con la que pudimos crear escenas interactivas, 
       agregar luces, texturas y hasta cubos con imágenes.</li>
   <li><strong>💻 HTML, CSS y JavaScript:</strong> los lenguajes base que nos permitieron integrar los modelos 3D 
       y crear experiencias interactivas en la web.</li>
 </ul>`,


  `<h2>👤 Profile</h2>
<p>
  Soy <strong>María José Gutiérrez</strong> ✨.  
  Estudio <em>Ingeniería en Sistemas</em> y <em>Multimedia</em>, porque siento que son dos carreras que son muy completas
  y se complementan muy bien. 🌟<br>
  Me gusta mucho aprender cosas nuevas, especialmente en el ambito de la 
  programacion, animaciones 3D y muchas cosas mas. 💡<br>


  Aún no tengo mi hoja de vida creada.  
  Por ahora, este portafolio muestra todo lo que he aprendido 
  y lo que me gustaria seguir aprendiendo 💖.
</p>
`,


   `<h2>🎓 Educación</h2>
    <p>
      A lo largo del proceso académico he tenido la oportunidad de explorar 
      diferentes áreas del desarrollo y la creatividad. 💡✨
    </p>

    <p>
      Una de las materias relacionadas con la computacion grafica fue 
      <strong>Laboratorio de Software I</strong>, donde aprendí a crear 
      páginas web muy visuales utilizando <em>HTML</em>, <em>CSS</em> y 
      <em>JavaScript</em>. 🌈
    </p>

    <p>
      Gracias a eso aprendi sobre la parte visual de la programación: 
      diseñar, probar colores, formas y como realizar muchas cosas con código. 💖
    </p>

    <p>
     <strong>computación gráfica</strong>, me enseño muchas cosas que no sabia
    , me ayudo a entender que detras de cada diseño hay muchos procesos tecnicos y que no son nada sencillos
      como muchas veces lo imaginamos.🌸
    </p>` ,

  `<h2>🏅 Merits</h2>
<p>
  Aunque no he recibido premios o reconocimientos por ahora, 
  mi mayor logro ha sido sacar adelante la carrera.<br>
  Ha sido un proceso demasiado
  complicado, pero con esfuerzo, mucho estudio y dedicacion se ha podido lograr 💫. 
</p>`

];

// Crear una sola hoja reutilizable
const hoja = document.createElement('div');
hoja.classList.add('hoja');
document.body.appendChild(hoja);

// Función para mostrar hoja
function mostrarHoja(contenido) {
  hoja.innerHTML = contenido + `<span class="cerrar-hoja">✖</span>`;
  hoja.classList.add('visible');

  hoja.querySelector('.cerrar-hoja').addEventListener('click', () => {
    hoja.classList.remove('visible');
    setTimeout(() => (hoja.innerHTML = ''), 500);
  });
}

// ======== EVENTOS ========
function attachSobreListeners() {
  if (listenersAttached) return;

  sobres.forEach((sobre, i) => {
    if (!sobre) return;
    sobre.addEventListener('click', (e) => {
      e.stopPropagation();
      mostrarHoja(hojasContenido[i]);
    });
  });

  listenersAttached = true;
}

// Click en la caja → abrir/cerrar sobres
caja.addEventListener('click', () => {
  attachSobreListeners();
  if (!sobresCreados) abrirSobres();
  else cerrarSobres();
});

// Reajustar en resize
window.addEventListener('resize', () => {
  if (!sobresCreados) return;
  colocarSobresEnCentro();
  requestAnimationFrame(() => {
    sobres.forEach((sobre, i) => {
      if (!sobre) return;
      const offset = posiciones[i] || { x: 0, y: -120 };
      sobre.style.transform = `translate(${offset.x}px, ${offset.y}px)`;
    });
  });
});
