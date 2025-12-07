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

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();

let currentUser = null;
let allBookings = [];
let currentFilter = 'all';
let selectedBooking = null;
let selectedRating = 0;

// Auth state observer
auth.onAuthStateChanged(user => {
    if (user) {
        currentUser = user.email;
        document.getElementById('userEmail').textContent = user.email;
        console.log('✅ User logged in:', currentUser);
        
        // Load bookings
        loadBookings();
    } else {
        console.log('❌ No user logged in, redirecting...');
        window.location.href = 'index.html';
    }
});

// Load bookings
function loadBookings() {
    console.log('📥 Loading bookings for:', currentUser);
    
    db.collection('bookings')
      .where('userId', '==', currentUser)
      .get()
      .then(snapshot => {
        console.log('✅ Got bookings, size:', snapshot.size);
        allBookings = snapshot.docs.map(doc => ({id: doc.id, ...doc.data()}));
        
        // Sort by date (newest first)
        allBookings.sort((a, b) => {
            return new Date(b.date) - new Date(a.date);
        });
        
        renderBookings();
        
        // Set up real-time listener
        db.collection('bookings')
          .where('userId', '==', currentUser)
          .onSnapshot(snapshot => {
            allBookings = snapshot.docs.map(doc => ({id: doc.id, ...doc.data()}));
            allBookings.sort((a, b) => new Date(b.date) - new Date(a.date));
            renderBookings();
          });
      })
      .catch(error => {
        console.error('❌ Error loading bookings:', error);
      });
}

// Render bookings
function renderBookings() {
    const bookingsList = document.getElementById('bookingsList');
    
    // Filter bookings
    let filtered = allBookings;
    if (currentFilter !== 'all') {
        filtered = allBookings.filter(b => b.status === currentFilter);
    }
    
    if (filtered.length === 0) {
        bookingsList.innerHTML = `
            <div class="empty-bookings">
                <i class="fas fa-calendar-times"></i>
                <h3>No Bookings Found</h3>
                <p>You haven't made any consultation bookings yet</p>
                <a href="consultation.html"><i class="fas fa-calendar-plus"></i> Book a Consultation</a>
            </div>
        `;
        return;
    }
    
    bookingsList.innerHTML = filtered.map(booking => {
        const statusIcon = {
            pending: 'fa-clock',
            confirmed: 'fa-check-circle',
            completed: 'fa-check-double',
            cancelled: 'fa-times-circle'
        }[booking.status] || 'fa-question';
        
        const date = new Date(booking.date);
        const formattedDate = date.toLocaleDateString('en-IN', { 
            day: 'numeric', 
            month: 'long', 
            year: 'numeric' 
        });
        
        // Check if consultation is happening soon (within next hour)
        const bookingDateTime = new Date(`${booking.date} ${booking.time}`);
        const now = new Date();
        const diffMinutes = (bookingDateTime - now) / (1000 * 60);
        const canJoin = diffMinutes <= 60 && diffMinutes >= -30 && booking.status === 'confirmed';
        
        let actions = '';
        if (booking.status === 'pending' || booking.status === 'confirmed') {
            if (canJoin) {
                actions += `<button class="btn-action-small btn-join" onclick="joinConsultation('${booking.id}')">
                    <i class="fas fa-video"></i> Join Call
                </button>`;
            }
            actions += `<button class="btn-action-small btn-cancel" onclick="cancelBooking('${booking.id}')">
                <i class="fas fa-times"></i> Cancel
            </button>`;
        }
        
        if (booking.status === 'completed' && !booking.reviewed) {
            actions += `<button class="btn-action-small btn-review" onclick="openReviewModal('${booking.id}')">
                <i class="fas fa-star"></i> Review
            </button>`;
        }
        
        return `
            <div class="booking-card">
                <div class="booking-status ${booking.status}">
                    <i class="fas ${statusIcon}"></i>
                </div>
                
                <div class="booking-details">
                    <h3>${booking.expertName}</h3>
                    <span class="status-badge ${booking.status}">${booking.status}</span>
                    
                    <div class="booking-info">
                        <div class="info-item">
                            <i class="fas fa-calendar"></i>
                            <span>${formattedDate}</span>
                        </div>
                        <div class="info-item">
                            <i class="fas fa-clock"></i>
                            <span>${booking.time}</span>
                        </div>
                        <div class="info-item">
                            <i class="fas fa-hourglass-half"></i>
                            <span>${booking.duration}</span>
                        </div>
                        <div class="info-item">
                            <i class="fas fa-rupee-sign"></i>
                            <span>₹${booking.consultationFee}</span>
                        </div>
                        <div class="info-item">
                            <i class="fas fa-video"></i>
                            <span>${booking.videoPlatform || 'Jitsi Meet'}</span>
                        </div>
                    </div>
                    
                    ${booking.consultationReason ? `
                        <div style="margin-top: 10px;">
                            <strong>Reason:</strong> ${booking.consultationReason}
                        </div>
                    ` : ''}
                    
                    ${booking.meetingLink && (booking.status === 'confirmed' || booking.status === 'completed') ? `
                        <div style="margin-top: 10px; padding: 10px; background: #e8f3ea; border-radius: 8px;">
                            <strong>📹 Meeting Link:</strong><br>
                            <a href="${booking.meetingLink}" target="_blank" style="color: var(--primary-green); word-break: break-all;">
                                ${booking.meetingLink}
                            </a>
                            <br>
                            <small style="color: #666;">Join button will be enabled 10 minutes before scheduled time</small>
                        </div>
                    ` : ''}
                </div>
                
                <div class="booking-actions">
                    ${actions}
                </div>
            </div>
        `;
    }).join('');
}

// Filter bookings
function filterBookings(status) {
    currentFilter = status;
    
    // Update active tab
    document.querySelectorAll('.tab').forEach(tab => tab.classList.remove('active'));
    event.target.classList.add('active');
    
    renderBookings();
}

// Cancel booking
function cancelBooking(bookingId) {
    if (!confirm('Are you sure you want to cancel this booking?')) return;
    
    db.collection('bookings').doc(bookingId).update({
        status: 'cancelled'
    })
    .then(() => {
        console.log('✅ Booking cancelled');
        alert('Booking cancelled successfully');
    })
    .catch(error => {
        console.error('❌ Error cancelling booking:', error);
        alert('Failed to cancel booking: ' + error.message);
    });
}

// Join consultation (Video call)
function joinConsultation(bookingId) {
    const booking = allBookings.find(b => b.id === bookingId);
    if (!booking) return;
    
    // Generate meeting link if not exists
    if (!booking.meetingLink) {
        const roomName = `herbal-garden-${bookingId}`;
        const meetingLink = `https://meet.jit.si/${roomName}`;
        
        // Update booking with meeting link
        db.collection('bookings').doc(bookingId).update({
            meetingLink: meetingLink
        });
        
        // Open meeting in new tab
        window.open(meetingLink, '_blank');
    } else {
        // Open existing meeting link
        window.open(booking.meetingLink, '_blank');
    }
}

// Open review modal
function openReviewModal(bookingId) {
    selectedBooking = allBookings.find(b => b.id === bookingId);
    if (!selectedBooking) return;
    
    document.getElementById('reviewExpertName').value = selectedBooking.expertName;
    selectedRating = 0;
    document.querySelectorAll('.star-rating i').forEach(star => star.classList.remove('active'));
    document.getElementById('reviewText').value = '';
    
    document.getElementById('reviewModal').style.display = 'block';
}

// Close review modal
function closeReviewModal() {
    document.getElementById('reviewModal').style.display = 'none';
    selectedBooking = null;
    selectedRating = 0;
}

// Set rating
function setRating(rating) {
    selectedRating = rating;
    
    document.querySelectorAll('.star-rating i').forEach((star, index) => {
        if (index < rating) {
            star.classList.add('active');
        } else {
            star.classList.remove('active');
        }
    });
}

// Submit review
document.addEventListener('DOMContentLoaded', function() {
    const reviewForm = document.getElementById('reviewForm');
    if (reviewForm) {
        reviewForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (selectedRating === 0) {
                alert('Please select a rating');
                return;
            }
            
            const reviewText = document.getElementById('reviewText').value;
            
            // Create review
            const review = {
                bookingId: selectedBooking.id,
                expertId: selectedBooking.expertId,
                expertName: selectedBooking.expertName,
                userId: currentUser,
                rating: selectedRating,
                review: reviewText,
                timestamp: firebase.firestore.FieldValue.serverTimestamp()
            };
            
            console.log('📤 Submitting review:', review);
            
            // Add review to Firestore
            db.collection('reviews').add(review)
                .then(() => {
                    // Mark booking as reviewed
                    return db.collection('bookings').doc(selectedBooking.id).update({
                        reviewed: true
                    });
                })
                .then(() => {
                    console.log('✅ Review submitted');
                    alert('Thank you for your review!');
                    closeReviewModal();
                })
                .catch(error => {
                    console.error('❌ Error submitting review:', error);
                    alert('Failed to submit review: ' + error.message);
                });
        });
    }
});

// Logout
function logout() {
    auth.signOut().then(() => {
        window.location.href = 'index.html';
    });
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('reviewModal');
    if (event.target === modal) {
        closeReviewModal();
    }
}
