// --- SUBWAY LINE 5 DATA SET ---
const stations = [
    { name: "방화", nameEn: "Banghwa", ridership: 6851200, rank: 25, isExpress: true, isHub: false, desc: "5호선 서측 기점. 방화동 주거밀집지역의 통근 관문이자 안정적인 회차선 확보지." },
    { name: "송정", nameEn: "Songjeong", ridership: 7215400, rank: 22, isExpress: false, isHub: false, desc: "공항 인접 주거지역 및 완행 정차역. 김포공항과의 연계성이 우수함." },
    { name: "발산", nameEn: "Balsan", ridership: 16527018, rank: 5, isExpress: true, isHub: false, desc: "마곡 R&D 지구와 인접한 서부권 대표 업무/의료/상업 신흥 거점 역사." },
    { name: "우장산", nameEn: "Ujangsan", ridership: 8124000, rank: 18, isExpress: false, isHub: false, desc: "대규모 아파트 배후 단지가 밀집되어 있어 완행 시 높은 승하차를 보임." },
    { name: "화곡", nameEn: "Hwagok", ridership: 19989459, rank: 3, isExpress: true, isHub: false, desc: "강서권 최대의 주거 배후지로, 출퇴근 시간 도심 진입 수요가 매우 큰 3위 역사." },
    { name: "신정", nameEn: "Sinjeong", ridership: 6420500, rank: 28, isExpress: false, isHub: false, desc: "양천구 주거 밀집 구역의 일반 완행역. 출퇴근 시간 골목길 유출입 인구 많음." },
    { name: "까치산", nameEn: "Kkachisan", ridership: 19915380, rank: 4, isExpress: true, isHub: false, desc: "2호선 신정지선 환승 거점으로, 양천/강서 남부의 유동인구가 폭발하는 4위 역사." },
    { name: "목동", nameEn: "Mokdong", ridership: 9815000, rank: 14, isExpress: false, isHub: false, desc: "목동 신시가지 아파트 단지의 완행 거점. 출퇴근 외 통학 수요도 높음." },
    { name: "오목교", nameEn: "Omokgyo", ridership: 15806411, rank: 6, isExpress: true, isHub: false, desc: "목동 운동장 및 대형 백화점, 대형 학원가가 밀집한 6위 거점 역사." },
    { name: "양평", nameEn: "Yangpyeong", ridership: 5120000, rank: 35, isExpress: false, isHub: false, desc: "준공업지구에서 주거지역으로 변모 중인 완행역." },
    { name: "영등포구청", nameEn: "Yeongdeungpo-gu Office", ridership: 9450000, rank: 15, isExpress: false, isHub: true, desc: "2호선 환승이 가능한 행정/비즈니스 중심역." },
    { name: "여의도", nameEn: "Yeouido", ridership: 20886464, rank: 2, isExpress: true, isHub: true, desc: "금융 및 중심상업지구(IFC, 더현대)를 관통하고 9호선과 연계되는 최핵심 2위 역사." },
    { name: "마포", nameEn: "Mapo", ridership: 8900000, rank: 16, isExpress: false, isHub: false, desc: "마포대로변 오피스 밀집 지역. 여의도 바로 건너편 완행 정차지." },
    { name: "공덕", nameEn: "Gongdeok", ridership: 10420000, rank: 13, isExpress: false, isHub: true, desc: "5/6호선, 공항철도, 경의중앙선 4개 노선 멀티 환승이 일어나는 강북 핵심 교통요지." },
    { name: "서대문", nameEn: "Seodaemun", ridership: 13938652, rank: 9, isExpress: true, isHub: false, desc: "도심 진입 직전 위치하여 금융, 미디어, 공공 업무 시설이 밀집한 9위 오피스 거점 역사." },
    { name: "광화문", nameEn: "Gwanghwamun", ridership: 24522506, rank: 1, isExpress: true, isHub: true, desc: "서울 도심 최대 업무/행정/문화 지구로, 5호선 전체에서 압도적인 승하차 1위 최핵심 거점 역사." },
    { name: "종로3가", nameEn: "Jongno 3-ga", ridership: 8540000, rank: 17, isExpress: false, isHub: true, desc: "1호선, 3호선, 5호선 환승 허브. 도심 전통 상권 배후." },
    { name: "동대문역사문화공원", nameEn: "DDP", ridership: 11254300, rank: 12, isExpress: true, isHub: true, desc: "2/4/5호선 환승 거점으로, 역사 및 문화 의류 도소매 패션 타운이 형성된 메이저 환승 허브." },
    { name: "신금호", nameEn: "Singeumho", ridership: 4890000, rank: 37, isExpress: false, isHub: false, desc: "성동구 고지대 주거지역 재개발로 통근 인구가 점진 증가 중인 일반 완행역." },
    { name: "왕십리", nameEn: "Wangsimni", ridership: 8120000, rank: 19, isExpress: false, isHub: true, desc: "2/5호선, 수인분당선, 경의중앙선 대형 환승 및 복합쇼핑몰 위치." },
    { name: "장한평", nameEn: "Janghanpyeong", ridership: 14024866, rank: 8, isExpress: true, isHub: false, desc: "동대문구 주거 배후단지와 중고차 매매단지 상권이 융합된 8위 거점 역사." },
    { name: "군자", nameEn: "Gunja", ridership: 7950000, rank: 20, isExpress: false, isHub: true, desc: "5/7호선 환승 거점으로, 중랑천 이남의 중심 교통 교절점." },
    { name: "천호", nameEn: "Cheonho", ridership: 14343258, rank: 7, isExpress: true, isHub: false, desc: "강동구 최대의 상업 중심지이자 8호선 연계 교통 허브인 7위 역사." },
    { name: "미사", nameEn: "Misa", ridership: 13260593, rank: 10, isExpress: true, isHub: false, desc: "하남 신도시 광역 통근 수요가 폭발적으로 유입되는 5호선 동측의 최핵심 10위 기점 역사." }
];

// --- APP STATE ---
let isPlaying = false;
let trainMode = 'local'; // 'local' or 'express'
let currentStationIndex = 0;
let nextStationIndex = 1;
let animationProgress = 0; // 0 to 1
let simulationSpeed = 2; // 1 to 5 range
let elapsedTime = 0; // minutes
let savedTime = 0; // minutes
let animationFrameId = null;
let lastTimestamp = 0;

// Train status states: 'stopped', 'moving'
let trainState = 'stopped'; 
let stopTimer = 0; // ms remaining to pause at station

// Timing constants (scaled by speedMultiplier)
const MOVE_DURATION = 3000; // Time to travel between adjacent stations (base 3 seconds)
const STOP_DURATION = 1500; // Time to stop at station (base 1.5 seconds)

// --- ELEMENTS ---
const subwayMap = document.getElementById("subwayMap");
const playBtn = document.getElementById("playBtn");
const resetBtn = document.getElementById("resetBtn");
const playIcon = document.getElementById("playIcon");
const playText = document.getElementById("playText");
const trainStatus = document.getElementById("train-status");
const localModeBtn = document.getElementById("localModeBtn");
const expressModeBtn = document.getElementById("expressModeBtn");
const speedRange = document.getElementById("speedRange");
const speedVal = document.getElementById("speedVal");

const metricTime = document.getElementById("metricTime");
const metricMode = document.getElementById("metricMode");
const metricSaved = document.getElementById("metricSaved");

const barChart = document.getElementById("barChart");
const badgeContainer = document.getElementById("badgeContainer");
const tableRows = document.getElementById("table-rows");

// Modal Elements
const stationModal = document.getElementById("stationModal");
const modalClose = document.getElementById("modalClose");
const modalName = document.getElementById("modalName");
const modalBadge = document.getElementById("modalBadge");
const modalVolume = document.getElementById("modalVolume");
const modalRank = document.getElementById("modalRank");
const modalCategory = document.getElementById("modalCategory");
const modalDesc = document.getElementById("modalDesc");

// --- INITIALIZE DATA VISUALS ---

// Calculate exact SVG Coordinates for Wavy Track
function calculateCoordinates() {
    const total = stations.length;
    stations.forEach((station, i) => {
        station.x = 40 + i * 39.5;
        // Beautiful sine wave height offset
        station.y = 75 + Math.sin(i * 0.7) * 20;
    });
}

// Render dynamic badges
function renderBadges() {
    badgeContainer.innerHTML = '';
    stations.forEach(station => {
        if (station.isExpress) {
            const badge = document.createElement("div");
            badge.className = `station-badge ${station.isHub ? 'hub' : ''}`;
            badge.innerText = `${station.name}${station.isHub ? ' (핵심)' : ''}`;
            badge.addEventListener("click", () => openStationModal(station));
            badgeContainer.appendChild(badge);
        }
    });
}

// Render bar chart rows
function renderBarChart() {
    barChart.innerHTML = '';
    // Sort stations by ridership to show top 10
    const topStations = [...stations].sort((a, b) => b.ridership - a.ridership).slice(0, 10);
    const maxVal = topStations[0].ridership;

    topStations.forEach(station => {
        const percentage = (station.ridership / maxVal) * 100;
        const formattedNum = (station.ridership / 10000).toFixed(0).replace(/\B(?=(\d{4})+(?!\d))/g, ",") + "만";
        
        const row = document.createElement("div");
        row.className = "chart-bar-row";
        row.style.cursor = "pointer";
        row.addEventListener("click", () => openStationModal(station));
        
        row.innerHTML = `
            <div class="chart-label">${station.name}</div>
            <div class="chart-track">
                <div class="chart-fill" data-width="${percentage}%"></div>
            </div>
            <div class="chart-val">${formattedNum}명</div>
        `;
        barChart.appendChild(row);
    });

    // Animate chart growth after a slight delay
    setTimeout(() => {
        document.querySelectorAll(".chart-fill").forEach(fill => {
            fill.style.width = fill.getAttribute("data-width");
        });
    }, 150);
}

// Render detailed table in Tab 1
function renderTable() {
    tableRows.innerHTML = '';
    const topStations = [...stations].sort((a, b) => b.ridership - a.ridership).slice(0, 10);
    
    topStations.forEach((station, idx) => {
        const formattedNum = station.ridership.toLocaleString() + "명";
        const tr = document.createElement("tr");
        tr.style.cursor = "pointer";
        tr.addEventListener("click", () => openStationModal(station));
        
        tr.innerHTML = `
            <td class="bold">${idx + 1}</td>
            <td class="highlight-td">${station.name}</td>
            <td>${formattedNum}</td>
            <td>${station.desc.split('.')[0]}</td>
        `;
        tableRows.appendChild(tr);
    });
}

// --- SUBWAY SVG MAP BUILDER ---
function drawSubwayMap() {
    calculateCoordinates();
    subwayMap.innerHTML = '';

    // Create Gradient for track glowing effect
    const defs = document.createElementNS("http://www.w3.org/2000/svg", "defs");
    defs.innerHTML = `
        <linearGradient id="trackGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#8A2BE2" />
            <stop offset="50%" stop-color="#A75DFF" />
            <stop offset="100%" stop-color="#8A2BE2" />
        </linearGradient>
    `;
    subwayMap.appendChild(defs);

    // 1. Draw Local/Background Track (dotted line)
    let localPathD = `M ${stations[0].x} ${stations[0].y}`;
    for (let i = 1; i < stations.length; i++) {
        localPathD += ` L ${stations[i].x} ${stations[i].y}`;
    }
    const localTrack = document.createElementNS("http://www.w3.org/2000/svg", "path");
    localTrack.setAttribute("d", localPathD);
    localTrack.setAttribute("class", "svg-track local");
    localTrack.setAttribute("fill", "none");
    localTrack.setAttribute("stroke-width", "4");
    subwayMap.appendChild(localTrack);

    // 2. Draw Express Track (thick active glow track)
    // Phase 1 Express Path (Banghwa to Yeouido - Solid Glow)
    let expressPath1D = `M ${stations[0].x} ${stations[0].y}`;
    for (let i = 1; i <= 11; i++) {
        expressPath1D += ` L ${stations[i].x} ${stations[i].y}`;
    }
    const expressTrack1 = document.createElementNS("http://www.w3.org/2000/svg", "path");
    expressTrack1.setAttribute("d", expressPath1D);
    expressTrack1.setAttribute("class", "svg-track express-highlight");
    expressTrack1.setAttribute("fill", "none");
    expressTrack1.setAttribute("id", "express-track-glow-1");
    expressTrack1.setAttribute("opacity", trainMode === 'express' ? "0.9" : "0.35");
    subwayMap.appendChild(expressTrack1);

    // Phase 2 Express Path (Yeouido to Misa - Dashed Glow)
    let expressPath2D = `M ${stations[11].x} ${stations[11].y}`;
    for (let i = 12; i < stations.length; i++) {
        expressPath2D += ` L ${stations[i].x} ${stations[i].y}`;
    }
    const expressTrack2 = document.createElementNS("http://www.w3.org/2000/svg", "path");
    expressTrack2.setAttribute("d", expressPath2D);
    expressTrack2.setAttribute("class", "svg-track express-highlight");
    expressTrack2.setAttribute("fill", "none");
    expressTrack2.setAttribute("id", "express-track-glow-2");
    expressTrack2.setAttribute("opacity", trainMode === 'express' ? "0.5" : "0.2");
    expressTrack2.setAttribute("stroke-dasharray", "5 3"); // Dashed indicator for expansion
    subwayMap.appendChild(expressTrack2);

    // 3. Draw Station Nodes
    stations.forEach(station => {
        const node = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        node.setAttribute("cx", station.x);
        node.setAttribute("cy", station.y);
        node.setAttribute("r", "7");
        
        let nodeClass = "svg-station-node";
        if (station.isExpress) nodeClass += " express";
        if (station.isHub) nodeClass += " hub";
        node.setAttribute("class", nodeClass);
        node.setAttribute("id", `node-${station.nameEn}`);
        node.addEventListener("click", () => openStationModal(station));
        subwayMap.appendChild(node);

        // Station labels
        const label = document.createElementNS("http://www.w3.org/2000/svg", "text");
        label.setAttribute("x", station.x);
        label.setAttribute("y", station.y + (station.y > 75 ? -15 : 20)); // Alternate height
        label.setAttribute("text-anchor", "middle");
        label.setAttribute("class", `svg-station-label ${station.isExpress ? 'express-label' : ''}`);
        label.textContent = station.name;
        label.addEventListener("click", () => openStationModal(station));
        subwayMap.appendChild(label);
    });

    // 4. Draw Train Element (starts at index 0)
    const train = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    train.setAttribute("cx", stations[0].x);
    train.setAttribute("cy", stations[0].y);
    train.setAttribute("r", "9");
    train.setAttribute("class", "svg-train local-train");
    train.setAttribute("id", "subway-train");
    subwayMap.appendChild(train);
}

// --- MODAL UTILITIES ---
function openStationModal(station) {
    modalName.innerHTML = `${station.name}역 <span class="modal-badge ${station.isHub ? 'hub-badge' : ''}" id="modalBadge">${station.isExpress ? '급행 정차역' : '완행역'}</span>`;
    modalVolume.innerText = `${station.ridership.toLocaleString()} 명`;
    modalRank.innerText = `${station.rank}위 (5호선 기준)`;
    modalCategory.innerText = station.isHub ? "핵심 환승 교통거점" : (station.isExpress ? "통근밀집 거점역" : "배후 일반 주거역");
    modalDesc.innerText = station.desc;
    
    stationModal.classList.add("active");
}

function closeModal() {
    stationModal.classList.remove("active");
}

// --- SIMULATION TICK / LOOP ENGINE ---
function updateSimulation(timestamp) {
    if (!isPlaying) return;

    if (!lastTimestamp) lastTimestamp = timestamp;
    const delta = timestamp - lastTimestamp;
    lastTimestamp = timestamp;

    const currentStation = stations[currentStationIndex];
    const nextStation = stations[nextStationIndex];

    const adjustedSpeed = simulationSpeed * 0.001; // Scale speed for animation progress increment

    if (trainState === 'stopped') {
        stopTimer -= delta * (simulationSpeed * 0.5); // speed scale stopping
        trainStatus.innerText = `[${currentStation.name}역] 정차 중...`;
        
        // Update metric details at stations
        updateSidebarMetrics(currentStationIndex, 0);

        if (stopTimer <= 0) {
            trainState = 'moving';
            animationProgress = 0;
        }
    } else if (trainState === 'moving') {
        animationProgress += delta * adjustedSpeed;
        if (animationProgress >= 1) {
            animationProgress = 1;
        }

        // Interpolate coords
        const currentX = currentStation.x + (nextStation.x - currentStation.x) * animationProgress;
        const currentY = currentStation.y + (nextStation.y - currentStation.y) * animationProgress;
        
        const trainEl = document.getElementById("subway-train");
        if (trainEl) {
            trainEl.setAttribute("cx", currentX);
            trainEl.setAttribute("cy", currentY);
        }

        trainStatus.innerText = `[${currentStation.name} ➡️ ${nextStation.name}] 운행 중`;
        
        // Update metric details along the way
        updateSidebarMetrics(currentStationIndex, animationProgress);

        if (animationProgress >= 1) {
            // Train arrived at next station
            currentStationIndex = nextStationIndex;
            
            if (currentStationIndex >= stations.length - 1) {
                // End of track reached
                isPlaying = false;
                trainStatus.innerText = `운행 완료 (${trainMode === 'express' ? '미사역 종점 도착' : '미사역 종점 도착'})`;
                playIcon.innerText = "▶";
                playText.innerText = "시뮬레이션 시작";
                updateSidebarMetrics(stations.length - 1, 0);
                return;
            }

            nextStationIndex = currentStationIndex + 1;
            const arrivedStation = stations[currentStationIndex];

            // Decide whether to stop or pass through
            if (trainMode === 'local') {
                trainState = 'stopped';
                stopTimer = STOP_DURATION;
            } else { // express mode
                if (arrivedStation.isExpress) {
                    trainState = 'stopped';
                    stopTimer = STOP_DURATION;
                } else {
                    // Keep moving through!
                    trainState = 'moving';
                    animationProgress = 0;
                }
            }
        }
    }

    animationFrameId = requestAnimationFrame(updateSimulation);
}

// Calculate and update metrics
function updateSidebarMetrics(stationIndex, progress) {
    const localTotal = 85;
    const expressTotal = 56;

    let localElapsed = 0;
    let expressElapsed = 0;

    // Estimate progress times
    // In local mode: stops at all 24 stations.
    // In express mode: stops at first 6 express stations, then runs local.
    
    // We compute local elapsed
    const localIncrement = localTotal / (stations.length - 1);
    localElapsed = localIncrement * (stationIndex + progress);

    // Express elapsed
    if (trainMode === 'local') {
        elapsedTime = localElapsed;
        savedTime = 0;
        metricTime.innerHTML = `${Math.min(Math.round(elapsedTime), localTotal)}<span class="unit">분</span>`;
        metricSaved.innerHTML = `0<span class="unit">분</span>`;
    } else {
        // Express mode timing calculations
        // Compute path based on number of express stops vs bypasses passed
        let stopsPassed = 0;
        let bypassesPassed = 0;

        for (let i = 0; i <= stationIndex; i++) {
            if (i === 0) continue;
            if (stations[i].isExpress) {
                stopsPassed++;
            } else {
                bypassesPassed++;
            }
        }
        
        // Base formulas (calibrated for 56-min express total):
        // Express stops: ~3.2 min/segment (stop + travel)
        // Express bypasses: ~1.15 min/segment (pass-through only)
        expressElapsed = (stopsPassed * 3.2) + (bypassesPassed * 1.15);
        if (progress > 0 && stationIndex + 1 < stations.length) {
            const nextIsExpress = stations[stationIndex + 1].isExpress;
            expressElapsed += progress * (nextIsExpress ? 3.2 : 1.15);
        }

        elapsedTime = Math.min(expressElapsed, expressTotal);
        savedTime = localElapsed - elapsedTime;
        
        // Ensure bounds
        if (stationIndex >= stations.length - 1 && progress === 0) {
            elapsedTime = expressTotal;
            savedTime = localTotal - expressTotal;
        }

        metricTime.innerHTML = `${Math.round(elapsedTime)}<span class="unit">분</span>`;
        metricSaved.innerHTML = `${Math.max(0, Math.round(savedTime))}<span class="unit">분</span>`;
    }
}

// Reset train position and timing metrics
function resetSimulation() {
    isPlaying = false;
    cancelAnimationFrame(animationFrameId);
    animationFrameId = null;
    lastTimestamp = 0;
    currentStationIndex = 0;
    nextStationIndex = 1;
    animationProgress = 0;
    elapsedTime = 0;
    savedTime = 0;
    trainState = 'stopped';
    stopTimer = 0;

    playIcon.innerText = "▶";
    playText.innerText = "시뮬레이션 시작";
    trainStatus.innerText = "준비 완료";

    const trainEl = document.getElementById("subway-train");
    if (trainEl) {
        trainEl.setAttribute("cx", stations[0].x);
        trainEl.setAttribute("cy", stations[0].y);
        
        if (trainMode === 'express') {
            trainEl.className.baseVal = "svg-train";
        } else {
            trainEl.className.baseVal = "svg-train local-train";
        }
    }

    if (trainMode === 'local') {
        metricTime.innerHTML = `85<span class="unit">분</span>`;
        metricMode.innerText = "완행열차";
        metricMode.style.color = "var(--line5-purple-light)";
        metricSaved.innerHTML = `0<span class="unit">분</span>`;
    } else {
        metricTime.innerHTML = `56<span class="unit">분</span>`;
        metricMode.innerText = "급행열차 (제안)";
        metricMode.style.color = "var(--accent-red)";
        metricSaved.innerHTML = `29<span class="unit">분</span>`;
    }
}

// --- INTERACTIVE EVENT LISTENERS ---

// Play / Pause toggle
playBtn.addEventListener("click", () => {
    if (isPlaying) {
        isPlaying = false;
        playIcon.innerText = "▶";
        playText.innerText = "시뮬레이션 재개";
        trainStatus.innerText = "일시 정지";
    } else {
        isPlaying = true;
        playIcon.innerText = "⏸";
        playText.innerText = "시뮬레이션 정지";
        lastTimestamp = 0;
        animationFrameId = requestAnimationFrame(updateSimulation);
    }
});

// Reset simulation
resetBtn.addEventListener("click", resetSimulation);

// Mode switching selectors
localModeBtn.addEventListener("click", () => {
    if (trainMode === 'local') return;
    trainMode = 'local';
    localModeBtn.classList.add("active");
    expressModeBtn.classList.remove("active");
    
    // Update map track opacity
    const glowTrack1 = document.getElementById("express-track-glow-1");
    const glowTrack2 = document.getElementById("express-track-glow-2");
    if (glowTrack1) glowTrack1.setAttribute("opacity", "0.35");
    if (glowTrack2) glowTrack2.setAttribute("opacity", "0.2");
    
    resetSimulation();
});

expressModeBtn.addEventListener("click", () => {
    if (trainMode === 'express') return;
    trainMode = 'express';
    expressModeBtn.classList.add("active");
    localModeBtn.classList.remove("active");
    
    // Update map track opacity
    const glowTrack1 = document.getElementById("express-track-glow-1");
    const glowTrack2 = document.getElementById("express-track-glow-2");
    if (glowTrack1) glowTrack1.setAttribute("opacity", "0.9");
    if (glowTrack2) glowTrack2.setAttribute("opacity", "0.5");
    
    resetSimulation();
});

// Speed controller slider
speedRange.addEventListener("input", (e) => {
    simulationSpeed = parseInt(e.target.value);
    speedVal.innerText = `${simulationSpeed}x`;
});

// Tab switcher removed for continuous scrolling layout

// Accordion (FAQ Objections) handler
document.querySelectorAll(".faq-header").forEach(header => {
    header.addEventListener("click", () => {
        const item = header.parentElement;
        const isOpen = item.classList.contains("open");
        
        // Close all other items (optional, makes it cleaner accordion)
        document.querySelectorAll(".faq-item").forEach(i => {
            i.classList.remove("open");
            i.querySelector(".faq-icon").innerText = "+";
        });

        if (!isOpen) {
            item.classList.add("open");
            header.querySelector(".faq-icon").innerText = "-";
        }
    });
});

// Modal close triggers
modalClose.addEventListener("click", closeModal);
stationModal.addEventListener("click", (e) => {
    if (e.target === stationModal) closeModal();
});

// Theme switcher
const themeToggle = document.getElementById("themeToggle");
const htmlEl = document.documentElement;
const themeIcon = document.getElementById("themeIcon");

themeToggle.addEventListener("click", () => {
    const currentTheme = htmlEl.getAttribute("data-theme");
    let newTheme = 'dark';
    
    if (currentTheme === 'dark') {
        newTheme = 'light';
        // Change icon to Sun
        themeIcon.innerHTML = `
            <circle cx="12" cy="12" r="5"></circle>
            <line x1="12" y1="1" x2="12" y2="3"></line>
            <line x1="12" y1="21" x2="12" y2="23"></line>
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
            <line x1="1" y1="12" x2="3" y2="12"></line>
            <line x1="21" y1="12" x2="23" y2="12"></line>
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
        `;
    } else {
        newTheme = 'dark';
        // Change icon to Moon
        themeIcon.innerHTML = `
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
        `;
    }
    
    htmlEl.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
});

// Load stored theme
const savedTheme = localStorage.getItem("theme");
if (savedTheme) {
    htmlEl.setAttribute("data-theme", savedTheme);
    if (savedTheme === 'light') {
        themeIcon.innerHTML = `
            <circle cx="12" cy="12" r="5"></circle>
            <line x1="12" y1="1" x2="12" y2="3"></line>
            <line x1="12" y1="21" x2="12" y2="23"></line>
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
            <line x1="1" y1="12" x2="3" y2="12"></line>
            <line x1="21" y1="12" x2="23" y2="12"></line>
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
        `;
    }
}

// --- INITIALIZE APPLICATION ON WINDOW LOAD ---
window.addEventListener("DOMContentLoaded", () => {
    drawSubwayMap();
    renderBadges();
    renderBarChart();
    renderTable();
    
    // Set initial metrics layout
    resetSimulation();
});
