document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.hamburger');
    const nav = document.querySelector('nav');
    const navLinks = document.querySelectorAll('nav a');
    
    // Mobile menu toggle
    hamburger.addEventListener('click', () => {
        nav.classList.toggle('active');
        hamburger.classList.toggle('active');
    });
    
    // Close mobile menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });
    
    // Typing animation function
    function typeWriter() {
        const typingElement = document.getElementById('typing');
        const professions = ['Flutter Developer', 'Mobile App Developer', 'UI/UX Enthusiast'];
        let professionIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typingSpeed = 150;
        
        function type() {
            const currentProfession = professions[professionIndex];
            
            if (isDeleting) {
                typingElement.textContent = currentProfession.substring(0, charIndex - 1);
                charIndex--;
                typingSpeed = 100;
            } else {
                typingElement.textContent = currentProfession.substring(0, charIndex + 1);
                charIndex++;
                typingSpeed = 150;
            }
            
            if (!isDeleting && charIndex === currentProfession.length) {
                isDeleting = true;
                typingSpeed = 1000; // Pause at end
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                professionIndex = (professionIndex + 1) % professions.length;
                typingSpeed = 500; // Pause before next word
            }
            
            setTimeout(type, typingSpeed);
        }
        
        type();
    }
    
    // Start typing animation after 1 second
    setTimeout(typeWriter, 1000);
    
    // Add smooth scrolling to all links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
    
    // Highlight active section in navbar
    window.addEventListener('scroll', () => {
        const sections = document.querySelectorAll('section');
        const scrollPosition = window.scrollY + 200;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });
    
    // Animate skill bars when skills section is in view
    const skillsSection = document.querySelector('.skills');
    const skillBars = document.querySelectorAll('.skill-progress');
    
    const animateSkills = () => {
        const sectionTop = skillsSection.offsetTop;
        const sectionHeight = skillsSection.offsetHeight;
        const scrollPosition = window.scrollY + window.innerHeight;
        
        if (scrollPosition > sectionTop + 100) {
            skillBars.forEach(bar => {
                const width = bar.getAttribute('data-width');
                bar.style.width = width;
            });
            // Remove the event listener after animation
            window.removeEventListener('scroll', animateSkills);
        }
    };
    
    window.addEventListener('scroll', animateSkills);
});


// Animate timeline items when education section is in view
const educationSection = document.querySelector('.education');
const timelineItems = document.querySelectorAll('.timeline-content');

const animateTimeline = () => {
    const sectionTop = educationSection.offsetTop;
    const sectionHeight = educationSection.offsetHeight;
    const scrollPosition = window.scrollY + window.innerHeight;
    
    if (scrollPosition > sectionTop + 100) {
        timelineItems.forEach((item, index) => {
            setTimeout(() => {
                item.style.opacity = '1';
                item.style.transform = 'translateX(0)';
            }, index * 200);
        });
        // Remove the event listener after animation
        window.removeEventListener('scroll', animateTimeline);
    }
};

// Initialize with opacity 0 and slight offset
timelineItems.forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateX(-20px)';
    item.style.transition = 'all 0.5s ease';
});

window.addEventListener('scroll', animateTimeline);







// Project Data
const projectsData = {
    "crafty-bay": {
        title: "Crafty Bay",
        image: "images/crafty_bay.jpg",
        description: "A full-featured e-commerce mobile application built with Flutter that provides users with a seamless shopping experience. The app includes product listings with filters, a shopping cart, user authentication, and secure payment integration.",
        features: [
            "Product catalog with categories and filters",
            "User authentication and profiles",
            "Shopping cart and wishlist functionality",
            "Secure payment gateway integration",
            "Order tracking and history",
            "Admin dashboard for product management"
        ],
        technologies: ["Flutter", "Firebase", "Node.js", "Stripe API", "BLoC Pattern"],
        github: "#",
        live: "#"
    },
    "love-calculator": {
        title: "Love Calculator",
        image: "images/love_calculator.jpg",
        description: "A fun and interactive application that calculates compatibility between two people. The app features beautiful animations and provides shareable results with fun descriptions of the relationship potential.",
        features: [
            "Interactive input interface",
            "Algorithm-based compatibility calculation",
            "Animated results display",
            "Shareable results via social media",
            "Fun relationship descriptions",
            "Dark/light theme support"
        ],
        technologies: ["Flutter", "Animations", "Shared Preferences"],
        github: "#",
        live: "#"
    },
    "sparknotes": {
        title: "SparkNotes",
        image: "images/sparknotes.jpg",
        description: "A comprehensive note-taking application that allows users to create, organize, and sync their notes across devices. The app supports rich text formatting, tagging, and cloud backup.",
        features: [
            "Rich text note editing",
            "Note organization with folders and tags",
            "Cloud sync across devices",
            "Search functionality",
            "Markdown support",
            "Offline access"
        ],
        technologies: ["Flutter", "Firebase", "BLoC", "Markdown", "Hive"],
        github: "#",
        live: "#"
    },
    "task-management": {
        title: "Task Management",
        image: "images/task_manager.jpeg",
        description: "A productivity application designed to help users organize their tasks, set reminders, and track progress. The app includes features for project management and habit tracking.",
        features: [
            "Task creation with deadlines and priorities",
            "Project organization",
            "Reminder notifications",
            "Progress tracking with charts",
            "Habit formation tracking",
            "Dark mode support"
        ],
        technologies: ["Flutter", "SQLite", "Notifications", "Charts", "Provider"],
        github: "#",
        live: "#"
    },
    "google-maps-clone": {
        title: "Google Maps Clone",
        image: "images/google_map.png",
        description: "A mapping application that provides location search, directions, and custom markers. The app integrates with the Google Maps API to deliver accurate mapping data and navigation.",
        features: [
            "Interactive map interface",
            "Location search and geocoding",
            "Turn-by-turn directions",
            "Custom markers and pins",
            "Route planning",
            "Offline maps support"
        ],
        technologies: ["Flutter", "Google Maps API", "Geolocation", "Riverpod"],
        github: "#",
        live: "#"
    },
    "leafdoc": {
        title: "LeafDoc",
        image: "images/leaf_doc.png",
        description: "A plant care application that helps users identify plant diseases, provides care instructions, and reminds users when to water their plants. The app includes a comprehensive plant database.",
        features: [
            "Plant disease identification using ML",
            "Care instructions and tips",
            "Watering and fertilizing reminders",
            "Plant database with search",
            "Community forum for plant lovers",
            "Progress tracking for plants"
        ],
        technologies: ["Flutter", "ML Kit", "Firebase", "Notifications", "GetX"],
        github: "#",
        live: "#"
    }
};

// Project Modal Functionality
document.addEventListener('DOMContentLoaded', () => {
    const projectCards = document.querySelectorAll('.project-card');
    const modal = document.querySelector('.project-modal');
    const closeModal = document.querySelector('.close-modal');
    const modalContent = document.querySelector('.modal-content');
    
    // Animate project cards when section is in view
    const projectsSection = document.querySelector('.projects');
    const projectsContainer = document.querySelector('.projects-container');
    
    const animateProjects = () => {
    const sectionTop = projectsSection.offsetTop;
    const sectionHeight = projectsSection.offsetHeight;
    const scrollPosition = window.scrollY + window.innerHeight;
    
    if (scrollPosition > sectionTop + 100) {
        projectsContainer.classList.add('animate');
    
        projectCards.forEach(card => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        });
    }
};

// Initialize with the animation already applied
projectCards.forEach((card, index) => {
    card.style.transitionDelay = `${index * 0.1}s`;
    card.style.opacity = '0';
    card.style.transform = 'translateY(50px)';
});

window.addEventListener('scroll', animateProjects);
// Run once on load in case section is already visible
animateProjects();
    
    // Initialize with opacity 0 for animation
    projectCards.forEach(card => {
        card.style.opacity = '0';
    });
    
    // Open modal when clicking project card or view button
    projectCards.forEach(card => {
        const projectId = card.getAttribute('data-project');
        const viewBtn = card.querySelector('[data-action="view"]');
        const githubBtn = card.querySelector('[data-action="github"]');
        
        // Set GitHub links
        githubBtn.href = projectsData[projectId].github;
        
        // Click on card or view button opens modal
        [card, viewBtn].forEach(element => {
            element.addEventListener('click', (e) => {
                e.preventDefault();
                openModal(projectId);
            });
        });
    });
    
    // Close modal when clicking close button or outside modal content
    closeModal.addEventListener('click', closeModalFunc);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModalFunc();
        }
    });
    
    // Close modal with ESC key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModalFunc();
        }
    });
    
    function openModal(projectId) {
        const project = projectsData[projectId];
        
        // Set modal content
        document.querySelector('.modal-image').src = project.image;
        document.querySelector('.modal-image').alt = project.title;
        document.querySelector('.modal-title h2').textContent = project.title;
        document.querySelector('.modal-description').textContent = project.description;
        
        // Set features
        const featuresList = document.querySelector('.modal-features');
        featuresList.innerHTML = '';
        project.features.forEach(feature => {
            const li = document.createElement('li');
            li.textContent = feature;
            featuresList.appendChild(li);
        });
        
        // Set technologies
        const techContainer = document.querySelector('.modal-tech');
        techContainer.innerHTML = '';
        project.technologies.forEach(tech => {
            const span = document.createElement('span');
            span.textContent = tech;
            techContainer.appendChild(span);
        });
        
        // Set footer buttons
        document.getElementById('modal-github').href = project.github;
        document.getElementById('modal-live').href = project.live;
        
        // Show modal
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    function closeModalFunc() {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});









// contact section
document.addEventListener('DOMContentLoaded', function() {
    // Contact Form Submission
    console.log('Supabase in script:', window.supabase); // Should show client object
    
    document.getElementById('contactForm').addEventListener('submit', async function(e) {
        e.preventDefault();
        
        console.log('Supabase client in handler:', supabase);
        
        // Get form values
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            subject: document.getElementById('subject').value,
            messages: document.getElementById('messages').value
        };
        
        console.log("Form data to submit:", formData); // Debugging
        
        // Validate email format
        if (!validateEmail(formData.email)) {
            showErrorMessage('Please enter a valid email address');
            return;
        }
        
        // Show loading state
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitBtn.disabled = true;
        
        try {
            console.log("Attempting to submit to Supabase..."); // Debugging
            // Insert data into Supabase
            const { data, error } = await supabase
                .from('contact')
                .insert([formData]);
            
            console.log("Supabase response:", { data, error }); // Debugging
            
            if (error) throw error;
            
            // Show success message
            showSuccessMessage();
            
            // Reset form
            this.reset();
            
            // Reset labels position
            const labels = document.querySelectorAll('.input-group label');
            labels.forEach(label => {
                label.style.top = '1.5rem';
                label.style.left = '2rem';
                label.style.fontSize = '1.6rem';
                label.style.color = '#aaa';
                label.style.background = 'transparent';
                label.style.padding = '0';
            });
            
        } catch (error) {
            console.error('Error submitting form:', error);
            showErrorMessage('Failed to send message. Please try again later.');
        } finally {
            // Reset button state
            submitBtn.innerHTML = originalBtnText;
            submitBtn.disabled = false;
        }
    });

    // Email validation function
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    function showSuccessMessage() {
        // Remove any existing messages
        const existingMsg = document.querySelector('.form-message');
        if (existingMsg) existingMsg.remove();
        
        // Create success message
        const messageDiv = document.createElement('div');
        messageDiv.className = 'form-message success';
        messageDiv.innerHTML = `
            <i class="fas fa-check-circle"></i>
            <p>Your message has been sent successfully! I'll get back to you soon.</p>
        `;
        
        // Insert after form
        const form = document.querySelector('.contact-form');
        form.appendChild(messageDiv);
        
        // Show with animation
        setTimeout(() => {
            messageDiv.style.opacity = '1';
            messageDiv.style.transform = 'translateY(0)';
        }, 10);
        
        // Hide after 5 seconds
        setTimeout(() => {
            messageDiv.style.opacity = '0';
            setTimeout(() => {
                messageDiv.remove();
            }, 300);
        }, 5000);
    }

    function showErrorMessage(message) {
        // Remove any existing messages
        const existingMsg = document.querySelector('.form-message');
        if (existingMsg) existingMsg.remove();
        
        // Create error message
        const messageDiv = document.createElement('div');
        messageDiv.className = 'form-message error';
        messageDiv.innerHTML = `
            <i class="fas fa-exclamation-circle"></i>
            <p>${message}</p>
        `;
        
        // Insert after form
        const form = document.querySelector('.contact-form');
        form.appendChild(messageDiv);
        
        // Show with animation
        setTimeout(() => {
            messageDiv.style.opacity = '1';
            messageDiv.style.transform = 'translateY(0)';
        }, 10);
        
        // Hide after 5 seconds
        setTimeout(() => {
            messageDiv.style.opacity = '0';
            setTimeout(() => {
                messageDiv.remove();
            }, 300);
        }, 5000);
    }

    // Animation code
    const contactSection = document.querySelector('.contact');
    const contactItems = document.querySelectorAll('.contact-info, .contact-form');

    const animateContact = () => {
        const sectionTop = contactSection.offsetTop;
        const sectionHeight = contactSection.offsetHeight;
        const scrollPosition = window.scrollY + window.innerHeight;
        
        if (scrollPosition > sectionTop + 100) {
            contactItems.forEach((item, index) => {
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'translateY(0)';
                }, index * 200);
            });
            window.removeEventListener('scroll', animateContact);
        }
    };

    // Initialize with opacity 0 and slight offset
    contactItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        item.style.transition = 'all 0.5s ease';
    });

    window.addEventListener('scroll', animateContact);
});


















// Footer Year Update
document.getElementById('year').textContent = new Date().getFullYear();

// Scroll to Top Button
const scrollTopBtn = document.querySelector('.footer-scroll-top');

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        scrollTopBtn.classList.add('active');
    } else {
        scrollTopBtn.classList.remove('active');
    }
});

// Animate footer elements when in view
const footer = document.querySelector('.footer');
const footerElements = document.querySelectorAll('.footer-content, .footer-links, .footer-contact');

const animateFooter = () => {
    const sectionTop = footer.offsetTop;
    const sectionHeight = footer.offsetHeight;
    const scrollPosition = window.scrollY + window.innerHeight;
    
    if (scrollPosition > sectionTop + 100) {
        footerElements.forEach((element, index) => {
            setTimeout(() => {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }, index * 200);
        });
        // Remove the event listener after animation
        window.removeEventListener('scroll', animateFooter);
    }
};

// Initialize with opacity 0 and slight offset
footerElements.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = 'all 0.5s ease';
});

window.addEventListener('scroll', animateFooter);