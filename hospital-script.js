// --- LOGIN LOGIC ---
const validCodes = ["DOC-101", "DOC-102", "CITY-CARE"];

function loginDoctor() {
    const code = document.getElementById('authCode').value;
    if(validCodes.includes(code)) {
        localStorage.setItem('isDoctorLogged', 'true');
        window.location.href = 'dashboard.html';
    } else {
        alert("Invalid Auth Code! Access Denied.");
    }
}

// Check Auth on Dashboard Load
if(window.location.pathname.includes('dashboard.html')) {
    if(localStorage.getItem('isDoctorLogged') !== 'true') {
        window.location.href = 'index.html';
    }
}

// --- CALENDAR LOGIC ---
let currentDate = new Date();
const months = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

function renderCalendar() {
    const grid = document.getElementById('calendarGrid');
    if(!grid) return; // Exit if not on dashboard
    
    grid.innerHTML = '';
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    
    document.getElementById('monthYear').innerText = `${months[month]} ${year}`;

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const today = new Date();

    const days = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
    days.forEach(day => {
        grid.innerHTML += `<div class="cal-day-name">${day}</div>`;
    });

    for (let i = 0; i < firstDay; i++) {
        grid.innerHTML += `<div class="cal-date empty"></div>`;
    }

    for (let i = 1; i <= daysInMonth; i++) {
        let isToday = (i === today.getDate() && month === today.getMonth() && year === today.getFullYear());
        grid.innerHTML += `<div class="cal-date ${isToday ? 'today' : ''}">${i}</div>`;
    }
}

if(document.getElementById('calendarGrid')) {
    renderCalendar();
    document.getElementById('prevMonth').addEventListener('click', () => { currentDate.setMonth(currentDate.getMonth() - 1); renderCalendar(); });
    document.getElementById('nextMonth').addEventListener('click', () => { currentDate.setMonth(currentDate.getMonth() + 1); renderCalendar(); });
}

// --- CLOCK & TIMER LOGIC ---
function updateClock() {
    const now = new Date();
    
    // Analog
    const sec = now.getSeconds();
    const min = now.getMinutes();
    const hr = now.getHours();
    
    if(document.getElementById('secHand')) {
        document.getElementById('secHand').style.transform = `rotate(${sec * 6}deg)`;
        document.getElementById('minHand').style.transform = `rotate(${min * 6 + sec * 0.1}deg)`;
        document.getElementById('hourHand').style.transform = `rotate(${(hr % 12) * 30 + min * 0.5}deg)`;
    }

    // Digital & 24H Timer
    if(document.getElementById('digitalDate')) {
        const options = { year: 'numeric', month: 'short', day: 'numeric' };
        document.getElementById('digitalDate').innerText = now.toLocaleDateString('en-US', options);
        document.getElementById('digitalDay').innerText = now.toLocaleDateString('en-US', {weekday: 'long', month: 'long'});
        
        const h24 = String(hr).padStart(2, '0');
        const m24 = String(min).padStart(2, '0');
        const s24 = String(sec).padStart(2, '0');
        document.getElementById('timer24h').innerText = `24H Timer: ${h24}:${m24}:${s24}`;
    }
}
if(document.querySelector('.clock-box')) {
    setInterval(updateClock, 1000);
    updateClock();
}

// --- OPERATIONS: LOCK / UNLOCK ---
function toggleLock(id) {
    const btn = document.getElementById(`lock-${id}`);
    const msg = document.getElementById(`msg-${id}`);
    const inputs = btn.closest('.field-row').querySelectorAll('input, select');
    
    if (btn.classList.contains('locked')) {
        btn.classList.remove('locked');
        btn.classList.add('unlocked');
        btn.innerHTML = '<i class="fa-solid fa-lock-open"></i> Unlocked';
        inputs.forEach(input => input.disabled = false);
        msg.style.display = 'block';
    } else {
        btn.classList.add('locked');
        btn.classList.remove('unlocked');
        btn.innerHTML = '<i class="fa-solid fa-lock"></i> Locked';
        inputs.forEach(input => input.disabled = true);
        msg.style.display = 'none';
    }
}

function toggleCloseTime() {
    const status = document.getElementById('hospStatus').value;
    document.getElementById('closeTimeBox').style.display = status === 'close' ? 'block' : 'none';
}

function saveOperations() {
    alert("All hospital details have been saved successfully! (Ready to sync with Google Sheets).");
}

function scrollToProfile() {
    document.getElementById('profileSection').scrollIntoView({behavior: 'smooth'});
}

function toggleMenu() { alert("Menu sidebar will open here."); }
function openSettings() { alert("Settings panel will open here."); }
function addSlot() { alert("New slot added to the list."); }
