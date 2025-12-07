// Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyDZRLFmZ-QkloWceU-IWlbeOnLAsrWfRGQ",
    authDomain: "virtual-herbal-garden-8d6b0.firebaseapp.com",
    projectId: "virtual-herbal-garden-8d6b0",
    storageBucket: "virtual-herbal-garden-8d6b0.firebasestorage.app",
    messagingSenderId: "914815354828",
    appId: "1:914815354828:web:5000f8c4a4b8d24b21bf69",
    measurementId: "G-WTZ67D2RD6"
};

firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();

let currentExpert = null;
let expertBookings = [];

auth.onAuthStateChanged(user => {
    if (user) {
        document.getElementById('expertEmail').textContent = user.email;
        loadExpertData(user.email);
    } else {
        window.location.href = 'index.html';
    }
});

function loadExpertData(email) {
    // Find expert by email
    db.collection('experts')
      .where('email', '==', email)
      .get()
      .then(snapshot => {
        if (snapshot.size > 0) {
            currentExpert = {id: snapshot.docs[0].id, ...snapshot.docs[0].data()};
            document.getElementById('expertInfo').textContent = `${currentExpert.name} - ${currentExpert.specialization}`;
            loadBookings();
            loadStats();
        } else {
            document.getElementById('expertInfo').textContent = 'Expert profile not found';
        }
      });
}

function loadBookings() {
    db.collection('bookings')
      .where('expertId', '==', currentExpert.id)
      .onSnapshot(snapshot => {
        expertBookings = snapshot.docs.map(doc => ({id: doc.id, ...doc.data()}));
        expertBookings.sort((a, b) => new Date(a.date + ' ' + a.time) - new Date(b.date + ' ' + b.time));
        renderBookings();
      });
}

function renderBookings() {
    const bookingsList = document.getElementById('bookingsList');
    const upcoming = expertBookings.filter(b => b.status === 'confirmed' && new Date(b.date) >= new Date());
    
    if (upcoming.length === 0) {
        bookingsList.innerHTML = '<p style="text-align: center; color: #999; padding: 40px;">No upcoming consultations</p>';
        return;
    }
    
    bookingsList.innerHTML = upcoming.map(booking => {
        const date = new Date(booking.date).toLocaleDateString('en-IN', { 
            day: 'numeric', month: 'long', year: 'numeric' 
        });
        
        return `
            <div class="booking-request">
                <h4>${booking.userId}</h4>
                <div class="booking-info">
                    <div class="info-item"><i class="fas fa-calendar"></i> ${date}</div>
                    <div class="info-item"><i class="fas fa-clock"></i> ${booking.time}</div>
                    <div class="info-item"><i class="fas fa-hourglass-half"></i> ${booking.duration}</div>
                </div>
                <p><strong>Reason:</strong> ${booking.consultationReason}</p>
                <div class="request-actions">
                    <button class="btn-action-small btn-accept" onclick="joinMeeting('${booking.meetingLink}')">
                        <i class="fas fa-video"></i> Join Meeting
                    </button>
                    <button class="btn-action-small btn-reject" onclick="markCompleted('${booking.id}')">
                        <i class="fas fa-check"></i> Mark Completed
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

function loadStats() {
    const total = expertBookings.length;
    const pending = expertBookings.filter(b => b.status === 'pending').length;
    const completed = expertBookings.filter(b => b.status === 'completed').length;
    
    document.getElementById('totalBookings').textContent = total;
    document.getElementById('pendingBookings').textContent = pending;
    document.getElementById('completedBookings').textContent = completed;
    
    // Load reviews
    db.collection('reviews')
      .where('expertId', '==', currentExpert.id)
      .get()
      .then(snapshot => {
        if (snapshot.size > 0) {
            const ratings = snapshot.docs.map(doc => doc.data().rating);
            const avg = ratings.reduce((a, b) => a + b, 0) / ratings.length;
            document.getElementById('avgRating').textContent = avg.toFixed(1);
        }
      });
}

function joinMeeting(link) {
    window.open(link, '_blank');
}

function markCompleted(bookingId) {
    if (!confirm('Mark this consultation as completed?')) return;
    
    db.collection('bookings').doc(bookingId).update({
        status: 'completed'
    })
    .then(() => alert('Consultation marked as completed'))
    .catch(error => alert('Error: ' + error.message));
}

function logout() {
    auth.signOut().then(() => window.location.href = 'index.html');
}
