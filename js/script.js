// Notification functionality for Company
function showNotification(message, type = 'info') {
    // Remove any existing notifications
    const existingNotifications = document.querySelectorAll('.notification-toast');
    existingNotifications.forEach(notification => notification.remove());
    
    // Create notification container if it doesn't exist
    let container = document.getElementById('notification-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'notification-container';
        container.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 9999;
            max-width: 400px;
        `;
        document.body.appendChild(container);
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification-toast';
    notification.style.cssText = `
        background: white;
        border-radius: 8px;
        padding: 15px 20px;
        margin-bottom: 10px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        animation: slideInRight 0.3s ease-out;
        border-left: 4px solid ${
            type === 'success' ? '#28a745' : 
            type === 'error' ? '#dc3545' : 
            type === 'warning' ? '#ffc107' : '#007bff'
        };
        display: flex;
        align-items: center;
        opacity: 0;
        transform: translateX(100%);
        transition: all 0.3s ease;
    `;
    
    // Add icon based on type
    const icon = document.createElement('div');
    icon.style.cssText = `
        margin-right: 10px;
        font-size: 1.2em;
    `;
    
    switch(type) {
        case 'success':
            icon.innerHTML = '✓';
            icon.style.color = '#28a745';
            break;
        case 'error':
            icon.innerHTML = '✗';
            icon.style.color = '#dc3545';
            break;
        case 'warning':
            icon.innerHTML = '⚠';
            icon.style.color = '#ffc107';
            break;
        default:
            icon.innerHTML = 'ℹ';
            icon.style.color = '#007bff';
    }
    
    // Add message
    const messageElement = document.createElement('div');
    messageElement.textContent = message;
    messageElement.style.cssText = 'flex: 1; font-family: Arial, sans-serif; font-size: 14px;';
    
    // Add close button
    const closeBtn = document.createElement('button');
    closeBtn.innerHTML = '&times;';
    closeBtn.style.cssText = `
        background: none;
        border: none;
        font-size: 20px;
        cursor: pointer;
        color: #6c757d;
        margin-left: 10px;
        padding: 0;
        width: 24px;
        height: 24px;
        display: flex;
        align-items: center;
        justify-content: center;
    `;
    
    closeBtn.onclick = function() {
        notification.style.animation = 'fadeOut 0.3s ease-out';
        setTimeout(() => {
            notification.remove();
        }, 300);
    };
    
    notification.appendChild(icon);
    notification.appendChild(messageElement);
    notification.appendChild(closeBtn);
    
    // Add to container
    container.appendChild(notification);
    
    // Trigger animation
    setTimeout(() => {
        notification.style.opacity = '1';
        notification.style.transform = 'translateX(0)';
    }, 10);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'fadeOut 0.3s ease-out';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        }
    }, 5000);
}

// Add required CSS animations
if (!document.getElementById('notification-styles')) {
    const style = document.createElement('style');
    style.id = 'notification-styles';
    style.textContent = `
        @keyframes slideInRight {
            from {
                opacity: 0;
                transform: translateX(100%);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }
        @keyframes fadeOut {
            from {
                opacity: 1;
                transform: translateX(0);
            }
            to {
                opacity: 0;
                transform: translateX(100%);
            }
        }
    `;
    document.head.appendChild(style);
}

// Function to display a welcome message with the visitor's name
function displayGreeting() {
    // Prompt the user for their name
    const visitorName = prompt("Welcome to Company! Please enter your name:");
    
    // Check if the visitor entered a name
    if (visitorName && visitorName.trim() !== "") {
        // Update the visitor name in the banner
        document.getElementById('visitorName').textContent = visitorName.trim();
        // Show notification
        showNotification(`Hello ${visitorName.trim()}! Welcome to Company.`, 'success');
    } else {
        // Show notification with default message
        showNotification('Hello Visitor! Welcome to Company.', 'info');
    }
}

// Initialize when the page loads
document.addEventListener('DOMContentLoaded', function() {
    displayGreeting();
    
    // Ensure all reveal elements are visible on page load
    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach(element => {
        element.classList.add('visible');
    });
});

