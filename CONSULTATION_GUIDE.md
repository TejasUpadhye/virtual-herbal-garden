# 🌿 Expert Consultation System - Complete Guide

## 📋 Features Implemented

### 1. **Expert Listing & Booking** (`consultation.html`)
- View all available Ayurveda & Herbal Medicine experts
- Filter by specialization, experience, availability
- Search experts by name/specialization
- View expert profiles with ratings, bio, fees
- Book consultations with calendar and time slots
- **4 Sample Experts** automatically created on first load

### 2. **User Booking Management** (`my-bookings.html`)
- View all your consultation bookings
- Filter by status (All, Pending, Confirmed, Completed, Cancelled)
- Cancel bookings
- **Join video calls** (Jitsi Meet integration)
- Submit reviews and ratings after completed consultations
- Real-time updates

### 3. **Expert Dashboard** (`expert-dashboard.html`)
- View consultation statistics
- Manage upcoming consultations
- Join video meetings
- Mark consultations as completed
- View average rating

### 4. **Video Calling** (Jitsi Meet Integration)
- **Free, no signup required**
- Unique meeting link for each booking
- Can join 10 minutes before scheduled time
- Works on all devices
- Screen sharing, chat included

---

## 🚀 How to Use

### For Users:

1. **Browse Experts**
   - Go to "Consultation" from navigation
   - Filter by specialization or search

2. **Book Consultation**
   - Click on expert or "Book Now"
   - Select date and time slot
   - Choose duration (30/60 min)
   - Write consultation reason
   - Confirm booking

3. **View Bookings**
   - Click "My Bookings" in navigation
   - See all your consultations
   - Join video call when it's time

4. **Join Video Call**
   - "Join Call" button appears 10 minutes before scheduled time
   - Click to open Jitsi Meet in new tab
   - No app installation needed

5. **Submit Review**
   - After consultation is completed
   - Click "Review" button
   - Rate 1-5 stars and write feedback

### For Experts:

1. **Access Dashboard**
   - Go to `expert-dashboard.html`
   - Login with expert email
   - View statistics and upcoming consultations

2. **Manage Consultations**
   - See all upcoming bookings
   - Join meetings
   - Mark as completed

---

## 🗄️ Database Structure

### Collections Created:

#### 1. `experts`
```javascript
{
  name: "Dr. Rajesh Sharma",
  email: "rajesh.sharma@example.com",
  specialization: "Ayurveda",
  experience: 15,
  bio: "Specialized in...",
  rating: 4.8,
  consultationFee: 500,
  photo: "",
  availability: {
    monday: ["10:00", "11:00", "14:00"],
    tuesday: ["10:00", "11:00"],
    ...
  }
}
```

#### 2. `bookings`
```javascript
{
  userId: "user@example.com",
  expertId: "expert123",
  expertName: "Dr. Rajesh Sharma",
  date: "2025-11-25",
  time: "10:00",
  duration: "30 minutes",
  consultationReason: "...",
  status: "confirmed", // pending, confirmed, completed, cancelled
  consultationFee: 500,
  meetingLink: "https://meet.jit.si/herbal-garden-xyz",
  reviewed: false,
  createdAt: timestamp
}
```

#### 3. `reviews`
```javascript
{
  bookingId: "booking123",
  expertId: "expert123",
  expertName: "Dr. Rajesh Sharma",
  userId: "user@example.com",
  rating: 5,
  review: "Very helpful!",
  timestamp: timestamp
}
```

---

## 🎥 Video Call Features (Jitsi Meet)

### Why Jitsi Meet?
- ✅ **100% Free** - No API keys needed
- ✅ **No signup** - Works instantly
- ✅ **Open source** - Secure and private
- ✅ **Full features** - Video, audio, screen share, chat
- ✅ **Cross-platform** - Works on web, mobile, desktop

### How It Works:
1. Unique room name generated: `herbal-garden-{bookingId}`
2. Meeting link: `https://meet.jit.si/{roomName}`
3. Both user and expert join same room
4. Call automatically ends when both leave

### Alternative Video Services:
If you want different video service:
- **Daily.co** - Free tier, better quality
- **Agora** - Free tier, recording features
- **Whereby** - Free tier, branded rooms

Just replace the meeting link in `consultation.js`:
```javascript
meetingLink: `https://your-service.com/${roomName}`
```

---

## 📧 Email Notifications (Optional)

### Using EmailJS (Free):

1. **Sign up** at https://www.emailjs.com/
2. **Get credentials**
3. **Add to code**:

```javascript
// After booking created
emailjs.send("service_id", "template_id", {
  to_email: booking.userId,
  expert_name: booking.expertName,
  date: booking.date,
  time: booking.time,
  meeting_link: booking.meetingLink
});
```

### Email Templates:
- Booking confirmation
- Reminder 24 hours before
- Reminder 1 hour before
- Meeting link reminder

---

## 📱 Features Summary

| Feature | Status | File |
|---------|--------|------|
| Expert Listing | ✅ Complete | consultation.html |
| Booking System | ✅ Complete | consultation.html |
| My Bookings | ✅ Complete | my-bookings.html |
| Video Calls | ✅ Complete | Jitsi Meet |
| Reviews/Ratings | ✅ Complete | my-bookings.html |
| Expert Dashboard | ✅ Complete | expert-dashboard.html |
| Email Notifications | ⚠️ Optional | Can be added |
| Payment Gateway | ⚠️ Optional | Can be added |

---

## 🔐 Sample Expert Credentials

Login as expert to test dashboard:
- **Email**: rajesh.sharma@example.com
- **Email**: priya.desai@example.com
- **Email**: amit.patel@example.com
- **Email**: meera.krishnan@example.com

(Use these emails when logging in to see expert-specific features)

---

## 🎨 Customization

### Change Colors:
Edit `consultation.css`:
```css
:root {
    --primary-green: #4a7c59;
    --dark-green: #2d5f3f;
    --light-green: #e8f3ea;
}
```

### Add More Experts:
Add directly in Firestore or modify `consultation.js` sample data.

### Change Consultation Duration:
Edit duration dropdown in `consultation.html`.

---

## 🐛 Troubleshooting

### Bookings not showing?
- Check Firebase rules allow read/write
- Check user is logged in
- Check browser console for errors

### Video call not working?
- Allow camera/microphone permissions
- Check internet connection
- Try different browser

### Time slots not showing?
- Check expert availability is set
- Check date is not in the past

---

## 📈 Next Enhancements (Optional)

1. **Payment Integration**
   - Razorpay / Stripe
   - Payment before booking confirmation

2. **Advanced Calendar**
   - Google Calendar sync
   - Block multiple slots at once

3. **Chat System**
   - Pre-consultation messaging
   - Chat during video call

4. **Prescription System**
   - Expert can write prescriptions
   - Download as PDF

5. **Follow-up Bookings**
   - Quick rebook with same expert
   - Discount for repeat bookings

---

## 🌟 That's It!

Your Expert Consultation System is fully functional! 🎉

Users can now:
- ✅ Browse and book expert consultations
- ✅ Join video calls
- ✅ Leave reviews
- ✅ Manage bookings

Experts can:
- ✅ View their schedule
- ✅ Join consultations
- ✅ See their ratings

Everything is saved in Firestore and works in real-time! 🌿
