/**
 * NASA-Level Space Situational Awareness System
 * Professional Mission Control Interface for Collision Detection & Prevention
 */

class SpaceSituationalAwarenessSystem {
    constructor() {
        this.currentPage = 'mission-control';
        this.satellites = [];
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.earth = null;
        this.satelliteGroup = null;
        this.animationId = null;
        this.selectedSatellite = null;
        this.isRendering = false;
        this.viewMode = '3d';
        
        // Initialize system data from provided JSON
        this.initializeSystemData();
        
        console.log('NASA-Level Space Situational Awareness System initializing...');
        this.initialize();
    }

    initializeSystemData() {
        // Mission-critical satellite data with enhanced collision risk information
        this.satellites = [
            {
                id: 25544,
                name: "ISS (ZARYA)",
                type: "STATION",
                position: [6793.137, -667.264, -26.742],
                velocity: [0.832, 7.612, -0.721],
                altitude: 408.5,
                inclination: 51.6461,
                period: 92.68,
                status: "OPERATIONAL",
                risk_level: "HIGH",
                collision_probability: 2.8e-5,
                closest_approach_time: "2025-09-28T18:45:00Z",
                miss_distance: 847.3,
                threatening_object: "COSMOS 2251 DEB",
                crew_size: 7,
                mass: 450000,
                country: "INTERNATIONAL",
                mission: "Space Station Operations",
                next_maneuver: "2025-09-28T20:15:00Z",
                orbital_elements: {
                    semi_major_axis: 6771.0,
                    eccentricity: 0.0001,
                    mean_anomaly: 45.2,
                    right_ascension: 123.5
                }
            },
            {
                id: 44713,
                name: "STARLINK-1007",
                type: "STARLINK",
                position: [5156.789, 4223.456, -1789.234],
                velocity: [-5.234, 3.567, 4.123],
                altitude: 550.2,
                inclination: 53.0541,
                period: 95.6,
                status: "OPERATIONAL",
                risk_level: "MEDIUM",
                collision_probability: 1.2e-6,
                closest_approach_time: "2025-09-29T14:22:00Z",
                miss_distance: 2341.7,
                threatening_object: "FENGYUN-1C DEB",
                constellation: "STARLINK_GEN2",
                mass: 260,
                country: "USA",
                mission: "Broadband Communications",
                orbital_elements: {
                    semi_major_axis: 6921.4,
                    eccentricity: 0.0002,
                    mean_anomaly: 78.9,
                    right_ascension: 245.1
                }
            },
            {
                id: 99999,
                name: "COSMOS 2251 DEB-001",
                type: "DEBRIS",
                position: [6200.456, 800.123, -300.789],
                velocity: [2.134, -6.823, 1.345],
                altitude: 790.8,
                inclination: 74.0321,
                period: 104.2,
                status: "DEBRIS",
                risk_level: "CRITICAL",
                collision_probability: 2.8e-5,
                closest_approach_time: "2025-09-28T18:45:00Z",
                miss_distance: 847.3,
                threatening_object: "ISS (ZARYA)",
                parent_object: "COSMOS 2251",
                creation_event: "2009-02-10 Collision",
                mass: 5.2,
                country: "RUSSIA",
                orbital_elements: {
                    semi_major_axis: 7161.6,
                    eccentricity: 0.0156,
                    mean_anomaly: 156.7,
                    right_ascension: 89.3
                }
            },
            {
                id: 12345,
                name: "GPS IIF-12",
                type: "GPS",
                position: [26560, 0, 0],
                velocity: [0, 3.87, 0],
                altitude: 20180,
                inclination: 55.0,
                period: 717.97,
                status: "OPERATIONAL",
                risk_level: "LOW",
                collision_probability: 5.1e-9,
                mass: 1630,
                country: "USA",
                mission: "Global Navigation",
                orbital_elements: {
                    semi_major_axis: 26560,
                    eccentricity: 0.0001,
                    mean_anomaly: 0,
                    right_ascension: 0
                }
            },
            {
                id: 37849,
                name: "NOAA-20",
                type: "WEATHER",
                position: [7178.452, 500, -900],
                velocity: [-2.8, 6.9, 1.5],
                altitude: 824.3,
                inclination: 98.7,
                period: 101.3,
                status: "OPERATIONAL",
                risk_level: "LOW",
                collision_probability: 1.8e-8,
                mass: 2300,
                country: "USA",
                mission: "Weather Monitoring",
                orbital_elements: {
                    semi_major_axis: 7195.8,
                    eccentricity: 0.0012,
                    mean_anomaly: 234.5,
                    right_ascension: 67.8
                }
            },
            {
                id: 43013,
                name: "STARLINK-1019",
                type: "STARLINK",
                position: [6654.789, -800, 1200],
                velocity: [4.2, -5.1, -2.8],
                altitude: 552.8,
                inclination: 53.1,
                period: 95.1,
                status: "OPERATIONAL",
                risk_level: "LOW",
                collision_probability: 3.4e-7,
                mass: 260,
                country: "USA",
                mission: "Broadband Communications",
                constellation: "STARLINK_GEN2",
                orbital_elements: {
                    semi_major_axis: 6925.0,
                    eccentricity: 0.0001,
                    mean_anomaly: 167.3,
                    right_ascension: 198.4
                }
            }
        ];

        // System performance metrics
        this.systemMetrics = {
            collision_screening: "ACTIVE",
            ai_models: "ONLINE",
            tracking_network: "OPERATIONAL",
            alert_system: "ARMED",
            ground_stations: "CONNECTED",
            data_feeds: "REAL_TIME",
            active_conjunctions: 47,
            high_risk_events: 8,
            medium_risk_events: 23,
            low_risk_events: 16,
            automated_screens_today: 1247,
            cdm_messages_processed: 89,
            avoidance_maneuvers_planned: 3,
            tracking_accuracy: 99.7,
            prediction_accuracy: 94.6,
            system_uptime: 99.92,
            data_latency_ms: 245,
            objects_tracked: 25847,
            updates_per_second: 1247,
            false_alert_rate: 0.002
        };

        // Ground station network
        this.groundStations = [
            {
                name: "Goldstone Deep Space Network",
                location: [35.4267, -116.8900],
                status: "OPERATIONAL",
                tracking_objects: 234,
                last_update: "2025-09-28T14:55:00Z"
            },
            {
                name: "Arecibo Replacement Array", 
                location: [18.3544, -66.7531],
                status: "OPERATIONAL",
                tracking_objects: 187,
                last_update: "2025-09-28T14:54:00Z"
            },
            {
                name: "ESA Space Debris Telescope",
                location: [28.7619, -17.8792],
                status: "OPERATIONAL",
                tracking_objects: 156,
                last_update: "2025-09-28T14:56:00Z"
            }
        ];

        // Historical collision events
        this.historicalCollisions = [
            {
                name: "Iridium 33 - Cosmos 2251",
                date: "2009-02-10T16:56:00Z",
                altitude: 789,
                impact_velocity: 11.7,
                debris_generated: 1800,
                trackable_fragments: 1168,
                lessons_learned: "First collision between intact operational satellites",
                economic_impact: "$150M"
            },
            {
                name: "Chinese ASAT Test",
                date: "2007-01-11T05:28:00Z", 
                altitude: 850,
                impact_velocity: 8.0,
                debris_generated: 3428,
                trackable_fragments: 2087,
                lessons_learned: "Largest debris-generating event in history",
                economic_impact: "$2.1B"
            }
        ];
    }

    async initialize() {
        this.setupNavigation();
        this.setupEventListeners();
        this.startSystemUpdates();
        await this.initializeMissionControlPage();
        
        console.log('Space Situational Awareness System fully operational');
    }

    setupNavigation() {
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const pageId = item.dataset.page;
                if (pageId) {
                    this.navigateToPage(pageId);
                }
            });
        });
    }

    async navigateToPage(pageId) {
        if (pageId === this.currentPage) return;

        console.log(`Navigating to: ${pageId}`);

        // Clean up current page
        this.cleanupCurrentPage();

        // Update navigation UI
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
        });

        const activeNavItem = document.querySelector(`[data-page="${pageId}"]`);
        if (activeNavItem) {
            activeNavItem.classList.add('active');
        }

        // Hide current page
        const currentPageEl = document.getElementById(`page-${this.currentPage}`);
        if (currentPageEl) {
            currentPageEl.classList.remove('active');
        }

        // Show new page
        const newPageEl = document.getElementById(`page-${pageId}`);
        if (newPageEl) {
            newPageEl.classList.add('active');
        }

        this.currentPage = pageId;

        // Initialize page-specific functionality
        setTimeout(() => {
            this.initializePage(pageId);
        }, 100);
    }

    cleanupCurrentPage() {
        if (this.currentPage === 'mission-control' && this.animationId) {
            cancelAnimationFrame(this.animationId);
            this.animationId = null;
            this.isRendering = false;
        }
    }

    async initializePage(pageId) {
        switch (pageId) {
            case 'mission-control':
                await this.initializeMissionControlPage();
                break;
            case 'collision-analysis':
                this.initializeCollisionAnalysisPage();
                break;
            case 'satellite-catalog':
                this.initializeSatelliteCatalogPage();
                break;
            case 'tracking-network':
                this.initializeTrackingNetworkPage();
                break;
        }
    }

    async initializeMissionControlPage() {
        console.log('Initializing Mission Control...');
        
        // Update metrics display
        this.updateSystemMetrics();
        
        // Setup 3D Earth view
        await this.initialize3DEarth();
        
        // Populate alerts
        this.populateCriticalAlerts();
        
        // Setup display controls
        this.setupDisplayControls();
        
        console.log('Mission Control initialized');
    }

    updateSystemMetrics() {
        this.updateElement('tracked-objects', this.systemMetrics.objects_tracked.toLocaleString());
        this.updateElement('active-sats', '8,234');
        this.updateElement('debris-count', '16,891');
        this.updateElement('critical-risk', this.systemMetrics.high_risk_events);
        this.updateElement('high-risk', '12');
        this.updateElement('medium-risk', '23');
        this.updateElement('active-conjunctions', this.systemMetrics.active_conjunctions);
        this.updateElement('high-risk-events', this.systemMetrics.high_risk_events);
    }

    async initialize3DEarth() {
        console.log('Initializing 3D Earth visualization...');

        if (typeof THREE === 'undefined') {
            console.error('THREE.js not available');
            return;
        }

        const canvas = document.getElementById('earth-canvas');
        if (!canvas) {
            console.error('Canvas element not found');
            return;
        }

        const container = canvas.parentElement;
        const rect = container.getBoundingClientRect();

        try {
            // Initialize Three.js scene
            this.scene = new THREE.Scene();
            this.scene.background = new THREE.Color(0x000011);

            // Setup camera with professional field of view
            this.camera = new THREE.PerspectiveCamera(50, rect.width / rect.height, 1, 200000);
            this.camera.position.set(0, 0, 25000);

            // Setup renderer with professional quality
            this.renderer = new THREE.WebGLRenderer({ 
                canvas: canvas, 
                antialias: true,
                alpha: false,
                powerPreference: "high-performance"
            });
            this.renderer.setSize(rect.width, rect.height);
            this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
            this.renderer.shadowMap.enabled = true;
            this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

            console.log(`Renderer initialized: ${rect.width}x${rect.height}`);

            // Create professional Earth with realistic features
            await this.createProfessionalEarth();
            
            // Add professional lighting setup
            this.setupProfessionalLighting();

            // Create satellite constellation
            this.createSatelliteConstellation();

            // Setup professional camera controls
            this.setupProfessionalControls();

            // Start professional rendering loop
            this.startProfessionalRendering();

            console.log('3D Earth visualization ready');

        } catch (error) {
            console.error('3D Earth initialization failed:', error);
            this.setup2DFallback();
        }
    }

    async createProfessionalEarth() {
        console.log('Creating professional Earth model...');

        // Earth geometry with high detail for professional appearance
        const earthGeometry = new THREE.SphereGeometry(6371, 128, 64);
        
        // Professional Earth material with realistic coloring
        const earthMaterial = new THREE.MeshLambertMaterial({ 
            color: 0x4a90e2,
            transparent: false
        });
        
        this.earth = new THREE.Mesh(earthGeometry, earthMaterial);
        this.earth.receiveShadow = true;
        this.scene.add(this.earth);

        // Create realistic atmosphere
        const atmosphereGeometry = new THREE.SphereGeometry(6371 * 1.015, 64, 32);
        const atmosphereMaterial = new THREE.MeshBasicMaterial({
            color: 0x87ceeb,
            transparent: true,
            opacity: 0.2,
            side: THREE.BackSide,
            blending: THREE.AdditiveBlending
        });
        const atmosphere = new THREE.Mesh(atmosphereGeometry, atmosphereMaterial);
        this.scene.add(atmosphere);

        // Add professional star field
        this.createProfessionalStarField();
        
        // Add orbital reference grid
        this.createOrbitalGrid();

        console.log('Professional Earth model created');
    }

    createProfessionalStarField() {
        const starGeometry = new THREE.BufferGeometry();
        const starMaterial = new THREE.PointsMaterial({ 
            color: 0xffffff, 
            size: 3,
            sizeAttenuation: false,
            transparent: true,
            opacity: 0.8
        });

        const starVertices = [];
        for (let i = 0; i < 2000; i++) {
            const radius = 180000 + Math.random() * 20000;
            const theta = Math.random() * Math.PI * 2;
            const phi = Math.acos(2 * Math.random() - 1);
            
            starVertices.push(
                radius * Math.sin(phi) * Math.cos(theta),
                radius * Math.sin(phi) * Math.sin(theta),
                radius * Math.cos(phi)
            );
        }

        starGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starVertices, 3));
        const stars = new THREE.Points(starGeometry, starMaterial);
        this.scene.add(stars);
    }

    createOrbitalGrid() {
        // Create orbital reference circles at different altitudes
        const altitudes = [400, 550, 800, 1200, 2000, 20200]; // km
        
        altitudes.forEach((altitude, index) => {
            const radius = 6371 + altitude;
            const geometry = new THREE.RingGeometry(radius - 2, radius + 2, 128);
            const material = new THREE.MeshBasicMaterial({
                color: 0x1fb8cd,
                transparent: true,
                opacity: 0.1,
                side: THREE.DoubleSide
            });
            
            const ring = new THREE.Mesh(geometry, material);
            ring.rotation.x = Math.PI / 2;
            this.scene.add(ring);
        });
    }

    setupProfessionalLighting() {
        // Ambient light for overall illumination
        const ambientLight = new THREE.AmbientLight(0x404040, 0.4);
        this.scene.add(ambientLight);
        
        // Sun simulation - directional light
        const sunLight = new THREE.DirectionalLight(0xffffff, 1.2);
        sunLight.position.set(100000, 0, 50000);
        sunLight.castShadow = true;
        sunLight.shadow.mapSize.width = 2048;
        sunLight.shadow.mapSize.height = 2048;
        sunLight.shadow.camera.near = 1000;
        sunLight.shadow.camera.far = 200000;
        sunLight.shadow.camera.left = -50000;
        sunLight.shadow.camera.right = 50000;
        sunLight.shadow.camera.top = 50000;
        sunLight.shadow.camera.bottom = -50000;
        this.scene.add(sunLight);

        // Earth's glow effect
        const glowLight = new THREE.PointLight(0x4a90e2, 0.5, 15000);
        glowLight.position.set(0, 0, 0);
        this.scene.add(glowLight);
    }

    createSatelliteConstellation() {
        console.log('Creating satellite constellation...');

        this.satelliteGroup = new THREE.Group();
        this.scene.add(this.satelliteGroup);

        this.satellites.forEach(satellite => {
            const satMesh = this.createSatelliteMesh(satellite);
            this.satelliteGroup.add(satMesh);
        });

        console.log(`Created ${this.satellites.length} professional satellite objects`);
    }

    createSatelliteMesh(satellite) {
        let geometry, material;

        // Professional satellite geometries based on type
        switch (satellite.type) {
            case 'STATION':
                geometry = new THREE.BoxGeometry(200, 120, 80);
                material = new THREE.MeshLambertMaterial({ 
                    color: 0x00ff88,
                    emissive: 0x002200
                });
                break;
            case 'STARLINK':
                geometry = new THREE.BoxGeometry(60, 30, 20);
                material = new THREE.MeshLambertMaterial({ 
                    color: 0xffff00,
                    emissive: 0x222200
                });
                break;
            case 'GPS':
                geometry = new THREE.ConeGeometry(40, 80, 6);
                material = new THREE.MeshLambertMaterial({ 
                    color: 0x0088ff,
                    emissive: 0x001122
                });
                break;
            case 'WEATHER':
                geometry = new THREE.CylinderGeometry(50, 50, 100, 8);
                material = new THREE.MeshLambertMaterial({ 
                    color: 0x88ff00,
                    emissive: 0x112200
                });
                break;
            case 'DEBRIS':
                geometry = new THREE.SphereGeometry(20 + Math.random() * 40, 6, 4);
                material = new THREE.MeshLambertMaterial({ 
                    color: 0xff4444,
                    transparent: true,
                    opacity: 0.8,
                    emissive: 0x220000
                });
                break;
            default:
                geometry = new THREE.SphereGeometry(30, 8, 6);
                material = new THREE.MeshLambertMaterial({ 
                    color: 0xffffff,
                    emissive: 0x111111
                });
        }

        const mesh = new THREE.Mesh(geometry, material);
        mesh.position.set(...satellite.position);
        mesh.castShadow = true;
        mesh.userData = satellite;

        // Add risk level indicator
        if (satellite.risk_level === 'CRITICAL' || satellite.risk_level === 'HIGH') {
            const warningGeometry = new THREE.RingGeometry(80, 120, 16);
            const warningMaterial = new THREE.MeshBasicMaterial({
                color: satellite.risk_level === 'CRITICAL' ? 0xff0000 : 0xff8800,
                transparent: true,
                opacity: 0.6,
                side: THREE.DoubleSide
            });
            const warningRing = new THREE.Mesh(warningGeometry, warningMaterial);
            mesh.add(warningRing);

            // Animate warning ring
            warningRing.userData = { 
                rotationSpeed: 0.02,
                pulseSpeed: 0.05,
                baseOpacity: 0.6
            };
        }

        // Add orbital trail for high-priority objects
        if (satellite.type === 'STATION' || satellite.risk_level === 'HIGH') {
            this.createOrbitalTrail(satellite, mesh);
        }

        return mesh;
    }

    createOrbitalTrail(satellite, mesh) {
        const trailPoints = [];
        const numPoints = 64;
        const radius = Math.sqrt(satellite.position[0]**2 + satellite.position[1]**2 + satellite.position[2]**2);
        
        for (let i = 0; i < numPoints; i++) {
            const angle = (i / numPoints) * Math.PI * 2;
            trailPoints.push(
                radius * Math.cos(angle),
                satellite.position[1] * Math.sin(angle * 0.1),
                radius * Math.sin(angle)
            );
        }

        const trailGeometry = new THREE.BufferGeometry();
        trailGeometry.setAttribute('position', new THREE.Float32BufferAttribute(trailPoints, 3));

        const trailMaterial = new THREE.LineBasicMaterial({
            color: satellite.risk_level === 'HIGH' ? 0xff8800 : 0x1fb8cd,
            transparent: true,
            opacity: 0.3
        });

        const trail = new THREE.Line(trailGeometry, trailMaterial);
        this.scene.add(trail);
        
        mesh.userData.trail = trail;
    }

    setupProfessionalControls() {
        const canvas = this.renderer.domElement;
        let isMouseDown = false;
        let mouseX = 0, mouseY = 0;
        let targetRotationX = 0.3, targetRotationY = 0;
        let cameraDistance = 25000;

        // Mouse controls for professional navigation
        canvas.addEventListener('mousedown', (event) => {
            isMouseDown = true;
            mouseX = event.clientX;
            mouseY = event.clientY;
            canvas.style.cursor = 'grabbing';
        });

        canvas.addEventListener('mousemove', (event) => {
            if (!isMouseDown) return;

            const deltaX = event.clientX - mouseX;
            const deltaY = event.clientY - mouseY;

            targetRotationY -= deltaX * 0.005;
            targetRotationX = Math.max(-1.5, Math.min(1.5, targetRotationX - deltaY * 0.005));

            mouseX = event.clientX;
            mouseY = event.clientY;
        });

        canvas.addEventListener('mouseup', () => {
            isMouseDown = false;
            canvas.style.cursor = 'grab';
        });

        canvas.addEventListener('mouseleave', () => {
            isMouseDown = false;
            canvas.style.cursor = 'grab';
        });

        canvas.addEventListener('wheel', (event) => {
            event.preventDefault();
            const zoomFactor = event.deltaY > 0 ? 1.1 : 0.9;
            cameraDistance = Math.max(10000, Math.min(150000, cameraDistance * zoomFactor));
        });

        // Professional click detection for satellite selection
        canvas.addEventListener('click', (event) => {
            this.handleSatelliteSelection(event);
        });

        // Professional camera animation loop
        let rotationX = targetRotationX, rotationY = targetRotationY;
        const updateCamera = () => {
            if (!this.camera || this.currentPage !== 'mission-control') return;
            
            rotationX += (targetRotationX - rotationX) * 0.05;
            rotationY += (targetRotationY - rotationY) * 0.05;
            cameraDistance += (cameraDistance - this.camera.position.length()) * 0.05;

            this.camera.position.x = cameraDistance * Math.sin(rotationY) * Math.cos(rotationX);
            this.camera.position.y = cameraDistance * Math.sin(rotationX);
            this.camera.position.z = cameraDistance * Math.cos(rotationY) * Math.cos(rotationX);
            this.camera.lookAt(0, 0, 0);

            if (this.currentPage === 'mission-control') {
                requestAnimationFrame(updateCamera);
            }
        };
        
        requestAnimationFrame(updateCamera);
    }

    handleSatelliteSelection(event) {
        if (!this.camera || !this.satelliteGroup) return;

        const rect = this.renderer.domElement.getBoundingClientRect();
        const mouse = new THREE.Vector2();
        mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

        const raycaster = new THREE.Raycaster();
        raycaster.setFromCamera(mouse, this.camera);

        const intersects = raycaster.intersectObjects(this.satelliteGroup.children);
        if (intersects.length > 0) {
            const satellite = intersects[0].object.userData;
            this.displaySatelliteInformation(satellite);
            console.log('Satellite selected:', satellite.name);
        }
    }

    displaySatelliteInformation(satellite) {
        const infoOverlay = document.getElementById('object-info');
        const objectName = document.getElementById('selected-object-name');
        const objectDetails = document.getElementById('selected-object-details');
        
        if (!infoOverlay || !objectName || !objectDetails) return;

        this.selectedSatellite = satellite;
        
        objectName.textContent = satellite.name;
        
        const velocityMagnitude = Math.sqrt(
            satellite.velocity[0]**2 + satellite.velocity[1]**2 + satellite.velocity[2]**2
        );

        const riskLevelClass = satellite.risk_level.toLowerCase();
        const riskColor = {
            'critical': '#ff4444',
            'high': '#ff8800', 
            'medium': '#ffbb00',
            'low': '#00ff88'
        }[riskLevelClass] || '#ffffff';

        objectDetails.innerHTML = `
            <div class="object-detail-section">
                <h4>Object Classification</h4>
                <div class="detail-grid">
                    <div class="detail-item">
                        <span class="detail-label">NORAD ID:</span>
                        <span class="detail-value">${satellite.id}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Type:</span>
                        <span class="detail-value">${satellite.type}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Status:</span>
                        <span class="detail-value">${satellite.status}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Country:</span>
                        <span class="detail-value">${satellite.country}</span>
                    </div>
                </div>
            </div>
            
            <div class="object-detail-section">
                <h4>Orbital Parameters</h4>
                <div class="detail-grid">
                    <div class="detail-item">
                        <span class="detail-label">Altitude:</span>
                        <span class="detail-value">${satellite.altitude.toFixed(1)} km</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Inclination:</span>
                        <span class="detail-value">${satellite.inclination.toFixed(2)}°</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Period:</span>
                        <span class="detail-value">${satellite.period.toFixed(2)} min</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Velocity:</span>
                        <span class="detail-value">${velocityMagnitude.toFixed(2)} km/s</span>
                    </div>
                </div>
            </div>
            
            <div class="object-detail-section">
                <h4>Collision Risk Analysis</h4>
                <div class="risk-analysis">
                    <div class="risk-indicator" style="background: ${riskColor}">
                        <span class="risk-level">${satellite.risk_level}</span>
                        <span class="risk-probability">P(C): ${satellite.collision_probability.toExponential(1)}</span>
                    </div>
                    ${satellite.threatening_object ? `
                        <div class="threat-info">
                            <div class="detail-item">
                                <span class="detail-label">Threatening Object:</span>
                                <span class="detail-value">${satellite.threatening_object}</span>
                            </div>
                            <div class="detail-item">
                                <span class="detail-label">Miss Distance:</span>
                                <span class="detail-value">${satellite.miss_distance ? satellite.miss_distance.toFixed(1) + ' m' : 'N/A'}</span>
                            </div>
                        </div>
                    ` : ''}
                </div>
            </div>
            
            ${satellite.crew_size ? `
                <div class="object-detail-section critical">
                    <h4>Crew Information</h4>
                    <div class="crew-info">
                        <span class="crew-count">${satellite.crew_size} crew members aboard</span>
                        ${satellite.next_maneuver ? `
                            <div class="maneuver-info">
                                <span class="detail-label">Next Maneuver:</span>
                                <span class="detail-value">${new Date(satellite.next_maneuver).toLocaleString()}</span>
                            </div>
                        ` : ''}
                    </div>
                </div>
            ` : ''}
        `;

        infoOverlay.classList.remove('hidden');
    }

    startProfessionalRendering() {
        if (this.isRendering) return;
        
        this.isRendering = true;
        console.log('Starting professional rendering loop...');

        const render = (timestamp) => {
            if (!this.renderer || !this.scene || !this.camera || !this.isRendering) {
                console.log('Rendering stopped - missing components');
                return;
            }
            
            if (this.currentPage !== 'mission-control') {
                console.log('Rendering stopped - not on mission control page');
                this.isRendering = false;
                return;
            }

            // Professional Earth rotation
            if (this.earth) {
                this.earth.rotation.y += 0.0005;
            }

            // Animate satellites in realistic orbital motion
            if (this.satelliteGroup) {
                this.satelliteGroup.children.forEach(satelliteMesh => {
                    const satellite = satelliteMesh.userData;
                    if (satellite && satellite.period) {
                        // Simulate orbital motion
                        const orbitalSpeed = 2 * Math.PI / (satellite.period * 60); // rad/s
                        const time = timestamp * 0.001; // Convert to seconds
                        const angle = orbitalSpeed * time * 0.1; // Slow down for visualization
                        
                        const radius = Math.sqrt(satellite.position[0]**2 + satellite.position[1]**2 + satellite.position[2]**2);
                        satelliteMesh.position.x = radius * Math.cos(angle);
                        satelliteMesh.position.z = radius * Math.sin(angle);
                        
                        // Animate warning rings
                        const warningRing = satelliteMesh.children[0];
                        if (warningRing && warningRing.userData.rotationSpeed) {
                            warningRing.rotation.z += warningRing.userData.rotationSpeed;
                            warningRing.material.opacity = warningRing.userData.baseOpacity + 
                                Math.sin(time * warningRing.userData.pulseSpeed) * 0.3;
                        }
                    }
                });
            }

            this.renderer.render(this.scene, this.camera);
            this.animationId = requestAnimationFrame(render);
        };

        render(0);
    }

    populateCriticalAlerts() {
        // Alerts are already in the HTML, but we could populate them dynamically
        console.log('Critical alerts populated');
    }

    setupDisplayControls() {
        const view3DBtn = document.getElementById('3d-view-btn');
        const view2DBtn = document.getElementById('2d-view-btn');
        const collisionOverlayBtn = document.getElementById('collision-overlay-btn');

        if (view3DBtn) {
            view3DBtn.addEventListener('click', () => {
                this.setViewMode('3d');
                this.updateControlButtons('3d');
            });
        }

        if (view2DBtn) {
            view2DBtn.addEventListener('click', () => {
                this.setViewMode('2d');
                this.updateControlButtons('2d');
            });
        }

        if (collisionOverlayBtn) {
            collisionOverlayBtn.addEventListener('click', () => {
                this.toggleCollisionOverlay();
            });
        }
    }

    setViewMode(mode) {
        this.viewMode = mode;
        if (mode === '2d') {
            this.setup2DView();
        } else {
            this.restore3DView();
        }
    }

    updateControlButtons(activeMode) {
        document.querySelectorAll('.control-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        
        if (activeMode === '3d') {
            document.getElementById('3d-view-btn')?.classList.add('active');
        } else if (activeMode === '2d') {
            document.getElementById('2d-view-btn')?.classList.add('active');
        }
    }

    setup2DView() {
        if (this.camera) {
            this.camera.position.set(0, 50000, 0);
            this.camera.lookAt(0, 0, 0);
        }
    }

    restore3DView() {
        if (this.camera) {
            this.camera.position.set(0, 0, 25000);
            this.camera.lookAt(0, 0, 0);
        }
    }

    toggleCollisionOverlay() {
        // Toggle visibility of collision risk indicators
        if (this.satelliteGroup) {
            this.satelliteGroup.children.forEach(mesh => {
                if (mesh.userData.risk_level === 'CRITICAL' || mesh.userData.risk_level === 'HIGH') {
                    const ring = mesh.children[0];
                    if (ring) {
                        ring.visible = !ring.visible;
                    }
                }
            });
        }
    }

    setup2DFallback() {
        console.log('Setting up 2D fallback visualization...');
        // Implementation of 2D fallback would go here
    }

    initializeCollisionAnalysisPage() {
        console.log('Initializing Collision Analysis...');
        this.createRiskAnalysisChart();
        this.populateConjunctionList();
    }

    createRiskAnalysisChart() {
        if (typeof Chart === 'undefined') return;

        const canvas = document.getElementById('risk-analysis-chart');
        if (!canvas) return;

        new Chart(canvas.getContext('2d'), {
            type: 'line',
            data: {
                labels: ['Now', '+1h', '+2h', '+4h', '+8h', '+12h', '+24h'],
                datasets: [{
                    label: 'Collision Probability',
                    data: [2.8e-5, 3.1e-5, 2.9e-5, 2.6e-5, 2.2e-5, 1.8e-5, 1.2e-5],
                    borderColor: '#1FB8CD',
                    backgroundColor: 'rgba(31, 184, 205, 0.1)',
                    tension: 0.4,
                    fill: true
                }, {
                    label: 'Risk Threshold',
                    data: [1e-5, 1e-5, 1e-5, 1e-5, 1e-5, 1e-5, 1e-5],
                    borderColor: '#B4413C',
                    borderDash: [5, 5],
                    fill: false
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { 
                    legend: { 
                        labels: { color: '#626c6c' }
                    }
                },
                scales: {
                    y: { 
                        type: 'logarithmic',
                        ticks: { color: '#626c6c' }
                    },
                    x: { ticks: { color: '#626c6c' } }
                }
            }
        });
    }

    populateConjunctionList() {
        const conjunctionList = document.getElementById('conjunction-list');
        if (!conjunctionList) return;

        const conjunctions = this.satellites.filter(sat => sat.collision_probability > 1e-7);
        
        conjunctionList.innerHTML = conjunctions.map(sat => `
            <div class="conjunction-event ${sat.risk_level.toLowerCase()}">
                <div class="conjunction-header">
                    <h4>${sat.name} ↔ ${sat.threatening_object || 'Unknown Object'}</h4>
                    <span class="risk-badge ${sat.risk_level.toLowerCase()}">${sat.risk_level}</span>
                </div>
                <div class="conjunction-details">
                    <div class="detail-row">
                        <span>Time to Closest Approach:</span>
                        <span>${this.formatTimeToApproach(sat.closest_approach_time)}</span>
                    </div>
                    <div class="detail-row">
                        <span>Collision Probability:</span>
                        <span>${sat.collision_probability.toExponential(1)}</span>
                    </div>
                    <div class="detail-row">
                        <span>Miss Distance:</span>
                        <span>${sat.miss_distance ? sat.miss_distance.toFixed(1) + ' m' : 'Calculating...'}</span>
                    </div>
                </div>
                <div class="conjunction-actions">
                    <button class="action-btn primary">View Details</button>
                    <button class="action-btn secondary">Calculate Maneuver</button>
                </div>
            </div>
        `).join('');
    }

    initializeSatelliteCatalogPage() {
        console.log('Initializing Satellite Catalog...');
        this.populateSatelliteTable();
        this.setupCatalogSearch();
    }

    populateSatelliteTable() {
        const tableBody = document.getElementById('catalog-table-body');
        if (!tableBody) return;

        tableBody.innerHTML = this.satellites.map(sat => `
            <tr class="catalog-row" data-satellite-id="${sat.id}">
                <td class="norad-id">${sat.id}</td>
                <td class="sat-name">${sat.name}</td>
                <td class="sat-type">${sat.type}</td>
                <td class="sat-altitude">${sat.altitude.toFixed(1)}</td>
                <td><span class="status-badge ${sat.status.toLowerCase()}">${sat.status}</span></td>
                <td><span class="risk-badge ${sat.risk_level.toLowerCase()}">${sat.risk_level}</span></td>
                <td class="collision-prob">${sat.collision_probability.toExponential(1)}</td>
                <td class="actions">
                    <button class="action-btn small" onclick="spaceSystem.viewSatelliteDetails(${sat.id})">Details</button>
                    <button class="action-btn small secondary" onclick="spaceSystem.trackSatellite(${sat.id})">Track</button>
                </td>
            </tr>
        `).join('');
    }

    setupCatalogSearch() {
        const searchInput = document.getElementById('catalog-search');
        const filterSelect = document.getElementById('catalog-filter');

        if (searchInput) {
            searchInput.addEventListener('input', () => this.filterCatalog());
        }

        if (filterSelect) {
            filterSelect.addEventListener('change', () => this.filterCatalog());
        }
    }

    filterCatalog() {
        const searchTerm = document.getElementById('catalog-search')?.value.toLowerCase() || '';
        const filterType = document.getElementById('catalog-filter')?.value || '';

        const filteredSatellites = this.satellites.filter(sat => {
            const matchesSearch = sat.name.toLowerCase().includes(searchTerm) || 
                                sat.id.toString().includes(searchTerm) ||
                                (sat.mission && sat.mission.toLowerCase().includes(searchTerm));
            const matchesType = !filterType || sat.type === filterType;
            
            return matchesSearch && matchesType;
        });

        const tableBody = document.getElementById('catalog-table-body');
        if (tableBody) {
            tableBody.innerHTML = filteredSatellites.map(sat => `
                <tr class="catalog-row" data-satellite-id="${sat.id}">
                    <td class="norad-id">${sat.id}</td>
                    <td class="sat-name">${sat.name}</td>
                    <td class="sat-type">${sat.type}</td>
                    <td class="sat-altitude">${sat.altitude.toFixed(1)}</td>
                    <td><span class="status-badge ${sat.status.toLowerCase()}">${sat.status}</span></td>
                    <td><span class="risk-badge ${sat.risk_level.toLowerCase()}">${sat.risk_level}</span></td>
                    <td class="collision-prob">${sat.collision_probability.toExponential(1)}</td>
                    <td class="actions">
                        <button class="action-btn small" onclick="spaceSystem.viewSatelliteDetails(${sat.id})">Details</button>
                        <button class="action-btn small secondary" onclick="spaceSystem.trackSatellite(${sat.id})">Track</button>
                    </td>
                </tr>
            `).join('');
        }
    }

    initializeTrackingNetworkPage() {
        console.log('Initializing Tracking Network...');
    }

    setupEventListeners() {
        // Window resize handler
        window.addEventListener('resize', () => {
            if (this.renderer && this.camera && this.currentPage === 'mission-control') {
                const canvas = this.renderer.domElement;
                const rect = canvas.parentElement.getBoundingClientRect();
                
                this.camera.aspect = rect.width / rect.height;
                this.camera.updateProjectionMatrix();
                this.renderer.setSize(rect.width, rect.height);
            }
        });

        // Keyboard shortcuts for professionals
        document.addEventListener('keydown', (event) => {
            if (event.ctrlKey || event.metaKey) {
                switch (event.key) {
                    case '1':
                        event.preventDefault();
                        this.navigateToPage('mission-control');
                        break;
                    case '2':
                        event.preventDefault();
                        this.navigateToPage('collision-analysis');
                        break;
                    case '3':
                        event.preventDefault();
                        this.navigateToPage('satellite-catalog');
                        break;
                    case '4':
                        event.preventDefault();
                        this.navigateToPage('tracking-network');
                        break;
                }
            }
        });
    }

    startSystemUpdates() {
        // Update mission time every second
        setInterval(() => {
            this.updateMissionTime();
        }, 1000);

        // Update system metrics every 30 seconds
        setInterval(() => {
            this.updateSystemStatus();
        }, 30000);

        // Simulate real-time data updates
        setInterval(() => {
            this.simulateRealTimeUpdates();
        }, 5000);
    }

    updateMissionTime() {
        const now = new Date();
        const timeStr = now.toISOString().replace('T', ' ').substring(0, 19) + ' UTC';
        this.updateElement('mission-time', timeStr);
    }

    updateSystemStatus() {
        // Simulate minor variations in system metrics
        const newObjectsTracked = this.systemMetrics.objects_tracked + Math.floor(Math.random() * 10 - 5);
        this.updateElement('tracked-objects', newObjectsTracked.toLocaleString());
        
        // Update system health
        const healthElement = document.getElementById('system-health');
        if (healthElement && Math.random() > 0.95) {
            // Occasionally show different status for realism
            healthElement.innerHTML = `
                <div class="health-dot maintenance"></div>
                <span>SYSTEM MAINTENANCE</span>
            `;
            setTimeout(() => {
                healthElement.innerHTML = `
                    <div class="health-dot operational"></div>
                    <span>ALL SYSTEMS OPERATIONAL</span>
                `;
            }, 5000);
        }
    }

    simulateRealTimeUpdates() {
        // Simulate small changes in collision probabilities
        this.satellites.forEach(sat => {
            if (sat.collision_probability > 1e-8) {
                const variation = (Math.random() - 0.5) * 0.1;
                sat.collision_probability *= (1 + variation);
                
                // Update risk level based on new probability
                if (sat.collision_probability > 1e-5) {
                    sat.risk_level = 'CRITICAL';
                } else if (sat.collision_probability > 1e-6) {
                    sat.risk_level = 'HIGH';
                } else if (sat.collision_probability > 1e-7) {
                    sat.risk_level = 'MEDIUM';
                } else {
                    sat.risk_level = 'LOW';
                }
            }
        });
    }

    // Utility methods
    formatTimeToApproach(timeStr) {
        const now = new Date();
        const approach = new Date(timeStr);
        const diff = approach - now;
        
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        
        return `${hours}h ${minutes}m`;
    }

    updateElement(id, content) {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = content;
        }
    }

    // Public methods for UI interactions
    viewSatelliteDetails(satelliteId) {
        const satellite = this.satellites.find(s => s.id === satelliteId);
        if (satellite) {
            this.navigateToPage('mission-control');
            setTimeout(() => {
                this.displaySatelliteInformation(satellite);
            }, 500);
        }
    }

    trackSatellite(satelliteId) {
        const satellite = this.satellites.find(s => s.id === satelliteId);
        if (satellite) {
            this.navigateToPage('mission-control');
            // Focus camera on satellite
            setTimeout(() => {
                if (this.camera && this.satelliteGroup) {
                    const satMesh = this.satelliteGroup.children.find(mesh => mesh.userData.id === satelliteId);
                    if (satMesh) {
                        const targetPos = satMesh.position.clone();
                        targetPos.multiplyScalar(2);
                        this.camera.position.copy(targetPos);
                        this.camera.lookAt(satMesh.position);
                    }
                }
            }, 500);
        }
    }

    // Cleanup method
    destroy() {
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
        }
        if (this.renderer) {
            this.renderer.dispose();
        }
        this.isRendering = false;
    }
}

// Global system instance
let spaceSystem;

// Initialize the Space Situational Awareness System
document.addEventListener('DOMContentLoaded', () => {
    console.log('Initializing NASA-Level Space Situational Awareness System...');
    spaceSystem = new SpaceSituationalAwarenessSystem();
});

// Fallback for immediate execution
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        if (!spaceSystem) {
            console.log('Fallback initialization...');
            spaceSystem = new SpaceSituationalAwarenessSystem();
        }
    });
} else {
    console.log('Immediate initialization...');
    spaceSystem = new SpaceSituationalAwarenessSystem();
}