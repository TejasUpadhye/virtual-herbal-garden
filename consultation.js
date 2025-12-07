// Firebase configuration (SAME as plantScript.js and chat.js)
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
let allExperts = [];
let selectedExpert = null;
let selectedTimeSlot = null;

// Auth state observer
auth.onAuthStateChanged(user => {
    if (user) {
        currentUser = user.email;
        document.getElementById('userEmail').textContent = user.email;
        console.log('✅ User logged in:', currentUser);
        
        // Load experts
        loadExperts();
    } else {
        console.log('❌ No user logged in, redirecting...');
        window.location.href = 'index.html';
    }
});

// Load all experts from Firestore
function loadExperts() {
    console.log('📥 Loading experts...');
    
    db.collection('experts')
      .get()
      .then(snapshot => {
        console.log('✅ Got experts, size:', snapshot.size);
        
        if (snapshot.size === 0) {
            // No experts yet, create sample experts
            createSampleExperts();
        } else {
            allExperts = snapshot.docs.map(doc => ({id: doc.id, ...doc.data()}));
            renderExperts(allExperts);
        }
        
        // Also set up real-time listener
        db.collection('experts').onSnapshot(snapshot => {
            allExperts = snapshot.docs.map(doc => ({id: doc.id, ...doc.data()}));
            filterExperts(); // Apply current filters
        });
      })
      .catch(error => {
        console.error('❌ Error loading experts:', error);
      });
}

// Create sample experts for demonstration
function createSampleExperts() {
    console.log('Creating sample experts...');
    
    const sampleExperts = [
        {
            name: "Dr. Rajesh Sharma",
            email: "rajesh.sharma@example.com",
            specialization: "Ayurveda",
            experience: 15,
            bio: "Specialized in chronic disease management through Ayurvedic principles. Expert in Panchakarma therapy and herbal formulations.",
            rating: 4.8,
            consultationFee: 500,
            photo: "",
            availability: {
                monday: ["10:00", "11:00", "14:00", "15:00", "16:00"],
                tuesday: ["10:00", "11:00", "14:00", "15:00"],
                wednesday: ["10:00", "11:00", "14:00", "15:00", "16:00"],
                thursday: ["10:00", "11:00", "14:00", "15:00"],
                friday: ["10:00", "11:00", "14:00", "15:00", "16:00"],
                saturday: ["10:00", "11:00"],
                sunday: []
            }
        },
        {
            name: "Dr. Priya Desai",
            email: "priya.desai@example.com",
            specialization: "Herbal Medicine",
            experience: 12,
            bio: "Passionate about medicinal plants and their therapeutic properties. Specializes in skin disorders and digestive health.",
            rating: 4.9,
            consultationFee: 600,
            photo: "",
            availability: {
                monday: ["09:00", "10:00", "11:00", "15:00", "16:00"],
                tuesday: ["09:00", "10:00", "11:00", "15:00", "16:00"],
                wednesday: ["09:00", "10:00", "11:00", "15:00", "16:00"],
                thursday: ["09:00", "10:00", "11:00", "15:00", "16:00"],
                friday: ["09:00", "10:00", "11:00"],
                saturday: [],
                sunday: []
            }
        },
        {
            name: "Dr. Amit Patel",
            email: "amit.patel@example.com",
            specialization: "Yoga Therapy",
            experience: 10,
            bio: "Certified Yoga Therapist combining traditional yoga with modern wellness practices. Specializes in stress management and respiratory health.",
            rating: 4.7,
            consultationFee: 450,
            photo: "",
            availability: {
                monday: ["06:00", "07:00", "18:00", "19:00"],
                tuesday: ["06:00", "07:00", "18:00", "19:00"],
                wednesday: ["06:00", "07:00", "18:00", "19:00"],
                thursday: ["06:00", "07:00", "18:00", "19:00"],
                friday: ["06:00", "07:00", "18:00", "19:00"],
                saturday: ["08:00", "09:00", "10:00"],
                sunday: ["08:00", "09:00", "10:00"]
            }
        },
        {
            name: "Dr. Meera Krishnan",
            email: "meera.krishnan@example.com",
            specialization: "Nutrition",
            experience: 8,
            bio: "Ayurvedic nutritionist focusing on personalized diet plans based on body constitution. Expert in weight management and metabolic disorders.",
            rating: 4.6,
            consultationFee: 400,
            photo: "",
            availability: {
                monday: ["11:00", "12:00", "13:00", "16:00", "17:00"],
                tuesday: ["11:00", "12:00", "13:00", "16:00", "17:00"],
                wednesday: ["11:00", "12:00", "13:00", "16:00", "17:00"],
                thursday: ["11:00", "12:00", "13:00", "16:00", "17:00"],
                friday: ["11:00", "12:00", "13:00"],
                saturday: ["10:00", "11:00", "12:00"],
                sunday: []
            }
        }
    ];

    // Add sample experts to Firestore
    const promises = sampleExperts.map(expert => db.collection('experts').add(expert));
    
    Promise.all(promises)
        .then(() => {
            console.log('✅ Sample experts created');
            loadExperts(); // Reload experts
        })
        .catch(error => {
            console.error('❌ Error creating sample experts:', error);
        });
}

// Render experts
function renderExperts(experts) {
    const grid = document.getElementById('expertsGrid');
    const emptyState = document.getElementById('emptyState');
    
    if (experts.length === 0) {
        grid.innerHTML = '';
        emptyState.style.display = 'block';
        return;
    }
    
    emptyState.style.display = 'none';
    
    grid.innerHTML = experts.map(expert => {
        const initial = expert.name.charAt(0).toUpperCase();
        const stars = '⭐'.repeat(Math.floor(expert.rating));
        
        return `
            <div class="expert-card" onclick="openBookingModal('${expert.id}')">
                <div class="expert-header">
                    <div class="expert-avatar">
                        ${expert.photo ? `<img src="${expert.photo}" alt="${expert.name}">` : initial}
                    </div>
                    <div class="expert-basic-info">
                        <h3>${expert.name}</h3>
                        <div class="expert-specialization">${expert.specialization}</div>
                        <div class="expert-rating">
                            <span>${stars}</span>
                            <span>${expert.rating}</span>
                        </div>
                    </div>
                </div>
                
                <div class="expert-details">
                    <div class="detail-item">
                        <i class="fas fa-briefcase"></i>
                        <span>${expert.experience}+ years experience</span>
                    </div>
                    <div class="detail-item">
                        <i class="fas fa-envelope"></i>
                        <span>${expert.email}</span>
                    </div>
                </div>
                
                <div class="expert-bio">${expert.bio}</div>
                
                <div class="expert-footer">
                    <div class="expert-fee">₹${expert.consultationFee}</div>
                    <button class="btn-book-consultation" onclick="event.stopPropagation(); openBookingModal('${expert.id}')">
                        <i class="fas fa-calendar-plus"></i> Book Now
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

// Search experts
function searchExperts() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const filtered = allExperts.filter(expert => 
        expert.name.toLowerCase().includes(searchTerm) ||
        expert.specialization.toLowerCase().includes(searchTerm) ||
        expert.bio.toLowerCase().includes(searchTerm)
    );
    renderExperts(filtered);
}

// Filter experts
function filterExperts() {
    let filtered = [...allExperts];
    
    // Filter by specialization
    const specializationCheckboxes = document.querySelectorAll('.filter-section input[type="checkbox"][value]');
    const selectedSpecializations = Array.from(specializationCheckboxes)
        .filter(cb => cb.checked && ['Ayurveda', 'Herbal Medicine', 'Yoga Therapy', 'Nutrition'].includes(cb.value))
        .map(cb => cb.value);
    
    if (selectedSpecializations.length > 0) {
        filtered = filtered.filter(expert => selectedSpecializations.includes(expert.specialization));
    }
    
    // Filter by experience
    const experienceRadio = document.querySelector('input[name="experience"]:checked');
    if (experienceRadio && experienceRadio.value !== 'all') {
        const minExp = parseInt(experienceRadio.value);
        filtered = filtered.filter(expert => expert.experience >= minExp);
    }
    
    renderExperts(filtered);
}

// Clear filters
function clearFilters() {
    document.querySelectorAll('.filter-section input[type="checkbox"]').forEach(cb => cb.checked = false);
    document.querySelector('input[name="experience"][value="all"]').checked = true;
    document.getElementById('searchInput').value = '';
    filterExperts();
}

// Open booking modal
function openBookingModal(expertId) {
    selectedExpert = allExperts.find(e => e.id === expertId);
    if (!selectedExpert) return;
    
    // Fill expert info
    const modalExpertInfo = document.getElementById('modalExpertInfo');
    modalExpertInfo.innerHTML = `
        <h3>${selectedExpert.name}</h3>
        <p>${selectedExpert.specialization} • ${selectedExpert.experience}+ years</p>
    `;
    
    // Set min date to today
    const dateInput = document.getElementById('bookingDate');
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
    dateInput.value = today;
    
    // Load time slots for today
    loadTimeSlots();
    
    // Show modal
    document.getElementById('bookingModal').style.display = 'block';
}

// Close booking modal
function closeBookingModal() {
    document.getElementById('bookingModal').style.display = 'none';
    selectedExpert = null;
    selectedTimeSlot = null;
}

// Load time slots based on selected date
function loadTimeSlots() {
    const dateInput = document.getElementById('bookingDate');
    const date = new Date(dateInput.value);
    const dayName = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'][date.getDay()];
    
    const slots = selectedExpert.availability[dayName] || [];
    const timeSlotsDiv = document.getElementById('timeSlots');
    
    if (slots.length === 0) {
        timeSlotsDiv.innerHTML = '<p style="text-align: center; color: #999;">No slots available on this day</p>';
        return;
    }
    
    timeSlotsDiv.innerHTML = slots.map(time => `
        <div class="time-slot" onclick="selectTimeSlot('${time}')">
            ${time}
        </div>
    `).join('');
}

// Select time slot
function selectTimeSlot(time) {
    selectedTimeSlot = time;
    
    // Remove previous selection
    document.querySelectorAll('.time-slot').forEach(slot => slot.classList.remove('selected'));
    
    // Add selection to clicked slot
    event.target.classList.add('selected');
    
    // Update summary
    updateBookingSummary();
}

// Update booking summary
function updateBookingSummary() {
    const dateInput = document.getElementById('bookingDate');
    const date = new Date(dateInput.value);
    const formattedDate = date.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
    
    document.getElementById('summaryFee').textContent = `₹${selectedExpert.consultationFee}`;
    document.getElementById('summaryDate').textContent = formattedDate;
    document.getElementById('summaryTime').textContent = selectedTimeSlot || '-';
}

// Date change handler
document.addEventListener('DOMContentLoaded', function() {
    const dateInput = document.getElementById('bookingDate');
    if (dateInput) {
        dateInput.addEventListener('change', loadTimeSlots);
    }
    
    // Booking form submission
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', handleBookingSubmit);
    }
});

// Handle booking form submission
function handleBookingSubmit(e) {
    e.preventDefault();
    
    if (!selectedTimeSlot) {
        alert('Please select a time slot');
        return;
    }
    
    const date = document.getElementById('bookingDate').value;
    const duration = document.getElementById('duration').value;
    const reason = document.getElementById('consultationReason').value;
    const platform = document.getElementById('videoPlatform').value;
    
    // Create meeting link based on platform
    const roomName = `herbal-garden-${Date.now()}`;
    let meetingLink = '';
    let platformName = '';
    
    if (platform === 'jitsi') {
        meetingLink = `https://meet.jit.si/${roomName}`;
        platformName = 'Jitsi Meet';
    } else {
        meetingLink = 'Expert will send Google Meet link via email';
        platformName = 'Google Meet (Pending)';
    }
    
    // Create booking
    const booking = {
        userId: currentUser,
        expertId: selectedExpert.id,
        expertName: selectedExpert.name,
        date: date,
        time: selectedTimeSlot,
        duration: duration + ' minutes',
        consultationReason: reason,
        status: 'confirmed',
        consultationFee: selectedExpert.consultationFee,
        meetingLink: meetingLink,
        videoPlatform: platformName,
        createdAt: firebase.firestore.FieldValue.serverTimestamp(),
        reviewed: false
    };
    
    console.log('📤 Creating booking:', booking);
    
    db.collection('bookings').add(booking)
        .then((docRef) => {
            console.log('✅ Booking created with ID:', docRef.id);
            const msg = `Booking successful!\n\n` +
                       `Date: ${new Date(date).toLocaleDateString()}\n` +
                       `Time: ${selectedTimeSlot}\n` +
                       `Meeting Link: ${booking.meetingLink}\n\n` +
                       `You can join the video call 10 minutes before the scheduled time from "My Bookings" page.`;
            alert(msg);
            closeBookingModal();
            
            // Ask if user wants to view bookings
            if (confirm('Would you like to view your bookings?')) {
                window.location.href = 'my-bookings.html';
            }
        })
        .catch(error => {
            console.error('❌ Error creating booking:', error);
            alert('Failed to create booking: ' + error.message);
        });
}

// Logout
function logout() {
    auth.signOut().then(() => {
        window.location.href = 'index.html';
    });
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('bookingModal');
    if (event.target === modal) {
        closeBookingModal();
    }
}
