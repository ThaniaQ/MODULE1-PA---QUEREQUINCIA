const scene = new THREE.Scene();
scene.background = new THREE.Color(0xaaaaaa);

const camera = new THREE.PerspectiveCamera(30, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(8, 4.2, 10);
camera.lookAt(0, 1.2, 0);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Floor
const fGeo = new THREE.BoxGeometry(6.1, 0.2, 6.1);
const fMat = new THREE.MeshStandardMaterial({ color: 0x008080, flatShading: true });
const floor = new THREE.Mesh(fGeo, fMat);
floor.position.set(0, -0.1, 0);
scene.add(floor);

// Carpet
const cGeo = new THREE.BoxGeometry(5, 0.25, 3.5);
const cMat = new THREE.MeshStandardMaterial({ color: 0x3333333, flatShading: true });
const carpet = new THREE.Mesh(cGeo, cMat);
carpet.position.set(0.3, -0.1, 0.1);
scene.add(carpet);

// bed
const bGeo = new THREE.BoxGeometry(2.4, 0.6, 4);
const bMat = new THREE.MeshStandardMaterial({ color: 0xfffffff});
const bed = new THREE.Mesh(bGeo, bMat);
bed.position.set(-1.5, 0, -1);
scene.add(bed);

// bed - 'Blanket'
const blGeo = new THREE.BoxGeometry(2.6, 1.2, 0.5);
const blMat = new THREE.MeshStandardMaterial({ color: 0xadd8e6, flatShading: true });
const blanket = new THREE.Mesh(blGeo, blMat);
blanket.position.set(-1.5, -0.2, -1.7);
scene.add(blanket);

// bed - 'Pillow'
const pGeo = new THREE.BoxGeometry(2, 1.4, 0.7);
const pMat = new THREE.MeshStandardMaterial({ color: 0xffffff, flatShading: true });
const pillow = new THREE.Mesh(pGeo, pMat);
pillow.position.set(-1.4, -0.2, -2.3);
scene.add(pillow);

// Back wall
const wGeo = new THREE.BoxGeometry(6, 3, 0.2);
const wMat = new THREE.MeshStandardMaterial({ color: 0xFFA500, flatShading: true });
const bWall = new THREE.Mesh(wGeo, wMat);
bWall.position.set(0, 1.5, -3);
scene.add(bWall);

// Side wall
const sWall = new THREE.Mesh(wGeo, wMat);
sWall.rotation.y = Math.PI / 2;
sWall.position.set(-3, 1.5, 0);
scene.add(sWall);

// Window - Frame
const wdGeo = new THREE.BoxGeometry(3, -1.4, 0.2);
const wdMat = new THREE.MeshStandardMaterial({ color: 0xFFA500, flatShading: true });
const wFrame = new THREE.Mesh(wdGeo, wdMat);
wFrame.position.set(1.3, 1.8, -2.87);
scene.add(wFrame);

// Window - Glass
const gGeo = new THREE.BoxGeometry(3, 1.4, 0.1);
const gMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 0.6, flatShading: true, metalness: 0.3, roughness: 0.2 });
const gFrame = new THREE.Mesh(gGeo, gMat);
gFrame.position.set(1.3, 1.8, -2.94);
scene.add(gFrame);

//spotlight
const light = new THREE.SpotLight(0xffffff, 1.4, 10, Math.PI / 6, 0.3, 1);
light.position.set(1.3, 2.5, -5);
light.target.position.set(1.3, 1, -2.5);
scene.add(light);
scene.add(light.target);

// Laptop (Closed)
const lGeo = new THREE.BoxGeometry(0.9, 0.12, 1.2);
const lMat = new THREE.MeshStandardMaterial({ color: 0xCCCCCCC, flatShading: true });
const laptop = new THREE.Mesh(lGeo, lMat);
laptop.position.set(1.4, 0.7, -2.85);
scene.add(laptop);

// Desk
const dGeo = new THREE.BoxGeometry(3, 0.2, 1.2);
const dMat = new THREE.MeshStandardMaterial({ color: 0x8B4513, flatShading: true });
const desk = new THREE.Mesh(dGeo, dMat);
desk.position.set(1.4, 0.6, -2.75);
scene.add(desk);

// Desk - LegL
const l1Geo = new THREE.BoxGeometry(0.1, 1, 0.98);
const l1Mat = new THREE.MeshStandardMaterial({ color: 0x8B4513, flatShading: true });
const lDesk = new THREE.Mesh(l1Geo, l1Mat);
lDesk.position.set(0.01, 0.2, -2.75);
scene.add(lDesk);

// Desk - LegR
const R1Geo = new THREE.BoxGeometry(0.1, 1, 0.98);
const R1Mat = new THREE.MeshStandardMaterial({ color: 0x8B4513, flatShading: true });
const RDesk = new THREE.Mesh(R1Geo, R1Mat);
RDesk.position.set(2.8, 0.2, -2.75);
scene.add(RDesk);

// Chair
const chGeo = new THREE.BoxGeometry(1, 0.15, 1.2);
const chMat = new THREE.MeshStandardMaterial({ color: 0x8B4513, flatShading: true });
const chair = new THREE.Mesh(chGeo, chMat);
chair.position.set(1.4, 0.35, -2.85);
scene.add(chair);

// Chair - LegL
const l2Geo = new THREE.BoxGeometry(0.1, 0.3, 0.98);
const l2Mat = new THREE.MeshStandardMaterial({ color: 0x8B4513, flatShading: true });
const lChair = new THREE.Mesh(l2Geo, l2Mat);
lChair.position.set(1.0, 0.2, -2.85);
scene.add(lChair);

// Chair - LegR
const r2Geo = new THREE.BoxGeometry(0.1, 0.3, 0.98);
const r2Mat = new THREE.MeshStandardMaterial({ color: 0x8B4513, flatShading: true });
const rChair = new THREE.Mesh(r2Geo, r2Mat);
rChair.position.set(1.7, 0.2, -2.85);
scene.add(rChair);

const dirLight = new THREE.DirectionalLight(0xffffff, 1.7);
dirLight.position.set(5, 10, 7);
scene.add(dirLight);

function animate() {
requestAnimationFrame(animate);
renderer.render(scene, camera);
}

animate();