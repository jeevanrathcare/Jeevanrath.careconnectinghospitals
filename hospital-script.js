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

function logout() { 
    localStorage.removeItem('isDoctorLogged'); 
    window.location.href = 'index.html'; 
}

if(window.location.pathname.includes('dashboard.html')) {
    if(localStorage.getItem('isDoctorLogged') !== 'true') {
        window.location.href = 'index.html';
    }
}

// --- CALENDAR & CLOCK LOGIC ---
let currentDate = new Date();
const months = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

function renderCalendar() {
    const grid = document.getElementById('calendarGrid');
    if(!grid) return;
    grid.innerHTML = '';
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    document.getElementById('monthYear').innerText = `${months[month]} ${year}`;
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const today = new Date();
    const days = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
    days.forEach(day => { grid.innerHTML += `<div class="cal-day-name">${day}</div>`; });
    for (let i = 0; i < firstDay; i++) { grid.innerHTML += `<div class="cal-date empty"></div>`; }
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

function updateClock() {
    const now = new Date();
    const sec = now.getSeconds(); const min = now.getMinutes(); const hr = now.getHours();
    if(document.getElementById('secHand')) {
        document.getElementById('secHand').style.transition = 'transform 0.1s cubic-bezier(0.4, 2.5, 0.6, 1)';
        document.getElementById('secHand').style.transform = `rotate(${sec * 6}deg)`;
        document.getElementById('minHand').style.transform = `rotate(${min * 6 + sec * 0.1}deg)`;
        document.getElementById('hourHand').style.transform = `rotate(${(hr % 12) * 30 + min * 0.5}deg)`;
    }
    if(document.getElementById('digitalDate')) {
        const options = { year: 'numeric', month: 'short', day: 'numeric' };
        document.getElementById('digitalDate').innerText = now.toLocaleDateString('en-US', options);
        document.getElementById('digitalDay').innerText = now.toLocaleDateString('en-US', {weekday: 'long', month: 'long'});
        const h24 = String(hr).padStart(2, '0'); const m24 = String(min).padStart(2, '0'); const s24 = String(sec).padStart(2, '0');
        document.getElementById('timer24h').innerText = `24H Timer: ${h24}:${m24}:${s24}`;
    }
}
if(document.querySelector('.clock-box')) { setInterval(updateClock, 1000); updateClock(); }

// --- LOCK / UNLOCK LOGIC ---
function toggleLock(id) {
    const btn = document.getElementById(`lock-${id}`);
    const msg = document.getElementById(`msg-${id}`);
    let inputs;
    
    if(id === 'addr') {
        inputs = [document.getElementById('hospAddress')];
    } else {
        inputs = btn.closest('.field-row').querySelectorAll('input, select');
    }
    
    if (btn.classList.contains('locked')) {
        btn.classList.remove('locked'); btn.classList.add('unlocked');
        btn.innerHTML = '<i class="fa-solid fa-lock-open"></i> Unlocked';
        inputs.forEach(input => input.disabled = false);
        if(msg) msg.style.display = 'block';
    } else {
        btn.classList.add('locked'); btn.classList.remove('unlocked');
        btn.innerHTML = '<i class="fa-solid fa-lock"></i> Locked';
        inputs.forEach(input => input.disabled = true);
        if(msg) msg.style.display = 'none';
    }
}

function toggleCloseTime() {
    const status = document.getElementById('hospStatus').value;
    document.getElementById('closeTimeBox').style.display = status === 'close' ? 'block' : 'none';
}

// --- SAVE DATA LOCALLY ---
function saveOperations() {
    const data = {
        hospitalName: document.getElementById('hospName').value,
        date: new Date().toLocaleDateString(),
        status: document.getElementById('hospStatus').value,
        closeTime: document.getElementById('hospCloseTime').value,
        ambulance: document.getElementById('ambStatus').value,
        driver: document.getElementById('ambDriver').value,
        blood: document.getElementById('bloodStatus').value,
        bloodType: document.getElementById('bloodType').value,
        bed: document.getElementById('bedStatus').value,
        doctor: document.getElementById('docStatus').value,
        services: document.getElementById('services').value,
        reception: document.getElementById('reception').value,
        address: document.getElementById('hospAddress').value
    };

    localStorage.setItem('hospitalOpsData', JSON.stringify(data));
    alert("Data Saved Successfully! (Local Storage)");
}

function scrollToProfile() { document.getElementById('profileSection').scrollIntoView({behavior: 'smooth'}); }
function toggleMenu() { alert("Menu sidebar will open here."); }
function openSettings() { alert("Settings panel will open here."); }
function addSlot() { alert("New slot added to the list."); }

// --- PROFILE & POST LOGIC ---
window.onload = function() {
    if(localStorage.getItem('hospitalBanner')) {
        document.getElementById('profileBanner').style.backgroundImage = `url(${localStorage.getItem('hospitalBanner')})`;
    }
    if(localStorage.getItem('hospitalAvatar')) {
        document.getElementById('profileAvatar').src = localStorage.getItem('hospitalAvatar');
    }
    loadPosts();
};

function changeBanner(event) {
    const file = event.target.files[0];
    if(file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            document.getElementById('profileBanner').style.backgroundImage = `url(${e.target.result})`;
            localStorage.setItem('hospitalBanner', e.target.result);
        }
        reader.readAsDataURL(file);
    }
}

function changeAvatar(event) {
    const file = event.target.files[0];
    if(file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            document.getElementById('profileAvatar').src = e.target.result;
            localStorage.setItem('hospitalAvatar', e.target.result);
        }
        reader.readAsDataURL(file);
    }
}

let postImageBase64 = null;
function previewPostImage(event) {
    const file = event.target.files[0];
    if(file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            postImageBase64 = e.target.result;
            document.getElementById('postImagePreview').src = postImageBase64;
            document.getElementById('postImagePreviewContainer').style.display = 'block';
        }
        reader.readAsDataURL(file);
    }
}

function createPost() {
    const text = document.getElementById('postText').value;
    if(!text && !postImageBase64) {
        alert("Please write something or add an image.");
        return;
    }

    const newPost = {
        text: text,
        image: postImageBase64,
        time: new Date().toLocaleString()
    };

    let posts = JSON.parse(localStorage.getItem('hospitalPosts')) || [];
    posts.unshift(newPost);
    localStorage.setItem('hospitalPosts', JSON.stringify(posts));

    document.getElementById('postText').value = '';
    document.getElementById('postImagePreviewContainer').style.display = 'none';
    postImageBase64 = null;
    loadPosts();
}

function loadPosts() {
    const feed = document.getElementById('activityFeed');
    if(!feed) return;
    let posts = JSON.parse(localStorage.getItem('hospitalPosts')) || [];
    feed.innerHTML = ''; 
    posts.forEach(post => {
        let imgHtml = post.image ? `<div class="feed-image"><img src="${post.image}" alt="Post"></div>` : '';
        feed.innerHTML += `
            <div class="feed-item slide-up">
                <div class="feed-header">
                    <img src="${localStorage.getItem('hospitalAvatar') || 'https://ui-avatars.com/api/?name=City+Care&background=001f3f&color=fff'}" alt="Avatar">
                    <div>
                        <h4>City Care Hospital</h4>
                        <p>${post.time}</p>
                    </div>
                </div>
                <p>${post.text}</p>
                ${imgHtml}
            </div>
        `;
    });
}
