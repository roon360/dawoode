// ============================================
// Configuration Object
// ============================================
const CONFIG = {
    business: {
        name: 'Dawood',
        phone: '254716626814',
        whatsapp: '254716626814',
        displayPhone: '+254 716 626 814'
    },
    
    materials: [
        // Notes & Guides
        {
            id: 'notes-primary',
            title: 'Subject Notes (Primary)',
            description: 'Comprehensive subject notes covering all primary school subjects.',
            icon: '📝',
            category: 'notes',
            levels: ['primary'],
            whatsappMessage: 'Subject Notes for Primary'
        },
        {
            id: 'notes-jss',
            title: 'Subject Notes (JSS)',
            description: 'Well-organized notes for all Junior Secondary School subjects.',
            icon: '📚',
            category: 'notes',
            levels: ['jss'],
            whatsappMessage: 'Subject Notes for JSS'
        },
        {
            id: 'notes-senior',
            title: 'Subject Notes (High School & Senior School)',
            description: 'Detailed notes for high school and senior school subjects.',
            icon: '📖',
            category: 'notes',
            levels: ['senior'],
            whatsappMessage: 'Subject Notes for Senior School'
        },
        
        // Teacher Planning Materials
        {
            id: 'schemes-primary',
            title: 'Schemes of Work (Primary)',
            description: 'Complete schemes of work for all primary school subjects.',
            icon: '📋',
            category: 'planning',
            levels: ['primary'],
            whatsappMessage: 'Schemes of Work for Primary'
        },
        {
            id: 'schemes-jss',
            title: 'Schemes of Work (JSS)',
            description: 'Structured schemes of work for Junior Secondary School.',
            icon: '📊',
            category: 'planning',
            levels: ['jss'],
            whatsappMessage: 'Schemes of Work for JSS'
        },
        {
            id: 'schemes-senior',
            title: 'Schemes of Work (Senior School)',
            description: 'Comprehensive schemes of work for senior school subjects.',
            icon: '📈',
            category: 'planning',
            levels: ['senior'],
            whatsappMessage: 'Schemes of Work for Senior School'
        },
        {
            id: 'lesson-plans-primary',
            title: 'Lesson Plans (Primary)',
            description: 'Ready-to-use lesson plans for primary school teachers.',
            icon: '📅',
            category: 'planning',
            levels: ['primary'],
            whatsappMessage: 'Lesson Plans for Primary'
        },
        {
            id: 'lesson-plans-jss',
            title: 'Lesson Plans (JSS)',
            description: 'Detailed lesson plans for Junior Secondary School.',
            icon: '📆',
            category: 'planning',
            levels: ['jss'],
            whatsappMessage: 'Lesson Plans for JSS'
        },
        
        // Literature & Languages
        {
            id: 'setbook-guides-jss',
            title: 'Setbook Guides (JSS)',
            description: 'Poetry, Functional & Oral Literature guides for JSS.',
            icon: '📗',
            category: 'literature',
            levels: ['jss'],
            whatsappMessage: 'Setbook Guides for JSS'
        },
        {
            id: 'setbook-guides-senior',
            title: 'Setbook Guides (Senior School)',
            description: 'Comprehensive guides for Poetry, Functional & Oral Literature.',
            icon: '📘',
            category: 'literature',
            levels: ['senior'],
            whatsappMessage: 'Setbook Guides for Senior School'
        },
        {
            id: 'miongozo-jss',
            title: 'Miongozo (JSS)',
            description: 'Ushairi, Fasihi, Insha, Isimu guides for JSS.',
            icon: '📙',
            category: 'literature',
            levels: ['jss'],
            whatsappMessage: 'Miongozo for JSS'
        },
        {
            id: 'miongozo-senior',
            title: 'Miongozo (Senior School)',
            description: 'Ushairi, Fasihi, Insha, Isimu guides for Senior School.',
            icon: '📕',
            category: 'literature',
            levels: ['senior'],
            whatsappMessage: 'Miongozo for Senior School'
        },
        
        // Revision Materials
        {
            id: 'topical-jss',
            title: 'Topical Questions (JSS)',
            description: 'Subject-specific topical questions for JSS revision.',
            icon: '❓',
            category: 'revision',
            levels: ['jss'],
            whatsappMessage: 'Topical Questions for JSS'
        },
        {
            id: 'topical-senior',
            title: 'Topical Questions (Senior School)',
            description: 'Comprehensive topical questions for senior school revision.',
            icon: '❔',
            category: 'revision',
            levels: ['senior'],
            whatsappMessage: 'Topical Questions for Senior School'
        },
        {
            id: 'past-papers-kcse',
            title: 'Past Papers (KCSE)',
            description: 'KCSE past papers with marking schemes.',
            icon: '📄',
            category: 'revision',
            levels: ['senior'],
            whatsappMessage: 'KCSE Past Papers'
        },
        {
            id: 'past-papers-kjsea',
            title: 'Past Papers (KJSEA)',
            description: 'KJSEA past papers for Junior Secondary assessment.',
            icon: '📑',
            category: 'revision',
            levels: ['jss'],
            whatsappMessage: 'KJSEA Past Papers'
        },
        {
            id: 'past-papers-kpsea',
            title: 'Past Papers (KPSEA)',
            description: 'KPSEA past papers for primary school assessment.',
            icon: '📃',
            category: 'revision',
            levels: ['primary'],
            whatsappMessage: 'KPSEA Past Papers'
        },
        
        // Practical & Assignments
        {
            id: 'practical-notes',
            title: 'Practical Notes & Books',
            description: 'Comprehensive practical notes for science subjects.',
            icon: '🔬',
            category: 'practical',
            levels: ['jss', 'senior'],
            whatsappMessage: 'Practical Notes and Books'
        },
        {
            id: 'holiday-primary',
            title: 'Holiday Assignments (Primary)',
            description: 'Holiday assignments for primary school students.',
            icon: '🏖️',
            category: 'assignments',
            levels: ['primary'],
            whatsappMessage: 'Holiday Assignments for Primary'
        },
        {
            id: 'holiday-jss',
            title: 'Holiday Assignments (JSS)',
            description: 'Holiday assignments for Junior Secondary School.',
            icon: '🌴',
            category: 'assignments',
            levels: ['jss'],
            whatsappMessage: 'Holiday Assignments for JSS'
        }
    ],
    
    testimonials: [
        {
            text: 'The materials are well-organized and saved me so much time in lesson preparation. Highly recommended!',
            author: 'Grace Wanjiku',
            location: 'Nairobi'
        },
        {
            text: 'Excellent quality notes. My students found them very helpful for revision. Fast delivery too!',
            author: 'James Ochieng',
            location: 'Kisumu'
        },
        {
            text: 'The setbook guides are comprehensive and easy to follow. Great value for money.',
            author: 'Mary Akinyi',
            location: 'Mombasa'
        },
        {
            text: 'As a parent, I appreciate the affordable prices and instant delivery. My child\'s grades improved significantly.',
            author: 'David Kamau',
            location: 'Nakuru'
        },
        {
            text: 'The schemes of work are detailed and align well with the curriculum. Perfect for new teachers.',
            author: 'Sarah Muthoni',
            location: 'Eldoret'
        },
        {
            text: 'Quick response and professional service. The past papers with marking schemes are a lifesaver!',
            author: 'Peter Kipchoge',
            location: 'Kericho'
        }
    ],
    
    faq: [
        {
            question: 'What format are the materials?',
            answer: 'All materials are provided in soft copy format, typically as PDF or Word documents. You can easily access them on your phone, tablet, or computer.'
        },
        {
            question: 'Who can use these materials?',
            answer: 'These materials are designed for teachers, students, and parents. Teachers can use them for lesson planning and teaching, while students can use them for revision and self-study. Parents can also use them to support their children\'s learning at home.'
        },
        {
            question: 'How fast is delivery?',
            answer: 'Delivery is instant! Once you confirm your order and complete payment, you\'ll receive the materials via WhatsApp immediately. No waiting time required.'
        },
        {
            question: 'Do you cover all subjects?',
            answer: 'Yes, we provide materials for all subjects across Primary, JSS, and Senior School levels. This includes Mathematics, English, Kiswahili, Sciences, Humanities, and all other subjects in the Kenyan curriculum.'
        },
        {
            question: 'How do I pay?',
            answer: 'We accept various payment methods including M-Pesa. Payment details will be shared when you contact us via WhatsApp. We ensure secure and convenient payment options for all our customers.'
        },
        {
            question: 'Are these official KICD/KNEC materials?',
            answer: 'No, these are independent educational materials created to support learning and teaching. We are not affiliated with KICD or KNEC. Our materials are designed to complement the official curriculum and help students and teachers achieve better learning outcomes.'
        }
    ],
    
    whatsappMessageTemplate: 'Hi Dawood, I\'m interested in getting {material} for {level}. Please share prices and how to receive.'
};

// ============================================
// Utility Functions
// ============================================

/**
 * Generate WhatsApp link with encoded message
 */
function generateWhatsAppLink(materialName, level = '') {
    const message = CONFIG.whatsappMessageTemplate
        .replace('{material}', materialName)
        .replace('{level}', level || 'my level');
    const encodedMessage = encodeURIComponent(message);
    return `https://wa.me/${CONFIG.business.whatsapp}?text=${encodedMessage}`;
}

/**
 * Format phone number for display
 */
function formatPhoneNumber(phone) {
    return phone.replace(/(\d{3})(\d{3})(\d{3})(\d{3})/, '+$1 $2 $3 $4');
}

// ============================================
// Material Cards Generation
// ============================================

let currentFilter = 'all';

function renderMaterials(filter = 'all') {
    const materialsGrid = document.getElementById('materials-grid');
    if (!materialsGrid) return;
    
    currentFilter = filter;
    
    // Filter materials based on selected level
    const filteredMaterials = filter === 'all' 
        ? CONFIG.materials 
        : CONFIG.materials.filter(material => 
            material.levels.includes(filter)
        );
    
    // Clear existing content
    materialsGrid.innerHTML = '';
    
    if (filteredMaterials.length === 0) {
        materialsGrid.innerHTML = `
            <div class="material-card" style="grid-column: 1 / -1; text-align: center; padding: 2rem;">
                <p style="color: var(--text-light);">No materials available for this level. Please check back later or contact us for more information.</p>
            </div>
        `;
        return;
    }
    
    // Generate material cards
    filteredMaterials.forEach(material => {
        const card = document.createElement('div');
        card.className = 'material-card';
        card.setAttribute('data-material-id', material.id);
        card.setAttribute('data-levels', material.levels.join(','));
        
        const levelLabel = material.levels.length > 1 
            ? material.levels.map(l => l.toUpperCase()).join(' & ') 
            : material.levels[0].toUpperCase();
        
        const whatsappLink = generateWhatsAppLink(material.title, levelLabel);
        
        card.innerHTML = `
            <div class="material-icon">${material.icon}</div>
            <h3 class="material-title">${material.title}</h3>
            <p class="material-description">${material.description}</p>
            <a href="${whatsappLink}" 
               class="btn btn-primary btn-small material-cta" 
               target="_blank" 
               rel="noopener noreferrer"
               aria-label="Request ${material.title} on WhatsApp">
                Request on WhatsApp
            </a>
        `;
        
        materialsGrid.appendChild(card);
    });
}

// ============================================
// Level Filtering
// ============================================

function initializeLevelFilters() {
    const levelChips = document.querySelectorAll('.level-chip');
    
    levelChips.forEach(chip => {
        chip.addEventListener('click', function() {
            const level = this.getAttribute('data-level');
            
            // Update active state
            levelChips.forEach(c => {
                c.classList.remove('active');
                c.setAttribute('aria-selected', 'false');
            });
            this.classList.add('active');
            this.setAttribute('aria-selected', 'true');
            
            // Filter materials
            renderMaterials(level);
        });
    });
}

// ============================================
// Testimonials Generation
// ============================================

function renderTestimonials() {
    const testimonialsGrid = document.getElementById('testimonials-grid');
    if (!testimonialsGrid) return;
    
    CONFIG.testimonials.forEach(testimonial => {
        const card = document.createElement('div');
        card.className = 'testimonial-card';
        
        card.innerHTML = `
            <p class="testimonial-text">"${testimonial.text}"</p>
            <div class="testimonial-author">${testimonial.author}</div>
            <div class="testimonial-location">${testimonial.location}</div>
        `;
        
        testimonialsGrid.appendChild(card);
    });
}

// ============================================
// FAQ Accordion
// ============================================

function initializeFAQ() {
    const faqContainer = document.getElementById('faq-container');
    if (!faqContainer) return;
    
    CONFIG.faq.forEach((faq, index) => {
        const faqItem = document.createElement('div');
        faqItem.className = 'faq-item';
        faqItem.setAttribute('data-faq-index', index);
        
        const questionId = `faq-question-${index}`;
        const answerId = `faq-answer-${index}`;
        
        faqItem.innerHTML = `
            <button class="faq-question" 
                    id="${questionId}"
                    aria-expanded="false"
                    aria-controls="${answerId}">
                <span>${faq.question}</span>
                <span class="faq-icon" aria-hidden="true">▼</span>
            </button>
            <div class="faq-answer" id="${answerId}" role="region">
                <div class="faq-answer-content">
                    ${faq.answer}
                </div>
            </div>
        `;
        
        faqContainer.appendChild(faqItem);
        
        // Add click event listener
        const questionButton = faqItem.querySelector('.faq-question');
        questionButton.addEventListener('click', function() {
            const isActive = faqItem.classList.contains('active');
            
            // Close all other FAQ items
            document.querySelectorAll('.faq-item').forEach(item => {
                if (item !== faqItem) {
                    item.classList.remove('active');
                    const btn = item.querySelector('.faq-question');
                    const answer = item.querySelector('.faq-answer');
                    btn.setAttribute('aria-expanded', 'false');
                    answer.setAttribute('aria-hidden', 'true');
                }
            });
            
            // Toggle current item
            if (isActive) {
                faqItem.classList.remove('active');
                questionButton.setAttribute('aria-expanded', 'false');
                faqItem.querySelector('.faq-answer').setAttribute('aria-hidden', 'true');
            } else {
                faqItem.classList.add('active');
                questionButton.setAttribute('aria-expanded', 'true');
                faqItem.querySelector('.faq-answer').setAttribute('aria-hidden', 'false');
            }
        });
    });
}

// ============================================
// Copy Phone Number Functionality
// ============================================

function initializeCopyPhone() {
    const copyBtn = document.getElementById('copy-phone-btn');
    const phoneDisplay = document.getElementById('phone-display');
    
    if (!copyBtn || !phoneDisplay) return;
    
    copyBtn.addEventListener('click', async function() {
        const phoneNumber = CONFIG.business.displayPhone;
        
        try {
            await navigator.clipboard.writeText(phoneNumber);
            
            // Visual feedback
            const originalText = copyBtn.textContent;
            copyBtn.textContent = '✓ Copied!';
            copyBtn.style.backgroundColor = 'var(--primary-color)';
            copyBtn.style.color = 'white';
            
            setTimeout(() => {
                copyBtn.textContent = originalText;
                copyBtn.style.backgroundColor = '';
                copyBtn.style.color = '';
            }, 2000);
        } catch (err) {
            // Fallback for older browsers
            const textArea = document.createElement('textarea');
            textArea.value = phoneNumber;
            textArea.style.position = 'fixed';
            textArea.style.opacity = '0';
            document.body.appendChild(textArea);
            textArea.select();
            
            try {
                document.execCommand('copy');
                copyBtn.textContent = '✓ Copied!';
                setTimeout(() => {
                    copyBtn.textContent = '📋 Copy';
                }, 2000);
            } catch (fallbackErr) {
                alert('Unable to copy. Please copy manually: ' + phoneNumber);
            }
            
            document.body.removeChild(textArea);
        }
    });
}

// ============================================
// Navbar Scroll Effect
// ============================================

function initializeNavbarScroll() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;
    
    let lastScroll = 0;
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            navbar.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.1)';
        }
        
        lastScroll = currentScroll;
    });
}

// ============================================
// Smooth Scroll for Anchor Links
// ============================================

function initializeSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#' || href === '#!') return;
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const offsetTop = target.offsetTop - 80; // Account for sticky navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ============================================
// Update All WhatsApp Links
// ============================================

function updateWhatsAppLinks() {
    // Update phone display
    const phoneDisplay = document.getElementById('phone-display');
    if (phoneDisplay) {
        phoneDisplay.textContent = CONFIG.business.displayPhone;
    }
    
    // All WhatsApp links are already in HTML with proper encoding
    // This function can be used for dynamic updates if needed
}

// ============================================
// Initialize Everything on DOM Load
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    // Render dynamic content
    renderMaterials('all');
    renderTestimonials();
    initializeFAQ();
    
    // Initialize interactions
    initializeLevelFilters();
    initializeCopyPhone();
    initializeNavbarScroll();
    initializeSmoothScroll();
    updateWhatsAppLinks();
    
    // Log initialization
    console.log('Dawood Educational Materials - Landing Page Initialized');
});

// ============================================
// Export for potential external use
// ============================================
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { CONFIG, generateWhatsAppLink };
}


