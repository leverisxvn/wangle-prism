/* Transition adapted from ksokolovskyi/wise_splash_screen.
MIT License

Copyright (c) 2025 Kostia Sokolovskyi

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
// Shared signature for Wangle applications. A document plays it once.
(() => {
  const root = document.documentElement;
  if (root.dataset.wangleAgentSignatureV4) return;
  root.dataset.wangleAgentSignatureV4 = 'waiting';
  const studio = false;
  function showWhenVisible() {
    if (!document.body || document.hidden || root.dataset.wangleAgentSignatureV4 !== 'waiting') return;
    root.dataset.wangleAgentSignatureV4 = 'playing';
    document.removeEventListener('visibilitychange', showWhenVisible);
    play();
  }
  document.addEventListener('visibilitychange', showWhenVisible);
  if (!document.body) document.addEventListener('DOMContentLoaded', showWhenVisible, {once:true});
  showWhenVisible();

  function play() {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const overlay = document.createElement('div');
    overlay.id = 'wangle-intro';
    overlay.setAttribute('aria-hidden', 'true');
    overlay.style.cssText = 'position:fixed;inset:0;display:grid;place-items:center;z-index:2147483000;pointer-events:none;overflow:hidden;background:#101521;color:#deecff';
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', studio ? '0 0 358 110' : '0 0 350 94');
    svg.style.width = 'min(78vw,480px)';
    const atmosphere = document.createElement('div');
    atmosphere.className = 'wangle-agent-atmosphere';
    atmosphere.style.cssText='position:absolute;inset:0;overflow:hidden;pointer-events:none';
    let frame = 0, field, glow;
    const canvas = () => {
      const element = document.createElement('canvas');
      element.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
      atmosphere.append(element);
      return element;
    };
    const mountField = () => {
      if (!overlay.isConnected) return;
      const core = window.__agCsRippleCore;
      if (!core) { frame=requestAnimationFrame(mountField); return; }
      const light = canvas(), glyphs = canvas();
      const cols = Math.ceil(overlay.clientWidth/core.RIPPLE.cellWidth);
      const rows = Math.ceil(overlay.clientHeight/core.RIPPLE.cellHeight);
      glyphs.width=cols*core.RIPPLE.cellWidth; glyphs.height=rows*core.RIPPLE.cellHeight;
      const waves=core.createWaveField(cols,rows);
      field=core.createGlyphField(glyphs,cols,rows,waves);
      glow=core.mountBrandHorizonGlow(light,{width:overlay.clientWidth,height:overlay.clientHeight});
      glow.resize(overlay.clientWidth,overlay.clientHeight,.7);
      const palette={dark:true,ink:[146,148,156],wave:[214,218,228],fontFamily:'Consolas, monospace',ambientIntensity:1,prismStrength:1,spectrum:'default'};
      let last=0;
      const draw = now => {
        if (!overlay.isConnected) return;
        if (!last || now-last>=16) {
          waves.advance(last ? Math.min(.05,(now-last)/1000) : 0);
          glow.draw(now,{dark:true,still:reduced,ambientIntensity:1,spectrum:'default'});
          field.draw(now,palette,reduced);
          last=now;
        }
        if (!reduced) frame=requestAnimationFrame(draw);
      };
      draw(performance.now());
    };
    frame=requestAnimationFrame(mountField);
    if (reduced) {
      overlay.prepend(atmosphere);
      svg.style.position = 'relative';
    }
    overlay.append(svg);
    document.body.append(overlay);
    if (studio) document.getElementById('wangle-boot-cover')?.remove();
    // Original monoline signature. Pen lifts separate the descender, dot and capitals.
    const strokes = [
      'M13 43 Q24 20 34 19 Q40 17 35 34 L26 63 Q25 73 33 64 L57 29 Q62 22 58 38 L52 60 Q49 76 61 62 Q76 41 78 26 Q80 18 75 23 Q67 43 83 46',
      'M99 43 C86 36 73 57 79 63 Q86 70 100 43 Q91 69 103 62 L116 44 L111 62 Q135 32 130 49 Q117 76 139 55 Q150 37 160 44 C149 38 136 51 138 61 C141 73 156 53 161 44 C157 60 151 81 139 86 C126 91 133 78 145 71 C165 60 181 49 188 28 C192 13 182 17 176 32 C169 48 162 70 178 63 C188 59 200 51 200 45 C199 38 187 44 184 55 C180 69 196 70 211 55',
      'M220 62 l.8 -.5',
      'M224 66 Q244 34 270 19 Q263 40 253 66 M229 52 Q248 47 266 47',
      'M279 27 Q295 22 308 21 M295 24 L277 64 M267 67 Q286 63 310 62 Q326 61 336 55'
    ];
    const times = [820, 1250, 130, 510, 460];
    let delay = 160;
    strokes.forEach((d, i) => {
      const path = document.createElementNS(ns, 'path');
      path.setAttribute('d', d);
      if (i >= 3) path.setAttribute('transform', 'translate(8 0)');
      path.setAttribute('fill', 'none');
      path.setAttribute('stroke', '#f2f4fa');
      path.setAttribute('stroke-width', '4.7');
      path.setAttribute('stroke-linecap', 'round');
      path.setAttribute('stroke-linejoin', 'round');
      path.setAttribute('pathLength', '1');
      svg.append(path);
      if (!reduced) {
        path.style.strokeDasharray = '1 1';
        path.animate([{strokeDashoffset:'1'}, {strokeDashoffset:'0'}], {duration:times[i], delay, fill:'both', easing:'ease-in-out'});
      }
      delay += times[i];
    });
    if (studio) {
      const label = document.createElementNS(ns, 'text');
      label.setAttribute('x','179'); label.setAttribute('y','105');
      label.setAttribute('text-anchor','middle'); label.setAttribute('fill','#a9b7cf');
      label.style.cssText = 'font: 650 11px system-ui;letter-spacing:3px';
      label.textContent = 'STUDIO';
      svg.append(label);
      if (!reduced) label.animate([{opacity:0},{opacity:1}], {duration:620, delay:2850, fill:'both'});
    }
    const wait = 1950;
    const holdUntil = reduced ? wait : delay + wait;
    const ring = document.createElement('div');
    ring.dataset.wanglePart = 'wait-ring';
    ring.style.cssText = 'position:absolute;left:calc(50% - 10px);top:calc(50% + min(16vw,100px));width:20px;height:20px;box-sizing:border-box;border:1.5px solid #36506b;border-top-color:#a6deff;border-right-color:#a7a0fa;border-radius:50%';
    overlay.append(ring);
    if (!reduced) {
      ring.animate([{opacity:0},{opacity:1}],{duration:300,delay,fill:'both'});
      ring.animate([{transform:'rotate(0turn)'},{transform:'rotate(2turn)'}],{duration:wait,delay,fill:'both'});
    }
    const duration = reduced ? 180 : 1265;
    const dismiss = () => {
      if (!overlay.isConnected) return;
      cancelAnimationFrame(frame);
      field?.dispose(); glow?.dispose();
      overlay.remove();
      document.dispatchEvent(new Event('wangle:splash-change'));
      root.dataset.wangleAgentSignatureV4 = 'played';
    };
    if (!reduced) {
      // Keep the live Prism field continuous across the entire lower edge.
      const surface = document.createElement('div');
      surface.dataset.wanglePart = 'reveal';
      surface.style.cssText = 'position:absolute;inset:0;pointer-events:none';
      surface.style.background = overlay.style.background;
      surface.append(atmosphere);
      overlay.style.background = 'transparent';
      overlay.prepend(surface);
      svg.style.position = 'relative';
      svg.animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateY(-5px)'}],
        {delay:holdUntil-260,duration:450,easing:'ease-out',fill:'forwards'});
      ring.animate([{opacity:1},{opacity:0}],
        {delay:holdUntil-220,duration:200,fill:'forwards'});
      // Wise's two track phases and final dissolve, over the real workspace.
      const cap = document.createElement('div');
      cap.dataset.wanglePart = 'wise-head';
      const diameter = 44;
      cap.style.cssText = 'position:absolute;left:50%;top:0;width:44px;height:44px;margin-left:-22px;display:grid;place-items:center;border-radius:50%;background:#cadcf7;color:#19263b;visibility:hidden';
      const arrow = document.createElementNS(ns,'svg');
      arrow.setAttribute('viewBox','0 0 24 24');
      arrow.style.cssText = 'width:24px;height:24px';
      const arrowPath = document.createElementNS(ns,'path');
      arrowPath.setAttribute('d','M5 12l7-7 7 7M12 5v15');
      arrowPath.setAttribute('fill','none');
      arrowPath.setAttribute('stroke','currentColor');
      arrowPath.setAttribute('stroke-width','2');
      arrowPath.setAttribute('stroke-linejoin','round');
      arrow.append(arrowPath); cap.append(arrow); overlay.append(cap);
      const clamp = x => Math.max(0,Math.min(1,x));
      function openTrack() {
        if (!overlay.isConnected) return;
        const {width:w,height:h} = overlay.getBoundingClientRect();
        const clips = [], heads = [];
        // Sample a common timeline once; the browser interpolates between poses.
        for (let i=0;i<=60;i++) {
          const t=i*duration/60;
          const climb=clamp(t/875);
          const expand=clamp((t-450)/540);
          const radius=26 + (.58*w-26)*(1-Math.sqrt(1-expand*expand));
          const y=h+28-(h+90)*climb*climb;
          const x=w/2, bottom=h+radius+4;
          const contour='M0 0H'+w+'V'+h+'H0Z M'+(x-radius)+' '+bottom+
            'V'+y+'A'+radius+' '+radius+' 0 0 1 '+(x+radius)+' '+y+'V'+bottom+'Z';
          clips.push({clipPath:'path(evenodd,"'+contour+'")'});
          heads.push({transform:'translateY('+(y-diameter/2)+'px) scale('+
            (1+.23*clamp((t-475)/400))+')'});
        }
        cap.animate(heads,{duration,fill:'both'});
        cap.style.visibility='visible';
        surface.animate(clips,{duration,fill:'both'});
        surface.animate([{opacity:1},{opacity:0}],{delay:1050,duration:215,fill:'forwards'}).onfinish=dismiss;
      }
      setTimeout(openTrack,holdUntil);
    }
    if (reduced) {
      overlay.animate([{opacity:1},{opacity:0}], {duration, delay:holdUntil, easing:'ease-out', fill:'forwards'}).onfinish = dismiss;
    }
    document.dispatchEvent(new Event('wangle:splash-change'));
    setTimeout(dismiss, holdUntil + duration + 500);
  }
})();
