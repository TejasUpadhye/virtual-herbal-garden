// Plant Database with GLB models
const plantsData = [
    {
        id: 'tulsi',
        name: 'Tulsi (Holy Basil)',
        scientific: 'Ocimum sanctum',
        model: 'models/tulsi.glb',
        image: 'images/tulsi.jpg',
        color: 0x2ecc71,
        icon: 'leaf',
        scale: 2.5,
        benefits: 'Boosts immunity, reduces stress, treats respiratory disorders, and has powerful anti-inflammatory properties. Known as the "Queen of Herbs" in Ayurveda.',
        uses: 'Used in teas, worship, traditional medicine for colds, coughs, and fever. Leaves can be consumed fresh or dried.',
        fact: 'Tulsi is considered sacred in Hinduism and is often planted in courtyards of Hindu houses. It is believed to purify the air and ward off negative energy.'
    },
    {
        id: 'ashwagandha',
        name: 'Ashwagandha',
        scientific: 'Withania somnifera',
        model: 'models/Ahwagandha.glb',
        image: 'images/ashwagandha.jpg',
        color: 0xe67e22,
        icon: 'mortar-pestle',
        scale: 2.0,
        benefits: 'Reduces stress and anxiety, increases stamina, improves concentration, boosts testosterone in men, and enhances overall vitality.',
        uses: 'Root powder used in Ayurvedic medicine, capsules, teas. Often mixed with milk and honey for better absorption.',
        fact: 'Ashwagandha means "smell of horse" in Sanskrit, referring to its unique smell and legendary ability to increase strength like a horse!'
    },
    {
        id: 'turmeric',
        name: 'Turmeric (Haldi)',
        scientific: 'Curcuma longa',
        model: 'models/Turmeric.glb',
        image: 'images/turmeric.jpg',
        color: 0xf39c12,
        icon: 'seedling',
        scale: 2.2,
        benefits: 'Powerful anti-inflammatory and antioxidant, improves brain function, reduces heart disease risk, fights depression, and delays aging.',
        uses: 'Spice in cooking, golden milk, face masks for glowing skin, wound healing. Key ingredient in curry powder and traditional ceremonies.',
        fact: 'Turmeric has been used in India for over 4,000 years! Its active compound curcumin is one of the most studied natural compounds in modern science.'
    },
    {
        id: 'cinnamon',
        name: 'Cinnamon (Dalchini)',
        scientific: 'Cinnamomum verum',
        model: 'models/Cinnamon.glb',
        image: 'images/cinnamon.jpg',
        color: 0x8b4513,
        icon: 'tree',
        scale: 2.0,
        benefits: 'Lowers blood sugar, reduces inflammation, powerful antioxidant, fights bacterial and fungal infections, protects heart health.',
        uses: 'Spice in cooking, teas, traditional medicine for diabetes. Bark used in Ayurvedic formulations and aromatherapy.',
        fact: 'Cinnamon was once more valuable than gold! Ancient Egyptians used it in their embalming process, and it was a prized gift for monarchs.'
    },
    {
        id: 'cardamom',
        name: 'Cardamom (Elaichi)',
        scientific: 'Elettaria cardamomum',
        model: 'models/Cardamom.glb',
        image: 'images/cardamom.jpg',
        color: 0x90ee90,
        icon: 'leaf',
        scale: 2.3,
        benefits: 'Aids digestion, freshens breath, lowers blood pressure, improves oral health, has anti-cancer properties, detoxifies body.',
        uses: 'Spice in chai, desserts, curries. Seeds used in traditional medicine for digestive issues and as mouth freshener.',
        fact: 'Known as the "Queen of Spices", cardamom is the third most expensive spice in the world after saffron and vanilla!'
    },
    {
        id: 'clove',
        name: 'Clove (Laung)',
        scientific: 'Syzygium aromaticum',
        model: 'models/clove.glb',
        image: 'images/clove.jpg',
        color: 0x654321,
        icon: 'spa',
        scale: 2.0,
        benefits: 'Natural painkiller, antibacterial properties, improves liver health, regulates blood sugar, promotes bone health, reduces stomach ulcers.',
        uses: 'Used in cooking, dental care for toothaches, essential oils, traditional medicine for digestive issues and respiratory problems.',
        fact: 'Clove oil contains eugenol, which is 400 times more powerful as an antioxidant than blueberries and is used in dental procedures!'
    }
];

// Three.js Scene Setup
let scene, camera, renderer, controls;
let plantMeshes = [];
let currentPlantIndex = 0;
let isAutoTour = false;
let autoTourInterval = null;

// Initialize the 3D scene
function initScene() {
    const container = document.getElementById('gardenCanvas');
    
    // Scene with gradient background
    scene = new THREE.Scene();
    
    // Create realistic sky gradient
    const canvas = document.createElement('canvas');
    canvas.width = 2;
    canvas.height = 512;
    const context = canvas.getContext('2d');
    const gradient = context.createLinearGradient(0, 0, 0, 512);
    gradient.addColorStop(0, '#1e3a5f');
    gradient.addColorStop(0.3, '#4a7ba7');
    gradient.addColorStop(0.6, '#87ceeb');
    gradient.addColorStop(1, '#e6f2ff');
    context.fillStyle = gradient;
    context.fillRect(0, 0, 2, 512);
    
    const backgroundTexture = new THREE.CanvasTexture(canvas);
    scene.background = backgroundTexture;
    scene.fog = new THREE.Fog(0x87ceeb, 30, 150);
    
    // Camera positioned for garden overview
    camera = new THREE.PerspectiveCamera(
        60,
        container.clientWidth / container.clientHeight,
        0.1,
        1000
    );
    camera.position.set(0, 12, 25);
    camera.lookAt(0, 0, 0);
    
    // Renderer with enhanced settings
    renderer = new THREE.WebGLRenderer({ 
        canvas: container, 
        antialias: true,
        alpha: true,
        powerPreference: "high-performance"
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    renderer.outputEncoding = THREE.sRGBEncoding;
    
    // Enhanced lighting setup
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);
    
    // Main sun light
    const sunLight = new THREE.DirectionalLight(0xfff5e6, 1.2);
    sunLight.position.set(15, 25, 15);
    sunLight.castShadow = true;
    sunLight.shadow.camera.left = -25;
    sunLight.shadow.camera.right = 25;
    sunLight.shadow.camera.top = 25;
    sunLight.shadow.camera.bottom = -25;
    sunLight.shadow.mapSize.width = 2048;
    sunLight.shadow.mapSize.height = 2048;
    sunLight.shadow.bias = -0.0001;
    scene.add(sunLight);
    
    // Fill light (blue-ish for sky reflection)
    const fillLight = new THREE.DirectionalLight(0xb3d9ff, 0.4);
    fillLight.position.set(-15, 10, -15);
    scene.add(fillLight);
    
    // Hemisphere light for natural ambient
    const hemiLight = new THREE.HemisphereLight(0x87ceeb, 0x4a7c2c, 0.6);
    scene.add(hemiLight);
    
    // Rim light for depth
    const rimLight = new THREE.DirectionalLight(0xffffff, 0.3);
    rimLight.position.set(0, 5, -15);
    scene.add(rimLight);
    
    // Create massive detailed garden layout
    createComplexGarden();
    
    // Add environmental elements
    createTrees();
    createFences();
    createStonePathway();
    createWaterFeature();
    createGardenBench();
    createFlowerBeds();
    createBirds();
    
    // Create plants in circular arrangement
    createPlants();
    
    // Add particles for ambiance
    createParticles();
    
    // Controls with wider range for large garden
    controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.minDistance = 8;
    controls.maxDistance = 80;
    controls.maxPolarAngle = Math.PI / 2.1;
    controls.enablePan = true;
    controls.panSpeed = 1.5;
    
    // Animation loop
    animate();
    
    // Handle window resize
    window.addEventListener('resize', onWindowResize);
}

// Create complex garden layout
function createComplexGarden() {
    // Main grass ground (huge)
    const groundGeometry = new THREE.PlaneGeometry(200, 200, 50, 50);
    const groundMaterial = new THREE.MeshStandardMaterial({ 
        color: 0x3d5a2c,
        roughness: 0.95,
        metalness: 0.05
    });
    
    // Add some height variation for realism
    const positions = groundGeometry.attributes.position;
    for (let i = 0; i < positions.count; i++) {
        positions.setZ(i, Math.random() * 0.2);
    }
    groundGeometry.computeVertexNormals();
    
    const ground = new THREE.Mesh(groundGeometry, groundMaterial);
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -2;
    ground.receiveShadow = true;
    scene.add(ground);
    
    // Add grass texture appearance with multiple ground layers
    for (let i = 0; i < 5; i++) {
        const patchSize = 15 + Math.random() * 10;
        const patchGeometry = new THREE.CircleGeometry(patchSize, 32);
        const patchMaterial = new THREE.MeshStandardMaterial({ 
            color: new THREE.Color().setHSL(0.3, 0.4 + Math.random() * 0.2, 0.25 + Math.random() * 0.1),
            roughness: 0.9
        });
        const patch = new THREE.Mesh(patchGeometry, patchMaterial);
        patch.rotation.x = -Math.PI / 2;
        patch.position.set(
            (Math.random() - 0.5) * 60,
            -1.98,
            (Math.random() - 0.5) * 60
        );
        patch.receiveShadow = true;
        scene.add(patch);
    }
}

// Create stone pathway through garden
function createStonePathway() {
    const pathStones = [];
    const pathLength = 40;
    const stoneSpacing = 2.5;
    
    for (let i = 0; i < pathLength / stoneSpacing; i++) {
        // Main path
        const stoneGeometry = new THREE.CylinderGeometry(
            0.8 + Math.random() * 0.3,
            0.8 + Math.random() * 0.3,
            0.15,
            6
        );
        const stoneMaterial = new THREE.MeshStandardMaterial({ 
            color: 0x8a8a8a,
            roughness: 0.8,
            metalness: 0.1
        });
        const stone = new THREE.Mesh(stoneGeometry, stoneMaterial);
        stone.position.set(
            i * stoneSpacing - pathLength / 2,
            -1.92,
            0 + (Math.random() - 0.5) * 0.5
        );
        stone.rotation.y = Math.random() * Math.PI;
        stone.receiveShadow = true;
        stone.castShadow = true;
        scene.add(stone);
        
        // Side paths
        if (i % 5 === 0) {
            for (let j = 1; j <= 3; j++) {
                const sideStone = stone.clone();
                sideStone.position.z = j * 2.5;
                scene.add(sideStone);
                
                const sideStone2 = stone.clone();
                sideStone2.position.z = -j * 2.5;
                scene.add(sideStone2);
            }
        }
    }
}

// Create decorative trees around the garden
function createTrees() {
    const treePositions = [
        [-25, -20], [-25, 20], [25, -20], [25, 20],
        [-35, 0], [35, 0], [0, -30], [0, 30],
        [-20, -30], [20, -30], [-20, 30], [20, 30]
    ];
    
    treePositions.forEach(pos => {
        // Tree trunk
        const trunkGeometry = new THREE.CylinderGeometry(0.5, 0.7, 6, 8);
        const trunkMaterial = new THREE.MeshStandardMaterial({ 
            color: 0x4a3520,
            roughness: 0.9
        });
        const trunk = new THREE.Mesh(trunkGeometry, trunkMaterial);
        trunk.position.set(pos[0], 1, pos[1]);
        trunk.castShadow = true;
        trunk.receiveShadow = true;
        scene.add(trunk);
        
        // Tree foliage (multiple spheres for bushy look)
        const foliageColors = [0x2d5016, 0x3d6b1f, 0x4d7c28];
        for (let i = 0; i < 5; i++) {
            const foliageGeometry = new THREE.SphereGeometry(
                2 + Math.random() * 1.5,
                16,
                16
            );
            const foliageMaterial = new THREE.MeshStandardMaterial({ 
                color: foliageColors[Math.floor(Math.random() * foliageColors.length)],
                roughness: 0.7,
                metalness: 0.1
            });
            const foliage = new THREE.Mesh(foliageGeometry, foliageMaterial);
            foliage.position.set(
                pos[0] + (Math.random() - 0.5) * 2,
                4 + i * 0.8 + Math.random() * 0.5,
                pos[1] + (Math.random() - 0.5) * 2
            );
            foliage.castShadow = true;
            foliage.receiveShadow = true;
            scene.add(foliage);
        }
    });
}

// Create garden fences
function createFences() {
    const fenceHeight = 2;
    const fenceSpacing = 2;
    const gardenSize = 45;
    
    // Wooden fence material
    const postMaterial = new THREE.MeshStandardMaterial({ 
        color: 0x6b4423,
        roughness: 0.9
    });
    
    const railMaterial = new THREE.MeshStandardMaterial({ 
        color: 0x8b5a3c,
        roughness: 0.85
    });
    
    // Create fence on all four sides
    for (let side = 0; side < 4; side++) {
        const isHorizontal = side % 2 === 0;
        const sign = side < 2 ? 1 : -1;
        
        for (let i = -gardenSize / 2; i < gardenSize / 2; i += fenceSpacing) {
            // Fence post
            const postGeometry = new THREE.BoxGeometry(0.15, fenceHeight, 0.15);
            const post = new THREE.Mesh(postGeometry, postMaterial);
            
            if (isHorizontal) {
                post.position.set(i, fenceHeight / 2 - 2, sign * gardenSize / 2);
            } else {
                post.position.set(sign * gardenSize / 2, fenceHeight / 2 - 2, i);
            }
            
            post.castShadow = true;
            post.receiveShadow = true;
            scene.add(post);
            
            // Fence rails
            const railGeometry = new THREE.BoxGeometry(
                isHorizontal ? fenceSpacing : 0.08,
                0.08,
                isHorizontal ? 0.08 : fenceSpacing
            );
            
            for (let j = 0; j < 3; j++) {
                const rail = new THREE.Mesh(railGeometry, railMaterial);
                const railY = -1.5 + j * 0.6;
                
                if (isHorizontal) {
                    rail.position.set(i + fenceSpacing / 2, railY, sign * gardenSize / 2);
                } else {
                    rail.position.set(sign * gardenSize / 2, railY, i + fenceSpacing / 2);
                }
                
                rail.castShadow = true;
                scene.add(rail);
            }
        }
    }
}

// Create water feature (small pond)
function createWaterFeature() {
    // Pond
    const pondGeometry = new THREE.CylinderGeometry(4, 4.5, 0.3, 32);
    const pondMaterial = new THREE.MeshStandardMaterial({ 
        color: 0x4a90c0,
        roughness: 0.1,
        metalness: 0.6,
        transparent: true,
        opacity: 0.8
    });
    const pond = new THREE.Mesh(pondGeometry, pondMaterial);
    pond.position.set(-15, -1.85, 15);
    pond.receiveShadow = true;
    scene.add(pond);
    
    // Pond edge (stones)
    for (let i = 0; i < 20; i++) {
        const angle = (Math.PI * 2 / 20) * i;
        const stoneGeometry = new THREE.DodecahedronGeometry(0.4, 0);
        const stoneMaterial = new THREE.MeshStandardMaterial({ 
            color: 0x7a7a7a,
            roughness: 0.9
        });
        const stone = new THREE.Mesh(stoneGeometry, stoneMaterial);
        stone.position.set(
            -15 + Math.cos(angle) * 4.3,
            -1.8,
            15 + Math.sin(angle) * 4.3
        );
        stone.rotation.set(
            Math.random() * Math.PI,
            Math.random() * Math.PI,
            Math.random() * Math.PI
        );
        stone.castShadow = true;
        scene.add(stone);
    }
}

// Create garden bench
function createGardenBench() {
    const benchMaterial = new THREE.MeshStandardMaterial({ 
        color: 0x8b4513,
        roughness: 0.8
    });
    
    // Bench seat
    const seatGeometry = new THREE.BoxGeometry(3, 0.2, 0.8);
    const seat = new THREE.Mesh(seatGeometry, benchMaterial);
    seat.position.set(18, -0.9, -18);
    seat.castShadow = true;
    seat.receiveShadow = true;
    scene.add(seat);
    
    // Bench back
    const backGeometry = new THREE.BoxGeometry(3, 1.2, 0.15);
    const back = new THREE.Mesh(backGeometry, benchMaterial);
    back.position.set(18, -0.3, -18.4);
    back.rotation.x = -0.2;
    back.castShadow = true;
    scene.add(back);
    
    // Bench legs
    for (let i = 0; i < 4; i++) {
        const legGeometry = new THREE.BoxGeometry(0.15, 0.8, 0.15);
        const leg = new THREE.Mesh(legGeometry, benchMaterial);
        leg.position.set(
            18 + (i % 2 === 0 ? -1.3 : 1.3),
            -1.4,
            -18 + (i < 2 ? -0.3 : 0.3)
        );
        leg.castShadow = true;
        scene.add(leg);
    }
}

// Create colorful flower beds
function createFlowerBeds() {
    const flowerBedPositions = [
        [-10, -15], [10, -15], [-10, 15], [10, 15]
    ];
    
    flowerBedPositions.forEach(pos => {
        // Raised bed border
        const borderGeometry = new THREE.BoxGeometry(6, 0.3, 6);
        const borderMaterial = new THREE.MeshStandardMaterial({ 
            color: 0x4a3520,
            roughness: 0.9
        });
        const border = new THREE.Mesh(borderGeometry, borderMaterial);
        border.position.set(pos[0], -1.85, pos[1]);
        border.receiveShadow = true;
        scene.add(border);
        
        // Soil
        const soilGeometry = new THREE.BoxGeometry(5.8, 0.2, 5.8);
        const soilMaterial = new THREE.MeshStandardMaterial({ 
            color: 0x3d2817,
            roughness: 0.95
        });
        const soil = new THREE.Mesh(soilGeometry, soilMaterial);
        soil.position.set(pos[0], -1.65, pos[1]);
        soil.receiveShadow = true;
        scene.add(soil);
        
        // Random flowers
        const flowerColors = [0xff69b4, 0xff0000, 0xffff00, 0xff8c00, 0x9370db, 0xff1493];
        for (let i = 0; i < 20; i++) {
            const flowerGeometry = new THREE.SphereGeometry(0.15, 8, 8);
            const flowerMaterial = new THREE.MeshStandardMaterial({ 
                color: flowerColors[Math.floor(Math.random() * flowerColors.length)],
                roughness: 0.5,
                emissive: flowerColors[Math.floor(Math.random() * flowerColors.length)],
                emissiveIntensity: 0.2
            });
            const flower = new THREE.Mesh(flowerGeometry, flowerMaterial);
            flower.position.set(
                pos[0] + (Math.random() - 0.5) * 5,
                -1.5,
                pos[1] + (Math.random() - 0.5) * 5
            );
            flower.castShadow = true;
            scene.add(flower);
            
            // Flower stem
            const stemGeometry = new THREE.CylinderGeometry(0.02, 0.02, 0.4, 4);
            const stemMaterial = new THREE.MeshStandardMaterial({ color: 0x228b22 });
            const stem = new THREE.Mesh(stemGeometry, stemMaterial);
            stem.position.set(flower.position.x, -1.7, flower.position.z);
            scene.add(stem);
        }
    });
}

// Create animated birds
function createBirds() {
    const birdGeometry = new THREE.ConeGeometry(0.2, 0.4, 4);
    const birdMaterial = new THREE.MeshStandardMaterial({ 
        color: 0x000000,
        roughness: 0.7
    });
    
    for (let i = 0; i < 5; i++) {
        const bird = new THREE.Mesh(birdGeometry, birdMaterial);
        bird.position.set(
            (Math.random() - 0.5) * 60,
            8 + Math.random() * 10,
            (Math.random() - 0.5) * 60
        );
        bird.rotation.x = Math.PI / 2;
        scene.add(bird);
        
        // Store for animation
        bird.userData = {
            speed: 0.5 + Math.random() * 0.5,
            radius: 15 + Math.random() * 10,
            angle: Math.random() * Math.PI * 2,
            height: bird.position.y
        };
        
        if (!window.birds) window.birds = [];
        window.birds.push(bird);
    }
}

// Create realistic plants with GLB models - multiple copies in beautiful arrangement
function createPlants() {
    const loader = new THREE.GLTFLoader();
    
    // Create multiple rows of plants for lush garden
    const plantArrangement = [
        // Row 1 - Left side
        { plantIndex: 0, x: -18, z: -8 },  // Tulsi
        { plantIndex: 1, x: -18, z: 0 },   // Ashwagandha
        { plantIndex: 2, x: -18, z: 8 },   // Turmeric
        
        // Row 2 - Center left
        { plantIndex: 3, x: -9, z: -12 },  // Cinnamon
        { plantIndex: 0, x: -9, z: -4 },   // Tulsi
        { plantIndex: 4, x: -9, z: 4 },    // Cardamom
        { plantIndex: 5, x: -9, z: 12 },   // Clove
        
        // Row 3 - Center
        { plantIndex: 1, x: 0, z: -8 },    // Ashwagandha
        { plantIndex: 2, x: 0, z: 0 },     // Turmeric (featured)
        { plantIndex: 3, x: 0, z: 8 },     // Cinnamon
        
        // Row 4 - Center right
        { plantIndex: 4, x: 9, z: -12 },   // Cardamom
        { plantIndex: 5, x: 9, z: -4 },    // Clove
        { plantIndex: 0, x: 9, z: 4 },     // Tulsi
        { plantIndex: 1, x: 9, z: 12 },    // Ashwagandha
        
        // Row 5 - Right side
        { plantIndex: 2, x: 18, z: -8 },   // Turmeric
        { plantIndex: 3, x: 18, z: 0 },    // Cinnamon
        { plantIndex: 4, x: 18, z: 8 },    // Cardamom
        
        // Additional scattered plants for fullness
        { plantIndex: 5, x: -12, z: -14 }, // Clove
        { plantIndex: 0, x: -6, z: 14 },   // Tulsi
        { plantIndex: 1, x: 6, z: -14 },   // Ashwagandha
        { plantIndex: 2, x: 12, z: 14 },   // Turmeric
    ];
    
    plantArrangement.forEach((arrangement, index) => {
        const plant = plantsData[arrangement.plantIndex];
        const x = arrangement.x;
        const z = arrangement.z;
        
        // Create plant group
        const plantGroup = new THREE.Group();
        plantGroup.position.set(x, -1, z);
        
        // Load GLB model
        loader.load(
            plant.model,
            (gltf) => {
                const model = gltf.scene;
                model.scale.set(plant.scale, plant.scale, plant.scale);
                model.position.y = 0;
                
                // Enable shadows for all meshes
                model.traverse((node) => {
                    if (node.isMesh) {
                        node.castShadow = true;
                        node.receiveShadow = true;
                        // Enhance materials
                        if (node.material) {
                            node.material.metalness = 0.1;
                            node.material.roughness = 0.6;
                        }
                    }
                });
                
                plantGroup.add(model);
                plantGroup.userData.model = model;
            },
            undefined,
            (error) => {
                console.error(`Error loading ${plant.name}:`, error);
                // Fallback: create simple placeholder
                createFallbackPlant(plantGroup, plant);
            }
        );
        
        // Add spotlight for dramatic effect
        const spotLight = new THREE.SpotLight(plant.color, 0.5);
        spotLight.position.set(0, 8, 0);
        spotLight.angle = Math.PI / 6;
        spotLight.penumbra = 0.3;
        spotLight.decay = 2;
        spotLight.distance = 15;
        spotLight.target = plantGroup;
        scene.add(spotLight);
        plantGroup.userData.spotlight = spotLight;
        
        // Add floating particles around plant
        createPlantParticles(plantGroup, plant.color);
        
        // Store reference with unique ID
        plantGroup.userData.plant = plant;
        plantGroup.userData.index = index;
        plantGroup.userData.uniqueId = `${plant.id}_${index}`;
        plantMeshes.push(plantGroup);
        scene.add(plantGroup);
    });
    
    // Initialize navigation to focus on center plant
    setTimeout(() => {
        navigateToPlant(9); // Center Turmeric plant
    }, 500);
}

// Create fallback plant if GLB fails to load
function createFallbackPlant(plantGroup, plant) {
    const geometry = new THREE.SphereGeometry(1, 32, 32);
    const material = new THREE.MeshStandardMaterial({ 
        color: plant.color,
        roughness: 0.5,
        metalness: 0.3
    });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.y = 1;
    mesh.castShadow = true;
    plantGroup.add(mesh);
}

// Create floating particles around each plant
function createPlantParticles(plantGroup, color) {
    const particleCount = 30;
    const positions = new Float32Array(particleCount * 3);
    
    for (let i = 0; i < particleCount * 3; i += 3) {
        const radius = 2 + Math.random() * 1;
        const angle = Math.random() * Math.PI * 2;
        positions[i] = Math.cos(angle) * radius;
        positions[i + 1] = Math.random() * 4;
        positions[i + 2] = Math.sin(angle) * radius;
    }
    
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    
    const particleMaterial = new THREE.PointsMaterial({
        color: color,
        size: 0.15,
        transparent: true,
        opacity: 0.6,
        sizeAttenuation: true
    });
    
    const particles = new THREE.Points(particleGeometry, particleMaterial);
    plantGroup.add(particles);
    plantGroup.userData.particles = particles;
}

// Create particle system for ambiance
function createParticles() {
    const particleCount = 200;
    const positions = new Float32Array(particleCount * 3);
    
    for (let i = 0; i < particleCount * 3; i += 3) {
        positions[i] = (Math.random() - 0.5) * 50;
        positions[i + 1] = Math.random() * 20;
        positions[i + 2] = (Math.random() - 0.5) * 50;
    }
    
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    
    const particleMaterial = new THREE.PointsMaterial({
        color: 0xffffff,
        size: 0.1,
        transparent: true,
        opacity: 0.6
    });
    
    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);
}

// Animation loop
function animate() {
    requestAnimationFrame(animate);
    
    const time = Date.now() * 0.001;
    
    // Animate birds flying
    if (window.birds) {
        window.birds.forEach(bird => {
            bird.userData.angle += bird.userData.speed * 0.01;
            bird.position.x = Math.cos(bird.userData.angle) * bird.userData.radius;
            bird.position.z = Math.sin(bird.userData.angle) * bird.userData.radius;
            bird.position.y = bird.userData.height + Math.sin(time * 2) * 0.5;
            bird.rotation.z = -bird.userData.angle;
        });
    }
    
    // Animate plants
    plantMeshes.forEach((plant, index) => {
        // Gentle rotation
        if (plant.userData.model) {
            plant.userData.model.rotation.y = time * 0.3;
        }
        
        // Animate glow
        const glow = plant.userData.glow;
        if (glow) {
            glow.material.opacity = 0.3 + Math.sin(time * 2 + index) * 0.2;
            glow.rotation.z = time * 0.5;
        }
        
        // Animate ring
        const ring = plant.userData.ring;
        if (ring) {
            ring.rotation.z = time * 0.5;
            ring.position.y = 0.1 + Math.sin(time * 2 + index) * 0.05;
        }
        
        // Animate particles
        const particles = plant.userData.particles;
        if (particles) {
            particles.rotation.y = time * 0.2;
            const positions = particles.geometry.attributes.position.array;
            for (let i = 1; i < positions.length; i += 3) {
                positions[i] += Math.sin(time + i) * 0.01;
                if (positions[i] > 4) positions[i] = 0;
            }
            particles.geometry.attributes.position.needsUpdate = true;
        }
        
        // Animate spotlight
        const spotlight = plant.userData.spotlight;
        if (spotlight) {
            if (index === currentPlantIndex) {
                spotlight.intensity = 0.8 + Math.sin(time * 3) * 0.2;
            } else {
                spotlight.intensity = 0.3;
            }
        }
        
        // Highlight current plant with floating animation
        if (index === currentPlantIndex) {
            plant.position.y = -1 + Math.sin(time * 1.5) * 0.15;
        } else {
            plant.position.y = -1;
        }
    });
    
    controls.update();
    renderer.render(scene, camera);
}

// Window resize handler
function onWindowResize() {
    const container = document.getElementById('gardenCanvas');
    camera.aspect = container.clientWidth / container.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(container.clientWidth, container.clientHeight);
}

// Navigate to specific plant
function navigateToPlant(index) {
    if (index < 0 || index >= plantMeshes.length) return;
    
    currentPlantIndex = index;
    const plantMesh = plantMeshes[index];
    const plant = plantMesh.userData.plant;
    
    // Update camera position to focus on plant
    const targetPosition = plantMesh.position.clone();
    targetPosition.y += 2;
    
    // Animate camera
    const startPosition = camera.position.clone();
    const endPosition = new THREE.Vector3(
        targetPosition.x + 5 * Math.cos(plantMesh.rotation.y),
        targetPosition.y + 3,
        targetPosition.z + 5 * Math.sin(plantMesh.rotation.y)
    );
    
    let progress = 0;
    const animationDuration = 1000;
    const startTime = Date.now();
    
    function animateCamera() {
        const currentTime = Date.now();
        progress = Math.min((currentTime - startTime) / animationDuration, 1);
        
        // Easing function
        const eased = 1 - Math.pow(1 - progress, 3);
        
        camera.position.lerpVectors(startPosition, endPosition, eased);
        camera.lookAt(targetPosition);
        controls.target.copy(targetPosition);
        
        if (progress < 1) {
            requestAnimationFrame(animateCamera);
        }
    }
    
    animateCamera();
    
    // Update UI
    updatePlantInfo(plant, index);
    updatePlantList();
    document.querySelector('.current-plant').textContent = index + 1;
}

// Update plant information overlay
function updatePlantInfo(plant, index) {
    document.getElementById('currentPlantName').textContent = plant.name;
    document.getElementById('currentPlantScientific').textContent = plant.scientific;
    const benefitsEl = document.getElementById('currentPlantBenefits');
    if (benefitsEl) {
        benefitsEl.textContent = plant.benefits;
    }
    document.getElementById('currentPlantNum').textContent = index + 1;
    
    document.getElementById('viewDetailsBtn').onclick = () => {
        showPlantModal(plant.id);
    };
}

// Show plant tooltip on navigation
let tooltipTimeout;
function showPlantTooltip(name, scientific) {
    const tooltip = document.getElementById('plantTooltip');
    document.getElementById('tooltipName').textContent = name;
    document.getElementById('tooltipScientific').textContent = scientific;
    tooltip.classList.add('show');
    
    clearTimeout(tooltipTimeout);
    tooltipTimeout = setTimeout(() => {
        tooltip.classList.remove('show');
    }, 2000);
}

// Update plant list sidebar - show unique plants only
function updatePlantList() {
    const listContainer = document.getElementById('plantList');
    listContainer.innerHTML = '';
    
    // Get unique plants with their garden counts
    const uniquePlants = plantsData.map((plant, index) => {
        // Count how many times this plant appears in garden
        const count = plantMeshes.filter(mesh => 
            mesh.userData.plant && mesh.userData.plant.id === plant.id
        ).length;
        return { ...plant, originalIndex: index, count };
    });
    
    uniquePlants.forEach((plant, displayIndex) => {
        const item = document.createElement('div');
        const isActive = currentPlantIndex === plant.originalIndex;
        item.className = `plant-item ${isActive ? 'active' : ''}`;
        item.innerHTML = `
            <i class="fas fa-${plant.icon}" style="font-size: 1.8rem;"></i>
            <div class="plant-item-info">
                <h4>${plant.name}</h4>
                <p style="font-size: 0.75rem; opacity: 0.9;">${plant.scientific}</p>
                <span style="font-size: 0.7rem; color: #fff; background: ${isActive ? 'rgba(255,255,255,0.2)' : 'rgba(124, 179, 66, 0.8)'}; padding: 2px 8px; border-radius: 10px; display: inline-block; margin-top: 4px;">
                    ${plant.count} in garden
                </span>
            </div>
        `;
        item.onclick = () => {
            // Find first instance of this plant
            const firstInstance = plantMeshes.findIndex(mesh => 
                mesh.userData.plant && mesh.userData.plant.id === plant.id
            );
            if (firstInstance !== -1) {
                navigateToPlant(firstInstance);
            }
        };
        listContainer.appendChild(item);
    });
}

// Show detailed plant modal
function showPlantModal(plantId) {
    const plant = plantsData.find(p => p.id === plantId);
    if (!plant) return;
    
    const modal = document.getElementById('plantModal');
    document.getElementById('modalPlantName').textContent = plant.name;
    document.getElementById('modalScientific').textContent = plant.scientific;
    document.getElementById('modalBenefits').textContent = plant.benefits;
    document.getElementById('modalUses').textContent = plant.uses;
    document.getElementById('modalFact').textContent = plant.fact;
    document.getElementById('modalPlantImage').src = plant.image;
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    document.getElementById('plantModal').style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Navigation controls
function navigatePrevious() {
    const newIndex = currentPlantIndex > 0 ? currentPlantIndex - 1 : plantMeshes.length - 1;
    navigateToPlant(newIndex);
}

function navigateNext() {
    const newIndex = currentPlantIndex < plantMeshes.length - 1 ? currentPlantIndex + 1 : 0;
    navigateToPlant(newIndex);
}

// Auto tour functionality
function toggleAutoTour() {
    const btn = document.getElementById('autoTourBtn');
    
    if (autoTourInterval) {
        clearInterval(autoTourInterval);
        autoTourInterval = null;
        btn.innerHTML = '<i class="fas fa-play"></i> Auto Tour';
        btn.style.background = 'rgba(255, 255, 255, 0.95)';
        btn.style.color = 'var(--primary-green)';
    } else {
        autoTourInterval = setInterval(() => {
            navigateNext();
        }, 5000);
        btn.innerHTML = '<i class="fas fa-pause"></i> Pause Tour';
        btn.style.background = 'var(--primary-green)';
        btn.style.color = 'white';
    }
}

function resetView() {
    navigateToPlant(0);
    if (autoTourInterval) {
        toggleAutoTour();
    }
}

function toggleFullscreen() {
    const container = document.getElementById('gardenContainer');
    const btn = document.getElementById('fullscreenBtn');
    
    if (!document.fullscreenElement) {
        container.requestFullscreen().then(() => {
            btn.innerHTML = '<i class="fas fa-compress"></i> Exit Fullscreen';
        });
    } else {
        document.exitFullscreen().then(() => {
            btn.innerHTML = '<i class="fas fa-expand"></i> Fullscreen';
        });
    }
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
    // Hide loading screen
    setTimeout(() => {
        document.getElementById('loadingScreen').style.display = 'none';
    }, 2000);
    
    // Initialize 3D scene
    initScene();
    
    // Setup event listeners
    document.getElementById('navLeft').addEventListener('click', navigatePrevious);
    document.getElementById('navRight').addEventListener('click', navigateNext);
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            navigatePrevious();
        } else if (e.key === 'ArrowRight') {
            navigateNext();
        } else if (e.key === 'Escape') {
            closeModal();
        }
    });
    
    // Modal close
    document.querySelector('.close-modal').addEventListener('click', closeModal);
    document.getElementById('plantModal').addEventListener('click', (e) => {
        if (e.target.id === 'plantModal') closeModal();
    });
    
    // Initialize plant counter after plants load
    setTimeout(() => {
        document.querySelector('.total-plants').textContent = plantMeshes.length;
        document.getElementById('currentPlantNum').textContent = currentPlantIndex + 1;
    }, 1000);
});
