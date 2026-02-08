// Scene
let scene = new THREE.Scene()

//Camera
let camera = new THREE.PerspectiveCamera(75,window.innerWidth/window.innerHeight,.5,1000)
camera.position.z = 4
scene.add(camera)

let geometry = new THREE.BoxGeometry(1,1,1)
let material = new THREE.MeshBasicMaterial({color:0x00ff00})
let mesh = new THREE.Mesh(geometry,material)
scene.add(mesh)



//Renderer
const target = document.querySelector('#draw')
let renderer = new THREE.WebGLRenderer({canvas:target,antilias:true})
renderer.setSize(window.innerWidth,window.innerHeight)
renderer.render(scene,camera)

let clock = new THREE.Clock()
function animate(){
    window.requestAnimationFrame(animate)
    renderer.render(scene,camera)
    // mesh.rotation.x = clock.getElapsedTime() *12
    mesh.rotation.y = clock.getElapsedTime() *2
}

animate()