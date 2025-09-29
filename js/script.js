let hasRSVPed = false;
        let notificationCount = 0;

        function toggleSideMenu() {
            const sideMenu = document.getElementById('sideMenu');
            const overlay = document.getElementById('overlay');
            sideMenu.classList.toggle('active');
            overlay.classList.toggle('active');
        }

        function toggleNotifications() {
            const popup = document.getElementById('notificationPopup');
            if (hasRSVPed) {
                popup.innerHTML = '<strong>Event Confirmed!</strong><br>Cardiology Summit 2025';
                notificationCount = 0;
                updateNotificationBadge();
            }
            popup.classList.add('active');
            setTimeout(() => {
                popup.classList.remove('active');
            }, 3000);
        }

        function updateNotificationBadge() {
            const bellBtn = document.querySelector('.icon-btn');
            let badge = bellBtn.querySelector('.notification-badge');
        
            if (notificationCount > 0) {
                if (!badge) {
                    badge = document.createElement('div');
                    badge.className = 'notification-badge';
                    bellBtn.style.position = 'relative';
                    bellBtn.appendChild(badge);
                }
                badge.textContent = notificationCount;
            } else if (badge) {
                badge.remove();
            }
        }

        function rsvpEvent() {
            hasRSVPed = true;
            notificationCount = 1;
        
            // Update event actions
            const actionsDiv = document.getElementById('eventActions');
            actionsDiv.innerHTML = '<button class="event-action-btn rsvped">✓ RSVP Confirmed</button>';
        
            // Update event cards
            updateEventCards();
        
            // Add inbox message
            addInboxMessage();
        
            // Show notification
            updateNotificationBadge();
            const popup = document.getElementById('notificationPopup');
            popup.innerHTML = '<strong>Success!</strong><br>You\'ve RSVP\'d to Cardiology Summit 2025';
            popup.classList.add('active');
            setTimeout(() => {
                popup.classList.remove('active');
            }, 3000);
        }

        function declineEvent() {
            const popup = document.getElementById('notificationPopup');
            popup.innerHTML = 'Event declined';
            popup.classList.add('active');
            setTimeout(() => {
                popup.classList.remove('active');
                switchTab('home');
            }, 2000);
        }

        function updateEventCards() {
            const eventCards = document.querySelectorAll('.event-card');
            eventCards.forEach(card => {
                const title = card.querySelector('.event-title');
                if (title && title.textContent === 'Cardiology Summit') {
                    const badge = card.querySelector('.event-badge');
                    if (badge) {
                        badge.textContent = '✓ RSVP\'d';
                        badge.style.background = '#10b981';
                    }
                
                    // Add badge to title if not already present
                    if (!title.querySelector('.event-rsvp-badge')) {
                        const rsvpBadge = document.createElement('span');
                        rsvpBadge.className = 'event-rsvp-badge';
                        rsvpBadge.textContent = 'Confirmed';
                        title.appendChild(rsvpBadge);
                    }
                }
            });
        }

        function addInboxMessage() {
            const messageList = document.querySelector('.message-list');
            const newMessage = document.createElement('div');
            newMessage.className = 'message-item unread';
            newMessage.innerHTML = `
                <div class="message-avatar" style="background-image: url('http://static.photos/people/200x200/2')"></div>
                <div class="message-content">
                    <div class="message-header">
                        <span class="message-sender">MediCare Team</span>
                        <span class="message-time">Just now</span>
                    </div>
                    <div class="message-preview">✓ Your RSVP for Cardiology Summit 2025 has been confirmed!</div>
                </div>
            `;
            messageList.insertBefore(newMessage, messageList.firstChild);
        }

        function openEventDetail() {
            switchTab('eventDetail');
        }

        function switchTab(tabName) {
            const tabs = document.querySelectorAll('.tab-content');
            const navItems = document.querySelectorAll('.nav-item');
            const headerTitle = document.getElementById('headerTitle');
        
            tabs.forEach(tab => tab.classList.remove('active'));
            navItems.forEach(item => item.classList.remove('active'));
        
            const tabMap = ['home', 'events', 'search', 'inbox'];
            const activeTabIndex = tabMap.indexOf(tabName);
        
            if (activeTabIndex !== -1) {
                navItems[activeTabIndex].classList.add('active');
            }
        
            const titles = {
                'home': 'Welcome, Andile',
                'events': 'Upcoming Events',
                'search': 'Find Content',
                'inbox': 'Messages',
                'eventDetail': 'Event Details',
                'liveStream': 'Live Stream'  // Add this line
            };
        
            headerTitle.textContent = titles[tabName];
            document.getElementById(tabName + 'Tab').classList.add('active');
        }

        // Add click handlers to Cardiology Summit cards and MediCare 2025
        document.addEventListener('DOMContentLoaded', function() {
            const eventCards = document.querySelectorAll('.event-card');
            eventCards.forEach(card => {
                const title = card.querySelector('.event-title');
        
                if (title && title.textContent === 'Cardiology Summit') {
                    card.style.cursor = 'pointer';
                    card.addEventListener('click', openEventDetail);
                }
        
                // Add handler for MediCare live stream
                if (title && title.textContent === 'MediCare 2025') {
                    card.style.cursor = 'pointer';
                    card.addEventListener('click', openLiveStream);
                }
            });
        });

        // Add styles for message list (keep existing styles)
        const style = document.createElement('style');
        style.textContent = `
            .message-list {
                display: flex;
                flex-direction: column;
                gap: 12px;
            }
            .message-item {
                display: flex;
                align-items: center;
                gap: 12px;
                padding: 12px;
                background: rgba(255, 255, 255, 0.7);
                border-radius: 12px;
            }
            .message-item.unread {
                background: rgba(37, 99, 235, 0.1);
            }
            .message-avatar {
                width: 48px;
                height: 48px;
                border-radius: 12px;
                background-size: cover;
                background-position: center;
            }
            .message-content {
                flex: 1;
            }
            .message-header {
                display: flex;
                justify-content: space-between;
                margin-bottom: 4px;
            }
            .message-sender {
                font-weight: 600;
                color: #000;
            }
            .message-time {
                font-size: 12px;
                color: #8e8e93;
            }
            .message-preview {
                font-size: 14px;
                color: #6b7280;
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
            }
            .event-subtitle {
                font-size: 13px;
                color: #6b7280;
            }
        `;
        document.head.appendChild(style);

        // Live Stream Functions
        let isLiked = false;
        let viewerCount = 428;

        function openLiveStream() {
            switchTab('liveStream');
            // Simulate viewer count changes
            setInterval(() => {
                viewerCount += Math.floor(Math.random() * 5) - 2;
                if (viewerCount < 400) viewerCount = 400;
                document.getElementById('viewerCount').textContent = viewerCount;
            }, 5000);
        }

        function closeLiveStream() {
            switchTab('home');
        }

        function likeLiveStream() {
            const likeBtn = document.getElementById('likeBtn');
            isLiked = !isLiked;
    
            if (isLiked) {
                likeBtn.classList.add('liked');
                createFloatingHeart();
            } else {
                likeBtn.classList.remove('liked');
            }
        }

        function createFloatingHeart() {
            const heart = document.createElement('div');
            heart.className = 'livestream-like-animation';
            heart.textContent = '❤️';
            heart.style.right = Math.random() * 60 + 20 + 'px';
            document.querySelector('.livestream-container').appendChild(heart);
    
            setTimeout(() => {
                heart.remove();
            }, 3000);
        }

        function sendComment() {
            const input = document.getElementById('commentInput');
            const commentText = input.value.trim();
    
            if (commentText) {
                addComment('You', commentText);
                input.value = '';
        
                // Simulate other users commenting
                setTimeout(() => {
                    const responses = [
                        'Interesting point!',
                        'Thanks for sharing!',
                        'I agree 👍',
                        'Great question!',
                        'Very helpful!'
                    ];
                    addComment('User ' + Math.floor(Math.random() * 100), 
                               responses[Math.floor(Math.random() * responses.length)]);
                }, 2000 + Math.random() * 3000);
            }
        }

        function handleCommentKeyPress(event) {
            if (event.key === 'Enter') {
                sendComment();
            }
        }

        function addComment(username, text) {
            const commentsContainer = document.getElementById('livestreamComments');
            const comment = document.createElement('div');
            comment.className = 'livestream-comment';
            comment.innerHTML = `<span class="livestream-comment-user">${username}:</span>${text}`;
    
            commentsContainer.appendChild(comment);
            commentsContainer.scrollTop = commentsContainer.scrollHeight;
    
            // Remove old comments if too many
            if (commentsContainer.children.length > 10) {
                commentsContainer.removeChild(commentsContainer.firstChild);
            }
        }

        function toggleMenu() {
            const popup = document.getElementById('notificationPopup');
            popup.innerHTML = 'More options coming soon';
            popup.classList.add('active');
            setTimeout(() => {
                popup.classList.remove('active');
            }, 2000);
        }