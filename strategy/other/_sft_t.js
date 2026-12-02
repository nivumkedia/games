const key=(k,up)=>dispatchEvent(new KeyboardEvent(up?'keyup':'keydown',{key:k}));
const press=k=>{key(k);key(k,true);};
const step=(n)=>{for(let i=0;i<n;i++) stepSim(1/60,i/60);};
addEventListener('load', async () => { try {
  document.getElementById('home').style.display='none'; fade.style.opacity=1; tipShown=true;
  await loadThree();
  const out=[]; const P=()=>sim.planet;
  const mode=location.hash.slice(1);
  if(mode==='tut'){ showPlanetTutorial(); return; }
  const t0=performance.now(); openSim('land'); sim.running=true; const realRender=sim.renderer.render.bind(sim.renderer); sim.renderer.render=()=>{}; window.__rr=realRender;
  const pl=P(); out.push('build ms='+(performance.now()-t0).toFixed(0)+' spawn='+pl.spawn.x.toFixed(0)+','+pl.spawn.z.toFixed(0)+' obstacles='+pl.obstacles.length);
  step(5);
  press('l'); out.push('after L: '+pl.state); document.body.dataset.r=out.join(' ;; ');
  // find a hill spot and a safe spot near the ship
  if(mode==='crash'){ let found=null; for(let r=10;r<90&&!found;r+=5) for(let a=0;a<6.3;a+=0.2){const x=sim.ship.position.x+Math.cos(a)*r,z=sim.ship.position.z+Math.sin(a)*r; if(hillMask(x,z)>0.5){found=[x,z];break;}} pl.target.x=found[0]; pl.target.z=found[1]; }
  else { pl.target.x=pl.spawn.x; pl.target.z=pl.spawn.z; }
  step(2); if(mode==='choose'){ (__rr(pl.scene, sim.camera), document.body.dataset.img=sim.renderer.domElement.toDataURL('image/jpeg',0.85)); document.body.dataset.r=out.join(' ;; '); return; }
  document.body.dataset.r=out.join(' ;; ')+' ;; target set'; press('Enter'); out.push('after Enter: '+pl.state+' safe='+pl.safe);
  step(170); out.push('after anim: '+pl.state+' hearts='+chal.health+' prompt='+document.getElementById('simPrompt').textContent);
  if(mode==='crash'){ step(20); (__rr(pl.scene, sim.camera), document.body.dataset.img=sim.renderer.domElement.toDataURL('image/jpeg',0.85)); press('r'); step(100); out.push('after R: '+pl.state); document.body.dataset.r=out.join(' ;; '); return; }
  if(mode==='landed'){ (__rr(pl.scene, sim.camera), document.body.dataset.img=sim.renderer.domElement.toDataURL('image/jpeg',0.85)); document.body.dataset.r=out.join(' ;; '); return; }
  press('e'); out.push('after E: onFoot='+pl.onFoot);
  key('ArrowUp'); step(90); key('ArrowUp',true); out.push('walked to '+pl.player.position.x.toFixed(1)+','+pl.player.position.z.toFixed(1));
  press(' '); step(10); out.push('jump y-ground='+(pl.player.position.y-terrainH(pl.player.position.x,pl.player.position.z)).toFixed(2)); step(80);
  closeSim(); openSim('talk'); sim.running=true; step(3);
  // walk to Pip
  {const dx=pl.pip.position.x-pl.player.position.x,dz=pl.pip.position.z-pl.player.position.z; pl.heading=Math.atan2(-dx,-dz);} key('ArrowUp'); for(let i=0;i<400 && pl.player.position.distanceTo(pl.pip.position)>4;i++) stepSim(1/60,i/60); key('ArrowUp',true); step(5);
  out.push('near pip prompt='+document.getElementById('simPrompt').textContent);
  press('t'); step(5); press('t'); out.push('dialog shown='+document.getElementById('dialog').classList.contains('show')+' text='+document.querySelector('#dialog .dlg-text').textContent);
  step(30); (__rr(pl.scene, sim.camera), document.body.dataset.img=sim.renderer.domElement.toDataURL('image/jpeg',0.85));
  document.body.dataset.r=out.join(' ;; ');
 } catch(e){document.body.dataset.r='ERR '+e.stack;} });
