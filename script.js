const scene = new THREE.Scene();

const geometry = new THREE.BoxGeometry(2, 2, 2);
const material = new THREE.MeshBasicMaterial({ color: 0xff0000 });

const box = new THREE.Mesh(geometry, material);
scene.add(box);

const size = {
    width: 700,
    height: 500
};

const camera = new THREE.PerspectiveCamera(
    75,
    size.width / size.height
);
camera.position.z = 5;
camera.position.x = 2;
scene.add(camera);

// ✅ Correct canvas id
const target = document.querySelector('#webGl');

// ✅ Correct renderer
const renderer = new THREE.WebGLRenderer({
    canvas: target
});

renderer.setSize(size.width, size.height);
renderer.render(scene, camera);
