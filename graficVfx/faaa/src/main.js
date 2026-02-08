import './style.css';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/Addons.js';
import { color } from 'three/tsl';
// import { directionalLight } from 'three';
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';


const gltfLoader = new GLTFLoader();
gltfLoader.load('wooden_box.glb',(gltf)=>{
  scene.add(gltf.scene)
})

const rgbeLoader = new RGBELoader();

rgbeLoader.load(
  'https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/1k/zwartkops_pit_1k.hdr',
  (texture) => {
    texture.mapping = THREE.EquirectangularReflectionMapping;

    scene.environment = texture;   // 🔥 lighting
    // scene.background = texture;    // (optional) background
  }
);


const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera( 75, window.innerWidth / window.innerHeight, 0.1, 1000 );
scene.add(camera)

const loader = new THREE.TextureLoader()
const boxColor = loader.load("color.jpg")
const roughness = loader.load("roughness.jpg")
const normal = loader.load("normal.jpg")
const normal2 = loader.load("normal2.jpg")




camera.position.z = 5;

const target = document.querySelector('#draw');
const renderer = new THREE.WebGLRenderer({canvas: target, antialias: true});
renderer.setSize( window.innerWidth, window.innerHeight );

window.addEventListener('resize',()=>{
  renderer.setSize(window.innerWidth,window.innerHeight)
  camera.aspect = window.innerWidth / window.innerHeight
  camera.updateProjectionMatrix();
})

const ambient = new THREE.AmbientLight(0xffffff, 1);
scene.add(ambient);

const sun = new THREE.DirectionalLight(0xffffff, 1);
sun.position.set(1, 1, 1);
scene.add(sun);



//controlls
const controls = new OrbitControls( camera, renderer.domElement );
controls.enableDamping = true
controls.dampingFactor = 0.25;
controls.enableZoom = true

function animate(){
  window.requestAnimationFrame( animate );
  renderer.render(scene,camera)
  // mesh.rotation.x += 0.01;
  // mesh.rotation.y += 0.01;
  controls.update()
}

animate()