// ============================================
// 1. PARTICLES - CANVAS
// ============================================

const canvas = document.getElementById('bgCanvas');
const ctx = canvas.getContext('2d');

let width;
let height;

let particles = [];

const PARTICLE_COUNT = 80;
const CONNECTION_DISTANCE = 120;


function resizeCanvas() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
}


resizeCanvas();

window.addEventListener('resize', resizeCanvas);


class Particle {

    constructor() {

        this.x = Math.random() * width;
        this.y = Math.random() * height;

        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;

        this.radius = Math.random() * 2 + 1;
    }


    update() {

        this.x += this.vx;
        this.y += this.vy;


        if (this.x < 0 || this.x > width) {
            this.vx *= -1;
        }


        if (this.y < 0 || this.y > height) {
            this.vy *= -1;
        }
    }


    draw() {

        ctx.beginPath();

        ctx.arc(
            this.x,
            this.y,
            this.radius,
            0,
            Math.PI * 2
        );

        ctx.fillStyle =
            'rgba(201, 24, 74, 0.6)';

        ctx.fill();
    }
}


function initParticles() {

    particles = [];

    for (
        let i = 0;
        i < PARTICLE_COUNT;
        i++
    ) {
        particles.push(
            new Particle()
        );
    }
}


function drawConnections() {

    for (
        let i = 0;
        i < particles.length;
        i++
    ) {

        for (
            let j = i + 1;
            j < particles.length;
            j++
        ) {

            const dx =
                particles[i].x -
                particles[j].x;

            const dy =
                particles[i].y -
                particles[j].y;

            const distance =
                Math.sqrt(
                    dx * dx +
                    dy * dy
                );


            if (
                distance <
                CONNECTION_DISTANCE
            ) {

                const opacity =
                    1 -
                    distance /
                    CONNECTION_DISTANCE;


                ctx.beginPath();

                ctx.moveTo(
                    particles[i].x,
                    particles[i].y
                );

                ctx.lineTo(
                    particles[j].x,
                    particles[j].y
                );

                ctx.strokeStyle =
                    `rgba(201, 24, 74, ${opacity * 0.25})`;

                ctx.lineWidth = 0.8;

                ctx.stroke();
            }
        }
    }
}


function animateParticles() {

    ctx.clearRect(
        0,
        0,
        width,
        height
    );


    for (const particle of particles) {

        particle.update();
        particle.draw();
    }


    drawConnections();


    requestAnimationFrame(
        animateParticles
    );
}


initParticles();
animateParticles();


// ============================================
// 2. TYPEWRITER
// ============================================

const typewriterElement =
    document.getElementById('typewriter');


const phrases = [

    'BTS Cybersecurity Student',

    'Penetration Testing enthusiast',

    'Red Team enthusiast',

    'Digital Forensics enthusiast',

    'Cybersecurity learner'

];


let phraseIndex = 0;

let charIndex = 0;

let isDeleting = false;

let typeSpeed = 80;


function typeEffect() {

    const currentPhrase =
        phrases[phraseIndex];


    if (isDeleting) {

        typewriterElement.textContent =
            currentPhrase.substring(
                0,
                charIndex - 1
            );

        charIndex--;

        typeSpeed = 40;

    } else {

        typewriterElement.textContent =
            currentPhrase.substring(
                0,
                charIndex + 1
            );

        charIndex++;

        typeSpeed = 80;
    }


    if (
        !isDeleting &&
        charIndex ===
            currentPhrase.length
    ) {

        isDeleting = true;

        typeSpeed = 2000;

    } else if (
        isDeleting &&
        charIndex === 0
    ) {

        isDeleting = false;

        phraseIndex =
            (phraseIndex + 1) %
            phrases.length;

        typeSpeed = 400;
    }


    setTimeout(
        typeEffect,
        typeSpeed
    );
}


typeEffect();


// ============================================
// 3. NAVIGATION
// ============================================

const navbar =
    document.getElementById('navbar');


const navLinks =
    document.querySelectorAll('.nav-link');


const sections =
    document.querySelectorAll(
        'section[id]'
    );


window.addEventListener(
    'scroll',
    () => {

        navbar.classList.toggle(
            'scrolled',
            window.scrollY > 60
        );

    }
);


function updateActiveLink() {

    let current = '';

    const scrollPosition =
        window.scrollY + 120;


    sections.forEach(section => {

        const top =
            section.offsetTop;

        const height =
            section.offsetHeight;


        if (
            scrollPosition >= top &&
            scrollPosition <
                top + height
        ) {

            current =
                section.getAttribute(
                    'id'
                );
        }

    });


    navLinks.forEach(link => {

        link.classList.remove(
            'active'
        );


        if (
            link.getAttribute('href') ===
            `#${current}`
        ) {

            link.classList.add(
                'active'
            );
        }

    });

}


window.addEventListener(
    'scroll',
    updateActiveLink
);


window.addEventListener(
    'load',
    updateActiveLink
);


// ============================================
// 4. HAMBURGER MENU
// ============================================

const hamburger =
    document.getElementById(
        'hamburger'
    );


const navLinksContainer =
    document.getElementById(
        'navLinks'
    );


hamburger.addEventListener(
    'click',
    () => {

        const isOpen =
            hamburger.classList.toggle(
                'active'
            );


        navLinksContainer.classList.toggle(
            'open'
        );


        hamburger.setAttribute(
            'aria-expanded',
            isOpen
        );

    }
);


navLinks.forEach(link => {

    link.addEventListener(
        'click',
        () => {

            hamburger.classList.remove(
                'active'
            );

            navLinksContainer.classList.remove(
                'open'
            );

            hamburger.setAttribute(
                'aria-expanded',
                'false'
            );

        }
    );

});


// ============================================
// 5. ANIMATED COUNTERS
// ============================================

const statNumbers =
    document.querySelectorAll(
        '.stat-number'
    );


function animateCounter(element) {

    const target =
        parseInt(
            element.getAttribute(
                'data-count'
            ),
            10
        );


    let current = 0;


    const increment =
        target / 40;


    const stepTime =
        1200 / 40;


    const timer =
        setInterval(() => {

            current += increment;


            if (
                current >= target
            ) {

                element.textContent =
                    target;

                clearInterval(timer);

            } else {

                element.textContent =
                    Math.floor(current);
            }

        }, stepTime);
}


const counterObserver =
    new IntersectionObserver(
        (entries) => {

            entries.forEach(entry => {

                if (
                    entry.isIntersecting
                ) {

                    animateCounter(
                        entry.target
                    );


                    counterObserver.unobserve(
                        entry.target
                    );
                }

            });

        },
        {
            threshold: 0.5
        }
    );


statNumbers.forEach(
    element =>
        counterObserver.observe(
            element
        )
);


// ============================================
// 6. FAQ ACCORDION
// ============================================

const faqQuestions =
    document.querySelectorAll(
        '.faq-question'
    );


faqQuestions.forEach(
    question => {

        question.addEventListener(
            'click',
            () => {

                const currentItem =
                    question.closest(
                        '.faq-item'
                    );


                const isCurrentlyActive =
                    currentItem.classList.contains(
                        'active'
                    );


                document
                    .querySelectorAll(
                        '.faq-item'
                    )
                    .forEach(
                        item => {

                            item.classList.remove(
                                'active'
                            );


                            const button =
                                item.querySelector(
                                    '.faq-question'
                                );


                            button.setAttribute(
                                'aria-expanded',
                                'false'
                            );
                        }
                    );


                if (
                    !isCurrentlyActive
                ) {

                    currentItem.classList.add(
                        'active'
                    );


                    question.setAttribute(
                        'aria-expanded',
                        'true'
                    );
                }

            }
        );

    }
);


// ============================================
// 7. CONSOLE
// ============================================

console.log(
    '🚀 Portfolio Inès Brakta – loaded successfully!'
);


// ============================================
// 8. CHESS CORNER
// ============================================

const chessBoard = document.getElementById("chess-board");

if (chessBoard && typeof Chess !== "undefined") {

    const chessGame = new Chess();

    const chessStatus = document.getElementById("chess-status");
    const resetButton = document.getElementById("chess-reset");
    const undoButton = document.getElementById("chess-undo");

    const pieces = {
        wk: "♔", wq: "♕", wr: "♖",
        wb: "♗", wn: "♘", wp: "♙",
        bk: "♚", bq: "♛", br: "♜",
        bb: "♝", bn: "♞", bp: "♟"
    };

    let selectedSquare = null;
    let possibleMoves = [];
    let lastMove = null;
    let robotThinking = false;

    const files = ["a", "b", "c", "d", "e", "f", "g", "h"];

    function renderChessBoard() {

        chessBoard.innerHTML = "";

        const board = chessGame.board();

        board.forEach((row, rowIndex) => {

            row.forEach((piece, colIndex) => {

                const squareName =
                    files[colIndex] + (8 - rowIndex);

                const square = document.createElement("button");

                square.type = "button";
                square.className = "chess-square";

                const isLight =
                    (rowIndex + colIndex) % 2 === 0;

                square.classList.add(
                    isLight ? "light" : "dark"
                );

                if (selectedSquare === squareName) {
                    square.classList.add("selected");
                }

                if (possibleMoves.includes(squareName)) {
                    square.classList.add("possible");
                }

                if (
                    lastMove &&
                    (lastMove.from === squareName ||
                     lastMove.to === squareName)
                ) {
                    square.classList.add("last-move");
                }

                if (piece) {

                    const pieceElement = document.createElement("span");

                    const key = piece.color + piece.type;

                    pieceElement.textContent = pieces[key];

                    pieceElement.className =
                        piece.color === "w"
                            ? "white-piece"
                            : "black-piece";

                    square.appendChild(pieceElement);
                }

                square.setAttribute(
                    "aria-label",
                    squareName
                );

                square.addEventListener("click", () => {
                    handleChessClick(squareName);
                });

                chessBoard.appendChild(square);
            });
        });

        updateChessStatus();
    }


    function updateChessStatus() {

        if (chessGame.in_checkmate()) {

            chessStatus.textContent =
                chessGame.turn() === "w"
                    ? "Robot wins!"
                    : "You win!";

            return;
        }

        if (chessGame.in_stalemate() || chessGame.in_draw()) {
            chessStatus.textContent = "It's a draw!";
            return;
        }

        if (robotThinking) {
            chessStatus.textContent = "Robot is thinking...";
            return;
        }

        if (chessGame.in_check()) {
            chessStatus.textContent =
                chessGame.turn() === "w"
                    ? "Check! Your turn."
                    : "Robot is in check!";
            return;
        }

        chessStatus.textContent =
            chessGame.turn() === "w"
                ? "Your turn — White"
                : "Robot's turn — Black";
    }


    function handleChessClick(squareName) {

        if (
            chessGame.game_over() ||
            chessGame.turn() !== "w" ||
            robotThinking
        ) {
            return;
        }

        const piece = chessGame.get(squareName);

        if (selectedSquare && possibleMoves.includes(squareName)) {

            const move = chessGame.move({
                from: selectedSquare,
                to: squareName,
                promotion: "q"
            });

            if (move) {

                lastMove = {
                    from: move.from,
                    to: move.to
                };

                selectedSquare = null;
                possibleMoves = [];

                renderChessBoard();

                if (!chessGame.game_over()) {
                    setTimeout(makeRobotMove, 450);
                }

                return;
            }
        }

        if (piece && piece.color === "w") {

            selectedSquare = squareName;

            possibleMoves = chessGame
                .moves({
                    square: squareName,
                    verbose: true
                })
                .map(move => move.to);

        } else {

            selectedSquare = null;
            possibleMoves = [];
        }

        renderChessBoard();
    }


    // A small material-based robot opponent.
    // It evaluates legal moves and prefers captures/checks.

    function evaluateRobotMove(move) {

        let score = 0;

        const values = {
            p: 10,
            n: 30,
            b: 32,
            r: 50,
            q: 90,
            k: 900
        };

        if (move.captured) {
            score += values[move.captured] * 1.2;
        }

        if (move.promotion) {
            score += 80;
        }

        chessGame.move(move);

        if (chessGame.in_check()) {
            score += 12;
        }

        if (chessGame.in_checkmate()) {
            score += 10000;
        }

        chessGame.undo();

        // Small random factor so the robot does not always
        // choose the same move in similar positions.
        score += Math.random() * 3;

        return score;
    }


    function makeRobotMove() {

        if (chessGame.game_over()) return;

        robotThinking = true;
        updateChessStatus();

        const legalMoves = chessGame.moves({
            verbose: true
        });

        if (!legalMoves.length) {
            robotThinking = false;
            renderChessBoard();
            return;
        }

        const scoredMoves = legalMoves.map(move => ({
            move,
            score: evaluateRobotMove(move)
        }));

        scoredMoves.sort((a, b) => b.score - a.score);

        // Choose among the three best moves to keep the robot
        // a little less predictable.
        const candidates = scoredMoves.slice(
            0,
            Math.min(3, scoredMoves.length)
        );

        const choice =
            candidates[Math.floor(Math.random() * candidates.length)];

        const playedMove = chessGame.move({
            from: choice.move.from,
            to: choice.move.to,
            promotion: "q"
        });

        if (playedMove) {
            lastMove = {
                from: playedMove.from,
                to: playedMove.to
            };
        }

        robotThinking = false;
        selectedSquare = null;
        possibleMoves = [];

        renderChessBoard();
    }


    resetButton.addEventListener("click", () => {

        chessGame.reset();

        selectedSquare = null;
        possibleMoves = [];
        lastMove = null;
        robotThinking = false;

        renderChessBoard();
    });


    undoButton.addEventListener("click", () => {

        if (robotThinking) return;

        chessGame.undo();
        chessGame.undo();

        selectedSquare = null;
        possibleMoves = [];
        lastMove = null;

        renderChessBoard();
    });


    renderChessBoard();

} else if (chessBoard) {

    chessBoard.textContent =
        "Chess library could not be loaded. Please refresh the page.";
}



// ============================================
// 9. TRAVEL JOURNAL
// ============================================

const travelMapElement = document.getElementById("travel-map");

if (travelMapElement && typeof L !== "undefined") {

    const visitedCount = document.getElementById("visited-count");
    const travelDetails = document.getElementById("travel-details");

    // Countries visited: France and its land neighbours,
    // plus Algeria, Tunisia, Türkiye and Italy.
    const visitedCountries = new Set([
        "France",
        "Belgium",
        "Luxembourg",
        "Germany",
        "Switzerland",
        "Italy",
        "Spain",
        "Andorra",
        "Monaco",
        "Algeria",
        "Tunisia",
        "Turkey",
        "Türkiye"
    ]);

    const map = L.map("travel-map", {
        scrollWheelZoom: false,
        minZoom: 2
    }).setView([35, 10], 2);

    L.tileLayer(
        "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
        {
            attribution:
                '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/">CARTO</a>',
            subdomains: "abcd",
            maxZoom: 19
        }
    ).addTo(map);


    function updateVisitedCount() {

        // Colorado and Sicily are additional destinations
        // inside the USA and Italy, not separate countries.
        const totalPlaces = visitedCountries.size + 1;

        visitedCount.textContent = totalPlaces;
    }


    function isVisited(countryName) {

        if (countryName === "Turkey" || countryName === "Türkiye") {
            return visitedCountries.has("Turkey") ||
                   visitedCountries.has("Türkiye");
        }

        return visitedCountries.has(countryName);
    }


    function getCountryName(feature) {

        const properties = feature.properties || {};

        return properties.ADMIN ||
               properties.name ||
               properties.NAME ||
               properties.name_en ||
               "";
    }


    function countryStyle(feature) {

        const countryName = getCountryName(feature);

        return {
            fillColor: isVisited(countryName)
                ? "#c9184a"
                : "#34394b",

            fillOpacity: isVisited(countryName)
                ? 0.78
                : 0.45,

            color: "#77798b",
            weight: 0.6
        };
    }


    function updateTravelDetails() {

        const countries = [...visitedCountries]
            .filter(name => name !== "Türkiye")
            .filter(name => name !== "Turkey")
            .sort();

        travelDetails.innerHTML = `
            <strong>My visited destinations</strong>
            <p>
                ${countries.join(", ")}.
                Also explored: Colorado and Sicily.
            </p>
        `;
    }


    fetch(
        "https://raw.githubusercontent.com/datasets/geo-countries/master/data/countries.geojson"
    )
        .then(response => {
            if (!response.ok) {
                throw new Error("Could not load country data.");
            }

            return response.json();
        })
        .then(data => {

            const countriesLayer = L.geoJSON(data, {

                style: countryStyle,

                onEachFeature: (feature, layer) => {

                    const countryName = getCountryName(feature);

                    layer.bindTooltip(countryName);

                    layer.on("click", () => {

                        if (!countryName) return;

                        // Keep the two common names for Türkiye in sync.
                        if (
                            countryName === "Turkey" ||
                            countryName === "Türkiye"
                        ) {
                            const currentlyVisited = isVisited(countryName);

                            visitedCountries.delete("Turkey");
                            visitedCountries.delete("Türkiye");

                            if (!currentlyVisited) {
                                visitedCountries.add(countryName);
                            }

                        } else if (visitedCountries.has(countryName)) {

                            visitedCountries.delete(countryName);

                        } else {

                            visitedCountries.add(countryName);
                        }

                        countriesLayer.setStyle(countryStyle);

                        updateVisitedCount();
                        updateTravelDetails();
                    });
                }

            }).addTo(map);

        })
        .catch(error => {
            console.error("Travel map error:", error);

            travelDetails.innerHTML = `
                <strong>Travel Journal</strong>
                <p>The map could not be loaded. Please check your internet connection.</p>
            `;
        });


    // Colorado: a marker because it is a US state, not a country.
    L.marker([39.0, -105.5])
        .addTo(map)
        .bindPopup("<strong>Colorado, USA</strong><br>Visited");


    // Sicily: a marker because it is a region of Italy.
    L.marker([37.5, 14.0])
        .addTo(map)
        .bindPopup("<strong>Sicily, Italy</strong><br>Visited");


    // Animated airplane travelling between Luxembourg and Istanbul.
    const routeStart = [49.6116, 6.1319];
    const routeEnd = [41.0082, 28.9784];

    const plane = L.marker(routeStart, {
        interactive: false,
        icon: L.divIcon({
            className: "plane-marker",
            html: "✈",
            iconSize: [30, 30],
            iconAnchor: [15, 15]
        })
    }).addTo(map);

    let progress = 0;
    let direction = 1;

    function animatePlane() {

        progress += direction * 0.0007;

        if (progress >= 1) {
            progress = 1;
            direction = -1;
        }

        if (progress <= 0) {
            progress = 0;
            direction = 1;
        }

        const lat =
            routeStart[0] +
            (routeEnd[0] - routeStart[0]) * progress;

        const lng =
            routeStart[1] +
            (routeEnd[1] - routeStart[1]) * progress;

        plane.setLatLng([lat, lng]);

        requestAnimationFrame(animatePlane);
    }

    animatePlane();

    updateVisitedCount();
    updateTravelDetails();

} else if (travelMapElement) {

    travelMapElement.textContent =
        "The map library could not be loaded. Please refresh the page.";
}

// ============================================
// 10. EXPERIENCES SLIDER
// ============================================

document.addEventListener("DOMContentLoaded", () => {

    const track = document.getElementById("expTrack");
    const prev = document.querySelector(".exp-prev");
    const next = document.querySelector(".exp-next");
    const pagination = document.getElementById("expPagination");

    if (!track || !prev || !next || !pagination) return;

    const cards = Array.from(
        track.querySelectorAll(".exp-card")
    );

    if (cards.length === 0) return;

    let currentIndex = 0;

    cards.forEach((card, index) => {

        const dot = document.createElement("span");

        dot.addEventListener("click", () => {
            currentIndex = index;
            updateSlider();
        });

        pagination.appendChild(dot);

    });

    function updateSlider() {

        const cardWidth = track.clientWidth;

        track.scrollTo({
            left: currentIndex * cardWidth,
            behavior: "smooth"
        });

        pagination.querySelectorAll("span").forEach((dot, index) => {
            dot.classList.toggle(
                "active",
                index === currentIndex
            );
        });

    }

    next.addEventListener("click", () => {

        currentIndex = (currentIndex + 1) % cards.length;

        updateSlider();

    });

    prev.addEventListener("click", () => {

        currentIndex =
            (currentIndex - 1 + cards.length) % cards.length;

        updateSlider();

    });

    window.addEventListener("resize", updateSlider);

    updateSlider();

});


document.addEventListener("DOMContentLoaded", () => {
    const track = document.getElementById("projectTrack");
    const prev = document.querySelector(".project-prev");
    const next = document.querySelector(".project-next");
    const pagination = document.getElementById("projectPagination");

    if (!track || !prev || !next || !pagination) return;

    const cards = Array.from(track.querySelectorAll(".project-card"));
    if (!cards.length) return;

    let currentIndex = 0;

    cards.forEach((card, index) => {
        const dot = document.createElement("span");

        dot.setAttribute("role", "button");
        dot.setAttribute("tabindex", "0");
        dot.setAttribute("aria-label", `Go to project ${index + 1}`);

        dot.addEventListener("click", () => {
            currentIndex = index;
            updateSlider();
        });

        dot.addEventListener("keydown", event => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                currentIndex = index;
                updateSlider();
            }
        });

        pagination.appendChild(dot);
    });

    function updateSlider() {
        const cardWidth = track.clientWidth;

        track.scrollTo({
            left: currentIndex * cardWidth,
            behavior: "smooth"
        });

        pagination.querySelectorAll("span").forEach((dot, index) => {
            const active = index === currentIndex;
            dot.classList.toggle("active", active);
            dot.setAttribute("aria-current", active ? "true" : "false");
        });
    }

    next.addEventListener("click", () => {
        currentIndex = (currentIndex + 1) % cards.length;
        updateSlider();
    });

    prev.addEventListener("click", () => {
        currentIndex = (currentIndex - 1 + cards.length) % cards.length;
        updateSlider();
    });

    window.addEventListener("resize", updateSlider);

    updateSlider();
});



// ===== CYBERSECURITY EVENTS CALENDAR =====

document.addEventListener("DOMContentLoaded", () => {

    const calendarDays = document.getElementById("calendarDays");
    const calendarMonth = document.getElementById("calendarMonth");
    const prevButton = document.getElementById("calendarPrev");
    const nextButton = document.getElementById("calendarNext");

    const modal = document.getElementById("eventModal");
    const modalClose = document.getElementById("eventModalClose");
    const modalDate = document.getElementById("modalEventDate");
    const modalTitle = document.getElementById("modalEventTitle");
    const modalDescription = document.getElementById("modalEventDescription");

    if (
        !calendarDays || !calendarMonth ||
        !prevButton || !nextButton ||
        !modal || !modalClose
    ) {
        return;
    }

    // All event dates and descriptions
    const events = [
        {
            date: "2025-10-09",
            title: "CyberDay.lu",
            description: "Participation in CyberDay.lu, a cybersecurity event."
        },
        {
            date: "2025-11-18",
            title: "Luxembourg Internet Days",
            description: "Participation in Luxembourg Internet Days."
        },
        {
            date: "2026-03-04",
            title: "AWS re:Invent – re:Cap",
            description: "Participation in the AWS re:Invent – re:Cap event."
        },
        {
            date: "2026-03-13",
            title: "Student Visit – Luxembourg Armed Forces & Datacenter",
            description: "A student visit focused on the Luxembourg Armed Forces and a datacenter."
        },
        {
            date: "2026-03-24",
            title: "Tech Supreme Court Junior",
            description: "Participation in Tech Supreme Court Junior."
        },
        {
            date: "2026-05-06",
            title: "BSidesLuxembourg",
            description: "Participation in BSidesLuxembourg, a cybersecurity community event."
        },
        {
            date: "2026-10-23",
            title: "THM Event: Luxembourgish Student CTF",
            description: "Participation in the Luxembourgish Student CTF, finishing 9th among approximately 50 participants."
        },
        {
            date: "2026-11-17",
            title: "Luxembourg Internet Days",
            description: "Participation in Luxembourg Internet Days."
        }
    ];

    // Start on November 2025
    let currentYear = 2025;
    let currentMonth = 10; // January = 0, November = 10

    const monthFormatter = new Intl.DateTimeFormat("en", {
        month: "long",
        year: "numeric"
    });

    const dateFormatter = new Intl.DateTimeFormat("en", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });

    // Open event popup
    function openEvent(eventData) {
        const [year, month, day] = eventData.date.split("-").map(Number);
        const eventDate = new Date(year, month - 1, day);

        modalDate.textContent = dateFormatter.format(eventDate);
        modalTitle.textContent = eventData.title;
        modalDescription.textContent = eventData.description;

        modal.classList.add("active");
        modal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";

        modalClose.focus();
    }

    // Close event popup
    function closeEvent() {
        modal.classList.remove("active");
        modal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
    }

    // Render calendar
    function renderCalendar() {

        const firstDay = new Date(currentYear, currentMonth, 1);
        const lastDay = new Date(currentYear, currentMonth + 1, 0);

        const daysInMonth = lastDay.getDate();

        // Convert Sunday-first to Monday-first
        const startingDay = (firstDay.getDay() + 6) % 7;

        calendarMonth.textContent = monthFormatter.format(firstDay);

        calendarDays.innerHTML = "";

        // Empty cells before the first day
        for (let i = 0; i < startingDay; i++) {
            const emptyCell = document.createElement("div");
            emptyCell.className = "calendar-day empty";
            emptyCell.setAttribute("aria-hidden", "true");
            calendarDays.appendChild(emptyCell);
        }

        // Generate each day
        for (let day = 1; day <= daysInMonth; day++) {

            const dateKey =
                `${currentYear}-${String(currentMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

            const dayEvents = events.filter(event => event.date === dateKey);

            const dayCell = document.createElement(
                dayEvents.length ? "button" : "div"
            );

            dayCell.className = "calendar-day";

            if (dayEvents.length > 0) {
                dayCell.classList.add("has-event");
                dayCell.type = "button";
                dayCell.setAttribute(
                    "aria-label",
                    `${dayEvents.length} event(s) on ${dateKey}: ${dayEvents.map(event => event.title).join(", ")}`
                );

                dayCell.addEventListener("click", () => {
                    openEvent(dayEvents[0]);
                });
            }

            const dayNumber = document.createElement("span");
            dayNumber.className = "calendar-day-number";
            dayNumber.textContent = day;

            dayCell.appendChild(dayNumber);

            if (dayEvents.length > 0) {

                const dot = document.createElement("span");
                dot.className = "calendar-event-dot";
                dayCell.appendChild(dot);

                const eventLabel = document.createElement("span");
                eventLabel.className = "calendar-event-label";
                eventLabel.textContent = dayEvents.length > 1
                    ? `${dayEvents.length} events`
                    : dayEvents[0].title;

                dayCell.appendChild(eventLabel);
            }

            calendarDays.appendChild(dayCell);
        }

        // Complete the last row with empty cells
        const totalCells = startingDay + daysInMonth;
        const remainingCells = (7 - (totalCells % 7)) % 7;

        for (let i = 0; i < remainingCells; i++) {
            const emptyCell = document.createElement("div");
            emptyCell.className = "calendar-day empty";
            emptyCell.setAttribute("aria-hidden", "true");
            calendarDays.appendChild(emptyCell);
        }
    }

    // Previous month
    prevButton.addEventListener("click", () => {
        currentMonth--;

        if (currentMonth < 0) {
            currentMonth = 11;
            currentYear--;
        }

        renderCalendar();
    });

    // Next month
    nextButton.addEventListener("click", () => {
        currentMonth++;

        if (currentMonth > 11) {
            currentMonth = 0;
            currentYear++;
        }

        renderCalendar();
    });

    // Popup controls
    modalClose.addEventListener("click", closeEvent);

    modal.addEventListener("click", event => {
        if (event.target === modal) {
            closeEvent();
        }
    });

    // Close popup with Escape
    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && modal.classList.contains("active")) {
            closeEvent();
        }
    });

    // Initial calendar
    renderCalendar();

});
