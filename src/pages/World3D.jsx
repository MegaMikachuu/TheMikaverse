import { useEffect, useRef, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import * as THREE from "three";
import { LOCATIONS, RADIO, HEXCHANGE, SCENE_ROUTES, WORLD } from "../data/locations.js";
import "./World3D.css";

// Mikaverse 3D Hexchange prototype (Dec 23, 2026 — Mikachu: "that 3D world
// but still with the mikaverse touch"). Storybook tiny-planet: chunky rounded
// low-poly, thick comic outlines, violet-dusk/teal/gold (no pink — Mikachu, Dec 23), gold stars,
// floating pill labels — black/purple/gold, Moon XVIII, Velvet Rift 112.9.
// Night sky (Dec 23, Mikachu: "make the sky like a night sky with stars"): near-black
// dome, dense twinkling stars, big Moon XVIII crescent, shooting stars, warm lamp glow.

// Dec 24, 2026 (Mikachu): "make the 3d map the only map and make that
// like the other map" — every flat-map location lives here. Majors get
// buildings + always-on pill labels; minor spots (desktop-hidden places
// + Hexchange spots without interiors) get small stalls, dot + hover
// label, tap for their story. Blurbs are the flat map's own, from data.
const locBlurb = (path) => LOCATIONS.find((l) => l.path === path)?.blurb || "";
const sceneBlurb = (path) => SCENE_ROUTES.find((l) => l.path === path)?.blurb || "";
const hexSpot = (id) => [...HEXCHANGE.spots, ...HEXCHANGE.storefronts].find((x) => x.id === id);
const PLACES = [
  // ---- majors: pill labels, tap building/pill to enter ----
  { id: "spawn", label: "Spawn Point", route: "/", x: 0, z: -5, wall: 0x2ec4b6, roof: 0xd4af37, kind: "portal", major: true, blurb: locBlurb("/") },
  { id: "grudge", label: "Grudge Library", route: "/grudge-library", x: -12, z: -9, wall: 0x8b6fd8, roof: 0x3b2566, kind: "tower", major: true, blurb: locBlurb("/grudge-library") },
  { id: "cafe", label: "Rift Café", route: "/hexchange/rift-cafe", x: 12, z: -10, wall: 0xf3e6cf, roof: 0x123a4a, kind: "cottage", major: true, blurb: hexSpot("rift-cafe").blurb },
  { id: "checkout", label: "The Check Out", route: "/check-out", x: -16, z: 4, wall: 0x2b2b3d, roof: 0x11111c, kind: "store", major: true, blurb: locBlurb("/check-out") },
  { id: "snips", label: "Snips & Spells", route: "/apps/snips-and-spells", x: 16, z: 4, wall: 0xcdb4f6, roof: 0x5a2e8a, kind: "salon", major: true, blurb: sceneBlurb("/apps/snips-and-spells") },
  { id: "pepe", label: "Pepe's Garden", route: "/memorium", x: -8, z: 15, wall: 0xf6e7d8, roof: 0x9a7b4f, kind: "garden", major: true, blurb: locBlurb("/memorium") },
  { id: "radio", label: "Velvet Rift 112.9", route: "/radio", x: 9, z: 15, wall: 0x4a2a7a, roof: 0xd4af37, kind: "radio", major: true, blurb: RADIO.blurb },
  { id: "codex", label: "The Codex", route: "/codex", x: -25, z: -14, wall: 0x2b4a8a, roof: 0xd4af37, kind: "codex", major: true, blurb: locBlurb("/codex") },
  { id: "witch", label: "Witch Better Have My Hex", route: "/hexchange/witch-better-have-my-hex", x: -1, z: -19, wall: 0x5a2e8a, roof: 0x14092b, kind: "witch", major: true, blurb: sceneBlurb("/hexchange/witch-better-have-my-hex") },
  { id: "shop", label: "Cosmic Chaos Shop", route: "/shop", x: 25, z: -13, wall: 0x3b2566, roof: 0x8b6fd8, kind: "shop", major: true, blurb: locBlurb("/shop") },
  { id: "adhd", label: "ADHD Resource Hub", route: "/adhd", x: -24, z: 15, wall: 0xf3e6cf, roof: 0x2ec4b6, kind: "adhd", major: true, blurb: locBlurb("/adhd") },
  { id: "hexgate", label: "Hexchange District", route: "/hexchange", x: 0, z: -28, wall: 0xd4af37, roof: 0x2e1a4a, kind: "hexgate", major: true, blurb: locBlurb("/hexchange") },
  // ---- minors: dot + hover label, tap for story, then enter ----
  { id: "storyhub", label: "Storytelling HUB", route: "/storyhub", x: -19, z: -21, wall: 0x7a68c8, roof: 0x2e1a4a, kind: "minor", blurb: locBlurb("/storyhub") },
  { id: "lore", label: "Lore & Characters", route: "/lore", x: 18, z: -22, wall: 0x4a357d, roof: 0xd4af37, kind: "minor", blurb: locBlurb("/lore") },
  { id: "miko", label: "Miko's Page", route: "/miko", x: -29, z: 2, wall: 0xcdb4f6, roof: 0x5a2e8a, kind: "minor", blurb: locBlurb("/miko") },
  { id: "feature", label: "Feature Me", route: "/featureMe", x: 29, z: 2, wall: 0xffd93d, roof: 0x2e1a4a, kind: "minor", blurb: locBlurb("/featureMe") },
  { id: "about", label: "About Mikachu", route: "/about", x: -15, z: 25, wall: 0x2ec4b6, roof: 0x123a4a, kind: "minor", blurb: locBlurb("/about") },
  { id: "contact", label: "Contact Us", route: "/contact", x: 16, z: 26, wall: 0x9be3ff, roof: 0x2b4a8a, kind: "minor", blurb: locBlurb("/contact") },
  { id: "curio", label: "Curio Cradle", route: null, x: -8, z: -26, wall: 0x8b6fd8, roof: 0xffd93d, kind: "minor", blurb: hexSpot("curio-cradle").blurb },
  { id: "gallery", label: "Gallery of Echoes", route: null, x: 8, z: -27, wall: 0xe6dcff, roof: 0x5a2e8a, kind: "minor", blurb: hexSpot("gallery-of-echoes").blurb },
  { id: "stitch", label: "The Stitch…", route: null, x: -22, z: -4, wall: 0xc9a7ff, roof: 0x2e1a4a, kind: "minor", blurb: hexSpot("the-stitch").blurb },
  { id: "linen", label: "The Linen Labyrinth", route: null, x: 22, z: -5, wall: 0xfff3dd, roof: 0x7fbfa5, kind: "minor", blurb: hexSpot("linen-labyrinth").blurb },
  { id: "velvet", label: "The Velvet Hexchange", route: null, x: 25, z: 12, wall: 0x4a2a7a, roof: 0xd4af37, kind: "minor", blurb: hexSpot("velvet-hexchange").blurb },
  { id: "hexdagger", label: "Hex & Dagger", route: null, x: -27, z: 9, wall: 0x2b2b3d, roof: 0x9be3ff, kind: "minor", blurb: hexSpot("hex-and-dagger").blurb },
];
const R = 36; // planet disc radius (grew Dec 24: whole map lives here)
const groundY = (x, z) => -((x * x + z * z) / (R * R)) * 3.2; // curved horizon

function outlined(mesh, scale = 1.045) {
  const g = new THREE.Group();
  const hull = new THREE.Mesh(
    mesh.geometry,
    new THREE.MeshBasicMaterial({ color: 0x1a1030, side: THREE.BackSide })
  );
  hull.scale.setScalar(scale);
  hull.position.copy(mesh.position);
  hull.rotation.copy(mesh.rotation);
  g.add(hull, mesh);
  return g;
}
const toon = (color) => new THREE.MeshToonMaterial({ color });
function box(w, h, d, color, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), toon(color));
  m.position.set(x, y, z);
  return outlined(m);
}
function cyl(rt, rb, h, color, x = 0, y = 0, z = 0, seg = 14) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), toon(color));
  m.position.set(x, y, z);
  return outlined(m);
}
function cone(r, h, color, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, 14), toon(color));
  m.position.set(x, y, z);
  return outlined(m);
}
function ball(r, color, x = 0, y = 0, z = 0, emissive = false) {
  const mat = emissive
    ? new THREE.MeshBasicMaterial({ color })
    : toon(color);
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), mat);
  m.position.set(x, y, z);
  return emissive ? m : outlined(m);
}


// ---------- detail-pass helpers (Dec 23: "a little basic" -> lived-in) ----------
const ANIM = []; // {fn(t)} bobbing/pulsing bits, reset per mount
function canvasTex(w,h,draw){const c=document.createElement("canvas");c.width=w;c.height=h;draw(c.getContext("2d"),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t;}
function signMesh(text,w,h,bg,fg,sub){const tex=canvasTex(512,Math.round(512*h/w),(x,W,H)=>{x.fillStyle=bg;x.fillRect(0,0,W,H);x.strokeStyle=fg;x.lineWidth=10;x.strokeRect(10,10,W-20,H-20);x.fillStyle=fg;x.textAlign="center";x.font=`800 ${Math.min(sub?H*0.34:H*0.44,(W*0.9)/(text.length*0.58))}px "Baloo 2",sans-serif`;x.fillText(text,W/2,sub?H*0.48:H*0.66);if(sub){x.font=`700 ${H*0.2}px "Baloo 2",sans-serif`;x.fillText(sub,W/2,H*0.8);}});const g=new THREE.Group();const back=new THREE.Mesh(new THREE.BoxGeometry(w,h,0.16),toon(0x1a1030));const face=new THREE.Mesh(new THREE.PlaneGeometry(w*0.96,h*0.92),new THREE.MeshBasicMaterial({map:tex}));face.position.z=0.1;g.add(outlined(back,1.05),face);return g;}
function stripesTex(a,b){return canvasTex(256,256,(x,W,H)=>{for(let i=0;i<8;i++){x.fillStyle=i%2?a:b;x.fillRect(i*W/8,0,W/8,H);}});}
function brickTex(base,line){const t=canvasTex(512,512,(x,W,H)=>{x.fillStyle=base;x.fillRect(0,0,W,H);x.strokeStyle=line;x.lineWidth=5;for(let r=0;r<10;r++){x.beginPath();x.moveTo(0,r*H/10);x.lineTo(W,r*H/10);x.stroke();for(let cix=0;cix<5;cix++){const off=r%2?W/10:0;x.beginPath();x.moveTo(cix*W/5+off,r*H/10);x.lineTo(cix*W/5+off,(r+1)*H/10);x.stroke();}}for(let i=0;i<500;i++){x.fillStyle=`rgba(255,255,255,${Math.random()*0.09})`;x.fillRect(Math.random()*W,Math.random()*H,4,4);}});t.wrapS=t.wrapT=THREE.RepeatWrapping;return t;}
const plain=(geo,color,x=0,y=0,z=0,basic=false)=>{const m=new THREE.Mesh(geo,basic?new THREE.MeshBasicMaterial({color}):toon(color));m.position.set(x,y,z);return m;};
const pBox=(w,h,d,c,x,y,z,basic)=>plain(new THREE.BoxGeometry(w,h,d),c,x,y,z,basic);
const pBall=(r,c,x,y,z,basic)=>plain(new THREE.SphereGeometry(r,12,10),c,x,y,z,basic);
const pCyl=(rt,rb,h,c,x,y,z,seg=12)=>plain(new THREE.CylinderGeometry(rt,rb,h,seg),c,x,y,z);
function litWindow(w,h,x,y,z,ry=0){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;g.add(pBox(w+0.18,h+0.18,0.12,0x1a1030,0,0,0));const halo=plain(new THREE.PlaneGeometry(w*2.1,h*2.1),0xffb85c,0,0,0.05,true);halo.material.transparent=true;halo.material.opacity=0.16;halo.material.blending=THREE.AdditiveBlending;halo.material.depthWrite=false;g.add(halo);const glow=plain(new THREE.PlaneGeometry(w,h),0xffc46b,0,0,0.08,true);g.add(glow);g.add(pBox(0.07,h,0.05,0x5a3a1a,0,0,0.11));g.add(pBox(w,0.07,0.05,0x5a3a1a,0,0,0.11));g.add(pBox(w+0.34,0.14,0.3,0xfff3dd,0,-h/2-0.12,0.08));return g;}
function door(w,h,color,x,y,z,ry=0){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;g.add(pBox(w+0.3,h+0.24,0.16,0xfff3dd,0,0.05,0));g.add(pBox(w,h,0.2,color,0,0,0.05));g.add(plain(new THREE.CircleGeometry(w*0.3,20),0xffc46b,0,h*0.24,0.17,true));g.add(pBall(0.09,0xd4af37,w*0.34,0,0.2,true));g.add(pBox(w+0.7,0.18,0.7,0x8a6a4a,0,-h/2-0.05,0.35));return g;}
function awning(w,colorA,colorB,x,y,z,ry=0){const m=new THREE.Mesh(new THREE.BoxGeometry(w,0.12,1.25),new THREE.MeshToonMaterial({map:stripesTex(colorA,colorB)}));m.position.set(x,y,z);m.rotation.x=0.5;m.rotation.y=ry;const g=new THREE.Group();g.add(outlined(m,1.03));for(let i=0;i<Math.floor(w/0.45);i++)g.add(pBall(0.13,i%2?0xffffff:0xc9a7ff,x-w/2+0.25+i*0.45,y-0.34,z+0.58));return g;}
function stringLights(x1,y1,z1,x2,y2,z2,n=9){const g=new THREE.Group();for(let i=0;i<=n;i++){const t=i/n;const sag=Math.sin(t*Math.PI)*-0.45;g.add(pBall(0.11,[0xffe9a8,0xc9a7ff,0x9be3ff][i%3],x1+(x2-x1)*t,y1+(y2-y1)*t+sag,z1+(z2-z1)*t,true));}return g;}
function bookStack(x,y,z,n=4,s=1){const g=new THREE.Group();g.position.set(x,y,z);const cols=[0x123a4a,0x2e8a7a,0xd4af37,0x5a2e8a,0x2ec4b6,0x2b4a8a];let cy=0;for(let i=0;i<n;i++){const h=0.22*s;const b=pBox((0.95-i*0.08)*s,h,0.7*s,cols[i%6],0,cy+h/2,0);b.rotation.y=(i%2?0.16:-0.12);g.add(b);g.add(pBox((0.8-i*0.08)*s,h*0.55,0.72*s,0xfff6e0,0.04,cy+h/2,0));cy+=h;}return g;}
function crate(x,y,z,s=0.8,ry=0){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;g.add(box(s,s,s,0xa8763e,0,s/2,0));g.add(pBox(s*1.02,s*0.14,0.06,0x6b4226,0,s/2,s/2));g.add(pBox(0.06,s*0.14,s*1.02,0x6b4226,s/2,s/2,0));return g;}
function barrel(x,y,z,c=0x7a4a8a){const g=new THREE.Group();g.position.set(x,y,z);g.add(cyl(0.42,0.48,1.0,c,0,0.5,0));g.add(plain(new THREE.TorusGeometry(0.46,0.05,8,20),0xd4af37,0,0.78,0)).children;g.children[g.children.length-1].rotation.x=Math.PI/2;return g;}
function bench(x,y,z,ry=0){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;g.add(box(1.9,0.16,0.6,0x8a5a34,0,0.55,0));g.add(box(1.9,0.5,0.13,0x8a5a34,0,1.0,-0.28));[-0.8,0.8].forEach(lx=>g.add(pBox(0.14,0.55,0.55,0x1a1030,lx,0.27,0)));return g;}
function planter(x,y,z){const g=new THREE.Group();g.position.set(x,y,z);g.add(box(1.1,0.5,0.55,0x123a4a,0,0.25,0));for(let i=0;i<6;i++){g.add(pBall(0.17,0x3f9e6a,-0.42+i*0.17,0.62,(i%2?0.13:-0.13)));g.add(pBall(0.11,[0x2ec4b6,0xffd93d,0xffffff][i%3],-0.42+i*0.17,0.78,(i%2?0.13:-0.13),true));}return g;}
function vine(x,y,z,h=3){const g=new THREE.Group();for(let i=0;i<14;i++){const t=i/13;g.add(pBall(0.2+((i*7)%3)*0.05,i%3?0x3f9e6a:0x57c47e,x+Math.sin(t*7)*0.32,y+t*h,z+Math.cos(t*5)*0.15));if(i%4===0)g.add(pBall(0.1,0xc9a7ff,x+Math.sin(t*7)*0.45,y+t*h,z+0.22,true));}return g;}
function chimney(x,y,z){const g=new THREE.Group();g.position.set(x,y,z);g.add(box(0.62,1.3,0.62,0x6b4a3a,0,0.65,0));g.add(pBox(0.8,0.18,0.8,0xfff3dd,0,1.35,0));[0,1,2].forEach(i=>{const puff=pBall(0.3+i*0.13,0xffffff,0.15*i,1.8+i*0.55,0);puff.material=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.75-i*0.16});g.add(puff);ANIM.push({fn:(t)=>{puff.position.y=1.8+i*0.55+Math.sin(t*1.3+i*1.7)*0.12;puff.position.x=0.15*i+Math.sin(t*0.7+i)*0.14;}});});return g;}
function fenceRun(x1,z1,x2,z2,y){const g=new THREE.Group();const len=Math.hypot(x2-x1,z2-z1),n=Math.max(2,Math.round(len/0.85));for(let i=0;i<=n;i++){const t=i/n;g.add(pBox(0.13,0.95,0.13,0xfff3dd,x1+(x2-x1)*t,y+0.48,z1+(z2-z1)*t));g.add(pBall(0.1,0xd4af37,x1+(x2-x1)*t,y+1.0,z1+(z2-z1)*t,true));}const rail=pBox(len,0.11,0.09,0xfff3dd,(x1+x2)/2,y+0.72,(z1+z2)/2);rail.rotation.y=-Math.atan2(z2-z1,x2-x1);g.add(rail);return g;}

function buildPlace(p) {
  const g = new THREE.Group();
  const y = groundY(p.x, p.z);
  g.position.set(p.x, y, p.z);
  // Storybook map: every front faces the camera (south), like the flat map.
  g.rotation.y = 0;
  if (p.kind === "tower") { // Grudge Library — brick, books, vines
    const towerMat = new THREE.MeshToonMaterial({ map: brickTex("#8b6fd8", "#5a439e") });
    towerMat.map.repeat.set(4, 3);
    const tower = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.85, 6.8, 18), towerMat);
    tower.position.y = 3.4; g.add(outlined(tower));
    g.add(cyl(2.95, 3.1, 0.5, 0xd4af37, 0, 6.9, 0)); // gold cornice
    g.add(cone(3.25, 3.2, p.roof, 0, 8.6, 0));
    g.add(ball(0.52, 0xd4af37, 0, 10.5, 0, true));
    g.add(plain(new THREE.TorusGeometry(0.85, 0.09, 8, 28), 0xd4af37, 0, 10.5, 0, true));
    g.children[g.children.length-1].rotation.x = Math.PI / 2.4;
    // spiral lit windows up the tower
    for (let i = 0; i < 7; i++) { const a = -0.9 + i * 0.42; g.add(litWindow(0.62, 0.95, Math.sin(a) * 2.52, 2.1 + i * 0.68, Math.cos(a) * 2.52, a)); }
    g.add(door(1.25, 2.3, 0x2e1a4a, 0, 1.18, 2.78));
    const sgn = signMesh("GRUDGE", 2.6, 0.8, "#1a1030", "#ffe9a8", "LIBRARY · EST. FOREVER"); sgn.position.set(0, 3.6, 2.95); g.add(sgn);
    g.add(vine(-2.35, 0.2, 1.5, 4.6)); g.add(vine(2.5, 0.2, 0.9, 3.4));
    g.add(bookStack(-2.9, 0, 2.6, 5, 1.15)); g.add(bookStack(2.9, 0, 2.4, 4, 0.95)); g.add(bookStack(3.3, 0, 1.2, 3, 0.8));
    g.add(chimney(1.7, 7.6, -1.2));
    // telescope
    const scope = new THREE.Group(); scope.position.set(-3.4, 0, 0.6); scope.rotation.z = -0.5;
    scope.add(cyl(0.16, 0.24, 1.7, 0xd4af37, 0, 1.35, 0, 10)); g.add(scope);
    g.add(bench(0, 0, 4.3)); g.add(planter(-1.9, 0, 3.4)); g.add(planter(1.9, 0, 3.4));
    g.add(stringLights(-2.6, 3.1, 2.9, 2.6, 3.1, 2.9, 11));
  } else if (p.kind === "cottage") { // Rift Café
    const wallMat = new THREE.MeshToonMaterial({ map: brickTex("#f3e6cf", "#c9a7ff") }); wallMat.map.repeat.set(3, 2);
    const walls = new THREE.Mesh(new THREE.BoxGeometry(5.2, 3.5, 4.5), wallMat); walls.position.y = 1.75; g.add(outlined(walls));
    const roof = cone(4.4, 2.7, p.roof, 0, 4.85, 0); roof.scale.z = 0.82; g.add(roof);
    g.add(cyl(0.95, 0.72, 1.15, 0xffffff, 1.9, 6.45, 0)); // giant cup
    const handle = plain(new THREE.TorusGeometry(0.5, 0.13, 8, 20, Math.PI), 0xffffff, 2.85, 6.45, 0); handle.rotation.z = -Math.PI / 2; g.add(handle);
    g.add(pCyl(0.8, 0.8, 0.12, 0x6b4226, 1.9, 7.05, 0)); // coffee
    [0, 1].forEach(i => { const steam = plain(new THREE.TorusGeometry(0.28, 0.07, 8, 18, Math.PI * 1.3), 0xffffff, 1.7 + i * 0.45, 7.55 + i * 0.3, 0, true); steam.material.transparent = true; steam.material.opacity = 0.8; g.add(steam); ANIM.push({ fn: (t) => { steam.position.y = 7.55 + i * 0.3 + Math.sin(t * 2 + i * 2) * 0.14; steam.rotation.z = Math.sin(t * 1.6 + i) * 0.25; } }); });
    g.add(door(1.15, 2.15, 0x2e1a4a, -1.3, 1.1, 2.3));
    g.add(litWindow(1.25, 1.25, 1.25, 2.0, 2.3)); g.add(litWindow(0.85, 0.85, -1.3, 2.75, 2.3));
    g.add(awning(4.6, "#2ec4b6", "#fff3dd", 0, 3.15, 2.55));
    const sgn = signMesh("RIFT CAFÉ", 3.0, 0.85, "#2e1a4a", "#ffe9a8", "NOX BREWS YOUR FEELINGS"); sgn.position.set(0, 4.15, 2.1); g.add(sgn);
    const menu = signMesh("MENU", 0.95, 1.25, "#1a1030", "#9be3ff", "GRIEF · LATTE · TAROT"); menu.position.set(-2.5, 0.85, 3.4); menu.rotation.y = 0.35; g.add(menu);
    // café tables + umbrellas
    [[2.7, 3.6], [0.6, 4.4]].forEach(([tx, tz], i) => { g.add(pCyl(0.62, 0.62, 0.1, 0xffffff, tx, 0.78, tz)); g.add(pCyl(0.07, 0.07, 0.78, 0x1a1030, tx, 0.39, tz, 8)); const um = cone(1.05, 0.55, i ? 0xc9a7ff : 0x9be3ff, tx, 1.95, tz); g.add(um); g.add(pBall(0.14, 0xffffff, tx + 0.25, 0.95, tz, true)); });
    g.add(planter(-2.2, 0, 2.7)); g.add(planter(2.35, 0, 2.7)); g.add(chimney(-1.9, 5.3, -1.1));
    g.add(stringLights(-2.9, 3.5, 3.1, 2.9, 3.5, 3.1, 12));
    g.add(crate(-3.3, 0, 1.4, 0.75, 0.4)); g.add(barrel(3.4, 0, 1.2, 0x2ec4b6));
  } else if (p.kind === "store") { // The Check Out
    g.add(box(6.2, 3.7, 4.7, p.wall, 0, 1.85, 0));
    g.add(box(6.6, 0.65, 5.1, p.roof, 0, 4.0, 0));
    const sgn = signMesh("THE CHECK OUT", 5.2, 1.15, "#14092b", "#2ec4b6", "OPEN (PROBABLY) · 3:33 AM PEAK"); sgn.position.set(0, 5.05, 1.9); g.add(sgn);
    // neon trim tubes
    [[0, 4.35, 2.42, 6.3, 0.09], [0, 0.25, 2.42, 6.3, 0.09]].forEach(([x, yy, z, w, h]) => g.add(pBox(w, h, 0.09, 0x2ec4b6, x, yy, z, true)));
    g.add(litWindow(1.7, 1.9, -1.9, 1.75, 2.38)); g.add(litWindow(1.7, 1.9, 1.9, 1.75, 2.38));
    g.add(door(1.3, 2.4, 0x123a4a, 0, 1.25, 2.4));
    const open = signMesh("OPEN", 1.0, 0.5, "#14092b", "#7dffcb"); open.position.set(1.9, 2.5, 2.55); g.add(open);
    ANIM.push({ fn: (t) => { open.visible = Math.sin(t * 7) > -0.85; } }); // neon flicker, the K energy
    const poster = signMesh("SALE!", 0.95, 1.25, "#ffd93d", "#123a4a", "SNACKS · SECRETS"); poster.position.set(-3.25, 1.7, 1.4); poster.rotation.y = -0.5; g.add(poster);
    g.add(awning(5.8, "#2b2b3d", "#2ec4b6", 0, 3.05, 2.7));
    // vending machine + crates + cart-ish
    const vend = new THREE.Group(); vend.position.set(3.6, 0, 2.2); vend.add(box(1.0, 2.1, 0.8, 0x123a4a, 0, 1.05, 0)); vend.add(pBox(0.7, 1.2, 0.06, 0xbfefff, 0, 1.35, 0.43, true)); g.add(vend);
    g.add(crate(-3.7, 0, 2.3, 0.85, 0.2)); g.add(crate(-3.6, 0.85, 2.35, 0.7, -0.3)); g.add(crate(-2.8, 0, 3.1, 0.65, 0.7));
    g.add(barrel(3.5, 0, 0.6, 0x2e8a7a)); g.add(planter(-1.9, 0, 3.3));
    g.add(stringLights(-3.1, 3.6, 3.0, 3.1, 3.6, 3.0, 10));
  } else if (p.kind === "salon") { // Snips & Spells
    const wallMat = new THREE.MeshToonMaterial({ map: brickTex("#cdb4f6", "#a888dd") }); wallMat.map.repeat.set(3, 2);
    const walls = new THREE.Mesh(new THREE.BoxGeometry(5.2, 3.7, 4.5), wallMat); walls.position.y = 1.85; g.add(outlined(walls));
    const dome = ball(2.95, p.roof, 0, 4.0, 0); dome.scale.y = 0.82; g.add(dome);
    g.add(ball(0.42, 0xd4af37, 0, 6.65, 0, true));
    // giant scissors on the dome
    const sc = new THREE.Group(); sc.position.set(0, 6.1, 1.9); sc.rotation.x = -0.25;
    [-0.32, 0.32].forEach((rz, i) => { const blade = cone(0.16, 1.7, 0xdfe6ff, i ? 0.28 : -0.28, 0.75, 0); blade.rotation.z = rz; sc.add(blade); const grip = plain(new THREE.TorusGeometry(0.3, 0.09, 8, 20), 0x2ec4b6, i ? -0.42 : 0.42, -0.55, 0); sc.add(grip); });
    sc.add(pBall(0.14, 0xd4af37, 0, 0.05, 0.1, true)); g.add(sc);
    ANIM.push({ fn: (t) => { sc.rotation.z = Math.sin(t * 1.8) * 0.09; } });
    g.add(door(1.2, 2.25, 0x2e1a4a, 0, 1.15, 2.3));
    g.add(litWindow(1.1, 1.35, -1.75, 2.05, 2.3)); g.add(litWindow(1.1, 1.35, 1.75, 2.05, 2.3));
    g.add(awning(4.8, "#5a2e8a", "#ffd93d", 0, 3.3, 2.55));
    const sgn = signMesh("SNIPS & SPELLS", 3.6, 0.9, "#2e1a4a", "#ffd93d", "RI · KAT · BUTTER VAN"); sgn.position.set(0, 4.35, 2.0); g.add(sgn);
    // barber pole
    const pole = new THREE.Group(); pole.position.set(2.95, 0, 2.9);
    const poleMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 1.9, 14), new THREE.MeshToonMaterial({ map: stripesTex("#2ec4b6", "#ffffff") }));
    poleMesh.position.y = 1.25; pole.add(outlined(poleMesh)); pole.add(ball(0.3, 0xd4af37, 0, 2.4, 0, true)); pole.add(pCyl(0.09, 0.09, 0.6, 0x1a1030, 0, 0.3, 0, 8)); g.add(pole);
    ANIM.push({ fn: (t) => { poleMesh.rotation.y = t * 1.6; } });
    g.add(planter(-2.3, 0, 2.9)); g.add(planter(1.6, 0, 3.3)); g.add(bench(-2.6, 0, 4.2, 0.3));
    g.add(vine(-2.65, 0.2, 1.6, 3.2)); g.add(stringLights(-2.8, 3.7, 3.1, 2.8, 3.7, 3.1, 11));
    g.add(crate(3.5, 0, 1.1, 0.7, -0.4));
  } else if (p.kind === "garden") { // Pepe's Garden
    const arch = new THREE.Mesh(new THREE.TorusGeometry(2.5, 0.34, 10, 28, Math.PI), toon(0xd4af37));
    arch.position.y = 0.25; g.add(outlined(arch, 1.08));
    g.add(cyl(0.34, 0.42, 2.6, p.wall, -2.5, 1.3, 0)); g.add(cyl(0.34, 0.42, 2.6, p.wall, 2.5, 1.3, 0));
    g.add(ball(0.3, 0xf3e6cf, -2.5, 2.85, 0, true)); g.add(ball(0.3, 0xf3e6cf, 2.5, 2.85, 0, true));
    const sgn = signMesh("PEPE'S GARDEN", 3.0, 0.75, "#2e1a4a", "#ffe9a8", "EVERY GOOD BABY RESTS HERE"); sgn.position.set(0, 3.35, 0.4); g.add(sgn);
    // named stones + candles
    [["CHICA", -1.7, 2.0, 1.5], ["LUNA", 0, 2.6, 1.15], ["ROMEO", 1.7, 2.0, 1.15], ["PEPE", 0.9, 3.6, 1.0]].forEach(([name, sx, sz, sh]) => {
      const stone = box(0.95, sh, 0.32, 0xf6e7d8, sx, sh / 2, sz); g.add(stone);
      const plaque = signMesh(name, 0.8, 0.34, "#f6e7d8", "#5a2e8a"); plaque.position.set(sx, sh * 0.68, sz + 0.2); g.add(plaque);
      g.add(pCyl(0.11, 0.13, 0.34, 0xffffff, sx + 0.42, 0.17, sz + 0.35, 8));
      const flame = plain(new THREE.ConeGeometry(0.09, 0.26, 8), 0xffb347, sx + 0.42, 0.48, sz + 0.35, true); g.add(flame);
      ANIM.push({ fn: (t) => { flame.scale.setScalar(1 + Math.sin(t * 9 + sx * 3) * 0.18); } });
      g.add(pBall(0.14, 0x2ec4b6, sx - 0.4, 0.16, sz + 0.4, true)); g.add(pBall(0.12, 0xffd93d, sx - 0.2, 0.14, sz + 0.5, true));
    });
    // Chica's mini mausoleum behind
    const mau = new THREE.Group(); mau.position.set(0, 0, -1.6);
    mau.add(box(2.6, 2.2, 2.0, 0xf6e7d8, 0, 1.1, 0));
    [-1.05, -0.36, 0.36, 1.05].forEach(cx => mau.add(cyl(0.15, 0.17, 2.2, 0xffffff, cx, 1.1, 1.12, 10)));
    const mdome = ball(1.55, 0xf3e6cf, 0, 2.35, 0); mdome.scale.y = 0.75; mau.add(mdome);
    mau.add(ball(0.3, 0xd4af37, 0, 3.65, 0, true));
    mau.add(litWindow(0.7, 1.1, 0, 1.25, 1.05));
    g.add(mau);
    g.add(fenceRun(-4.2, 0.6, -3.0, 4.6, 0)); g.add(fenceRun(4.2, 0.6, 3.0, 4.6, 0));
    g.add(bench(-3.1, 0, 3.6, 0.6)); g.add(planter(3.2, 0, 3.4));
    for (let i = 0; i < 16; i++) { const fx = -3.6 + (i * 1.37) % 7.2, fz = 0.8 + (i * 0.83) % 4.2; g.add(pBall(0.13, [0x2ec4b6, 0xffd93d, 0xffffff, 0xcdb4f6][i % 4], fx, 0.22, fz, true)); g.add(pCyl(0.03, 0.03, 0.24, 0x3f9e6a, fx, 0.1, fz, 5)); }
    g.add(stringLights(-2.5, 2.9, 0.5, 2.5, 2.9, 0.5, 9));
  } else if (p.kind === "radio") { // Velvet Rift 112.9
    const wallMat = new THREE.MeshToonMaterial({ map: brickTex("#4a2a7a", "#33205c") }); wallMat.map.repeat.set(4, 2);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(2.3, 2.7, 4.5, 18), wallMat); base.position.y = 2.25; g.add(outlined(base));
    g.add(cyl(2.75, 2.9, 0.45, 0xd4af37, 0, 4.65, 0));
    g.add(cone(3.0, 2.1, 0x2e1a4a, 0, 5.9, 0));
    g.add(cyl(0.09, 0.09, 5.2, 0x1a1030, 0, 9.2, 0, 6));
    const beacon = ball(0.44, 0x2ec4b6, 0, 11.9, 0, true); g.add(beacon);
    const rings = [0, 1].map(i => { const r = plain(new THREE.TorusGeometry(0.8 + i * 0.55, 0.05, 8, 32), 0xc9a7ff, 0, 11.9, 0, true); r.rotation.x = Math.PI / 2.3; r.material.transparent = true; g.add(r); return r; });
    ANIM.push({ fn: (t) => { const s = 1 + Math.sin(t * 2.6) * 0.16; beacon.scale.setScalar(s); rings.forEach((r, i) => { r.scale.setScalar(1 + ((t * 0.55 + i * 0.5) % 1) * 0.9); r.material.opacity = 0.9 - ((t * 0.55 + i * 0.5) % 1) * 0.75; }); } });
    g.add(door(1.15, 2.15, 0x14092b, 0, 1.1, 2.55));
    for (let i = 0; i < 5; i++) { const a = -0.85 + i * 0.43; g.add(litWindow(0.6, 0.85, Math.sin(a) * 2.42, 3.35, Math.cos(a) * 2.42, a)); }
    const sgn = signMesh("VELVET RIFT", 3.1, 0.95, "#14092b", "#c9a7ff", "112.9 FM · ON AIR"); sgn.position.set(0, 4.9, 2.35); g.add(sgn);
    // satellite dish + speakers + records
    const dish = plain(new THREE.SphereGeometry(1.15, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2.6), 0xdfe6ff, -3.2, 1.5, 1.4);
    dish.rotation.set(2.2, 0, 0.7); dish.material.side = THREE.DoubleSide; g.add(dish);
    g.add(pCyl(0.09, 0.12, 1.4, 0x1a1030, -3.2, 0.7, 1.4, 8));
    [[3.1, 2.2], [3.7, 1.1]].forEach(([sx, sz]) => { g.add(box(0.85, 1.25, 0.7, 0x1a1030, sx, 0.63, sz)); g.add(pCyl(0.3, 0.3, 0.08, 0x5a2e8a, sx, 0.85, sz + 0.38, 16)).children; const sp = g.children[g.children.length - 1]; sp.rotation.x = Math.PI / 2; g.add(pBall(0.13, 0xffd93d, sx, 0.85, sz + 0.45, true)); });
    [0, 1, 2].forEach(i => { const rec = pCyl(0.55, 0.55, 0.06, 0x14092b, -2.6 + i * 0.35, 0.62, 3.3 - i * 0.12, 24); rec.rotation.x = Math.PI / 2.25; g.add(rec); g.add(pBall(0.16, [0x2ec4b6, 0xffd93d, 0x9be3ff][i], -2.6 + i * 0.35, 0.66, 3.42 - i * 0.12, true)); });
    g.add(stringLights(-2.7, 3.2, 2.8, 2.7, 3.2, 2.8, 11));
    g.add(bench(0.4, 0, 4.4)); g.add(planter(-2.0, 0, 3.5));
  } else if (p.kind === "codex") { // The Codex — book tower
    g.add(box(4.4, 5.6, 4.0, p.wall, 0, 2.8, 0));
    g.add(box(4.9, 0.55, 4.5, 0xd4af37, 0, 5.85, 0));
    const bk = box(2.6, 3.4, 0.7, 0x5a2e8a, 0, 7.6, 0); bk.rotation.z = 0.12; g.add(bk);
    g.add(pBox(2.25, 3.05, 0.74, 0xfff6e0, 0.1, 7.6, 0));
    const sgn = signMesh("THE CODEX", 3.2, 0.85, "#14092b", "#ffe9a8", "29 VARIANTS · ?????"); sgn.position.set(0, 4.7, 2.1); g.add(sgn);
    g.add(door(1.2, 2.25, 0x14092b, 0, 1.15, 2.05));
    g.add(litWindow(0.85, 1.1, -1.45, 3.3, 2.05)); g.add(litWindow(0.85, 1.1, 1.45, 3.3, 2.05));
    g.add(bookStack(-2.9, 0, 2.2, 5, 1.05)); g.add(bookStack(2.9, 0, 2.0, 4, 0.9));
    g.add(stringLights(-2.5, 3.9, 2.6, 2.5, 3.9, 2.6, 10));
    g.add(bench(0, 0, 3.9)); g.add(planter(-1.9, 0, 3.0)); g.add(planter(1.9, 0, 3.0));
  } else if (p.kind === "witch") { // Witch Better Have My Hex
    const wallMat = new THREE.MeshToonMaterial({ map: brickTex("#5a2e8a", "#3b1a5e") }); wallMat.map.repeat.set(3, 2);
    const walls = new THREE.Mesh(new THREE.BoxGeometry(5.4, 3.8, 4.5), wallMat); walls.position.y = 1.9; g.add(outlined(walls));
    g.add(cone(4.3, 2.6, p.roof, 0, 5.05, 0));
    g.add(ball(0.4, 0xffd93d, 0, 6.7, 0, true));
    const sgn = signMesh("WITCH BETTER HAVE MY HEX", 4.6, 0.95, "#14092b", "#c9a7ff", "PETTY ENCHANTMENTS · AURA CREDIT"); sgn.position.set(0, 4.35, 2.15); g.add(sgn);
    g.add(door(1.2, 2.25, 0x14092b, -1.35, 1.15, 2.3));
    g.add(litWindow(1.5, 1.5, 1.35, 2.0, 2.3));
    g.add(awning(4.9, "#14092b", "#c9a7ff", 0, 3.3, 2.55));
    // floating skull-ish orb (Petty LaBelle energy, abstract)
    const skull = ball(0.52, 0xfff3dd, 2.9, 3.4, 2.6); g.add(skull);
    g.add(pBall(0.11, 0x14092b, 2.72, 3.48, 3.08, true)); g.add(pBall(0.11, 0x14092b, 3.08, 3.48, 3.08, true));
    ANIM.push({ fn: (t) => { skull.position.y = 3.4 + Math.sin(t * 1.9) * 0.22; } });
    g.add(planter(-2.4, 0, 2.9)); g.add(crate(3.4, 0, 1.2, 0.75, 0.3)); g.add(barrel(-3.4, 0, 1.3, 0x5a2e8a));
    g.add(stringLights(-2.9, 3.75, 3.1, 2.9, 3.75, 3.1, 11));
  } else if (p.kind === "shop") { // Cosmic Chaos Shop — storm cloud + bolt
    g.add(box(5.4, 3.6, 4.5, p.wall, 0, 1.8, 0));
    g.add(box(5.9, 0.5, 5.0, 0x14092b, 0, 3.85, 0));
    [[-1.5, 5.1, 0, 1.5], [0.2, 5.6, 0, 1.9], [1.8, 5.1, 0.3, 1.35]].forEach(([cx, cy, cz, cr]) => {
      const puff = ball(cr, 0x6f639f, cx, cy, cz); puff.scale.y = 0.66; g.add(puff);
    });
    const bolt = cone(0.42, 1.9, 0xffd93d, 0.2, 3.9, 1.4); bolt.rotation.x = Math.PI; g.add(bolt);
    ANIM.push({ fn: (t) => { bolt.visible = Math.sin(t * 5.3) > -0.75; } });
    const crescent = plain(new THREE.TorusGeometry(0.62, 0.17, 8, 24, Math.PI * 1.45), 0xffe9a8, -2.5, 5.5, 0.8, true);
    crescent.rotation.z = 2.2; g.add(crescent);
    const sgn = signMesh("COSMIC CHAOS SHOP", 4.4, 0.95, "#14092b", "#ffd93d", "OF WONDERS · MIND THE LIGHTNING"); sgn.position.set(0, 4.55, 2.2); g.add(sgn);
    g.add(door(1.2, 2.25, 0x14092b, 0, 1.15, 2.3));
    g.add(litWindow(1.25, 1.35, -1.8, 2.0, 2.3)); g.add(litWindow(1.25, 1.35, 1.8, 2.0, 2.3));
    g.add(awning(5.0, "#3b2566", "#ffd93d", 0, 3.2, 2.55));
    g.add(crate(-3.4, 0, 2.0, 0.8, 0.4)); g.add(crate(3.4, 0, 1.6, 0.7, -0.3)); g.add(planter(2.4, 0, 3.1));
    g.add(stringLights(-2.9, 3.6, 3.1, 2.9, 3.6, 3.1, 11));
  } else if (p.kind === "adhd") { // ADHD Resource Hub — lighthouse
    g.add(cyl(1.55, 2.0, 5.6, p.wall, 0, 2.8, 0, 16));
    [1.5, 3.1, 4.7].forEach((yy) => g.add(cyl(1.78 - yy * 0.06, 1.86 - yy * 0.06, 0.62, 0x2ec4b6, 0, yy, 0, 16)));
    g.add(cyl(1.25, 1.25, 0.4, 0x14092b, 0, 5.8, 0, 16));
    const lampBall = ball(0.78, 0xffe9a8, 0, 6.65, 0, true); g.add(lampBall);
    const beam = plain(new THREE.ConeGeometry(1.15, 6.5, 16, 1, true), 0xffe9a8, 3.4, 6.65, 0, true);
    beam.material.transparent = true; beam.material.opacity = 0.13; beam.material.blending = THREE.AdditiveBlending; beam.material.depthWrite = false;
    beam.rotation.z = Math.PI / 2; g.add(beam);
    ANIM.push({ fn: (t) => { beam.rotation.y = t * 0.55; beam.position.set(Math.cos(t * 0.55) * 3.4, 6.65, -Math.sin(t * 0.55) * 3.4); beam.rotation.z = Math.PI / 2; } });
    g.add(cone(1.35, 1.1, 0x123a4a, 0, 7.85, 0));
    const sgn = signMesh("ADHD HUB", 2.7, 0.8, "#123a4a", "#ffe9a8", "ZERO JUDGMENT · SNACKS INSIDE"); sgn.position.set(0, 3.95, 1.95); g.add(sgn);
    g.add(door(1.1, 2.1, 0x123a4a, 0, 1.08, 1.92));
    g.add(litWindow(0.7, 0.9, -1.25, 2.6, 1.35, -0.7)); g.add(litWindow(0.7, 0.9, 1.25, 2.6, 1.35, 0.7));
    g.add(bench(0, 0, 3.6)); g.add(planter(-2.2, 0, 2.4)); g.add(planter(2.2, 0, 2.4));
    g.add(stringLights(-2.4, 3.2, 2.6, 2.4, 3.2, 2.6, 10));
  } else if (p.kind === "hexgate" || p.kind === "portal") { // arch gates
    const isPortal = p.kind === "portal";
    const ring = new THREE.Mesh(new THREE.TorusGeometry(isPortal ? 1.9 : 2.7, 0.3, 10, 32), toon(isPortal ? 0x2ec4b6 : 0xd4af37));
    ring.position.y = isPortal ? 2.1 : 2.9; g.add(outlined(ring, 1.07));
    const inner = plain(new THREE.CircleGeometry(isPortal ? 1.72 : 2.5, 32), isPortal ? 0x9be3ff : 0xc9a7ff, 0, ring.position.y, -0.08, true);
    inner.material.transparent = true; inner.material.opacity = 0.32; inner.material.blending = THREE.AdditiveBlending; inner.material.depthWrite = false;
    g.add(inner);
    ANIM.push({ fn: (t) => { inner.material.opacity = 0.26 + Math.sin(t * 2.4) * 0.1; ring.rotation.z = Math.sin(t * 0.8) * 0.04; } });
    const spread = isPortal ? 1.95 : 2.75;
    [-spread, spread].forEach((cx) => {
      g.add(cyl(0.3, 0.4, ring.position.y, 0x2e1a4a, cx, ring.position.y / 2, 0));
      g.add(ball(0.3, 0xffe9a8, cx, ring.position.y + 0.35, 0, true));
    });
    const sgn = signMesh(isPortal ? "SPAWN POINT" : "HEXCHANGE", isPortal ? 2.9 : 3.4, 0.8, "#14092b", isPortal ? "#9be3ff" : "#ffe9a8",
      isPortal ? "EVERY GLITCH STARTS HERE" : "MIND YOUR FEELINGS");
    sgn.position.set(0, ring.position.y + (isPortal ? 2.35 : 3.15), 0.35); g.add(sgn);
    g.add(planter(-spread - 0.7, 0, 0.9)); g.add(planter(spread + 0.7, 0, 0.9));
    g.add(stringLights(-spread, ring.position.y + 0.6, 0.7, spread, ring.position.y + 0.6, 0.7, 9));
  } else if (p.kind === "minor") { // small stall: dot + hover on the map
    g.add(box(3.4, 2.6, 3.0, p.wall, 0, 1.3, 0));
    const roof = cone(3.0, 1.9, p.roof, 0, 3.55, 0); roof.scale.z = 0.85; g.add(roof);
    g.add(ball(0.3, 0xffd93d, 0, 4.65, 0, true));
    const sgn = signMesh(p.label.toUpperCase(), 3.1, 0.68, "#14092b", "#ffe9a8");
    sgn.position.set(0, 3.0, 1.6); g.add(sgn);
    g.add(door(0.95, 1.85, 0x2e1a4a, -0.75, 0.95, 1.55));
    g.add(litWindow(0.95, 1.0, 0.85, 1.55, 1.55));
    g.add(awning(3.2, "#2e1a4a", "#fff3dd", 0, 2.45, 1.8));
    g.add(planter(-1.7, 0, 2.1)); g.add(crate(2.1, 0, 1.2, 0.6, 0.4));
    g.add(stringLights(-1.9, 2.75, 2.2, 1.9, 2.75, 2.2, 8));
  }
  g.scale.setScalar(p.major ? 0.82 : 0.62);
  g.userData.place = p;
  g.traverse((o) => { o.userData.place = p; if (o.isMesh && o.material && !o.material.transparent) { o.castShadow = true; o.receiveShadow = true; } });
  return g;
}

export default function World3D() {
  const mountRef = useRef(null);
  const navigate = useNavigate();
  const [labels, setLabels] = useState([]);
  const [near, setNear] = useState(null);
  const [selected, setSelected] = useState(null); // minor spot tapped: story + enter
  const [readout, setReadout] = useState(null); // flat-map style label + blurb
  const [transmission, setTransmission] = useState(0);
  const nearRef = useRef(null);
  const walkToRef = useRef(null); // set by the 3D effect: pill/dot click -> walk there
  useEffect(() => {
    const id = setInterval(() => setTransmission((t) => (t + 1) % WORLD.transmissions.length), 7000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const mount = mountRef.current;
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    // Phone AND iPad get the lighter render path (coarse pointer / small side):
    // capped pixel ratio + 1024 shadows keep the tiny planet smooth on tablets.
    const isMobile = Math.min(window.innerWidth, window.innerHeight) < 700 ||
      (window.matchMedia && window.matchMedia("(pointer: coarse)").matches);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    ANIM.length = 0;
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0b0620);
    let nightSky = null; // stars/moon/shooting star, follows camera so the night stays framed
    { // night sky dome: near-black zenith -> deep purple -> thin lavender/teal dusk at horizon
      const skyGeo = new THREE.SphereGeometry(140, 24, 16);
      const sp = skyGeo.attributes.position, sc = [];
      // camera pitches down, so the visible sky band is t in [-0.35,-0.05]:
      // near-black at top of frame -> deep purple -> lavender -> thin teal dusk at the rim
      const stops = [[0.4, 0x05030f], [-0.04, 0x0a0620], [-0.13, 0x1e1245], [-0.23, 0x38266b], [-0.31, 0x4a357d], [-0.37, 0x1f4250], [-0.46, 0x1b0f3d]]
        .map(([t, c]) => [t, new THREE.Color(c)]);
      const tc = new THREE.Color();
      for (let i = 0; i < sp.count; i++) { const t = THREE.MathUtils.clamp(sp.getY(i) / 140, -1, 1);
        let k = 0; while (k < stops.length - 2 && t < stops[k + 1][0]) k++;
        const [t1, c1] = stops[k], [t2, c2] = stops[k + 1];
        tc.copy(c1).lerp(c2, THREE.MathUtils.clamp((t1 - t) / (t1 - t2), 0, 1));
        sc.push(tc.r, tc.g, tc.b); }
      skyGeo.setAttribute("color", new THREE.Float32BufferAttribute(sc, 3));
      scene.add(new THREE.Mesh(skyGeo, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false })));
    }
    scene.fog = new THREE.Fog(0x171038, 58, 130);
    const camera = new THREE.PerspectiveCamera(mount.clientWidth<mount.clientHeight?62:44, mount.clientWidth / mount.clientHeight, 0.1, 300);

    scene.add(new THREE.HemisphereLight(0x8a7bd8, 0x241447, 0.8));
    const sun = new THREE.DirectionalLight(0xcdd8ff, 1.05); // moonlight
    sun.position.set(18, 30, 12);
    sun.castShadow = true;
    sun.shadow.mapSize.set(isMobile ? 1024 : 2048, isMobile ? 1024 : 2048);
    sun.shadow.camera.left = -42; sun.shadow.camera.right = 42; sun.shadow.camera.top = 42; sun.shadow.camera.bottom = -42;
    sun.shadow.bias = -0.0006;
    scene.add(sun);

    // Tiny-planet ground: bent disc, violet dusk -> deep purple rim
    const groundGeo = new THREE.CircleGeometry(R, 64, 0, Math.PI * 2);
    groundGeo.rotateX(-Math.PI / 2);
    const pos = groundGeo.attributes.position;
    const colors = [];
    const cIn = new THREE.Color(0x6656b8), cOut = new THREE.Color(0x352a63), tmp = new THREE.Color();
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), z = pos.getZ(i);
      pos.setY(i, groundY(x, z));
      tmp.copy(cIn).lerp(cOut, Math.min(1, Math.hypot(x, z) / R));
      colors.push(tmp.r, tmp.g, tmp.b);
    }
    groundGeo.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
    groundGeo.computeVertexNormals();
    const groundTex = canvasTex(1024, 1024, (x, W, H) => {
      x.fillStyle = "#ffffff"; x.fillRect(0, 0, W, H);
      for (let i = 0; i < 260; i++) { x.fillStyle = `rgba(${215 + Math.random() * 40},${170 + Math.random() * 60},${220 + Math.random() * 35},0.10)`; x.beginPath(); x.ellipse(Math.random() * W, Math.random() * H, 18 + Math.random() * 55, 12 + Math.random() * 34, Math.random() * 3, 0, 7); x.fill(); }
      for (let i = 0; i < 1800; i++) { x.fillStyle = ["rgba(255,255,255,0.5)", "rgba(255,217,61,0.55)", "rgba(90,46,138,0.28)", "rgba(63,158,106,0.4)"][i % 4]; x.fillRect(Math.random() * W, Math.random() * H, 3, 3); }
    });
    const ground = new THREE.Mesh(groundGeo,
      new THREE.MeshToonMaterial({ vertexColors: true, map: groundTex }));
    ground.receiveShadow = true;
    scene.add(ground);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(R, 0.45, 8, 72),
      new THREE.MeshBasicMaterial({ color: 0x1a1030 }));
    rim.rotation.x = Math.PI / 2; rim.position.y = groundY(R, 0);
    scene.add(rim);

    // Cream paths from plaza to each place
    PLACES.filter((p) => p.major).forEach((p) => {
      const len = Math.hypot(p.x, p.z);
      const path = new THREE.Mesh(new THREE.PlaneGeometry(1.15, len),
        new THREE.MeshBasicMaterial({ color: 0xe9dcbc }));
      path.rotation.x = -Math.PI / 2;
      path.rotation.z = Math.atan2(p.x, p.z) + Math.PI;
      path.position.set(p.x / 2, groundY(p.x / 2, p.z / 2) + 0.06, p.z / 2);
      scene.add(path);
    });
    const plaza = cyl(2.5, 2.5, 0.25, 0x5a2e8a, 0, 0.1, 0, 28);
    scene.add(plaza);
    scene.add(ball(0.55, 0xffd98a, 0, 1.5, 0, true)); // plaza star-lamp
    { const halo = plain(new THREE.SphereGeometry(1.1, 16, 12), 0xffb85c, 0, 1.5, 0, true);
      halo.material.transparent = true; halo.material.opacity = 0.1; halo.material.blending = THREE.AdditiveBlending; halo.material.depthWrite = false; scene.add(halo);
      const warm = new THREE.PointLight(0xffb85c, 26, 17, 2); warm.position.set(0, 2.2, 0); scene.add(warm); }
    scene.add(cyl(0.09, 0.09, 1.4, 0x1a1030, 0, 0.7, 0, 6));

    // stepping stones + path border sparkles
    PLACES.filter((p) => p.major).forEach((p) => {
      const len = Math.hypot(p.x, p.z), n = Math.floor(len / 1.35);
      for (let i = 1; i < n; i++) { const t = i / n, sx = p.x * t, sz = p.z * t;
        const stone = pCyl(0.52, 0.58, 0.12, i % 2 ? 0xfff3dd : 0xe6dcff, sx, groundY(sx, sz) + 0.1, sz, 10);
        stone.receiveShadow = true; scene.add(stone);
        if (i % 2 === 0) scene.add(pBall(0.1, 0xffd93d, sx + 0.95, groundY(sx, sz) + 0.18, sz, true));
      }
    });
    // plaza: benches, planters, banner poles
    [[-3.6, 2.8, 0.8], [3.6, 2.8, -0.8], [0, -4.1, Math.PI]].forEach(([bx, bz, ry]) => { const b = bench(bx, groundY(bx, bz), bz, ry); scene.add(b); });
    [[-3.2, -2.6], [3.2, -2.6]].forEach(([px, pz]) => scene.add(planter(px, groundY(px, pz), pz)));
    scene.add(stringLights(-3.4, 3.4, -3.0, 3.4, 3.4, -3.0, 13));
    [-3.4, 3.4].forEach(px => scene.add(cyl(0.09, 0.11, 3.6, 0x1a1030, px, groundY(px, -3) + 1.8, -3, 8)));

    const placeGroups = PLACES.map((p) => { const g = buildPlace(p); scene.add(g); return g; });

    // Lamps, trees, gold stars
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2 + 0.3, r = 11 + (i % 3) * 7;
      const x = Math.cos(a) * r, z = Math.sin(a) * r, y = groundY(x, z);
      const lamp = new THREE.Group(); lamp.position.set(x, y, z);
      lamp.add(cyl(0.08, 0.08, 2.2, 0x1a1030, 0, 1.1, 0, 6));
      lamp.add(ball(0.34, 0xffd98a, 0, 2.4, 0, true));
      const halo = plain(new THREE.SphereGeometry(0.68, 14, 10), 0xffb85c, 0, 2.4, 0, true);
      halo.material.transparent = true; halo.material.opacity = 0.1; halo.material.blending = THREE.AdditiveBlending; halo.material.depthWrite = false;
      lamp.add(halo);
      if (i % 2 === 0) { const warm = new THREE.PointLight(0xffb85c, 11, 10, 2); warm.position.set(0, 2.6, 0); lamp.add(warm); }
      scene.add(lamp);
    }
    for (let i = 0; i < 20; i++) {
      const a = (i / 20) * Math.PI * 2 + 0.7, r = 23 + (i % 2) * 7;
      const x = Math.cos(a) * r, z = Math.sin(a) * r, y = groundY(x, z);
      if (PLACES.some((p) => Math.hypot(p.x - x, p.z - z) < 6)) continue;
      const tree = new THREE.Group(); tree.position.set(x, y, z);
      tree.add(cyl(0.22, 0.3, 1.2, 0x6b4226, 0, 0.6, 0, 8));
      tree.add(ball(1.15, i % 2 ? 0xa68fd0 : 0x7fbfa5, 0, 2, 0));
      scene.add(tree);
    }
    // flowers + grass tufts (instanced, cheap)
    {
      const flowerGeo = new THREE.SphereGeometry(0.14, 8, 6);
      const flowers = new THREE.InstancedMesh(flowerGeo, new THREE.MeshBasicMaterial({ color: 0xffffff }), 280);
      const grassGeo = new THREE.ConeGeometry(0.13, 0.38, 6);
      const grass = new THREE.InstancedMesh(grassGeo, toon(0x4da873), 300);
      const m4 = new THREE.Matrix4(), col = new THREE.Color();
      let fi = 0, gi = 0, guard = 0;
      while ((fi < 280 || gi < 300) && guard++ < 9000) {
        const a = Math.random() * Math.PI * 2, r = 3.4 + Math.random() * (R - 4.5);
        const x = Math.cos(a) * r, z = Math.sin(a) * r;
        if (PLACES.some((p) => Math.hypot(p.x - x, p.z - z) < 4.6)) continue;
        if (fi < 280) { m4.makeTranslation(x, groundY(x, z) + 0.24, z); flowers.setMatrixAt(fi, m4); flowers.setColorAt(fi, col.set([0x2ec4b6, 0xffd93d, 0xffffff, 0xcdb4f6, 0xc9a7ff][fi % 5])); fi++; }
        if (gi < 300) { const gx = x + 0.4, gz = z + 0.3; m4.makeTranslation(gx, groundY(gx, gz) + 0.22, gz); grass.setMatrixAt(gi, m4); gi++; }
      }
      flowers.count = fi; grass.count = gi;
      scene.add(flowers, grass);
    }
    // chunky clouds
    const clouds = [];
    for (let i = 0; i < 9; i++) {
      const cloud = new THREE.Group();
      const a = (i / 9) * Math.PI * 2 + 0.4;
      cloud.position.set(Math.cos(a) * (42 + (i % 3) * 12), 20 + (i % 4) * 4.5, Math.sin(a) * (42 + (i % 3) * 12));
      [[0, 0, 0, 2.6], [2.2, -0.3, 0.4, 1.9], [-2.2, -0.4, -0.3, 1.8], [0.8, 0.7, -0.6, 1.6]].forEach(([cx, cy, cz, cr]) => {
        const puff = pBall(cr, i % 2 ? 0x6f639f : 0x8a7bb8, cx, cy, cz); puff.scale.y = 0.62; cloud.add(puff);
      });
      scene.add(cloud); clouds.push(cloud);
    }
    // floating islands with tiny houses/trees
    const islands = [];
    [[-30, 13, -26, 0xc9a7ff], [32, 16, -20, 0x9be3c0], [26, 11, 26, 0xcdb4f6], [-28, 15, 22, 0xffd93d]].forEach(([ix, iy, iz, tint], idx) => {
      const isl = new THREE.Group(); isl.position.set(ix, iy, iz);
      const top = cyl(3.1, 2.7, 0.8, 0x7a68c8, 0, 0, 0, 16); isl.add(top);
      const under = cone(2.7, 3.6, 0x8a6a9a, 0, -2.1, 0); under.rotation.x = Math.PI; isl.add(under);
      isl.add(box(1.7, 1.5, 1.5, 0xfff3dd, -0.7, 1.15, 0));
      isl.add(cone(1.5, 1.1, tint, -0.7, 2.45, 0));
      isl.add(litWindow(0.5, 0.6, -0.7, 1.25, 0.78));
      isl.add(cyl(0.16, 0.22, 1.0, 0x6b4226, 1.4, 0.9, 0.5, 8));
      isl.add(ball(0.95, tint, 1.4, 2.0, 0.5));
      isl.add(pBall(0.22, 0xffe9a8, 0.6, 0.75, -1.3, true));
      scene.add(isl); islands.push({ g: isl, baseY: iy, phase: idx * 1.7 });
    });
    // drifting gold sparkles over the village
    const sparkGeo = new THREE.BufferGeometry(); const sparkPts = [];
    for (let i = 0; i < 150; i++) { const a = Math.random() * Math.PI * 2, r = Math.random() * R; sparkPts.push(Math.cos(a) * r, 0.6 + Math.random() * 5.5, Math.sin(a) * r); }
    sparkGeo.setAttribute("position", new THREE.Float32BufferAttribute(sparkPts, 3));
    const sparkles = new THREE.Points(sparkGeo, new THREE.PointsMaterial({ color: 0xffd93d, size: 0.22, transparent: true, opacity: 0.9 }));
    scene.add(sparkles);

    // ---- Night sky: dense twinkling stars, Moon XVIII, shooting stars ----
    nightSky = new THREE.Group();
    scene.add(nightSky);
    {
      const dotTex = canvasTex(64, 64, (x) => {
        const grad = x.createRadialGradient(32, 32, 1, 32, 32, 30);
        grad.addColorStop(0, "rgba(255,255,255,1)"); grad.addColorStop(0.55, "rgba(255,255,255,0.85)"); grad.addColorStop(1, "rgba(255,255,255,0)");
        x.fillStyle = grad; x.fillRect(0, 0, 64, 64);
      });
      const starCols = [0xffffff, 0xffe9a8, 0xc9a7ff, 0x9be3ff, 0xffd93d].map((c) => new THREE.Color(c));
      const layers = [
        { n: 950, size: 1.15, speed: 1.7, phase: 0 },
        { n: 520, size: 1.8, speed: 2.6, phase: 2.1 },
        { n: 190, size: 2.7, speed: 3.8, phase: 4.4 },
      ];
      layers.forEach(({ n, size, speed, phase }) => {
        const pts = [], cols = [];
        for (let i = 0; i < n; i++) {
          const a = Math.random() * Math.PI * 2;
          const e = -(0.06 + Math.pow(Math.random(), 1.3) * 0.52); // band the down-pitched camera actually sees
          const d = 112;
          pts.push(Math.cos(a) * Math.cos(e) * d, Math.sin(e) * d, Math.sin(a) * Math.cos(e) * d);
          const c = starCols[(Math.random() * starCols.length) | 0];
          cols.push(c.r, c.g, c.b);
        }
        const geo = new THREE.BufferGeometry();
        geo.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
        geo.setAttribute("color", new THREE.Float32BufferAttribute(cols, 3));
        const mat = new THREE.PointsMaterial({ size, map: dotTex, vertexColors: true, transparent: true, opacity: 0.95, depthWrite: false, fog: false, alphaTest: 0.01 });
        nightSky.add(new THREE.Points(geo, mat));
        ANIM.push({ fn: (t) => { mat.opacity = 0.72 + Math.sin(t * speed + phase) * 0.28; mat.size = size * (1 + Math.sin(t * speed * 0.7 + phase) * 0.16); } });
      });
      // big 4-point sparkle stars
      const sparkTex = canvasTex(128, 128, (x, W, H) => {
        x.clearRect(0, 0, W, H);
        const grad = x.createRadialGradient(64, 64, 2, 64, 64, 62);
        grad.addColorStop(0, "rgba(255,255,255,1)"); grad.addColorStop(0.25, "rgba(255,233,168,0.85)"); grad.addColorStop(1, "rgba(255,217,61,0)");
        x.fillStyle = grad;
        x.beginPath();
        x.moveTo(64, 2); x.quadraticCurveTo(70, 52, 126, 64); x.quadraticCurveTo(70, 70, 64, 126);
        x.quadraticCurveTo(58, 70, 2, 64); x.quadraticCurveTo(58, 52, 64, 2);
        x.fill();
      });
      const sp2 = [];
      for (let i = 0; i < 80; i++) {
        const a = Math.random() * Math.PI * 2, e = -(0.08 + Math.pow(Math.random(), 1.3) * 0.46), d = 110;
        sp2.push(Math.cos(a) * Math.cos(e) * d, Math.sin(e) * d, Math.sin(a) * Math.cos(e) * d);
      }
      const sparkGeo2 = new THREE.BufferGeometry();
      sparkGeo2.setAttribute("position", new THREE.Float32BufferAttribute(sp2, 3));
      const sparkMat = new THREE.PointsMaterial({ size: 5.2, map: sparkTex, transparent: true, opacity: 0.9, depthWrite: false, fog: false, blending: THREE.AdditiveBlending });
      nightSky.add(new THREE.Points(sparkGeo2, sparkMat));
      ANIM.push({ fn: (t) => { sparkMat.opacity = 0.62 + Math.sin(t * 2.2) * 0.32; sparkMat.size = 5.2 + Math.sin(t * 1.6) * 0.9; } });

      // Moon XVIII — big gold crescent, canvas-cut so stars shine through the bite
      const moonTex = canvasTex(512, 512, (x, W, H) => {
        x.clearRect(0, 0, W, H);
        const glow = x.createRadialGradient(215, 235, 60, 215, 235, 250);
        glow.addColorStop(0, "rgba(255,217,138,0.5)"); glow.addColorStop(1, "rgba(255,217,138,0)");
        x.fillStyle = glow; x.fillRect(0, 0, W, H);
        x.fillStyle = "#ffe9a8";
        x.beginPath(); x.arc(215, 235, 158, 0, 7); x.fill();
        x.fillStyle = "#f7d98a";
        [[165, 180, 26], [140, 300, 18], [205, 355, 14]].forEach(([cx, cy, r]) => { x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); });
        x.globalCompositeOperation = "destination-out";
        x.beginPath(); x.arc(305, 195, 140, 0, 7); x.fill();
        x.globalCompositeOperation = "source-over";
        x.fillStyle = "rgba(255,233,168,0.92)";
        x.font = '800 44px "Baloo 2",sans-serif'; x.textAlign = "center";
        x.fillText("XVIII", 118, 438);
      });
      const moon = new THREE.Mesh(new THREE.PlaneGeometry(21, 21),
        new THREE.MeshBasicMaterial({ map: moonTex, transparent: true, depthWrite: false, fog: false }));
      moon.position.set(-24, -17.5, -86);
      nightSky.add(moon);
      ANIM.push({ fn: (t) => { moon.position.y = -17.5 + Math.sin(t * 0.35) * 0.7; } });

      // occasional shooting star
      const shootTex = canvasTex(256, 32, (x, W, H) => {
        const grad = x.createLinearGradient(0, 0, W, 0);
        grad.addColorStop(0, "rgba(255,255,255,0)"); grad.addColorStop(0.75, "rgba(201,167,255,0.55)"); grad.addColorStop(1, "rgba(255,255,255,1)");
        x.fillStyle = grad; x.fillRect(0, H / 2 - 3, W, 6);
        const head = x.createRadialGradient(W - 8, H / 2, 1, W - 8, H / 2, 16);
        head.addColorStop(0, "rgba(255,255,255,1)"); head.addColorStop(1, "rgba(255,255,255,0)");
        x.fillStyle = head; x.fillRect(W - 32, 0, 32, H);
      });
      const shoot = new THREE.Mesh(new THREE.PlaneGeometry(17, 2.1),
        new THREE.MeshBasicMaterial({ map: shootTex, transparent: true, opacity: 0, depthWrite: false, fog: false, blending: THREE.AdditiveBlending }));
      shoot.rotation.z = -0.42;
      nightSky.add(shoot);
      ANIM.push({ fn: (t) => {
        const cyc = t % 9; // streaks for ~1.4s every 9s, alternating sides
        if (cyc > 1.4) { shoot.material.opacity = 0; return; }
        const k = cyc / 1.4, flip = Math.floor(t / 9) % 2 === 0 ? 1 : -1;
        shoot.position.set(flip * (-52 + k * 78), 0 - k * 17, -92);
        shoot.rotation.z = flip * -0.42;
        shoot.scale.x = flip;
        shoot.material.opacity = Math.sin(k * Math.PI) * 0.95;
      } });
    }

    // Avatar: cloaked Glitch — face, hair puffs, trim, swinging arms
    const avatar = new THREE.Group();
    const cloak = cone(0.66, 1.55, 0x2e8a7a, 0, 0.78, 0); avatar.add(cloak);
    const trim = plain(new THREE.TorusGeometry(0.6, 0.09, 8, 24), 0xd4af37, 0, 0.14, 0, true); trim.rotation.x = Math.PI / 2; avatar.add(trim);
    const belt = plain(new THREE.TorusGeometry(0.42, 0.07, 8, 24), 0x2e1a4a, 0, 0.92, 0); belt.rotation.x = Math.PI / 2; avatar.add(belt);
    avatar.add(ball(0.38, 0x8a5a3b, 0, 1.52, 0.1)); // face
    avatar.add(pBall(0.055, 0x14092b, -0.14, 1.56, 0.45, true)); avatar.add(pBall(0.055, 0x14092b, 0.14, 1.56, 0.45, true)); // eyes
    avatar.add(pBall(0.09, 0xc9a7ff, -0.24, 1.44, 0.4, true)); avatar.add(pBall(0.09, 0xc9a7ff, 0.24, 1.44, 0.4, true)); // blush
    avatar.add(pBall(0.34, 0x24104d, 0, 1.78, -0.06)); // hair cap
    avatar.add(pBall(0.24, 0x5a2e8a, -0.36, 1.92, 0)); avatar.add(pBall(0.24, 0x5a2e8a, 0.36, 1.92, 0)); // puffs
    avatar.add(pBall(0.11, 0xffd93d, -0.36, 2.12, 0.12, true)); avatar.add(pBall(0.11, 0xffd93d, 0.36, 2.12, 0.12, true)); // star clips
    const hood = cone(0.46, 0.85, 0x1f6a5c, 0, 2.02, -0.22); hood.rotation.x = 0.35; avatar.add(hood);
    avatar.add(ball(0.17, 0xd4af37, 0, 1.12, 0.48, true)); // gold charm
    const armL = new THREE.Group(); armL.position.set(-0.48, 1.18, 0); armL.add(cone(0.17, 0.72, 0x2e8a7a, 0, -0.3, 0)); armL.add(pBall(0.13, 0x8a5a3b, 0, -0.68, 0)); avatar.add(armL);
    const armR = new THREE.Group(); armR.position.set(0.48, 1.18, 0); armR.add(cone(0.17, 0.72, 0x2e8a7a, 0, -0.3, 0)); armR.add(pBall(0.13, 0x8a5a3b, 0, -0.68, 0)); avatar.add(armR);
    avatar.add(pBall(0.16, 0x2e1a4a, -0.22, 0.08, 0.32)); avatar.add(pBall(0.16, 0x2e1a4a, 0.22, 0.08, 0.32)); // shoes
    avatar.traverse((o) => { if (o.isMesh) o.castShadow = true; });
    scene.add(avatar);
    // companion: little white cat with collar + bell + tail
    const companion = new THREE.Group();
    companion.add(ball(0.36, 0xffffff, 0, 0.42, 0));
    companion.add(ball(0.3, 0xffffff, 0, 0.82, 0.14));
    companion.add(cone(0.15, 0.36, 0xf3e6cf, -0.19, 1.18, 0.1));
    companion.add(cone(0.15, 0.36, 0xf3e6cf, 0.19, 1.18, 0.1));
    companion.add(pBall(0.05, 0x14092b, -0.11, 0.86, 0.42, true)); companion.add(pBall(0.05, 0x14092b, 0.11, 0.86, 0.42, true));
    companion.add(pBall(0.045, 0x2ec4b6, 0, 0.78, 0.44, true));
    const collar = plain(new THREE.TorusGeometry(0.26, 0.06, 8, 20), 0x2ec4b6, 0, 0.62, 0.1); collar.rotation.x = Math.PI / 2.3; companion.add(collar);
    companion.add(pBall(0.1, 0xffd93d, 0, 0.48, 0.36, true));
    const catTail = plain(new THREE.TorusGeometry(0.34, 0.09, 8, 18, Math.PI * 1.2), 0xffffff, 0, 0.45, -0.34); catTail.rotation.set(0.4, 0.3, 1.9); companion.add(catTail);
    companion.traverse((o) => { if (o.isMesh) o.castShadow = true; });
    scene.add(companion);

    const state = {
      pos: new THREE.Vector3(0, 0, 5), target: null, heading: Math.PI,
      keys: {}, comp: new THREE.Vector3(1, 0, 6.5), trail: [], pendingPlace: null,
    };
    // Destination marker: gold ring where you clicked, pulses till arrival.
    const marker = new THREE.Group();
    const markerRing = plain(new THREE.TorusGeometry(0.62, 0.09, 8, 28), 0xffd93d, 0, 0, 0, true);
    markerRing.rotation.x = Math.PI / 2; marker.add(markerRing);
    marker.add(pBall(0.16, 0x2ec4b6, 0, 0.05, 0, true));
    marker.visible = false; scene.add(marker);
    const setTarget = (x, z, place = null) => {
      const d = Math.hypot(x, z), max = R - 2;
      const tx = d > max ? (x / d) * max : x, tz = d > max ? (z / d) * max : z;
      state.target = new THREE.Vector3(tx, 0, tz);
      state.pendingPlace = place;
      marker.position.set(tx, groundY(tx, tz) + 0.16, tz);
      marker.visible = true;
    };
    const clearTarget = () => { state.target = null; state.pendingPlace = null; marker.visible = false; };
    // Click/tap a building (or its pill/dot): Glitch walks to the near side,
    // then the Enter prompt appears on arrival — no teleport-entering.
    const walkToPlace = (place) => {
      let dx = state.pos.x - place.x, dz = state.pos.z - place.z;
      const len = Math.hypot(dx, dz);
      if (len < 0.5) { dx = 0; dz = 1; } else { dx /= len; dz /= len; }
      const stand = place.major ? 4.6 : 3.4;
      setSelected(null); setReadout(place);
      setTarget(place.x + dx * stand, place.z + dz * stand, place);
    };
    walkToRef.current = walkToPlace;

    // WASD + arrows + numpad (8/2/4/6 cardinals, 7/9/1/3 diagonals, 5 stop).
    // e.code distinguishes numpad digits from the top row.
    const KEYMAP = {
      KeyW: "up", ArrowUp: "up", Numpad8: "up",
      KeyS: "down", ArrowDown: "down", Numpad2: "down",
      KeyA: "left", ArrowLeft: "left", Numpad4: "left",
      KeyD: "right", ArrowRight: "right", Numpad6: "right",
      Numpad7: "upleft", Numpad9: "upright", Numpad1: "downleft", Numpad3: "downright",
    };
    const onKey = (down) => (e) => {
      if (e.code === "Numpad5") { if (down) { clearTarget(); setSelected(null); } return; }
      const dir = KEYMAP[e.code] ||
        KEYMAP[{ w: "KeyW", a: "KeyA", s: "KeyS", d: "KeyD" }[e.key?.toLowerCase()]];
      if (!dir) return;
      e.preventDefault();
      state.keys[dir] = down;
      if (down) setSelected(null);
    };
    const kd = onKey(true), ku = onKey(false);
    const onBlur = () => { state.keys = {}; };
    window.addEventListener("keydown", kd);
    window.addEventListener("keyup", ku);
    window.addEventListener("blur", onBlur);

    const ray = new THREE.Raycaster();
    let downAt = null;
    const onDown = (e) => { downAt = [e.clientX, e.clientY]; };
    const onUp = (e) => {
      if (!downAt || Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) > 8) return;
      const rect = renderer.domElement.getBoundingClientRect();
      const ndc = new THREE.Vector2(
        ((e.clientX - rect.left) / rect.width) * 2 - 1,
        -((e.clientY - rect.top) / rect.height) * 2 + 1);
      ray.setFromCamera(ndc, camera);
      const hitPlace = ray.intersectObjects(placeGroups, true)[0];
      if (hitPlace?.object.userData.place) { walkToPlace(hitPlace.object.userData.place); return; }
      const hitGround = ray.intersectObject(ground)[0];
      if (hitGround) { setSelected(null); setTarget(hitGround.point.x, hitGround.point.z); }
    };
    renderer.domElement.addEventListener("pointerdown", onDown);
    renderer.domElement.addEventListener("pointerup", onUp);
    renderer.domElement.addEventListener("pointercancel", () => { downAt = null; });

    const onResize = () => {
      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.fov = mount.clientWidth < mount.clientHeight ? 62 : 44;
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    };
    window.addEventListener("resize", onResize);

    const clock = new THREE.Clock();
    let raf, frame = 0;
    const labelVec = new THREE.Vector3();
    const animate = () => {
      raf = requestAnimationFrame(animate);
      if (document.hidden) return;
      const dt = Math.min(clock.getDelta(), 0.1); // 0.1 cap: low-fps phones/tablets walk in real time, not slow-mo
      const t = clock.elapsedTime;
      frame++;

      // Movement: WASD / arrows / numpad, or point-and-click target
      const move = new THREE.Vector3();
      const k = state.keys;
      if (k.up || k.upleft || k.upright) move.z -= 1;
      if (k.down || k.downleft || k.downright) move.z += 1;
      if (k.left || k.upleft || k.downleft) move.x -= 1;
      if (k.right || k.upright || k.downright) move.x += 1;
      if (move.lengthSq() > 0) { if (state.target) clearTarget(); move.normalize(); }
      else if (state.target) {
        move.copy(state.target).sub(state.pos); move.y = 0;
        if (move.length() < 0.3) {
          const arrived = state.pendingPlace;
          clearTarget(); move.set(0, 0, 0);
          if (arrived) { setSelected(arrived); setReadout(arrived); } // Enter prompt
        } else move.normalize();
      }
      if (marker.visible) { const s = 1 + Math.sin(t * 6) * 0.16; marker.scale.set(s, 1, s); }
      const walking = move.lengthSq() > 0;
      if (walking) {
        // point-and-click across the planet shouldn't take forever
        const speed = state.target
          ? Math.min(10.5, 6.5 + state.target.distanceTo(state.pos) * 0.22) : 6.5;
        state.pos.addScaledVector(move, dt * speed);
        const d = Math.hypot(state.pos.x, state.pos.z), max = R - 1.6;
        if (d > max) { state.pos.x *= max / d; state.pos.z *= max / d; }
        state.heading = Math.atan2(move.x, move.z);
      }
      const bob = walking ? Math.abs(Math.sin(t * 10)) * 0.14 : Math.sin(t * 2) * 0.04;
      avatar.position.set(state.pos.x, groundY(state.pos.x, state.pos.z) + bob, state.pos.z);
      avatar.rotation.y += ((state.heading - avatar.rotation.y + Math.PI * 3) % (Math.PI * 2) - Math.PI) * Math.min(1, dt * 10);

      // Companion trails with lag
      state.trail.push(state.pos.clone());
      if (state.trail.length > 26) state.trail.shift();
      const tail = state.trail[0] || state.pos;
      state.comp.lerp(new THREE.Vector3(tail.x + 0.9, 0, tail.z + 0.6), Math.min(1, dt * 4));
      companion.position.set(state.comp.x,
        groundY(state.comp.x, state.comp.z) + Math.abs(Math.sin(t * 8)) * 0.1, state.comp.z);

      armL.rotation.x = walking ? Math.sin(t * 10) * 0.65 : Math.sin(t * 2) * 0.08;
      armR.rotation.x = walking ? -Math.sin(t * 10) * 0.65 : -Math.sin(t * 2) * 0.08;
      catTail.rotation.z = 1.9 + Math.sin(t * 6) * 0.22;
      clouds.forEach((c, i) => { c.position.x += dt * (0.35 + (i % 3) * 0.14); if (c.position.x > 70) c.position.x = -70; });
      islands.forEach(({ g: ig, baseY, phase }) => { ig.position.y = baseY + Math.sin(t * 0.7 + phase) * 0.55; ig.rotation.y = Math.sin(t * 0.22 + phase) * 0.14; });
      sparkles.rotation.y = t * 0.03;
      sparkles.position.y = Math.sin(t * 0.9) * 0.25;
      ANIM.forEach((a) => a.fn(t));

      // Floaty buildings + beacon pulse
      placeGroups.forEach((g, i) => {
        g.position.y = groundY(g.position.x, g.position.z) + Math.sin(t * 1.4 + i) * 0.07;
      });

      // Isometric follow camera
      const camTarget = new THREE.Vector3(state.pos.x, groundY(state.pos.x, state.pos.z) + 1.2, state.pos.z);
      camera.position.lerp(new THREE.Vector3(
        state.pos.x * 0.4, 21, state.pos.z * 0.4 + 30), Math.min(1, dt * 3));
      camera.lookAt(camTarget);
      if (nightSky) nightSky.position.set(camera.position.x, 0, camera.position.z - 32);

      // Near-place prompt + pill labels (throttled)
      if (frame % 6 === 0) {
        let nearPlace = null, nearDist = 5.6;
        PLACES.forEach((p) => {
          const d = Math.hypot(p.x - state.pos.x, p.z - state.pos.z);
          if (d < nearDist) { nearDist = d; nearPlace = p; }
        });
        if (nearPlace?.id !== nearRef.current?.id) {
          nearRef.current = nearPlace; setNear(nearPlace);
          if (nearPlace) setReadout(nearPlace);
        }
        setLabels(PLACES.map((p) => {
          const labelH = p.major ? (p.kind === "radio" ? 7.4 : 6.6) : 4.1;
          labelVec.set(p.x, groundY(p.x, p.z) + labelH, p.z).project(camera);
          const sx = (labelVec.x * 0.5 + 0.5) * 100;
          const sy = (-labelVec.y * 0.5 + 0.5) * 100;
          const dist = Math.hypot(p.x - state.pos.x, p.z - state.pos.z);
          return {
            ...p, // clamp pill centre so edge labels never clip off phone screens
            sx: p.major ? Math.min(76, Math.max(24, sx)) : Math.min(94, Math.max(6, sx)), sy,
            behind: labelVec.z > 1 || sx < -6 || sx > 106 || sy < 10.5 || sy > 97 ||
              dist > (p.major ? 36 : 31),
          };
        }));
      }
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("keydown", kd);
      window.removeEventListener("keyup", ku);
      window.removeEventListener("blur", onBlur);
      walkToRef.current = null;
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      mount.removeChild(renderer.domElement);
    };
  }, [navigate]);

  const focusPlace = selected || near;
  return (
    <div className="world3d">
      <div className="world3d-canvas" ref={mountRef} />
      {labels.filter((l) => !l.behind).map((l) =>
        l.major ? (
          <button key={l.id} className="world3d-pill" data-place={l.id}
            style={{ left: `${l.sx}%`, top: `${l.sy}%` }}
            onMouseEnter={() => setReadout(l)} onFocus={() => setReadout(l)}
            onClick={() => (walkToRef.current ? walkToRef.current(l) : navigate(l.route))}>
            {l.label}
          </button>
        ) : (
          <button key={l.id} data-place={l.id}
            className={`world3d-dot${selected?.id === l.id ? " is-selected" : ""}`}
            style={{ left: `${l.sx}%`, top: `${l.sy}%` }}
            aria-label={`${l.label} — minor spot, tap for its story`}
            onMouseEnter={() => setReadout(l)} onFocus={() => setReadout(l)}
            onClick={() => (walkToRef.current ? walkToRef.current(l) : (setSelected(l), setReadout(l)))}>
            <span className="world3d-dot-pin" aria-hidden="true" />
            <span className="world3d-dot-label">{l.label}</span>
          </button>
        )
      )}
      <div className="world3d-hud">
        <span className="world3d-title">☾ Mikaverse Map — Hexchange 3D</span>
        <span className="world3d-hint">click / tap ground to walk · WASD · arrows · numpad · tap a place, Glitch walks over</span>
        <Link className="world3d-back" to="/">← desktop</Link>
      </div>
      <p className="world3d-readout" role="status" aria-live="polite">
        {readout ? (
          <><strong>{readout.label}</strong><span>{readout.blurb}</span></>
        ) : (
          <span>explore the Mikaverse — every place has a story</span>
        )}
      </p>
      <p className="world3d-transmission">{WORLD.transmissions[transmission]}</p>
      <footer className="world3d-hintbar">
        tap the ground to walk · tap a landmark and Glitch heads over · secrets hide in the scenery ✦
      </footer>
      {focusPlace && (focusPlace.route ? (
        <button className="world3d-enter" onClick={() => navigate(focusPlace.route)}>
          Enter {focusPlace.label} →
        </button>
      ) : (
        <button className="world3d-enter" onClick={() => setSelected(null)}>
          keep exploring ✦
        </button>
      ))}
    </div>
  );
}
