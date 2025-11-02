function formatMessage(text) {
    if (!text) return '';
    
    text = text.replace(/\n/g, '<br>');
    
    text = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    
    text = text.replace(/`([^`]+)`/g, '<code class="bg-gray-100 px-1 py-0.5 rounded text-sm font-mono">$1</code>');
    
    text = text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" class="text-indigo-600 hover:text-indigo-800 underline">$1</a>');
    
    return text;
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function getTimestamp() {
    return new Date().toISOString();
}

function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
}

function sanitizeInput(input) {
    if (typeof input !== 'string') return '';
    return input.trim().replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');
}

function containsKeywords(text, keywords) {
    if (!text || !keywords) return false;
    const lowerText = text.toLowerCase();
    return keywords.some(keyword => lowerText.includes(keyword.toLowerCase()));
}

function extractIntent(message) {
    const lowerMessage = message.toLowerCase();
    
    if (containsKeywords(lowerMessage, ['skill', 'technology', 'tech', 'languages', 'framework', 'tool', 'stack'])) {
        return 'skills';
    }
    
    if (containsKeywords(lowerMessage, ['project', 'work', 'built', 'developed', 'application', 'app'])) {
        return 'projects';
    }
    
    if (containsKeywords(lowerMessage, ['experience', 'work', 'job', 'role', 'position', 'career', 'professional', 'employment'])) {
        return 'experience';
    }
    
    if (containsKeywords(lowerMessage, ['education', 'degree', 'university', 'college', 'graduate', 'study', 'qualification'])) {
        return 'education';
    }
    
    if (containsKeywords(lowerMessage, ['certification', 'certificate', 'certified', 'cert'])) {
        return 'certifications';
    }
    
    if (containsKeywords(lowerMessage, ['contact', 'email', 'linkedin', 'github', 'portfolio', 'reach', 'connect'])) {
        return 'contact';
    }
    
    if (containsKeywords(lowerMessage, ['about', 'bio', 'who', 'introduce', 'tell me about', 'information'])) {
        return 'bio';
    }
    
    if (containsKeywords(lowerMessage, ['interest', 'hobby', 'passion', 'like', 'enjoy'])) {
        return 'interests';
    }
    
    return 'general';
}

function scrollToBottom(element) {
    if (element) {
        element.scrollTop = element.scrollHeight;
    }
}

function showTypingIndicator(container) {
    const typingDiv = document.createElement('div');
    typingDiv.id = 'typing-indicator';
    typingDiv.className = 'flex justify-start message-enter';
    typingDiv.innerHTML = `
        <div class="flex gap-2 max-w-[85%]">
            <div class="w-8 h-8 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center flex-shrink-0">
                <span class="text-white text-sm font-bold">AI</span>
            </div>
            <div class="bg-white rounded-2xl rounded-tl-none px-4 py-3 shadow-sm">
                <div class="typing-indicator">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </div>
        </div>
    `;
    container.appendChild(typingDiv);
    scrollToBottom(container);
    return typingDiv;
}

function removeTypingIndicator() {
    const indicator = document.getElementById('typing-indicator');
    if (indicator) {
        indicator.remove();
    }
}
