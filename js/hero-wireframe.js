/* ==========================================================================
   Optional Three.js Hero Wireframe (js/hero-wireframe.js)
   Removable by deleting the single <script> tag in index.html.
   Automatically disabled on mobile, low-power devices, reduced-motion,
   or browsers without WebGL.
   ========================================================================== */

(function () {
  const canvas = document.getElementById("hero-wireframe-canvas");
  if (!canvas) return;

  // Guard 1: Reduced motion
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  // Guard 2: Mobile / small viewport
  if (window.innerWidth < 900) return;
  // Guard 3: Low-power / data-saver heuristics
  if (navigator.connection && navigator.connection.saveData) return;
  if (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2) return;
  // Guard 4: WebGL support check
  try {
    const testGl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
    if (!testGl) return;
  } catch (e) {
    return;
  }

  // Load pinned Three.js r160 from jsDelivr CDN
  const script = document.createElement("script");
  script.src = "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js";
  script.async = true;
  script.onload = function () {
    if (!window.THREE) return;
    const THREE = window.THREE;
    const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, 16 / 9, 0.1, 100);
    camera.position.z = 5.4;

    const geo = new THREE.IcosahedronGeometry(1.9, 1);
    const wire = new THREE.WireframeGeometry(geo);
    const mat = new THREE.LineBasicMaterial({ color: 0x8b6bff, transparent: true, opacity: 0.35 });
    const mesh = new THREE.LineSegments(wire, mat);
    mesh.position.set(1.6, 0.15, 0);
    scene.add(mesh);

    function resize() {
      const w = canvas.clientWidth || window.innerWidth;
      const h = canvas.clientHeight || 560;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }

    resize();
    window.addEventListener("resize", resize, { passive: true });

    let rafId = null;
    function animate() {
      rafId = requestAnimationFrame(animate);
      mesh.rotation.y += 0.0022;
      mesh.rotation.x += 0.001;
      renderer.render(scene, camera);
    }

    document.addEventListener("visibilitychange", function () {
      if (document.hidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!document.hidden && !rafId) {
        animate();
      }
    });

    animate();
  };
  document.head.appendChild(script);
})();
