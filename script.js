// --- DOM Elements ---
const loader = document.getElementById('loader');
const themeToggle = document.getElementById('theme-toggle');
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');
const backToTop = document.getElementById('back-to-top');

// Modal Elements
const eventModal = document.getElementById('event-modal');
const closeEventModalBtn = document.getElementById('close-event-modal');
const modalRegisterBtn = document.getElementById('modal-register-btn');

const registerModal = document.getElementById('register-modal');
const closeRegisterModalBtn = document.getElementById('close-register-modal');

const successModal = document.getElementById('success-modal');
const closeSuccessModalBtn = document.getElementById('close-success-modal');
const closeSuccessBtn = document.getElementById('close-success-btn');
const downloadSlipBtn = document.getElementById('download-slip-btn');

// Form Prefill Elements
const prefillEventName = document.getElementById('prefill-eventName');
const prefillEventDate = document.getElementById('prefill-eventDate');
const prefillEventCategory = document.getElementById('prefill-eventCategory');
const prefillEventId = document.getElementById('prefill-eventId');

// Team Elements
const teamBanner = document.getElementById('team-banner');
const addMemberWrapper = document.getElementById('add-member-wrapper');
const addMemberBtn = document.getElementById('add-member-btn');
const teamMaxMsg = document.getElementById('team-max-msg');
const membersContainer = document.getElementById('members-container');

// Fallback Image
const fallbackImageUrl = 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80';

// --- Events Data ---
const eventsData = [
    { id: 'EVT001', name: 'AI & Data Science Workshop', category: 'technical', date: '2026-07-10', time: '10:00 AM', venue: 'Main Auditorium', img: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=800&q=80', desc: 'Dive deep into the world of Artificial Intelligence and Data Science. Learn from industry experts about machine learning models, neural networks, and practical data analysis.', eligibility: 'All B.Tech students', coordinator: 'Prof. Alan Turing (+91 9876543210)', isTeamEvent: false },
    { id: 'EVT002', name: 'Hackathon 2026', category: 'technical', date: '2026-08-15', time: '09:00 AM', venue: 'CS Lab 1 & 2', img: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80', desc: 'A 24-hour coding marathon to solve real-world problems. Form teams, build innovative solutions, and win exciting cash prizes.', eligibility: 'Teams of 2-4 students', coordinator: 'Dr. Ada Lovelace (+91 9876543211)', isTeamEvent: true },
    { id: 'EVT003', name: 'Coding Contest', category: 'technical', date: '2026-09-01', time: '11:00 AM', venue: 'IT Block', img: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80', desc: 'Test your algorithmic skills in this competitive programming contest. Open to all students with a passion for logic and coding.', eligibility: 'Teams of 1-4 students', coordinator: 'Mr. Linus Torvalds (+91 9876543212)', isTeamEvent: true },
    { id: 'EVT004', name: 'Entrepreneurship Seminar', category: 'technical', date: '2026-07-22', time: '11:00 AM', venue: 'Seminar Hall B', img: 'https://images.unsplash.com/photo-1556761175-5973dc0f32d7?auto=format&fit=crop&w=800&q=80', desc: 'Gain insights into the startup ecosystem. Learn about ideation, funding, and building your own business from successful founders.', eligibility: 'All students & alumni', coordinator: 'Ms. Sheryl Sandberg (+91 9876543213)', isTeamEvent: false },
    { id: 'EVT005', name: 'Cultural Fest', category: 'cultural', date: '2026-09-05', time: '05:00 PM', venue: 'Open Grounds', img: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=800&q=80', desc: 'Our annual cultural extravaganza featuring dance, music, fashion shows, and art exhibitions. Join us for a night of celebration.', eligibility: 'All students', coordinator: 'Prof. Kala Arts (+91 9876543214)', isTeamEvent: false },
    { id: 'EVT006', name: 'Sports Meet', category: 'sports', date: '2026-10-12', time: '08:00 AM', venue: 'University Stadium', img: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=800&q=80', desc: 'Inter-department sports competition featuring track and field events, football, basketball, and more.', eligibility: 'All students', coordinator: 'Mr. PT Usha (+91 9876543215)', isTeamEvent: false },
    { id: 'EVT007', name: 'Web Development Bootcamp', category: 'technical', date: '2026-08-01', time: '10:00 AM', venue: 'Lab 4', img: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80', desc: 'Master modern web development over a weekend. Learn HTML, CSS, JavaScript, and modern frameworks from scratch.', eligibility: 'Beginners welcome', coordinator: 'Tim Berners-Lee (+91 9876543216)', isTeamEvent: false },
    { id: 'EVT008', name: 'Cybersecurity Workshop', category: 'technical', date: '2026-08-20', time: '02:00 PM', venue: 'Main Auditorium', img: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80', desc: 'Learn ethical hacking, network security, and how to protect systems from cyber threats in this hands-on workshop.', eligibility: 'CS/IS Students', coordinator: 'Dr. Kevin Mitnick (+91 9876543217)', isTeamEvent: false },
    { id: 'EVT009', name: 'Project Exhibition', category: 'technical', date: '2026-11-05', time: '09:00 AM', venue: 'Exhibition Hall', img: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80', desc: 'Showcase your final year projects to industry experts and investors. A great opportunity for networking and placements.', eligibility: 'Teams of 1-4 students', coordinator: 'Prof. Innovate (+91 9876543218)', isTeamEvent: true },
    { id: 'EVT010', name: 'Robotics Competition', category: 'technical', date: '2026-10-25', time: '10:00 AM', venue: 'Mechanical Block', img: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80', desc: 'Design, build, and program robots to complete specific challenges. Line followers, sumo bots, and more.', eligibility: 'Teams of 2-4 students', coordinator: 'Dr. Isaac Asimov (+91 9876543219)', isTeamEvent: true },
    { id: 'EVT011', name: 'Photography Contest', category: 'cultural', date: '2026-09-15', time: '10:00 AM', venue: 'Campus Wide', img: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80', desc: 'Capture the beauty of our campus. Submit your best photographs based on the theme "Campus Life".', eligibility: 'All students', coordinator: 'Mr. Ansel Adams (+91 9876543220)', isTeamEvent: false },
    { id: 'EVT012', name: 'Career Guidance Seminar', category: 'technical', date: '2026-07-28', time: '03:00 PM', venue: 'Seminar Hall A', img: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=800&q=80', desc: 'Not sure what to do after graduation? Attend this seminar to explore various career paths, higher education, and industry trends.', eligibility: 'Pre-final and final year students', coordinator: 'Placement Cell (+91 9876543221)', isTeamEvent: false }
];

// --- Team Logic ---
let memberCount = 1;
const maxMembers = 4;
let nextMemberId = 2; // to ensure unique DOM IDs

function resetTeamForm() {
    // Keep only member 1
    const blocks = document.querySelectorAll('.member-block');
    blocks.forEach(block => {
        if(block.getAttribute('data-index') !== '1') block.remove();
    });
    memberCount = 1;
    nextMemberId = 2;
    addMemberBtn.disabled = false;
    teamMaxMsg.classList.add('hidden');
    
    // Clear member 1 fields
    const m1Inputs = document.querySelectorAll('.member-block[data-index="1"] input, .member-block[data-index="1"] select');
    m1Inputs.forEach(i => i.value = '');
}

addMemberBtn.addEventListener('click', () => {
    if (memberCount >= maxMembers) return;
    
    memberCount++;
    const currentId = nextMemberId++;
    
    const div = document.createElement('div');
    div.className = 'member-block';
    div.setAttribute('data-index', currentId);
    
    div.innerHTML = `
        <h3 class="member-title">Member ${memberCount}
            <button type="button" class="btn btn-danger remove-member-btn" onclick="removeMember(${currentId})"><i class="fa-solid fa-trash"></i> Remove Member</button>
        </h3>
        <div class="form-grid">
            <div class="input-group">
                <label for="m${currentId}-fullName">Full Name *</label>
                <input type="text" id="m${currentId}-fullName" required placeholder="Jane Doe">
                <span class="error-msg" id="m${currentId}-fullName-error"></span>
            </div>
            <div class="input-group">
                <label for="m${currentId}-usn">USN/Student ID *</label>
                <input type="text" id="m${currentId}-usn" required placeholder="1GM23CS002">
                <span class="error-msg" id="m${currentId}-usn-error"></span>
            </div>
            <div class="input-group">
                <label for="m${currentId}-email">Email Address *</label>
                <input type="email" id="m${currentId}-email" required placeholder="jane@example.com">
                <span class="error-msg" id="m${currentId}-email-error"></span>
            </div>
            <div class="input-group">
                <label for="m${currentId}-mobile">Mobile Number *</label>
                <input type="tel" id="m${currentId}-mobile" required pattern="[0-9]{10}" placeholder="9876543211">
                <span class="error-msg" id="m${currentId}-mobile-error"></span>
            </div>
            <div class="input-group">
                <label for="m${currentId}-department">Department *</label>
                <select id="m${currentId}-department" required>
                    <option value="" disabled selected>Select Department</option>
                    <option value="Computer Science">Computer Science</option>
                    <option value="Information Science">Information Science</option>
                    <option value="Electronics">Electronics</option>
                    <option value="Mechanical">Mechanical</option>
                    <option value="Civil">Civil</option>
                </select>
                <span class="error-msg" id="m${currentId}-department-error"></span>
            </div>
            <div class="input-group">
                <label for="m${currentId}-semester">Semester *</label>
                <select id="m${currentId}-semester" required>
                    <option value="" disabled selected>Select Semester</option>
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="4">4</option>
                    <option value="5">5</option>
                    <option value="6">6</option>
                    <option value="7">7</option>
                    <option value="8">8</option>
                </select>
                <span class="error-msg" id="m${currentId}-semester-error"></span>
            </div>
        </div>
    `;
    membersContainer.appendChild(div);
    
    updateTeamUI();
});

window.removeMember = function(id) {
    const block = document.querySelector(`.member-block[data-index="${id}"]`);
    if(block) {
        block.remove();
        memberCount--;
        
        // Renumber headings
        const blocks = document.querySelectorAll('.member-block');
        blocks.forEach((b, idx) => {
            if(idx > 0) {
                b.querySelector('.member-title').childNodes[0].nodeValue = `Member ${idx + 1} `;
            }
        });
        updateTeamUI();
    }
};

function updateTeamUI() {
    if (memberCount >= maxMembers) {
        addMemberBtn.disabled = true;
        teamMaxMsg.classList.remove('hidden');
    } else {
        addMemberBtn.disabled = false;
        teamMaxMsg.classList.add('hidden');
    }
    updateProgress();
}

// --- Initialization ---
window.addEventListener('load', () => {
    // Hide Loader
    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => loader.style.display = 'none', 500);
    }, 800);

    // Initialize Theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
    }

    // Populate Events & Setup
    renderEvents('all');
    updateDynamicStats();
    startCountdown();
    
    // Initialize Database format if not exists
    if (!localStorage.getItem('database.json')) {
        localStorage.setItem('database.json', JSON.stringify({ registrations: [] }));
    }
});

// --- Dynamic Stats ---
function updateDynamicStats() {
    document.getElementById('stat-total-events').innerText = eventsData.length;
    document.getElementById('stat-upcoming-events').innerText = eventsData.length;
    document.getElementById('stat-departments').innerText = '5'; // Static placeholder
}

// --- Theme Toggle ---
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    themeToggle.innerHTML = isDark ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
});

// --- Mobile Navigation ---
hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.innerHTML = navLinks.classList.contains('active') ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
});

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.innerHTML = '<i class="fa-solid fa-bars"></i>';
    });
});

// --- Scroll Effects ---
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 50) header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
    else header.style.boxShadow = 'none';

    if (window.scrollY > 500) backToTop.style.display = 'block';
    else backToTop.style.display = 'none';
});

backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// --- Countdown Timer ---
function startCountdown() {
    const targetDate = new Date('2026-07-10T10:00:00').getTime();
    const timer = setInterval(() => {
        const now = new Date().getTime();
        const distance = targetDate - now;

        if (distance < 0) {
            clearInterval(timer);
            document.getElementById('countdown').innerHTML = "<h3>Event has started!</h3>";
            return;
        }
        document.getElementById('days').innerText = Math.floor(distance / (1000 * 60 * 60 * 24)).toString().padStart(2, '0');
        document.getElementById('hours').innerText = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)).toString().padStart(2, '0');
        document.getElementById('mins').innerText = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)).toString().padStart(2, '0');
        document.getElementById('secs').innerText = Math.floor((distance % (1000 * 60)) / 1000).toString().padStart(2, '0');
    }, 1000);
}

// --- Dynamic Events Rendering ---
const eventsContainer = document.getElementById('events-container');
const filterBtns = document.querySelectorAll('.filter-btn');

function renderEvents(filter) {
    eventsContainer.innerHTML = '';
    const filteredEvents = filter === 'all' ? eventsData : eventsData.filter(e => e.category === filter);
    
    filteredEvents.forEach(event => {
        const card = document.createElement('div');
        card.className = 'event-card glass-card';
        card.innerHTML = `
            <img src="${event.img}" alt="${event.name}" class="event-image" onerror="this.src='${fallbackImageUrl}'">
            <span class="event-category">${event.category}</span>
            <h3 class="event-title">${event.name}</h3>
            <div class="event-details">
                <span><i class="fa-regular fa-calendar"></i> ${event.date}</span>
                <span><i class="fa-solid fa-location-dot"></i> ${event.venue}</span>
            </div>
            <p>${event.desc.substring(0, 60)}...</p>
            <button class="btn btn-outline" onclick="openEventModal('${event.id}')">View Details</button>
        `;
        eventsContainer.appendChild(card);
    });
}

filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        filterBtns.forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        renderEvents(e.target.getAttribute('data-filter'));
    });
});

// --- Modal Logic ---
function closeAllModals() {
    eventModal.classList.add('hidden');
    registerModal.classList.add('hidden');
    successModal.classList.add('hidden');
    document.body.style.overflow = 'auto';
}

// 1. Event Details Modal
window.openEventModal = function(eventId) {
    const event = eventsData.find(e => e.id === eventId);
    if(!event) return;

    document.getElementById('modal-category').innerText = event.category;
    document.getElementById('modal-title').innerText = event.name;
    document.getElementById('modal-date').innerText = event.date;
    document.getElementById('modal-time').innerText = event.time;
    document.getElementById('modal-venue').innerText = event.venue;
    document.getElementById('modal-desc').innerText = event.desc;
    document.getElementById('modal-eligibility').innerText = event.eligibility;
    document.getElementById('modal-coordinator').innerText = event.coordinator;
    
    modalRegisterBtn.setAttribute('data-event-id', event.id);

    closeAllModals();
    eventModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

closeEventModalBtn.addEventListener('click', closeAllModals);
eventModal.addEventListener('click', (e) => {
    if(e.target === eventModal) closeAllModals();
});

// 2. Registration Modal
modalRegisterBtn.addEventListener('click', () => {
    const eventId = modalRegisterBtn.getAttribute('data-event-id');
    const event = eventsData.find(e => e.id === eventId);
    
    closeAllModals();
    
    // Prefill Form
    prefillEventName.value = event.name;
    prefillEventDate.value = event.date;
    prefillEventCategory.value = event.category;
    prefillEventId.value = event.id;

    // Team Logic
    resetTeamForm();
    if(event.isTeamEvent) {
        teamBanner.classList.remove('hidden');
        addMemberWrapper.classList.remove('hidden');
    } else {
        teamBanner.classList.add('hidden');
        addMemberWrapper.classList.add('hidden');
    }

    registerModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
});

closeRegisterModalBtn.addEventListener('click', closeAllModals);
registerModal.addEventListener('click', (e) => {
    if(e.target === registerModal) closeAllModals();
});

// 3. Success Modal
closeSuccessModalBtn.addEventListener('click', closeAllModals);
closeSuccessBtn.addEventListener('click', closeAllModals);
successModal.addEventListener('click', (e) => {
    if(e.target === successModal) closeAllModals();
});

// --- Toast Notifications ---
function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    const icon = type === 'success' ? '<i class="fa-solid fa-circle-check"></i>' : '<i class="fa-solid fa-circle-exclamation"></i>';
    toast.innerHTML = `${icon} <span>${message}</span>`;
    
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease-in forwards';
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}

// --- Form Validation & Submission ---
const form = document.getElementById('registration-form');
const progressBar = document.getElementById('form-progress');
let isSubmitting = false;

function updateProgress() {
    const requiredInputs = form.querySelectorAll('input[required], select[required]');
    if(requiredInputs.length === 0) return;
    let filled = 0;
    requiredInputs.forEach(input => {
        if (input.value.trim() !== '') filled++;
    });
    const percentage = (filled / requiredInputs.length) * 100;
    progressBar.style.width = `${percentage}%`;
}

form.addEventListener('input', updateProgress);

function showError(inputId, message) {
    const input = document.getElementById(inputId);
    const errorSpan = document.getElementById(`${inputId}-error`);
    if(input) input.classList.add('error');
    if(errorSpan) errorSpan.innerText = message;
    return false;
}

function clearError(inputId) {
    const input = document.getElementById(inputId);
    const errorSpan = document.getElementById(`${inputId}-error`);
    if(input) input.classList.remove('error');
    if(errorSpan) errorSpan.innerText = '';
}

form.addEventListener('submit', (e) => {
    e.preventDefault();
    if(isSubmitting) return;
    
    let isValid = true;
    const allInputs = form.querySelectorAll('input, select');
    
    allInputs.forEach(input => {
        if(input.id && document.getElementById(`${input.id}-error`)) {
            clearError(input.id);
        }
    });

    const eventId = prefillEventId.value;
    if (!eventId) {
        showToast('Error: No event selected.', 'error');
        return;
    }

    const eventData = eventsData.find(evt => evt.id === eventId);
    const blocks = document.querySelectorAll('.member-block');
    const teamMembers = [];
    const usnSet = new Set();

    blocks.forEach((block, idx) => {
        const id = block.getAttribute('data-index');
        
        const fullName = document.getElementById(`m${id}-fullName`).value.trim();
        const usn = document.getElementById(`m${id}-usn`).value.trim().toUpperCase();
        const email = document.getElementById(`m${id}-email`).value.trim();
        const mobile = document.getElementById(`m${id}-mobile`).value.trim();
        const department = document.getElementById(`m${id}-department`).value;
        const semester = document.getElementById(`m${id}-semester`).value;

        if (!fullName) isValid = showError(`m${id}-fullName`, 'Required');
        if (!usn) isValid = showError(`m${id}-usn`, 'Required');
        else if (usnSet.has(usn)) isValid = showError(`m${id}-usn`, 'Duplicate USN');
        else usnSet.add(usn);
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email || !emailRegex.test(email)) isValid = showError(`m${id}-email`, 'Invalid email');
        
        const mobileRegex = /^[0-9]{10}$/;
        if (!mobile || !mobileRegex.test(mobile)) isValid = showError(`m${id}-mobile`, '10 digits required');
        
        if (!department) isValid = showError(`m${id}-department`, 'Required');
        if (!semester) isValid = showError(`m${id}-semester`, 'Required');

        if(isValid) {
            teamMembers.push({
                fullName, usn, email, mobile, department, semester
            });
        }
    });

    if (isValid) {
        isSubmitting = true;
        
        const regId = 'EVT' + Math.floor(1000 + Math.random() * 9000);
        const timestamp = new Date().toISOString();
        
        const registrationData = {
            registrationId: regId,
            eventName: eventData.name,
            eventDate: eventData.date,
            registrationTimestamp: timestamp,
            status: 'Confirmed',
            teamMembers: teamMembers
        };

        // Save to LocalStorage
        let db;
        try {
            db = JSON.parse(localStorage.getItem('database.json')) || { registrations: [] };
        } catch(e) {
            db = { registrations: [] };
        }
        
        db.registrations.push(registrationData);
        localStorage.setItem('database.json', JSON.stringify(db));
        
        // Setup Printable Data
        const printArea = document.getElementById('print-area');
        let printHTML = `
            <h1 class="print-only-title">EVENT REGISTRATION</h1>
            <div class="slip-details">
                <p><strong>Registration ID:</strong> ${registrationData.registrationId}</p>
                <p><strong>Event Name:</strong> ${registrationData.eventName}</p>
                <p><strong>Event Date:</strong> ${registrationData.eventDate}</p>
                <p><strong>Registration Date:</strong> ${new Date(timestamp).toLocaleString()}</p>
                <p><strong>Status:</strong> Confirmed</p>
                <p class="print-footer">-----------------</p>
            </div>
            <div class="slip-members" style="margin-top: 30px;">
        `;

        registrationData.teamMembers.forEach((member, idx) => {
            printHTML += `
                <div style="margin-bottom: 20px;">
                    <h3>${idx === 0 ? 'Team Leader' : `Additional Member ${idx}`}</h3>
                    <p><strong>Name:</strong> ${member.fullName}</p>
                    <p><strong>USN:</strong> ${member.usn}</p>
                    <p><strong>Email:</strong> ${member.email}</p>
                    <p><strong>Mobile:</strong> ${member.mobile}</p>
                    <p><strong>Department:</strong> ${member.department} (Sem ${member.semester})</p>
                </div>
            `;
        });
        
        printHTML += `</div>`;
        printArea.innerHTML = printHTML;

        // Reset
        form.reset();
        progressBar.style.width = '0%';
        closeAllModals();

        // Show Success
        document.getElementById('success-reg-id').innerText = regId;
        successModal.classList.remove('hidden');
        
        isSubmitting = false;
    } else {
        showToast('Please fix the errors in the form.', 'error');
    }
});

// Download Slip
downloadSlipBtn.addEventListener('click', () => {
    window.print();
});
