(function () {
  var params = new URLSearchParams(location.search);
  if ((params.get('hero') || '').toLowerCase() !== 'rive') return;
  if (window.matchMedia('(max-width:900px)').matches) return;
  if (window.__maloRivePilot) return;
  window.__maloRivePilot = true;

  var BASE = 'https://cdn.jsdelivr.net/gh/msienna925-git/mariner-rive-pilot@master/';
  var JS = BASE + 'rive.js';
  var WASM = BASE + 'rive.wasm';
  var RIV = BASE + 'rive-pilot.riv?v=20261201b';

  function boot() {
    var host = document.querySelector('.malo-boats');
    if (!host) return;
    document.querySelectorAll('#malo-boat-canvas-fleet,#malo-boat-canvas').forEach(function (el) { el.remove(); });

    var canvas = document.createElement('canvas');
    canvas.id = 'malo-rive-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none;z-index:2;';
    host.appendChild(canvas);

    function start() {
      if (!window.rive || !window.rive.Rive) return;
      if (window.rive.RuntimeLoader && window.rive.RuntimeLoader.setWasmUrl) {
        window.rive.RuntimeLoader.setWasmUrl(WASM);
      }
      var instance = new window.rive.Rive({
        src: RIV,
        canvas: canvas,
        autoplay: true,
        stateMachine: 'Harbor Loop',
        onLoad: function () {
          instance.resizeDrawingSurfaceToCanvas();
          window.__maloRiveApp = instance;
        }
      });
      window.addEventListener('resize', function () {
        setTimeout(function () { instance.resizeDrawingSurfaceToCanvas(); }, 120);
      });
    }

    if (window.rive) {
      start();
    } else {
      var script = document.createElement('script');
      script.src = JS;
      script.onload = start;
      document.head.appendChild(script);
    }
  }

  setTimeout(boot, 420);
})();
