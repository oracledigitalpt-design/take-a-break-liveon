// SoundMotion from True Munchies V4 (6df878e), shared by film and catalogue.
let ctx=null,noise=null;
export function transitionSound(direction){try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return;ctx??=new C();const play=()=>{if(ctx.state!=='running')return;const t=ctx.currentTime,d=.24;if(!noise){noise=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*d),ctx.sampleRate);const a=noise.getChannelData(0);let z=0;for(let j=0;j<a.length;j++){z=.79*z+.21*(Math.random()*2-1);a[j]=z}}const s=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain();s.buffer=noise;f.type='lowpass';f.frequency.setValueAtTime(direction>0?420:680,t);f.frequency.exponentialRampToValueAtTime(direction>0?1300:380,t+.12);f.frequency.exponentialRampToValueAtTime(190,t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.14,t+.055);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(f);f.connect(g);g.connect(ctx.destination);s.start(t);s.stop(t+d);};if(ctx.state==='running')play();else ctx.resume().then(play).catch(()=>{})}catch{}}
export function sound(kind){try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return;ctx??=new C();if(ctx.state==='suspended')ctx.resume().catch(()=>{});if(ctx.state!=='running')return;const t=ctx.currentTime,o=ctx.createOscillator(),g=ctx.createGain();o.type='sine';o.frequency.setValueAtTime(kind==='add'?240:125,t);o.frequency.exponentialRampToValueAtTime(kind==='add'?360:85,t+.09);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.025,t+.015);g.gain.exponentialRampToValueAtTime(.0001,t+.13);o.connect(g);g.connect(ctx.destination);o.start(t);o.stop(t+.14)}catch{}}
export function unlockSound() {
  try {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;
    ctx ??= new Audio();
    if (ctx.state !== 'running') ctx.resume().catch(() => {});
  } catch {}
}
