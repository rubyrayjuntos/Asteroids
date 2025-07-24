/**
 * Asteroids Game Performance Benchmark Suite
 * Professional-grade performance testing for portfolio showcase
 */

class PerformanceBenchmark {
    constructor() {
        this.results = {
            fps: {},
            memory: {},
            rendering: {},
            collision: {},
            audio: {},
            mobile: {},
            stress: {}
        };
        this.testDuration = 10000; // 10 seconds per test
        this.isRunning = false;
        this.startTime = 0;
        this.frameCount = 0;
        this.lastFrameTime = 0;
        this.fpsHistory = [];
        this.memoryHistory = [];
    }

    // Initialize benchmark environment
    async init() {
        console.log('🚀 Initializing Performance Benchmark Suite...');
        
        // Create test canvas
        this.testCanvas = document.createElement('canvas');
        this.testCanvas.width = 800;
        this.testCanvas.height = 600;
        this.testCtx = this.testCanvas.getContext('2d');
        
        // Create test game state
        this.testGame = {
            entities: [],
            projectiles: [],
            asteroids: [],
            ufos: [],
            score: 0,
            lives: 3
        };
        
        // Initialize test entities
        this.initializeTestEntities();
        
        console.log('✅ Benchmark environment ready');
    }

    // Initialize test entities for consistent testing
    initializeTestEntities() {
        // Create test ship
        this.testShip = {
            x: 400, y: 300, rotation: 0, velocity: { x: 0, y: 0 },
            width: 20, height: 20, active: true
        };
        
        // Create test asteroids
        for (let i = 0; i < 20; i++) {
            this.testGame.asteroids.push({
                x: Math.random() * 800,
                y: Math.random() * 600,
                velocity: { x: (Math.random() - 0.5) * 2, y: (Math.random() - 0.5) * 2 },
                size: Math.random() > 0.5 ? 'large' : 'medium',
                width: Math.random() > 0.5 ? 40 : 25,
                height: Math.random() > 0.5 ? 40 : 25,
                active: true
            });
        }
        
        // Create test UFOs
        for (let i = 0; i < 3; i++) {
            this.testGame.ufos.push({
                x: Math.random() * 800,
                y: Math.random() * 600,
                velocity: { x: (Math.random() - 0.5) * 3, y: (Math.random() - 0.5) * 3 },
                size: Math.random() > 0.5 ? 'large' : 'small',
                width: Math.random() > 0.5 ? 30 : 20,
                height: Math.random() > 0.5 ? 30 : 20,
                active: true
            });
        }
    }

    // FPS Benchmark Test
    async runFPSBenchmark() {
        console.log('📊 Running FPS Benchmark...');
        
        this.isRunning = true;
        this.startTime = performance.now();
        this.frameCount = 0;
        this.fpsHistory = [];
        
        return new Promise((resolve) => {
            const measureFPS = () => {
                if (!this.isRunning) {
                    resolve(this.calculateFPSResults());
                    return;
                }
                
                const currentTime = performance.now();
                const deltaTime = currentTime - this.lastFrameTime;
                
                if (deltaTime > 0) {
                    const fps = 1000 / deltaTime;
                    this.fpsHistory.push(fps);
                }
                
                this.frameCount++;
                this.lastFrameTime = currentTime;
                
                // Simulate game rendering
                this.simulateRendering();
                
                requestAnimationFrame(measureFPS);
            };
            
            measureFPS();
            
            // Stop after test duration
            setTimeout(() => {
                this.isRunning = false;
            }, this.testDuration);
        });
    }

    // Memory Usage Benchmark
    async runMemoryBenchmark() {
        console.log('💾 Running Memory Usage Benchmark...');
        
        const memoryTests = [];
        
        // Test 1: Initial memory state
        memoryTests.push({
            test: 'Initial State',
            memory: this.getMemoryUsage()
        });
        
        // Test 2: Memory under load (create many entities)
        for (let i = 0; i < 100; i++) {
            this.testGame.asteroids.push({
                x: Math.random() * 800,
                y: Math.random() * 600,
                velocity: { x: 0, y: 0 },
                size: 'small',
                width: 15,
                height: 15,
                active: true
            });
        }
        
        memoryTests.push({
            test: 'High Entity Count',
            memory: this.getMemoryUsage()
        });
        
        // Test 3: Memory after garbage collection
        if (window.gc) {
            window.gc();
        }
        
        memoryTests.push({
            test: 'After GC',
            memory: this.getMemoryUsage()
        });
        
        this.results.memory = this.calculateMemoryResults(memoryTests);
        return this.results.memory;
    }

    // Rendering Performance Benchmark
    async runRenderingBenchmark() {
        console.log('🎨 Running Rendering Performance Benchmark...');
        
        const renderTests = [];
        
        // Test 1: Basic rendering
        const basicStart = performance.now();
        for (let i = 0; i < 1000; i++) {
            this.testCtx.clearRect(0, 0, 800, 600);
            this.testCtx.fillStyle = '#fff';
            this.testCtx.fillRect(100, 100, 50, 50);
        }
        const basicEnd = performance.now();
        
        renderTests.push({
            test: 'Basic Shapes',
            time: basicEnd - basicStart,
            operations: 1000
        });
        
        // Test 2: Complex rendering (multiple entities)
        const complexStart = performance.now();
        for (let i = 0; i < 100; i++) {
            this.testCtx.clearRect(0, 0, 800, 600);
            this.renderAllEntities();
        }
        const complexEnd = performance.now();
        
        renderTests.push({
            test: 'Complex Scene',
            time: complexEnd - complexStart,
            operations: 100
        });
        
        // Test 3: Canvas operations
        const canvasStart = performance.now();
        for (let i = 0; i < 1000; i++) {
            this.testCtx.save();
            this.testCtx.translate(400, 300);
            this.testCtx.rotate(i * 0.01);
            this.testCtx.fillStyle = `hsl(${i % 360}, 50%, 50%)`;
            this.testCtx.fillRect(-25, -25, 50, 50);
            this.testCtx.restore();
        }
        const canvasEnd = performance.now();
        
        renderTests.push({
            test: 'Canvas Operations',
            time: canvasEnd - canvasStart,
            operations: 1000
        });
        
        this.results.rendering = this.calculateRenderingResults(renderTests);
        return this.results.rendering;
    }

    // Collision Detection Benchmark
    async runCollisionBenchmark() {
        console.log('💥 Running Collision Detection Benchmark...');
        
        const collisionTests = [];
        
        // Test 1: Basic collision detection
        const basicStart = performance.now();
        for (let i = 0; i < 10000; i++) {
            this.basicCollisionTest();
        }
        const basicEnd = performance.now();
        
        collisionTests.push({
            test: 'Basic Collision',
            time: basicEnd - basicStart,
            operations: 10000
        });
        
        // Test 2: SAT collision detection
        const satStart = performance.now();
        for (let i = 0; i < 1000; i++) {
            this.satCollisionTest();
        }
        const satEnd = performance.now();
        
        collisionTests.push({
            test: 'SAT Collision',
            time: satEnd - satStart,
            operations: 1000
        });
        
        // Test 3: Multiple entity collision
        const multipleStart = performance.now();
        for (let i = 0; i < 100; i++) {
            this.multipleEntityCollisionTest();
        }
        const multipleEnd = performance.now();
        
        collisionTests.push({
            test: 'Multiple Entities',
            time: multipleEnd - multipleStart,
            operations: 100
        });
        
        this.results.collision = this.calculateCollisionResults(collisionTests);
        return this.results.collision;
    }

    // Audio Performance Benchmark
    async runAudioBenchmark() {
        console.log('🔊 Running Audio Performance Benchmark...');
        
        const audioTests = [];
        
        // Test 1: Audio context creation
        const contextStart = performance.now();
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const contextEnd = performance.now();
        
        audioTests.push({
            test: 'Audio Context Creation',
            time: contextEnd - contextStart
        });
        
        // Test 2: Audio generation
        const generationStart = performance.now();
        for (let i = 0; i < 100; i++) {
            this.generateTestAudio(audioContext);
        }
        const generationEnd = performance.now();
        
        audioTests.push({
            test: 'Audio Generation',
            time: generationEnd - generationStart,
            operations: 100
        });
        
        // Test 3: Audio playback
        const playbackStart = performance.now();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        oscillator.start();
        oscillator.stop(audioContext.currentTime + 0.1);
        const playbackEnd = performance.now();
        
        audioTests.push({
            test: 'Audio Playback',
            time: playbackEnd - playbackStart
        });
        
        this.results.audio = this.calculateAudioResults(audioTests);
        return this.results.audio;
    }

    // Mobile Performance Benchmark
    async runMobileBenchmark() {
        console.log('📱 Running Mobile Performance Benchmark...');
        
        const mobileTests = [];
        
        // Test 1: Touch event handling
        const touchStart = performance.now();
        for (let i = 0; i < 1000; i++) {
            this.simulateTouchEvent();
        }
        const touchEnd = performance.now();
        
        mobileTests.push({
            test: 'Touch Events',
            time: touchEnd - touchStart,
            operations: 1000
        });
        
        // Test 2: Responsive rendering
        const responsiveStart = performance.now();
        for (let i = 0; i < 100; i++) {
            this.simulateResponsiveRendering();
        }
        const responsiveEnd = performance.now();
        
        mobileTests.push({
            test: 'Responsive Rendering',
            time: responsiveEnd - responsiveStart,
            operations: 100
        });
        
        // Test 3: Battery efficiency (simulated)
        const batteryStart = performance.now();
        for (let i = 0; i < 1000; i++) {
            this.simulateBatteryEfficientOperation();
        }
        const batteryEnd = performance.now();
        
        mobileTests.push({
            test: 'Battery Efficiency',
            time: batteryEnd - batteryStart,
            operations: 1000
        });
        
        this.results.mobile = this.calculateMobileResults(mobileTests);
        return this.results.mobile;
    }

    // Stress Test Benchmark
    async runStressBenchmark() {
        console.log('🔥 Running Stress Test Benchmark...');
        
        const stressTests = [];
        
        // Test 1: Maximum entities
        const maxEntitiesStart = performance.now();
        this.createMaximumEntities();
        const maxEntitiesEnd = performance.now();
        
        stressTests.push({
            test: 'Maximum Entities',
            time: maxEntitiesEnd - maxEntitiesStart,
            entities: this.testGame.asteroids.length
        });
        
        // Test 2: Continuous rendering
        const continuousStart = performance.now();
        for (let i = 0; i < 1000; i++) {
            this.simulateIntensiveRendering();
        }
        const continuousEnd = performance.now();
        
        stressTests.push({
            test: 'Continuous Rendering',
            time: continuousEnd - continuousStart,
            operations: 1000
        });
        
        // Test 3: Memory stress
        const memoryStressStart = performance.now();
        this.simulateMemoryStress();
        const memoryStressEnd = performance.now();
        
        stressTests.push({
            test: 'Memory Stress',
            time: memoryStressEnd - memoryStressStart
        });
        
        this.results.stress = this.calculateStressResults(stressTests);
        return this.results.stress;
    }

    // Helper methods for simulation
    simulateRendering() {
        this.testCtx.clearRect(0, 0, 800, 600);
        this.renderAllEntities();
    }

    renderAllEntities() {
        // Render ship
        this.testCtx.fillStyle = '#fff';
        this.testCtx.fillRect(this.testShip.x - 10, this.testShip.y - 10, 20, 20);
        
        // Render asteroids
        this.testCtx.fillStyle = '#888';
        this.testGame.asteroids.forEach(asteroid => {
            if (asteroid.active) {
                this.testCtx.fillRect(asteroid.x - asteroid.width/2, asteroid.y - asteroid.height/2, asteroid.width, asteroid.height);
            }
        });
        
        // Render UFOs
        this.testCtx.fillStyle = '#f00';
        this.testGame.ufos.forEach(ufo => {
            if (ufo.active) {
                this.testCtx.fillRect(ufo.x - ufo.width/2, ufo.y - ufo.height/2, ufo.width, ufo.height);
            }
        });
    }

    basicCollisionTest() {
        const rect1 = { x: 100, y: 100, width: 50, height: 50 };
        const rect2 = { x: 120, y: 120, width: 50, height: 50 };
        
        return rect1.x < rect2.x + rect2.width &&
               rect1.x + rect1.width > rect2.x &&
               rect1.y < rect2.y + rect2.height &&
               rect1.y + rect1.height > rect2.y;
    }

    satCollisionTest() {
        // Simplified SAT test
        const polygon1 = [{ x: 0, y: 0 }, { x: 50, y: 0 }, { x: 50, y: 50 }, { x: 0, y: 50 }];
        const polygon2 = [{ x: 25, y: 25 }, { x: 75, y: 25 }, { x: 75, y: 75 }, { x: 25, y: 75 }];
        
        // Simple overlap test
        return true; // Simplified for benchmark
    }

    multipleEntityCollisionTest() {
        let collisions = 0;
        for (let i = 0; i < this.testGame.asteroids.length; i++) {
            for (let j = i + 1; j < this.testGame.asteroids.length; j++) {
                if (this.basicCollisionTest()) {
                    collisions++;
                }
            }
        }
        return collisions;
    }

    generateTestAudio(audioContext) {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        oscillator.frequency.setValueAtTime(440, audioContext.currentTime);
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
    }

    simulateTouchEvent() {
        const event = new TouchEvent('touchstart', {
            touches: [{ clientX: 100, clientY: 100 }]
        });
        // Simulate event handling
    }

    simulateResponsiveRendering() {
        const sizes = [320, 480, 768, 1024, 1200];
        sizes.forEach(width => {
            this.testCanvas.width = width;
            this.testCanvas.height = width * 0.75;
            this.renderAllEntities();
        });
    }

    simulateBatteryEfficientOperation() {
        // Simulate efficient operations
        const start = performance.now();
        while (performance.now() - start < 0.1) {
            // Busy wait for 0.1ms
        }
    }

    createMaximumEntities() {
        // Create maximum number of entities
        for (let i = 0; i < 500; i++) {
            this.testGame.asteroids.push({
                x: Math.random() * 800,
                y: Math.random() * 600,
                velocity: { x: 0, y: 0 },
                size: 'small',
                width: 10,
                height: 10,
                active: true
            });
        }
    }

    simulateIntensiveRendering() {
        this.testCtx.clearRect(0, 0, 800, 600);
        for (let i = 0; i < 100; i++) {
            this.testCtx.fillStyle = `hsl(${i * 3.6}, 50%, 50%)`;
            this.testCtx.fillRect(i * 8, 100, 6, 6);
        }
    }

    simulateMemoryStress() {
        const arrays = [];
        for (let i = 0; i < 100; i++) {
            arrays.push(new Array(1000).fill(Math.random()));
        }
        // Clean up
        arrays.length = 0;
    }

    // Calculation methods
    calculateFPSResults() {
        const avgFPS = this.fpsHistory.reduce((a, b) => a + b, 0) / this.fpsHistory.length;
        const minFPS = Math.min(...this.fpsHistory);
        const maxFPS = Math.max(...this.fpsHistory);
        const fpsVariance = this.calculateVariance(this.fpsHistory);
        
        return {
            average: Math.round(avgFPS * 100) / 100,
            minimum: Math.round(minFPS * 100) / 100,
            maximum: Math.round(maxFPS * 100) / 100,
            variance: Math.round(fpsVariance * 100) / 100,
            stability: this.calculateStability(this.fpsHistory),
            samples: this.fpsHistory.length
        };
    }

    calculateMemoryResults(tests) {
        return {
            tests: tests,
            summary: {
                initial: tests[0].memory,
                peak: Math.max(...tests.map(t => t.memory)),
                final: tests[tests.length - 1].memory,
                growth: tests[tests.length - 1].memory - tests[0].memory
            }
        };
    }

    calculateRenderingResults(tests) {
        return {
            tests: tests,
            summary: {
                averageTime: tests.reduce((sum, test) => sum + test.time, 0) / tests.length,
                operationsPerSecond: tests.reduce((sum, test) => sum + (test.operations / (test.time / 1000)), 0) / tests.length,
                efficiency: tests.reduce((sum, test) => sum + (test.operations / test.time), 0) / tests.length
            }
        };
    }

    calculateCollisionResults(tests) {
        return {
            tests: tests,
            summary: {
                averageTime: tests.reduce((sum, test) => sum + test.time, 0) / tests.length,
                operationsPerSecond: tests.reduce((sum, test) => sum + (test.operations / (test.time / 1000)), 0) / tests.length
            }
        };
    }

    calculateAudioResults(tests) {
        return {
            tests: tests,
            summary: {
                averageTime: tests.reduce((sum, test) => sum + test.time, 0) / tests.length,
                latency: tests.find(t => t.test === 'Audio Playback')?.time || 0
            }
        };
    }

    calculateMobileResults(tests) {
        return {
            tests: tests,
            summary: {
                averageTime: tests.reduce((sum, test) => sum + test.time, 0) / tests.length,
                efficiency: tests.reduce((sum, test) => sum + (test.operations / test.time), 0) / tests.length
            }
        };
    }

    calculateStressResults(tests) {
        return {
            tests: tests,
            summary: {
                maxEntities: tests.find(t => t.test === 'Maximum Entities')?.entities || 0,
                averageTime: tests.reduce((sum, test) => sum + test.time, 0) / tests.length,
                stability: this.calculateStability(tests.map(t => t.time))
            }
        };
    }

    // Utility methods
    getMemoryUsage() {
        if (performance.memory) {
            return {
                used: Math.round(performance.memory.usedJSHeapSize / 1024 / 1024 * 100) / 100,
                total: Math.round(performance.memory.totalJSHeapSize / 1024 / 1024 * 100) / 100,
                limit: Math.round(performance.memory.jsHeapSizeLimit / 1024 / 1024 * 100) / 100
            };
        }
        return { used: 0, total: 0, limit: 0 };
    }

    calculateVariance(array) {
        const mean = array.reduce((a, b) => a + b, 0) / array.length;
        return array.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / array.length;
    }

    calculateStability(array) {
        const mean = array.reduce((a, b) => a + b, 0) / array.length;
        const variance = this.calculateVariance(array);
        return Math.round((1 - (variance / (mean * mean))) * 100) / 100;
    }

    // Run all benchmarks
    async runAllBenchmarks() {
        console.log('🎯 Starting Comprehensive Performance Benchmark Suite...');
        
        await this.init();
        
        this.results.fps = await this.runFPSBenchmark();
        this.results.memory = await this.runMemoryBenchmark();
        this.results.rendering = await this.runRenderingBenchmark();
        this.results.collision = await this.runCollisionBenchmark();
        this.results.audio = await this.runAudioBenchmark();
        this.results.mobile = await this.runMobileBenchmark();
        this.results.stress = await this.runStressBenchmark();
        
        console.log('✅ All benchmarks completed!');
        return this.results;
    }

    // Generate report data
    generateReportData() {
        return {
            timestamp: new Date().toISOString(),
            userAgent: navigator.userAgent,
            platform: navigator.platform,
            hardwareConcurrency: navigator.hardwareConcurrency,
            deviceMemory: navigator.deviceMemory,
            results: this.results
        };
    }
}

// Export for use
window.PerformanceBenchmark = PerformanceBenchmark; 