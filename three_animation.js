document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('three-canvas');
    const heroSection = document.getElementById('hero');

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, heroSection.clientWidth / heroSection.clientHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true });
    renderer.setSize(heroSection.clientWidth, heroSection.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);

    // Add a subtle ambient light
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    // Add a directional light for better shading
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(1, 1, 1).normalize();
    scene.add(directionalLight);

    // Create an Icosahedron geometry
    const geometry = new THREE.IcosahedronGeometry(1, 0); // radius, detail

    // Create a material for the wireframe
    const material = new THREE.MeshBasicMaterial({
        color: 0x64ffda, // Accent green from new palette
        wireframe: true,
        transparent: true,
        opacity: 0.7
    });

    // Create the mesh and add it to the scene
    const icosahedron = new THREE.Mesh(geometry, material);
    scene.add(icosahedron);

    // Camera position
    camera.position.z = 3;

    // Animation loop
    const animate = () => {
        requestAnimationFrame(animate);

        // Rotate the icosahedron
        icosahedron.rotation.x += 0.002;
        icosahedron.rotation.y += 0.003;

        renderer.render(scene, camera);
    };

    animate();

    // Handle window resize
    window.addEventListener('resize', () => {
        camera.aspect = heroSection.clientWidth / heroSection.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(heroSection.clientWidth, heroSection.clientHeight);
        renderer.setPixelRatio(window.devicePixelRatio);
    });
});