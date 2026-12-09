(() => {
  "use strict";

  const svg = document.getElementById("tyre-track-svg");
  const trackRoot = document.getElementById("tyre-tracks");
  if (!svg || !trackRoot) return;

  const NS = "http://www.w3.org/2000/svg";
  const clamp = (value,min,max) => Math.min(max,Math.max(min,value));
  const reducedMotion = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let tracks = [];
  let rafId = 0;

  const createSvg = (tag,attributes={}) => {
    const node=document.createElementNS(NS,tag);
    Object.entries(attributes).forEach(([key,value])=>node.setAttribute(key,String(value)));
    return node;
  };

  const makeTrack = (pathData,index) => {
    const group=createSvg("g",{"class":"tyre-track tyre-track-"+index});
    const bed=createSvg("path",{d:pathData,"class":"tyre-bed"});
    const core=createSvg("path",{d:pathData,"class":"tyre-core"});
    const edgeA=createSvg("path",{d:pathData,"class":"tyre-edge"});
    const edgeB=createSvg("path",{d:pathData,"class":"tyre-edge"});
    group.append(bed,core,edgeA,edgeB);
    trackRoot.append(group);

    const length=bed.getTotalLength();
    const treadMarks=[];
    const spacing=25;
    for(let distance=18;distance<length;distance+=spacing){
      const point=bed.getPointAtLength(distance);
      const before=bed.getPointAtLength(Math.max(0,distance-2));
      const after=bed.getPointAtLength(Math.min(length,distance+2));
      const angle=Math.atan2(after.y-before.y,after.x-before.x)*180/Math.PI;
      const tread=createSvg("path",{
        d:"M -7 -22 L 0 -8 L -7 6 L 0 22 M 7 -22 L 0 -8 L 7 6 L 0 22",
        "class":"tread-groove",
        transform:"translate("+point.x+" "+point.y+") rotate("+angle+")"
      });
      group.append(tread);
      treadMarks.push({node:tread,distance});
    }
    return {bed,core,edgeA,edgeB,length,treadMarks};
  };

  const buildTracks = () => {
    const width=Math.max(320,window.innerWidth);
    const height=Math.max(500,window.innerHeight);
    svg.setAttribute("viewBox","0 0 "+width+" "+height);
    trackRoot.replaceChildren();
    tracks=[];

    const spacing=clamp(width*.18,92,224);
    const firstX=width*.34-spacing/2;
    const starts=[firstX,firstX+spacing];

    starts.forEach((start,index)=>{
      const d=[
        "M",start,-height*.12,
        "C",start-width*.14,height*.15,
        start-width*.08,height*.35,
        start+width*.08,height*.49,
        "S",start+width*.29,height*.78,
        start+width*.16,height*1.12
      ].join(" ");
      tracks.push(makeTrack(d,index));
    });

    updateProgress();
  };

  const updateProgress = () => {
    rafId=0;
    const maxScroll=Math.max(1,document.documentElement.scrollHeight-window.innerHeight);
    const progress=reducedMotion?1:clamp(window.scrollY/maxScroll,0,1);

    tracks.forEach((track,index)=>{
      const revealed=track.length*progress;
      [track.bed,track.core,track.edgeA,track.edgeB].forEach(path=>{
        path.style.strokeDasharray=String(track.length);
        path.style.strokeDashoffset=String(track.length-revealed);
      });
      track.treadMarks.forEach(mark=>{
        const fade=clamp((revealed-mark.distance+35)/35,0,1);
        mark.node.style.opacity=String(reducedMotion?1:fade*.9);
      });
    });

    document.documentElement.style.setProperty("--tyre-scroll-progress",String(progress));
  };

  const requestUpdate=()=>{
    if(!rafId) rafId=window.requestAnimationFrame(updateProgress);
  };

  buildTracks();
  window.addEventListener("scroll",requestUpdate,{passive:true});
  window.addEventListener("resize",buildTracks,{passive:true});
  window.addEventListener("pageshow",requestUpdate);
})();
