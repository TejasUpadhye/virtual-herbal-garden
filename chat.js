// Firebase configuration (SAME as plantScript.js)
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

// DOM Elements
const usersList = document.getElementById('usersList');
const messagesContainer = document.getElementById('messagesContainer');
const messageInput = document.getElementById('messageInput');
const sendBtn = document.getElementById('sendBtn');
const userEmailDisplay = document.getElementById('userEmail');
const userCountDisplay = document.getElementById('userCount');
const searchUsersInput = document.getElementById('searchUsers');

let currentUser = null;
let unsubscribeMessages = null;
let unsubscribeUsers = null;

// Auth state observer
auth.onAuthStateChanged(user => {
    if (user) {
        currentUser = user.email;
        userEmailDisplay.textContent = user.email;
        console.log('✅ User logged in:', currentUser);
        
        // Add user to database if not exists
        addUserToDatabase();
        
        // Load users and messages
        loadAllUsers();
        loadMessages();
        
    } else {
        console.log('❌ No user logged in, redirecting...');
        window.location.href = 'index.html';
    }
});

// Add user to database
function addUserToDatabase() {
    if (!currentUser) return;
    
    console.log('Adding user to database:', currentUser);
    
    db.collection('users').doc(currentUser).set({
        email: currentUser,
        joinedAt: new Date().toISOString()
    }, { merge: true })
    .then(() => {
        console.log('User added to database successfully');
    })
    .catch(error => {
        console.error('Error adding user:', error);
    });
}

// Load all users
function loadAllUsers() {
    console.log('Loading all users, current user:', currentUser);
    
    unsubscribeUsers = db.collection('users')
        .onSnapshot(snapshot => {
            console.log('Users snapshot received, size:', snapshot.size);
            const users = [];
            
            snapshot.forEach(doc => {
                const userData = doc.data();
                console.log('User document:', doc.id, userData);
                
                // Show all users including current user
                if (userData.email) {
                    users.push(userData);
                }
            });
            
            console.log('All users:', users);
            
            // Sort by email
            users.sort((a, b) => (a.email || '').localeCompare(b.email || ''));
            
            renderUsers(users);
            userCountDisplay.textContent = users.length;
        }, error => {
            console.error('Error loading users:', error);
            usersList.innerHTML = '<div style="text-align: center; padding: 20px; color: #e74c3c; font-size: 13px;">Error loading users:<br>' + error.message + '</div>';
        });
}

// Render users list
function renderUsers(users) {
    console.log('Rendering users, count:', users.length);
    
    if (users.length === 0) {
        usersList.innerHTML = '<div style="text-align: center; padding: 20px; color: #6b6b6b; font-size: 13px;">No members yet!</div>';
        return;
    }
    
    usersList.innerHTML = users.map(user => {
        const email = user.email || 'Unknown';
        const initial = email.charAt(0).toUpperCase();
        const isCurrentUser = email === currentUser;
        const label = isCurrentUser ? '(You)' : '';
        
        console.log('Rendering user:', email);
        
        return `
            <div class="user-item ${isCurrentUser ? 'current-user' : ''}" data-email="${email}">
                <div class="user-avatar">
                    ${initial}
                </div>
                <div class="user-details">
                    <div class="user-name">${email.split('@')[0]} ${label}</div>
                    <div class="user-status">Member</div>
                </div>
            </div>
        `;
    }).join('');
    
    console.log('Users rendered successfully');
}

// Search users
if (searchUsersInput) {
    searchUsersInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        const userItems = document.querySelectorAll('.user-item');
        
        userItems.forEach(item => {
            const email = item.getAttribute('data-email').toLowerCase();
            if (email.includes(searchTerm)) {
                item.style.display = 'flex';
            } else {
                item.style.display = 'none';
            }
        });
    });
}

// Load messages (using EXACT same pattern as Share a Thought)
function loadMessages() {
    if (!db || !messagesContainer) {
        console.error('❌ DB or messagesContainer not available');
        return;
    }
    
    console.log('📥 Loading messages from communityThoughts collection...');
    
    // Try to load without orderBy first (in case index doesn't exist)
    db.collection('communityThoughts')
      .get()
      .then(snapshot => {
        console.log('✅ Got snapshot, size:', snapshot.size);
        const messages = snapshot.docs.map(doc => {
            console.log('📄 Document:', doc.id, doc.data());
            return {id: doc.id, ...doc.data()};
        });
        // Sort by timestamp manually
        messages.sort((a, b) => {
            if (!a.timestamp) return 1;
            if (!b.timestamp) return -1;
            return b.timestamp.toMillis() - a.timestamp.toMillis();
        });
        console.log('🎨 Rendering', messages.length, 'messages');
        renderMessages(messages);
        
        // Also set up real-time listener
        console.log('👂 Setting up real-time listener...');
        unsubscribeMessages = db.collection('communityThoughts')
          .onSnapshot(snapshot => {
            console.log('🔄 Real-time update received, size:', snapshot.size);
            const messages = snapshot.docs.map(doc => ({id: doc.id, ...doc.data()}));
            messages.sort((a, b) => {
                if (!a.timestamp) return 1;
                if (!b.timestamp) return -1;
                return b.timestamp.toMillis() - a.timestamp.toMillis();
            });
            console.log('🎨 Re-rendering', messages.length, 'messages');
            renderMessages(messages);
          });
      })
      .catch(error => {
        console.error('❌ Error loading messages:', error);
        console.error('Error code:', error.code);
        console.error('Error message:', error.message);
        if (messagesContainer) {
            messagesContainer.innerHTML = '<p style="text-align: center; color: #e74c3c; padding: 20px;">Error loading messages: ' + error.message + '<br>Please check console for details.</p>';
        }
      });
}

// Render messages (card-style like Share a Thought)
function renderMessages(messages) {
    if (messages.length === 0) {
        messagesContainer.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-comments"></i>
                <h3>No messages yet</h3>
                <p>Be the first to start the conversation!</p>
            </div>
        `;
        return;
    }
    
    messagesContainer.innerHTML = messages.map(message => {
        const isOwn = message.user === currentUser;
        const date = message.timestamp ? new Date(message.timestamp.toDate()).toLocaleDateString() : 'Just now';
        
        // Action buttons
        let actionButtons = '';
        if (isOwn) {
            actionButtons = `
                <button class="btn-action btn-edit" onclick="editMessage('${message.id}')"><i class="fas fa-edit"></i> Edit</button>
                <button class="btn-action btn-delete" onclick="deleteMessage('${message.id}')"><i class="fas fa-trash"></i> Delete</button>
            `;
        }
        actionButtons += `<button class="btn-action btn-reply" onclick="replyToMessage('${message.id}', '${message.user}')"><i class="fas fa-reply"></i> Reply</button>`;
        
        // Render replies if any
        let repliesHTML = '';
        if (message.replies && message.replies.length > 0) {
            repliesHTML = '<div class="replies-container">' + message.replies.map(reply => {
                const replyDate = reply.timestamp ? new Date(reply.timestamp.toDate()).toLocaleDateString() : 'Just now';
                return `
                    <div class="reply-card">
                        <div class="reply-header">
                            <span class="reply-user"><i class="fas fa-user"></i> ${reply.user}</span>
                            <span class="reply-date">${replyDate}</span>
                        </div>
                        <div class="reply-text">${escapeHtml(reply.text)}</div>
                    </div>
                `;
            }).join('') + '</div>';
        }
        
        return `
            <div class="message-card" id="message-${message.id}">
                <div class="message-card-header">
                    <span class="message-card-user"><i class="fas fa-user-circle"></i> ${message.user || 'Anonymous'}</span>
                    <span class="message-card-date">${date}</span>
                </div>
                <div class="message-card-text" id="text-${message.id}">${escapeHtml(message.text)}</div>
                <div class="message-card-actions">
                    ${actionButtons}
                </div>
                ${repliesHTML}
            </div>
        `;
    }).join('');
}

// Format time
function formatTime(date) {
    const now = new Date();
    const diff = now - date;
    
    // Less than 1 minute
    if (diff < 60000) {
        return 'Just now';
    }
    
    // Less than 1 hour
    if (diff < 3600000) {
        const minutes = Math.floor(diff / 60000);
        return `${minutes}m ago`;
    }
    
    // Less than 24 hours
    if (diff < 86400000) {
        const hours = Math.floor(diff / 3600000);
        return `${hours}h ago`;
    }
    
    // Show date
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Delete a message
function deleteMessage(messageId) {
    if (!confirm('Are you sure you want to delete this message?')) return;
    
    db.collection('communityThoughts').doc(messageId).delete()
        .then(() => {
            console.log('Message deleted successfully');
        })
        .catch(error => {
            alert('Error deleting message: ' + error.message);
        });
}

// Edit a message
function editMessage(messageId) {
    const messageCard = document.getElementById(`message-${messageId}`);
    const textElement = document.getElementById(`text-${messageId}`);
    if (!textElement) return;
    
    const currentText = textElement.textContent;
    
    // Replace text with textarea
    textElement.innerHTML = `
        <textarea class="edit-textarea" id="edit-${messageId}" style="width: 100%; padding: 10px; border: 2px solid #2d5f3f; border-radius: 5px; font-family: inherit; font-size: 14px;">${currentText}</textarea>
        <div style="margin-top: 10px;">
            <button class="btn-action btn-save" onclick="saveEditedMessage('${messageId}')"><i class="fas fa-save"></i> Save</button>
            <button class="btn-action btn-cancel" onclick="cancelEdit('${messageId}', \`${currentText.replace(/`/g, '\\`')}\`)"><i class="fas fa-times"></i> Cancel</button>
        </div>
    `;
}

// Save edited message
function saveEditedMessage(messageId) {
    const textarea = document.getElementById(`edit-${messageId}`);
    if (!textarea) return;
    
    const newText = textarea.value.trim();
    if (!newText) {
        alert('Message cannot be empty!');
        return;
    }
    
    db.collection('communityThoughts').doc(messageId).update({
        text: newText,
        editedAt: firebase.firestore.FieldValue.serverTimestamp()
    })
    .then(() => {
        console.log('Message updated successfully');
    })
    .catch(error => {
        alert('Error updating message: ' + error.message);
    });
}

// Cancel edit
function cancelEdit(messageId, originalText) {
    const textElement = document.getElementById(`text-${messageId}`);
    if (textElement) {
        // Unescape HTML entities
        const div = document.createElement('div');
        div.innerHTML = originalText;
        textElement.textContent = div.textContent || div.innerText || originalText;
    }
}

// Reply to a message
function replyToMessage(messageId, originalUser) {
    const messageCard = document.getElementById(`message-${messageId}`);
    if (!messageCard) return;
    
    // Check if reply box already exists
    if (messageCard.querySelector('.reply-input-box')) return;
    
    const replyBox = document.createElement('div');
    replyBox.className = 'reply-input-box';
    replyBox.innerHTML = `
        <textarea class="reply-textarea" placeholder="Write your reply to ${originalUser}..." style="width: 100%; padding: 10px; border: 2px solid #2d5f3f; border-radius: 5px; margin-top: 10px; font-family: inherit; font-size: 13px;"></textarea>
        <div style="margin-top: 8px;">
            <button class="btn-action btn-save" onclick="postReply('${messageId}')"><i class="fas fa-paper-plane"></i> Post Reply</button>
            <button class="btn-action btn-cancel" onclick="cancelReply('${messageId}')"><i class="fas fa-times"></i> Cancel</button>
        </div>
    `;
    messageCard.appendChild(replyBox);
}

// Post reply
function postReply(messageId) {
    const messageCard = document.getElementById(`message-${messageId}`);
    const textarea = messageCard.querySelector('.reply-textarea');
    if (!textarea) return;
    
    const replyText = textarea.value.trim();
    if (!replyText) {
        alert('Reply cannot be empty!');
        return;
    }
    
    if (!auth.currentUser) {
        alert('Please login to reply.');
        return;
    }
    
    const user = auth.currentUser.email;
    
    // Add reply to the message document
    db.collection('communityThoughts').doc(messageId).update({
        replies: firebase.firestore.FieldValue.arrayUnion({
            user: user,
            text: replyText,
            timestamp: firebase.firestore.Timestamp.now()
        })
    })
    .then(() => {
        console.log('Reply posted successfully');
        cancelReply(messageId);
    })
    .catch(error => {
        alert('Error posting reply: ' + error.message);
    });
}

// Cancel reply
function cancelReply(messageId) {
    const messageCard = document.getElementById(`message-${messageId}`);
    const replyBox = messageCard.querySelector('.reply-input-box');
    if (replyBox) {
        replyBox.remove();
    }
}

// Send message
function sendMessage() {
    const text = messageInput.value.trim();
    const errorDisplay = document.getElementById('messageError');
    
    if (!text) {
        console.log('Empty message, not sending');
        if (errorDisplay) {
            errorDisplay.textContent = 'Please write something before posting.';
            errorDisplay.style.display = 'block';
        }
        return;
    }
    
    if (!currentUser) {
        if (errorDisplay) {
            errorDisplay.textContent = 'You must be logged in to send messages.';
            errorDisplay.style.display = 'block';
        }
        return;
    }
    
    console.log('📤 Sending message:', text);
    console.log('👤 From user:', currentUser);
    
    const user = currentUser;
    db.collection('communityThoughts').add({
        user,
        text,
        timestamp: firebase.firestore.FieldValue.serverTimestamp()
    }).then(() => {
        console.log('✅ Message sent successfully');
        console.log('💾 Message saved to Firestore database');
        if (messageInput) messageInput.value = '';
        if (messageInput) messageInput.style.height = 'auto';
        if (errorDisplay) errorDisplay.style.display = 'none';
    }).catch(error => {
        console.error('❌ ERROR sending message:', error);
        console.error('Error code:', error.code);
        console.error('Error details:', error.message);
        if (errorDisplay) {
            errorDisplay.textContent = error.message;
            errorDisplay.style.display = 'block';
        }
    });
}

// Send button click
if (sendBtn) {
    sendBtn.addEventListener('click', sendMessage);
}

// Enter key to send (Shift+Enter for new line)
if (messageInput) {
    messageInput.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });
    
    // Auto-resize textarea
    messageInput.addEventListener('input', function() {
        this.style.height = 'auto';
        this.style.height = Math.min(this.scrollHeight, 120) + 'px';
    });
}

// Logout function
function logout() {
    if (unsubscribeMessages) unsubscribeMessages();
    if (unsubscribeUsers) unsubscribeUsers();
    
    auth.signOut().then(() => {
        window.location.href = 'index.html';
    });
}

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
    if (unsubscribeMessages) unsubscribeMessages();
    if (unsubscribeUsers) unsubscribeUsers();
});
