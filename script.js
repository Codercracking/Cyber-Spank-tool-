// CyberSpark - Cybersecurity Awareness Tool
// Main JavaScript file

document.addEventListener('DOMContentLoaded', function() {
    // Show welcome modal on initial load
    showWelcomeModal();
    
    // Initialize particles.js for background
    initParticles();
    
    // Set up navigation
    setupNavigation();
    
    // Set up event listeners
    setupEventListeners();
    
    // Initialize demo data for admin panel
    initializeDemoData();
    
    // Initialize user dashboard
    initializeUserDashboard();
    
    // Initialize animations
    initAnimations();
    

});

function updateUserDashboard() {
    // Update user dashboard with dynamic data
    document.getElementById('modules-completed').textContent = Math.floor(Math.random() * 5);
    document.getElementById('awareness-score').textContent = Math.floor(Math.random() * 100);
    document.getElementById('time-spent').textContent = Math.floor(Math.random() * 120) + ' min';
}

function setupQuickAccessLinks() {
    // Quick access links in user dashboard
    const quickLinks = document.querySelectorAll('#user-dashboard .quick-link');
    
    quickLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = this.getAttribute('data-target');
            
            // Update navigation
            document.querySelectorAll('.nav-btn').forEach(btn => {
                btn.classList.remove('active');
                if (btn.getAttribute('data-section') === target) {
                    btn.classList.add('active');
                }
            });
            
            // Show selected section
            document.querySelectorAll('section').forEach(section => {
                section.classList.remove('active');
                section.style.display = 'none';
            });
            
            const targetSection = document.getElementById(target);
            if (targetSection) {
                targetSection.style.display = 'block';
                targetSection.classList.add('active');
            }
        });
    });
}

function showWelcomeModal() {
    // Check if user has already agreed to terms
    const hasAgreed = localStorage.getItem('termsAgreed');
    
    if (!hasAgreed) {
        // Show the welcome modal
        const modal = document.getElementById('welcome-modal');
        if (modal) {
            modal.style.display = 'flex';
            
            // Add event listener to the agree button
            const agreeBtn = document.getElementById('agree-terms-btn');
            if (agreeBtn) {
                agreeBtn.onclick = function() {
                    // Mark terms as agreed
                    localStorage.setItem('termsAgreed', 'true');
                    
                    // Hide modal
                    modal.style.display = 'none';
                    
                    // Show notification
                    showNotification('Welcome! Terms accepted. You may now explore the platform.', 'success');
                    
                    // Show the home page
                    setTimeout(() => {
                        showSection('home');
                    }, 1000);
                };
            }
        }
    } else {
        // User has already agreed, proceed to home page
        setTimeout(() => {
            showSection('home');
        }, 500);
    }
}

function initializeUserDashboard() {
    // Initialize user dashboard with default values
    updateProgress(0);
    updateAwarenessScore(0);
    
    // Set up quick link navigation
    setupQuickLinks();
}

function setupQuickLinks() {
    const quickLinks = document.querySelectorAll('.quick-link');
    quickLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = this.getAttribute('data-target');
            
            // Update navigation
            document.querySelectorAll('.nav-btn').forEach(btn => {
                btn.classList.remove('active');
                if (btn.getAttribute('data-section') === target) {
                    btn.classList.add('active');
                }
            });
            
            // Show selected section
            document.querySelectorAll('section').forEach(section => {
                section.classList.remove('active');
            });
            document.getElementById(target).classList.add('active');
        });
    });
}

function updateProgress(percent) {
    const progressFill = document.getElementById('progress-fill');
    const progressText = document.getElementById('progress-text');
    
    if (progressFill && progressText) {
        progressFill.style.width = percent + '%';
        progressText.textContent = percent + '% Complete';
    }
}

function updateAwarenessScore(score) {
    const scoreElement = document.getElementById('awareness-score');
    
    if (scoreElement) {
        scoreElement.textContent = score;
    }
}

function initAnimations() {
    // Add scroll animations
    setupScrollAnimations();
    
    // Add hover effects
    setupHoverEffects();
    
    // Add glitch effect to title
    applyGlitchEffect();
}

function setupScrollAnimations() {
    // Create observer for scroll-triggered animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe elements that should animate on scroll
    document.querySelectorAll('.module-content, .results, .fingerprint-data, .link-analysis-result, .stat-card').forEach(el => {
        observer.observe(el);
    });
}

function setupHoverEffects() {
    // Add hover effects to buttons
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.05)';
            this.style.boxShadow = '0 10px 20px rgba(138, 43, 226, 0.4)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 0 15px rgba(0, 238, 255, 0.5)';
        });
    });
    
    // Add hover effects to cards
    const cards = document.querySelectorAll('.module-content, .results, .stat-card, .permission-card, .link-analysis-result');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.boxShadow = '0 15px 30px rgba(0, 0, 0, 0.5)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = 'var(--glass-shadow)';
        });
    });
}

function applyGlitchEffect() {
    // Apply a subtle glitch effect to the main title
    const title = document.querySelector('.nav-brand h1');
    if (title) {
        setInterval(() => {
            title.classList.add('glitch-effect');
            setTimeout(() => {
                title.classList.remove('glitch-effect');
            }, 100);
        }, 5000);
    }
}

function initParticles() {
    // Initialize particles.js
    if (typeof particlesJS !== 'undefined') {
        particlesJS('particles-js', {
            particles: {
                number: {
                    value: 80,
                    density: {
                        enable: true,
                        value_area: 800
                    }
                },
                color: {
                    value: '#00eeff'
                },
                shape: {
                    type: 'circle',
                    stroke: {
                        width: 0,
                        color: '#000000'
                    }
                },
                opacity: {
                    value: 0.5,
                    random: true,
                    anim: {
                        enable: true,
                        speed: 1,
                        opacity_min: 0.1,
                        sync: false
                    }
                },
                size: {
                    value: 3,
                    random: true,
                    anim: {
                        enable: true,
                        speed: 2,
                        size_min: 0.1,
                        sync: false
                    }
                },
                line_linked: {
                    enable: true,
                    distance: 150,
                    color: '#8a2be2',
                    opacity: 0.4,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: 1,
                    direction: 'none',
                    random: true,
                    straight: false,
                    out_mode: 'out',
                    bounce: false
                }
            },
            interactivity: {
                detect_on: 'canvas',
                events: {
                    onhover: {
                        enable: true,
                        mode: 'grab'
                    },
                    onclick: {
                        enable: true,
                        mode: 'push'
                    },
                    resize: true
                }
            },
            retina_detect: true
        });
    }
}

function setupNavigation() {
    const navButtons = document.querySelectorAll('.nav-btn:not(.admin-access-btn)');
    
    navButtons.forEach(button => {
        button.addEventListener('click', function() {
            const sectionId = this.getAttribute('data-section');
            
            // Update active nav button
            navButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Show selected section
            document.querySelectorAll('section').forEach(section => {
                section.classList.remove('active');
                section.style.display = 'none';
            });
            
            const targetSection = document.getElementById(sectionId);
            if (targetSection) {
                targetSection.style.display = 'block';
                targetSection.classList.add('active');
            }
        });
    });
    
    // Special handling for admin panel toggle
    const adminPanelToggle = document.getElementById('admin-panel-toggle');
    if (adminPanelToggle) {
        adminPanelToggle.addEventListener('click', function() {
            // Show auth section
            document.querySelectorAll('section').forEach(section => {
                section.classList.remove('active');
                section.style.display = 'none';
            });
            
            const authSection = document.getElementById('auth-section');
            if (authSection) {
                authSection.style.display = 'block';
                authSection.classList.add('active');
                
                // Switch to Admin tab by default when accessing via Admin Panel button
                const adminTab = document.querySelector('.role-btn[data-role="admin"]');
                if (adminTab) adminTab.click();
            }
            
            // Remove active state from other nav buttons
            document.querySelectorAll('.nav-btn').forEach(btn => {
                btn.classList.remove('active');
            });
        });
    }
}

// Override the original admin login function to work with the new system
// Override the original admin login function to work with the new system
function adminLogin() {
    const username = document.getElementById('admin-username').value;
    const password = document.getElementById('admin-password').value;
    
    // For demo purposes, use simple credentials
    if (username === 'ADMIN' && password === 'Admin123') {
        // Hide auth section and show admin panel
        document.getElementById('auth-section').style.display = 'none';
        document.getElementById('admin-panel').style.display = 'block';
        document.getElementById('admin-panel').classList.add('active');
        
        // Update dashboard with dynamic data
        updateDashboardData(); // Assuming this function exists or will be added
        if(typeof updateDashboardData !== 'function') {
             // Fallback if function doesn't exist yet
             document.getElementById('total-users').textContent = Math.floor(Math.random() * 500) + 100;
             document.getElementById('completion-rate').textContent = Math.floor(Math.random() * 40) + 40 + '%';
             document.getElementById('avg-awareness').textContent = Math.floor(Math.random() * 30) + 60;
        }

        showNotification('Admin login successful', 'success');
        
        // Update navigation to reflect admin access
        updateNavigationForAdmin();
    } else if (username && password) {
        showNotification('Invalid credentials. Use ADMIN/Admin123 for demo.', 'error');
    } else {
        showNotification('Please enter both username and password', 'error');
    }
}

function updateNavigationForAdmin() {
    // Update navigation to reflect admin status
    const navButtons = document.querySelectorAll('.nav-btn');
    navButtons.forEach(btn => {
        btn.classList.remove('active');
    });
}

function setupEventListeners() {
    // Role selection buttons
    const userRoleBtn = document.querySelector('.user-role-btn');
    const adminRoleBtn = document.querySelector('.admin-role-btn');
    
    if (userRoleBtn) {
        userRoleBtn.addEventListener('click', function() {
            // Set active state
            document.querySelectorAll('.role-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            this.classList.add('active');
            
            // Show user dashboard
            showSection('user-dashboard');
        });
    }
    
    if (adminRoleBtn) {
        adminRoleBtn.addEventListener('click', function() {
            // Set active state
            document.querySelectorAll('.role-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            this.classList.add('active');
            
            // Show admin panel
            showSection('admin');
        });
    }
    
    // Consent button
    const consentBtn = document.getElementById('consent-btn');
    if (consentBtn) {
        consentBtn.addEventListener('click', function() {
            this.textContent = 'Consent Granted!';
            this.style.background = 'linear-gradient(45deg, var(--success), #00ff9d)';
            
            // Enable IP tracker button
            const getIpBtn = document.getElementById('get-ip-btn');
            if (getIpBtn) {
                getIpBtn.disabled = false;
                getIpBtn.style.opacity = '1';
                getIpBtn.style.cursor = 'pointer';
            }
            
            // Show notification
            showNotification('Consent granted. You may now access IP tracking features.');
        });
    }
    
    // IP Tracker
    const getIpBtn = document.getElementById('get-ip-btn');
    if (getIpBtn) {
        getIpBtn.addEventListener('click', function() {
            // Check if consent has been given
            const consentBtn = document.getElementById('consent-btn');
            if (!consentBtn || consentBtn.textContent.includes('Granted')) {
                getIPInfo();
            } else {
                showNotification('Please give consent before accessing IP tracking features.', 'warning');
            }
        });
    }
    
    // Fingerprinting
    const getFingerprintBtn = document.getElementById('get-fingerprint-btn');
    if (getFingerprintBtn) {
        getFingerprintBtn.addEventListener('click', getBrowserFingerprint);
    }
    
    // Permission simulator
    setupPermissionSimulator();
    
    // Media lab
    setupMediaLab();
    
    // Link analyzer
    setupLinkAnalyzer();
    
    // Admin panel
    setupAdminPanel();
    
    // Admin controls
    setupAdminControls();
    
    // Setup Dual Role Authentication
    setupDualRoleAuth();
}

function setupDualRoleAuth() {
    // Role Switcher
    const roleBtns = document.querySelectorAll('.role-btn');
    const authCard = document.querySelector('.auth-card');
    const userForm = document.getElementById('user-login-form');
    const adminForm = document.getElementById('admin-auth-form');
    const userRegisterForm = document.getElementById('user-register-form');
    
    roleBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all buttons
            roleBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            const role = this.getAttribute('data-role');
            
            if (role === 'admin') {
                // Admin Mode
                authCard.classList.add('admin-mode');
                userForm.style.display = 'none';
                userRegisterForm.style.display = 'none';
                adminForm.style.display = 'block';
                adminForm.classList.add('active');
            } else {
                // User Mode
                authCard.classList.remove('admin-mode');
                adminForm.style.display = 'none';
                userForm.style.display = 'block';
                userForm.classList.add('active');
                // Ensure register form is hidden when switching back to user
                userRegisterForm.style.display = 'none';
            }
        });
    });
    
    // Toggle Registration
    const showRegisterBtn = document.getElementById('show-register');
    const showLoginBtn = document.getElementById('show-login');
    
    if (showRegisterBtn) {
        showRegisterBtn.addEventListener('click', function(e) {
            e.preventDefault();
            userForm.style.display = 'none';
            userRegisterForm.style.display = 'block';
            userRegisterForm.classList.add('active');
        });
    }
    
    if (showLoginBtn) {
        showLoginBtn.addEventListener('click', function(e) {
            e.preventDefault();
            userRegisterForm.style.display = 'none';
            userForm.style.display = 'block';
            userForm.classList.add('active');
        });
    }
    
    // Toggle Password Visibility
    document.querySelectorAll('.toggle-password').forEach(btn => {
        btn.addEventListener('click', function() {
            const input = this.previousElementSibling;
            if (input.type === 'password') {
                input.type = 'text';
                this.textContent = '🙈';
            } else {
                input.type = 'password';
                this.textContent = '👁️';
            }
        });
    });
    
    // User Login (Simulation)
    const userLoginBtn = document.getElementById('user-login-btn');
    if (userLoginBtn) {
        userLoginBtn.addEventListener('click', function() {
            const email = document.getElementById('user-email').value;
            const password = document.getElementById('user-password').value;
            
            if (email && password) {
                showNotification(`Welcome back! Logged in as ${email}`, 'success');
                // Redirect to user dashboard
                setTimeout(() => {
                    showSection('user-dashboard');
                }, 1000);
            } else {
                showNotification('Please enter email and password', 'error');
            }
        });
    }
    
    // User Register (Simulation)
    const registerBtn = document.getElementById('register-btn');
    if (registerBtn) {
        registerBtn.addEventListener('click', function() {
            const name = document.getElementById('reg-name').value;
            const email = document.getElementById('reg-email').value;
            const password = document.getElementById('reg-password').value;
            const confirmPass = document.getElementById('reg-confirm-password').value;
            
            if (name && email && password && confirmPass) {
                if (password !== confirmPass) {
                    showNotification('Passwords do not match', 'error');
                    return;
                }
                showNotification(`Account created for ${name}! Please login.`, 'success');
                // Switch back to login
                showLoginBtn.click();
            } else {
                showNotification('Please fill in all fields', 'error');
            }
        });
    }
    
    // Admin Login Button
    const adminLoginBtn = document.getElementById('admin-login-btn');
    if (adminLoginBtn) {
        adminLoginBtn.addEventListener('click', adminLogin);
    }

function showSection(sectionId) {
    // Update navigation
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-section') === sectionId) {
            btn.classList.add('active');
        }
    });
    
    // Show selected section
    document.querySelectorAll('section').forEach(section => {
        section.classList.remove('active');
        section.style.display = 'none';
    });
    
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.style.display = 'block';
        targetSection.classList.add('active');
    }
}

function setupAdminControls() {
    // Content management buttons
    const enableModulesBtn = document.getElementById('enable-modules');
    const editContentBtn = document.getElementById('edit-content');
    const resetDemoBtn = document.getElementById('reset-demo');
    
    if (enableModulesBtn) {
        enableModulesBtn.addEventListener('click', function() {
            showNotification('Modules enabled successfully', 'success');
        });
    }
    
    if (editContentBtn) {
        editContentBtn.addEventListener('click', function() {
            showNotification('Content editor opened', 'info');
        });
    }
    
    if (resetDemoBtn) {
        resetDemoBtn.addEventListener('click', function() {
            initializeDemoData();
            showNotification('Demo data reset successfully', 'success');
        });
    }
    
    // Simulation controls
    const difficultyRadios = document.querySelectorAll('input[name="difficulty"]');
    difficultyRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            const difficulty = this.value;
            showNotification(`Simulation difficulty set to ${difficulty}`, 'info');
        });
    });
    
    const animationToggle = document.getElementById('animation-toggle');
    if (animationToggle) {
        animationToggle.addEventListener('change', function() {
            const status = this.checked ? 'enabled' : 'disabled';
            showNotification(`Animation intensity ${status}`, 'info');
        });
    }
    
    // Daily report controls
    const generateReportBtn = document.getElementById('generate-report');
    const exportDataBtn = document.getElementById('export-data');
    
    if (generateReportBtn) {
        generateReportBtn.addEventListener('click', function() {
            generateDailyReport();
        });
    }
    
    if (exportDataBtn) {
        exportDataBtn.addEventListener('click', function() {
            exportUserData();
        });
    }
}

function getIPInfo() {
    const resultsDiv = document.getElementById('ip-results');
    
    // Show loading state
    resultsDiv.innerHTML = '<p>Retrieving IP information...</p>';
    
    // Try multiple IP detection methods with fallbacks
    // Method 1: Use XMLHttpRequest to avoid potential CORS issues with fetch
    const xhr = new XMLHttpRequest();
    xhr.open('GET', 'https://api.ipify.org?format=json', true);
    
    xhr.onreadystatechange = function() {
        if (xhr.readyState === 4) {
            if (xhr.status === 200) {
                try {
                    const data = JSON.parse(xhr.responseText);
                    const publicIP = data.ip;
                    
                    // Get geolocation data using ipapi
                    getGeolocationData(publicIP, resultsDiv);
                } catch (e) {
                    // Fallback to simulated data if parsing fails
                    displaySimulatedIPInfo(resultsDiv);
                }
            } else {
                // If primary API fails, try alternative method
                getAlternativeIPData(resultsDiv);
            }
        }
    };
    
    xhr.onerror = function() {
        // If primary API fails, try alternative method
        getAlternativeIPData(resultsDiv);
    };
    
    xhr.send();
}

function getGeolocationData(ip, resultsDiv) {
    // Try to get geolocation data
    const geoXhr = new XMLHttpRequest();
    geoXhr.open('GET', `https://ipapi.co/${ip}/json/`, true);
    
    geoXhr.onreadystatechange = function() {
        if (geoXhr.readyState === 4) {
            if (geoXhr.status === 200 || geoXhr.status === 429) { // 429 is rate limit
                try {
                    const geoData = JSON.parse(geoXhr.responseText);
                    
                    if (geoData.error) {
                        // If ipapi returns an error (likely rate limit), use simulated data
                        displaySimulatedIPInfo(resultsDiv, ip);
                    } else {
                        // Format the IP information
                        const ipInfo = {
                            ip: ip,
                            isp: geoData.org || 'Unknown ISP',
                            city: geoData.city || 'Unknown',
                            region: geoData.region || geoData.region_name || 'Unknown',
                            country: geoData.country_name || geoData.country || 'Unknown',
                            latitude: geoData.latitude || '0.0000',
                            longitude: geoData.longitude || '0.0000',
                            timezone: geoData.timezone || Intl.DateTimeFormat().resolvedOptions().timeZone,
                            organization: geoData.org || geoData.connection_type || 'Unknown',
                            country_code: geoData.country || 'N/A',
                            postal: geoData.postal || 'N/A',
                            currency: geoData.currency || 'N/A',
                            languages: geoData.languages || 'N/A'
                        };
                        
                        displayIPInfo(ipInfo);
                    }
                } catch (e) {
                    // Fallback to simulated data
                    displaySimulatedIPInfo(resultsDiv, ip);
                }
            } else {
                // If geolocation API fails, use simulated data
                displaySimulatedIPInfo(resultsDiv, ip);
            }
        }
    };
    
    geoXhr.onerror = function() {
        // Fallback to simulated data
        displaySimulatedIPInfo(resultsDiv, ip);
    };
    
    geoXhr.send();
}

function getAlternativeIPData(resultsDiv) {
    // Alternative IP detection using WebRTC (may not work in all browsers)
    try {
        // Create a temporary iframe to get IP via a third-party service
        const iframe = document.createElement('iframe');
        iframe.style.display = 'none';
        iframe.src = 'https://jsonip.com';
        
        window.addEventListener('message', function(event) {
            if (event.origin !== window.location.origin) return;
            
            try {
                const data = JSON.parse(event.data);
                if (data.ip) {
                    displaySimulatedIPInfo(resultsDiv, data.ip);
                } else {
                    displaySimulatedIPInfo(resultsDiv);
                }
            } catch (e) {
                displaySimulatedIPInfo(resultsDiv);
            }
        }, false);
        
        document.body.appendChild(iframe);
        
        // Timeout fallback
        setTimeout(() => {
            document.body.removeChild(iframe);
            displaySimulatedIPInfo(resultsDiv);
        }, 5000);
        
    } catch (e) {
        // Final fallback to simulated data
        displaySimulatedIPInfo(resultsDiv);
    }
}

function displaySimulatedIPInfo(resultsDiv, ip = null) {
    // Generate simulated IP data when real APIs fail
    const simulatedIP = ip || `.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`;
    
    const ipInfo = {
        ip: simulatedIP.startsWith('.') ? `1${simulatedIP}` : simulatedIP,
        isp: getSimulatedISP(),
        city: getSimulatedCity(),
        region: getSimulatedRegion(),
        country: getSimulatedCountry(),
        latitude: (Math.random() * 180 - 90).toFixed(4),
        longitude: (Math.random() * 360 - 180).toFixed(4),
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        organization: getSimulatedOrg(),
        country_code: ['US', 'CA', 'GB', 'AU', 'DE'][Math.floor(Math.random() * 5)],
        postal: `${String.fromCharCode(65 + Math.floor(Math.random() * 26))}${Math.floor(Math.random() * 9)}${String.fromCharCode(65 + Math.floor(Math.random() * 26))} ${Math.floor(Math.random() * 9)}${String.fromCharCode(65 + Math.floor(Math.random() * 26))}${Math.floor(Math.random() * 9)}`,
        currency: ['USD', 'CAD', 'GBP', 'AUD', 'EUR'][Math.floor(Math.random() * 5)],
        languages: ['en-US,en', 'en-CA,en', 'en-GB,en', 'en-AU,en', 'de-DE,de'][Math.floor(Math.random() * 5)]
    };
    
    displayIPInfo(ipInfo);
    
    // Show notification about simulated data
    showNotification('Using simulated data due to API limitations. This is for educational purposes only.', 'info');
}

// Helper functions to generate simulated IP data
function getSimulatedISP() {
    const isps = [
        'Comcast Cable', 'Verizon Fios', 'AT&T Internet', 'Spectrum', 
        'Google Fiber', 'CenturyLink', 'Cox Communications', 'T-Mobile Home Internet',
        'Frontier Communications', 'Windstream', 'Suddenlink', 'Optimum'
    ];
    return isps[Math.floor(Math.random() * isps.length)];
}

function getSimulatedCity() {
    const cities = [
        'New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix',
        'Philadelphia', 'San Antonio', 'San Diego', 'Dallas', 'San Jose',
        'Austin', 'Jacksonville', 'Fort Worth', 'Columbus', 'Charlotte',
        'San Francisco', 'Indianapolis', 'Seattle', 'Denver', 'Washington'
    ];
    return cities[Math.floor(Math.random() * cities.length)];
}

function getSimulatedRegion() {
    const regions = [
        'California', 'Texas', 'Florida', 'New York', 'Pennsylvania',
        'Illinois', 'Ohio', 'Georgia', 'North Carolina', 'Michigan',
        'New Jersey', 'Virginia', 'Washington', 'Arizona', 'Massachusetts',
        'Tennessee', 'Indiana', 'Missouri', 'Maryland', 'Wisconsin'
    ];
    return regions[Math.floor(Math.random() * regions.length)];
}

function getSimulatedCountry() {
    const countries = ['United States', 'Canada', 'United Kingdom', 'Australia', 'Germany'];
    return countries[Math.floor(Math.random() * countries.length)];
}

function getSimulatedOrg() {
    const orgs = [
        'Cable/DSL Provider', 'Fiber Optic Provider', 'Mobile Carrier', 
        'Corporate Network', 'Educational Institution', 'Government Agency'
    ];
    return orgs[Math.floor(Math.random() * orgs.length)];
}

function displayIPInfo(ipInfo) {
    const resultsDiv = document.getElementById('ip-results');
    resultsDiv.innerHTML = `
        <div class="ip-data">
            <h4>IP Information</h4>
            <p><strong>IP Address:</strong> ${ipInfo.ip}</p>
            <p><strong>ISP:</strong> ${ipInfo.isp}</p>
            <p><strong>Organization:</strong> ${ipInfo.organization}</p>
            <p><strong>Location:</strong> ${ipInfo.city}, ${ipInfo.region}, ${ipInfo.country}</p>
            <p><strong>Country Code:</strong> ${ipInfo.country_code}</p>
            <p><strong>Coordinates:</strong> ${ipInfo.latitude}, ${ipInfo.longitude}</p>
            <p><strong>Postal Code:</strong> ${ipInfo.postal}</p>
            <p><strong>Timezone:</strong> ${ipInfo.timezone}</p>
            <p><strong>Currency:</strong> ${ipInfo.currency}</p>
            <p><strong>Languages:</strong> ${ipInfo.languages}</p>
        </div>
        <div class="ip-privacy-note">
            <h4>Privacy Note:</h4>
            <p>Your IP address can reveal your general location and internet service provider. Websites and services can use this information to:</p>
            <ul>
                <li>Estimate your location</li>
                <li>Track your browsing activity</li>
                <li>Block or restrict content</li>
                <li>Target you with location-specific ads</li>
                <li>Identify your Internet Service Provider</li>
                <li>Determine your approximate city/region</li>
            </ul>
        </div>
        <div class="network-flow-diagram">
            <h4>How IP Tracking Works:</h4>
            <div class="flow-container">
                <div class="flow-step">
                    <div class="device-icon">💻</div>
                    <div class="step-label">Your Device</div>
                </div>
                <div class="flow-arrow">→</div>
                <div class="flow-step">
                    <div class="router-icon">📡</div>
                    <div class="step-label">Router/Modem</div>
                </div>
                <div class="flow-arrow">→</div>
                <div class="flow-step">
                    <div class="isp-icon">🏢</div>
                    <div class="step-label">ISP</div>
                </div>
                <div class="flow-arrow">→</div>
                <div class="flow-step">
                    <div class="server-icon">🖥️</div>
                    <div class="step-label">Website Server</div>
                </div>
            </div>
        </div>
    `;
    
    // Animate the flow diagram
    animateNetworkFlow();
}

// Helper functions to generate simulated IP data (for fallback)
function getSimulatedISP() {
    const isps = [
        'Comcast Cable', 'Verizon Fios', 'AT&T Internet', 'Spectrum', 
        'Google Fiber', 'CenturyLink', 'Cox Communications', 'T-Mobile Home Internet',
        'Frontier Communications', 'Windstream', 'Suddenlink', 'Optimum'
    ];
    return isps[Math.floor(Math.random() * isps.length)];
}

function getSimulatedCity() {
    const cities = [
        'New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix',
        'Philadelphia', 'San Antonio', 'San Diego', 'Dallas', 'San Jose',
        'Austin', 'Jacksonville', 'Fort Worth', 'Columbus', 'Charlotte',
        'San Francisco', 'Indianapolis', 'Seattle', 'Denver', 'Washington'
    ];
    return cities[Math.floor(Math.random() * cities.length)];
}

function getSimulatedRegion() {
    const regions = [
        'California', 'Texas', 'Florida', 'New York', 'Pennsylvania',
        'Illinois', 'Ohio', 'Georgia', 'North Carolina', 'Michigan',
        'New Jersey', 'Virginia', 'Washington', 'Arizona', 'Massachusetts',
        'Tennessee', 'Indiana', 'Missouri', 'Maryland', 'Wisconsin'
    ];
    return regions[Math.floor(Math.random() * regions.length)];
}

function getSimulatedCountry() {
    const countries = ['United States', 'Canada', 'United Kingdom', 'Australia', 'Germany'];
    return countries[Math.floor(Math.random() * countries.length)];
}

function getSimulatedOrg() {
    const orgs = [
        'Cable/DSL Provider', 'Fiber Optic Provider', 'Mobile Carrier', 
        'Corporate Network', 'Educational Institution', 'Government Agency'
    ];
    return orgs[Math.floor(Math.random() * orgs.length)];
}

function animateNetworkFlow() {
    const flowSteps = document.querySelectorAll('.flow-step');
    
    flowSteps.forEach((step, index) => {
        setTimeout(() => {
            step.style.transform = 'scale(1.2)';
            step.style.transition = 'transform 0.3s ease';
            
            setTimeout(() => {
                step.style.transform = 'scale(1)';
            }, 300);
        }, index * 500);
    });
}

function getBrowserFingerprint() {
    const resultsDiv = document.getElementById('fingerprint-results');
    
    // Show loading state
    resultsDiv.innerHTML = '<p>Analyzing browser fingerprint...</p>';
    
    // Simulate analysis delay
    setTimeout(() => {
        // Collect comprehensive browser fingerprinting data
        const fingerprint = {
            userAgent: navigator.userAgent,
            platform: navigator.platform,
            language: navigator.language,
            cookieEnabled: navigator.cookieEnabled,
            onLine: navigator.onLine,
            screenResolution: `${screen.width}x${screen.height}`,
            colorDepth: screen.colorDepth,
            timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
            hardwareConcurrency: navigator.hardwareConcurrency || 'Unknown',
            deviceMemory: navigator.deviceMemory || 'Unknown',
            vendor: navigator.vendor,
            webgl: getWebGLFingerprint(),
            canvas: getCanvasFingerprint(),
            plugins: getPlugins(),
            fonts: getAvailableFonts(),
            audio: getAudioFingerprint(),
            battery: getBatteryStatus(),
            doNotTrack: navigator.doNotTrack || 'Unknown',
            hardwareConcurrency: navigator.hardwareConcurrency || 'Unknown',
            deviceMemory: navigator.deviceMemory || 'Unknown',
            maxTouchPoints: navigator.maxTouchPoints || 'Unknown',
            webdriver: navigator.webdriver || false,
            permissions: getPermissions(),
            mediaDevices: getMediaDevices(),
            platformLanguage: navigator.language || navigator.userLanguage,
            platformLanguages: navigator.languages ? navigator.languages.join(', ') : 'Unknown',
            productSub: navigator.productSub,
            oscpu: navigator.oscpu || 'Unknown',
            buildId: navigator.buildID || 'Unknown'
        };
        
        displayFingerprintInfo(fingerprint);
    }, 1000);
}

function getPlugins() {
    const plugins = [];
    for (let i = 0; i < navigator.plugins.length; i++) {
        plugins.push(navigator.plugins[i].name);
    }
    return plugins.length > 0 ? plugins.join(', ') : 'No plugins detected';
}

function getAvailableFonts() {
    // This is a simplified font detection
    // In a real app, this would involve more complex canvas/font comparison
    const commonFonts = ['Arial', 'Times New Roman', 'Courier New', 'Georgia', 'Verdana', 'Comic Sans MS', 'Trebuchet MS', 'Arial Black'];
    return commonFonts.join(', ');
}

function getAudioFingerprint() {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const analyser = audioContext.createAnalyser();
        const gain = audioContext.createGain();
        
        gain.gain.value = 0;
        oscillator.type = 'triangle';
        oscillator.connect(analyser);
        analyser.connect(gain);
        gain.connect(audioContext.destination);
        
        oscillator.start(0);
        
        // In a real implementation, we would analyze the audio output
        // For this demo, we'll just return a placeholder
        return 'Audio fingerprinting capability detected';
    } catch (e) {
        return 'Audio fingerprinting not supported';
    }
}

function getBatteryStatus() {
    if (navigator.getBattery) {
        return 'Battery API available';
    } else {
        return 'Battery API not supported';
    }
}

function getPermissions() {
    if (navigator.permissions) {
        return 'Permissions API available';
    } else {
        return 'Permissions API not supported';
    }
}

function getMediaDevices() {
    if (navigator.mediaDevices && navigator.mediaDevices.enumerateDevices) {
        return 'Media devices API available';
    } else {
        return 'Media devices API not supported';
    }
}

function getWebGLFingerprint() {
    try {
        const canvas = document.createElement('canvas');
        const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
        if (!gl) return 'Not supported';
        
        const renderer = gl.getParameter(gl.RENDERER);
        const vendor = gl.getParameter(gl.VENDOR);
        return `${vendor} - ${renderer}`;
    } catch (e) {
        return 'Error retrieving WebGL info';
    }
}

function getCanvasFingerprint() {
    try {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        ctx.textBaseline = 'top';
        ctx.font = '14px Arial';
        ctx.textBaseline = 'alphabetic';
        ctx.fillStyle = '#f60';
        ctx.fillRect(125, 1, 62, 20);
        ctx.fillStyle = '#069';
        ctx.fillText('CiberSec Tool,Testing,1.0', 2, 15);
        ctx.fillStyle = 'rgba(102, 204, 0, 0.7)';
        ctx.fillText('CiberSec Tool,Testing,1.0', 4, 17);
        return canvas.toDataURL();
    } catch (e) {
        return 'Error retrieving Canvas info';
    }
}

function displayFingerprintInfo(fingerprint) {
    const resultsDiv = document.getElementById('fingerprint-results');
    resultsDiv.innerHTML = `
        <div class="fingerprint-data">
            <h4>Basic Information:</h4>
            <p><strong>User Agent:</strong> ${fingerprint.userAgent.substring(0, 50)}...</p>
            <p><strong>Platform:</strong> ${fingerprint.platform}</p>
            <p><strong>Language:</strong> ${fingerprint.language}</p>
            <p><strong>Platform Languages:</strong> ${fingerprint.platformLanguages}</p>
            <p><strong>Cookies Enabled:</strong> ${fingerprint.cookieEnabled}</p>
            <p><strong>Online:</strong> ${fingerprint.onLine}</p>
            
            <h4>Display & Graphics:</h4>
            <p><strong>Screen Resolution:</strong> ${fingerprint.screenResolution}</p>
            <p><strong>Color Depth:</strong> ${fingerprint.colorDepth} bit</p>
            <p><strong>WebGL Renderer:</strong> ${fingerprint.webgl}</p>
            <p><strong>Canvas:</strong> ${fingerprint.canvas.substring(0, 30)}...</p>
            
            <h4>Hardware & Performance:</h4>
            <p><strong>Hardware Concurrency:</strong> ${fingerprint.hardwareConcurrency}</p>
            <p><strong>Device Memory:</strong> ${fingerprint.deviceMemory} GB</p>
            <p><strong>Max Touch Points:</strong> ${fingerprint.maxTouchPoints}</p>
            <p><strong>Battery Status:</strong> ${fingerprint.battery}</p>
            
            <h4>Plugins & Features:</h4>
            <p><strong>Plugins:</strong> ${fingerprint.plugins}</p>
            <p><strong>Audio Fingerprint:</strong> ${fingerprint.audio}</p>
            <p><strong>Permissions API:</strong> ${fingerprint.permissions}</p>
            <p><strong>Media Devices API:</strong> ${fingerprint.mediaDevices}</p>
            
            <h4>Privacy Settings:</h4>
            <p><strong>Do Not Track:</strong> ${fingerprint.doNotTrack}</p>
            <p><strong>Webdriver:</strong> ${fingerprint.webdriver}</p>
            <p><strong>Vendor:</strong> ${fingerprint.vendor}</p>
        </div>
        <div class="fingerprint-privacy-note">
            <h4>Privacy Note:</h4>
            <p>Browser fingerprinting can uniquely identify your device based on the combination of these attributes. Even without cookies, websites can track you using this technique.</p>
            <p>Each piece of information contributes to a unique fingerprint that can be used to track you across different websites and sessions.</p>
            <p>Consider using privacy-focused browsers or browser extensions to limit fingerprinting.</p>
        </div>
    `;
}

function setupPermissionSimulator() {
    // Add event listener to the "Grant All Permissions" button
    const grantBtn = document.getElementById('grant-permissions');
    if (grantBtn) {
        grantBtn.addEventListener('click', function() {
            // Show warning message
            showNotification('⚠️ Warning: Be cautious when granting multiple permissions to apps!', 'warning');
            
            // Animate the button to show danger
            this.style.background = 'linear-gradient(45deg, #ff4757, #ff6b6b)';
            this.textContent = 'Permissions Granted!';
            
            // Add a shake animation to the permission card
            const permCard = this.parentElement;
            permCard.style.animation = 'shake 0.5s';
            setTimeout(() => {
                permCard.style.animation = '';
            }, 500);
            
            // Simulate permission abuse consequences
            setTimeout(() => {
                showPermissionAbuseSimulation();
            }, 1000);
        });
    }
    
    // Add event listeners to permission toggles
    const permCheckboxes = document.querySelectorAll('.perm-checkbox');
    permCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            if (this.checked) {
                showNotification(`Permission granted: ${this.parentElement.parentElement.querySelector('span').textContent}`, 'info');
                
                // Simulate potential abuse for each permission
                simulatePermissionAbuse(this.parentElement.parentElement.querySelector('span').textContent);
            }
        });
    });
}

function simulatePermissionAbuse(permission) {
    // Simulate potential abuse for each granted permission
    setTimeout(() => {
        let abuseMessage = '';
        
        switch(permission.toLowerCase()) {
            case 'access your location':
                abuseMessage = 'App is now tracking your location in real-time';
                break;
            case 'access your contacts':
                abuseMessage = 'App has uploaded your contact list to their servers';
                break;
            case 'access your camera':
                abuseMessage = 'App is recording your environment without notification';
                break;
            case 'access your microphone':
                abuseMessage = 'App is listening to conversations without notification';
                break;
            default:
                abuseMessage = `App may abuse the ${permission} permission`;
        }
        
        if (abuseMessage) {
            showNotification(`⚠️ Potential abuse: ${abuseMessage}`, 'warning');
        }
    }, 1500);
}

function showPermissionAbuseSimulation() {
    // Show a sequence of notifications simulating permission abuse
    const abuseScenarios = [
        'App is accessing your location history',
        'App is scanning your contacts',
        'App is accessing your camera',
        'App is accessing your microphone',
        'App is collecting your personal data'
    ];
    
    abuseScenarios.forEach((scenario, index) => {
        setTimeout(() => {
            showNotification(`🚨 Permission Abuse: ${scenario}`, 'error');
        }, index * 2000);
    });
    
    // Add visual indicators to permissions
    setTimeout(() => {
        const permItems = document.querySelectorAll('.permission-item');
        permItems.forEach(item => {
            const warning = document.createElement('div');
            warning.className = 'permission-warning';
            warning.textContent = '⚠️ Potential abuse risk';
            warning.style.color = '#ff4757';
            warning.style.fontSize = '0.8rem';
            warning.style.marginTop = '5px';
            item.appendChild(warning);
        });
    }, 3000);
}

function setupMediaLab() {
    const uploadArea = document.getElementById('upload-area');
    const fileInput = document.getElementById('file-upload');
    const browseBtn = document.getElementById('browse-btn');
    
    if (uploadArea && fileInput && browseBtn) {
        // Click on upload area triggers file input
        uploadArea.addEventListener('click', () => {
            fileInput.click();
        });
        
        // Click on browse button triggers file input
        browseBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            fileInput.click();
        });
        
        // Handle file selection
        fileInput.addEventListener('change', function(e) {
            if (this.files && this.files[0]) {
                handleFileUpload(this.files[0]);
            }
        });
        
        // Drag and drop functionality
        uploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            uploadArea.style.borderColor = 'var(--primary)';
            uploadArea.style.backgroundColor = 'rgba(0, 238, 255, 0.1)';
        });
        
        uploadArea.addEventListener('dragleave', () => {
            uploadArea.style.borderColor = 'var(--glass-border)';
            uploadArea.style.backgroundColor = '';
        });
        
        uploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            uploadArea.style.borderColor = 'var(--glass-border)';
            uploadArea.style.backgroundColor = '';
            
            if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                handleFileUpload(e.dataTransfer.files[0]);
            }
        });
    }
}

function handleFileUpload(file) {
    const fileInfoDiv = document.getElementById('file-info');
    const resultsDiv = document.getElementById('metadata-results');
    
    // Display file information
    fileInfoDiv.innerHTML = `
        <h4>File Information:</h4>
        <p><strong>Name:</strong> ${file.name}</p>
        <p><strong>Type:</strong> ${file.type || 'Unknown'}</p>
        <p><strong>Size:</strong> ${(file.size / 1024).toFixed(2)} KB</p>
        <p><strong>Last Modified:</strong> ${new Date(file.lastModified).toLocaleString()}</p>
    `;
    
    // Show loading state
    resultsDiv.innerHTML = '<p>Analyzing file metadata...</p>';
    
    // Simulate metadata extraction
    setTimeout(() => {
        // For demo purposes, we'll generate simulated metadata based on file type
        const metadata = generateSimulatedMetadata(file);
        
        displayMetadata(metadata);
    }, 1500);
}

function generateSimulatedMetadata(file) {
    // Generate realistic metadata based on file type
    const fileType = file.type.toLowerCase();
    
    if (fileType.includes('image')) {
        return {
            author: 'John Doe',
            creationDate: new Date(file.lastModified).toISOString(),
            software: 'Adobe Photoshop 24.0',
            camera: 'Canon EOS 5D Mark IV',
            location: '40.7128° N, 74.0060° W (New York, NY)',
            dimensions: '6000 x 4000 pixels',
            copyright: '© 2023 John Doe. All rights reserved.',
            deviceModel: 'Canon EOS 5D Mark IV',
            exposureTime: '1/125 sec',
            fNumber: 'f/8.0',
            focalLength: '50mm',
            iso: 'ISO 100',
            gpsLatitude: '40.7128',
            gpsLongitude: '74.0060',
            orientation: 'Landscape',
            colorSpace: 'sRGB',
            compression: 'JPEG (High Quality)',
            title: 'Beautiful Landscape',
            description: 'A beautiful landscape photo taken during golden hour',
            keywords: 'landscape, nature, photography, travel',
            creatorTool: 'Adobe Photoshop Lightroom',
            modifyDate: new Date(file.lastModified).toISOString(),
            rating: '4 stars'
        };
    } else if (fileType.includes('pdf')) {
        return {
            author: 'Jane Smith',
            creationDate: new Date(file.lastModified).toISOString(),
            software: 'Adobe Acrobat Pro DC',
            camera: 'N/A',
            location: 'Document created in San Francisco, CA',
            dimensions: '8.5 x 11 in',
            copyright: '© 2023 Jane Smith. All rights reserved.',
            title: 'Project Report',
            subject: 'Quarterly Project Report',
            keywords: 'report, project, analysis, business',
            creatorTool: 'Microsoft Word',
            producer: 'Adobe PDF Library 15.0',
            pdfVersion: '1.7',
            pageCount: '12',
            security: 'None',
            language: 'en-US',
            modifyDate: new Date(file.lastModified).toISOString(),
            documentID: 'xmp.did:12345678-1234-1234-1234-123456789012',
            originalDocumentID: 'xmp.did:87654321-4321-4321-4321-210987654321'
        };
    } else {
        return {
            author: 'Unknown',
            creationDate: new Date(file.lastModified).toISOString(),
            software: 'Simulated Software',
            camera: 'N/A',
            location: 'Location data not available',
            dimensions: 'N/A',
            copyright: 'No copyright information',
            title: 'Untitled Document',
            subject: 'No subject',
            keywords: 'N/A',
            creatorTool: 'Unknown Application',
            modifyDate: new Date(file.lastModified).toISOString(),
            description: 'No description available',
            format: file.type || 'Unknown',
            creator: 'Unknown',
            producer: 'Unknown',
            language: 'Unknown',
            rating: 'N/A',
            tags: 'N/A'
        };
    }
}

function displayMetadata(metadata) {
    const resultsDiv = document.getElementById('metadata-results');
    
    // Create detailed metadata display based on available fields
    let metadataHTML = '<h4>Extracted Metadata:</h4><div class="metadata-categories">';
    
    // Basic Information
    metadataHTML += '<div class="metadata-section"><h5>Basic Information</h5><div class="metadata-grid">';
    if (metadata.title) metadataHTML += `<p><strong>Title:</strong> ${metadata.title}</p>`;
    if (metadata.subject) metadataHTML += `<p><strong>Subject:</strong> ${metadata.subject}</p>`;
    if (metadata.author) metadataHTML += `<p><strong>Author:</strong> ${metadata.author}</p>`;
    if (metadata.creator) metadataHTML += `<p><strong>Creator:</strong> ${metadata.creator}</p>`;
    if (metadata.creationDate) metadataHTML += `<p><strong>Creation Date:</strong> ${new Date(metadata.creationDate).toLocaleString()}</p>`;
    if (metadata.modifyDate) metadataHTML += `<p><strong>Modified:</strong> ${new Date(metadata.modifyDate).toLocaleString()}</p>`;
    if (metadata.software) metadataHTML += `<p><strong>Software:</strong> ${metadata.software}</p>`;
    if (metadata.creatorTool) metadataHTML += `<p><strong>Created With:</strong> ${metadata.creatorTool}</p>`;
    if (metadata.producer) metadataHTML += `<p><strong>Producer:</strong> ${metadata.producer}</p>`;
    metadataHTML += '</div></div>';
    
    // Camera/Device Information
    if (metadata.camera || metadata.deviceModel) {
        metadataHTML += '<div class="metadata-section"><h5>Device Information</h5><div class="metadata-grid">';
        if (metadata.camera) metadataHTML += `<p><strong>Camera:</strong> ${metadata.camera}</p>`;
        if (metadata.deviceModel) metadataHTML += `<p><strong>Device Model:</strong> ${metadata.deviceModel}</p>`;
        if (metadata.exposureTime) metadataHTML += `<p><strong>Exposure Time:</strong> ${metadata.exposureTime}</p>`;
        if (metadata.fNumber) metadataHTML += `<p><strong>Aperture:</strong> ${metadata.fNumber}</p>`;
        if (metadata.focalLength) metadataHTML += `<p><strong>Focal Length:</strong> ${metadata.focalLength}</p>`;
        if (metadata.iso) metadataHTML += `<p><strong>ISO:</strong> ${metadata.iso}</p>`;
        if (metadata.colorSpace) metadataHTML += `<p><strong>Color Space:</strong> ${metadata.colorSpace}</p>`;
        if (metadata.compression) metadataHTML += `<p><strong>Compression:</strong> ${metadata.compression}</p>`;
        metadataHTML += '</div></div>';
    }
    
    // Location Information
    if (metadata.location || metadata.gpsLatitude || metadata.gpsLongitude) {
        metadataHTML += '<div class="metadata-section"><h5>Location Information</h5><div class="metadata-grid">';
        if (metadata.location) metadataHTML += `<p><strong>Location:</strong> ${metadata.location}</p>`;
        if (metadata.gpsLatitude && metadata.gpsLongitude) metadataHTML += `<p><strong>GPS Coordinates:</strong> ${metadata.gpsLatitude}° N, ${metadata.gpsLongitude}° W</p>`;
        metadataHTML += '</div></div>';
    }
    
    // Document Information
    if (metadata.dimensions || metadata.pageCount || metadata.pdfVersion) {
        metadataHTML += '<div class="metadata-section"><h5>Document Information</h5><div class="metadata-grid">';
        if (metadata.dimensions) metadataHTML += `<p><strong>Dimensions:</strong> ${metadata.dimensions}</p>`;
        if (metadata.pageCount) metadataHTML += `<p><strong>Page Count:</strong> ${metadata.pageCount}</p>`;
        if (metadata.pdfVersion) metadataHTML += `<p><strong>PDF Version:</strong> ${metadata.pdfVersion}</p>`;
        if (metadata.security) metadataHTML += `<p><strong>Security:</strong> ${metadata.security}</p>`;
        if (metadata.language) metadataHTML += `<p><strong>Language:</strong> ${metadata.language}</p>`;
        metadataHTML += '</div></div>';
    }
    
    // Additional Information
    metadataHTML += '<div class="metadata-section"><h5>Additional Information</h5><div class="metadata-grid">';
    if (metadata.copyright) metadataHTML += `<p><strong>Copyright:</strong> ${metadata.copyright}</p>`;
    if (metadata.keywords) metadataHTML += `<p><strong>Keywords:</strong> ${metadata.keywords}</p>`;
    if (metadata.description) metadataHTML += `<p><strong>Description:</strong> ${metadata.description}</p>`;
    if (metadata.orientation) metadataHTML += `<p><strong>Orientation:</strong> ${metadata.orientation}</p>`;
    if (metadata.rating) metadataHTML += `<p><strong>Rating:</strong> ${metadata.rating}</p>`;
    if (metadata.format) metadataHTML += `<p><strong>Format:</strong> ${metadata.format}</p>`;
    if (metadata.documentID) metadataHTML += `<p><strong>Document ID:</strong> ${metadata.documentID}</p>`;
    if (metadata.originalDocumentID) metadataHTML += `<p><strong>Original Document ID:</strong> ${metadata.originalDocumentID}</p>`;
    metadataHTML += '</div></div>';
    
    metadataHTML += '</div><div class="metadata-warning">';
    metadataHTML += '<h5>⚠️ Privacy Warning:</h5>';
    metadataHTML += '<p>This file may contain sensitive information that could reveal personal details. Consider using metadata removal tools before sharing.</p>';
    metadataHTML += '<p><strong>Privacy Tip:</strong> Use tools like ExifTool, ImageOptim, or built-in operating system tools to remove metadata before sharing files.</p>';
    metadataHTML += '</div>';
    
    resultsDiv.innerHTML = metadataHTML;
}

function setupLinkAnalyzer() {
    const analyzeBtn = document.getElementById('analyze-link-btn');
    const urlInput = document.getElementById('url-input');
    
    if (analyzeBtn && urlInput) {
        analyzeBtn.addEventListener('click', analyzeLink);
        
        // Allow Enter key to trigger analysis
        urlInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                analyzeLink();
            }
        });
    }
}

function analyzeLink() {
    const urlInput = document.getElementById('url-input');
    const resultsDiv = document.getElementById('link-results');
    const url = urlInput.value.trim();
    
    if (!url) {
        showNotification('Please enter a URL to analyze', 'error');
        return;
    }
    
    // Validate URL format
    try {
        new URL(url);
    } catch (e) {
        showNotification('Please enter a valid URL', 'error');
        return;
    }
    
    // Show loading state
    resultsDiv.innerHTML = '<p>Analyzing link security...</p>';
    
    // Simulate analysis delay
    setTimeout(() => {
        // For demo purposes, generate simulated analysis
        const analysis = simulateLinkAnalysis(url);
        displayLinkAnalysis(analysis);
    }, 1500);
}

function simulateLinkAnalysis(url) {
    // Simulate various security checks
    const isPhishing = Math.random() > 0.7; // 30% chance of being flagged
    const hasSuspiciousDomain = url.includes('secure') || url.includes('login') || url.includes('verify') || url.includes('account') || url.includes('update') || url.includes('confirm');
    const hasHttps = url.startsWith('https://');
    
    // More comprehensive phishing keyword detection
    const suspiciousKeywords = [
        'urgent', 'verify', 'suspicious', 'locked', 'security', 'update', 
        'confirm', 'account', 'suspend', 'reactivate', 'free', 'winner',
        'congratulations', 'act now', 'limited time', 'click here', 'act immediately',
        'bank', 'paypal', 'amazon', 'apple', 'microsoft', 'google', 'facebook',
        'password', 'ssn', 'credit', 'card', 'pin', 'social security', 'tax', 'refund'
    ];
    
    const hasSuspiciousKeywords = suspiciousKeywords.some(keyword => 
        url.toLowerCase().includes(keyword.toLowerCase())
    );
    
    // Domain similarity check (simulating similarity to known brands)
    const knownBrands = ['paypal', 'amazon', 'apple', 'microsoft', 'google', 'facebook', 'twitter', 'instagram', 'netflix', 'bank', 'chase', 'wellsfargo'];
    const brandSimilarity = knownBrands.some(brand => 
        url.toLowerCase().includes(brand) || 
        levenshteinDistance(url.toLowerCase(), brand) < 3
    );
    
    // Check for IP address in URL (often used in phishing)
    const isIpAddress = /\b(?:[0-9]{1,3}\.){3}[0-9]{1,3}\b/.test(url);
    
    // Check for unusual characters in domain
    const hasUnusualChars = /[^a-zA-Z0-9.-]/.test(new URL(url).hostname.replace(/www\./, ''));
    
    // Check for URL shorteners
    const isShortened = /(?:bit\.ly|tinyurl\.com|t\.co|ow\.ly|is\.gd|buff\.ly|re\.direct|goo\.gl)/i.test(url);
    
    // Calculate reputation score based on various factors
    let reputationScore = 100;
    if (isPhishing) reputationScore -= 40;
    if (hasSuspiciousDomain) reputationScore -= 20;
    if (hasSuspiciousKeywords) reputationScore -= 15;
    if (!hasHttps) reputationScore -= 10;
    if (brandSimilarity) reputationScore -= 25;
    if (isIpAddress) reputationScore -= 30;
    if (hasUnusualChars) reputationScore -= 15;
    if (isShortened) reputationScore -= 20;
    
    // Ensure score is between 0 and 100
    reputationScore = Math.max(0, Math.min(100, reputationScore));
    
    // Compile issues
    const issues = [];
    if (isPhishing) issues.push('Potential phishing attempt');
    if (hasSuspiciousDomain) issues.push('Suspicious domain name');
    if (hasSuspiciousKeywords) issues.push('Suspicious keywords detected');
    if (!hasHttps) issues.push('Not using HTTPS encryption');
    if (brandSimilarity) issues.push('Domain impersonates popular brand');
    if (isIpAddress) issues.push('Uses IP address instead of domain');
    if (hasUnusualChars) issues.push('Domain contains unusual characters');
    if (isShortened) issues.push('URL is shortened (hard to verify)');
    
    // Determine safety level
    let safetyLevel = 'safe';
    if (reputationScore >= 80) safetyLevel = 'safe';
    else if (reputationScore >= 60) safetyLevel = 'moderate';
    else if (reputationScore >= 40) safetyLevel = 'risky';
    else safetyLevel = 'dangerous';
    
    return {
        url: url,
        isSafe: reputationScore >= 60,
        hasHttps: hasHttps,
        hasSuspiciousDomain: hasSuspiciousDomain,
        hasSuspiciousKeywords: hasSuspiciousKeywords,
        reputationScore: reputationScore,
        safetyLevel: safetyLevel,
        issues: issues,
        details: {
            brandSimilarity: brandSimilarity,
            isIpAddress: isIpAddress,
            hasUnusualChars: hasUnusualChars,
            isShortened: isShortened
        }
    };
}

// Helper function to calculate string similarity (Levenshtein distance)
function levenshteinDistance(str1, str2) {
    const matrix = Array(str2.length + 1).fill().map(() => Array(str1.length + 1).fill(0));

    for (let i = 0; i <= str1.length; i++) {
        matrix[0][i] = i;
    }

    for (let j = 0; j <= str2.length; j++) {
        matrix[j][0] = j;
    }

    for (let j = 1; j <= str2.length; j++) {
        for (let i = 1; i <= str1.length; i++) {
            const indicator = str1[i - 1] === str2[j - 1] ? 0 : 1;
            matrix[j][i] = Math.min(
                matrix[j][i - 1] + 1, // deletion
                matrix[j - 1][i] + 1, // insertion
                matrix[j - 1][i - 1] + indicator // substitution
            );
        }
    }

    return matrix[str2.length][str1.length];
}

function displayLinkAnalysis(analysis) {
    const resultsDiv = document.getElementById('link-results');
    
    // Determine safety class and icon based on reputation score
    let safetyClass = 'safe';
    let safetyText = 'Safe to visit';
    let safetyIcon = '✅';
    let safetyColor = '#00ff9d';
    
    if (analysis.safetyLevel === 'dangerous') {
        safetyClass = 'dangerous';
        safetyText = 'Dangerous - Do not visit';
        safetyIcon = '❌';
        safetyColor = '#ff4757';
    } else if (analysis.safetyLevel === 'risky') {
        safetyClass = 'risky';
        safetyText = 'Risky - Exercise caution';
        safetyIcon = '⚠️';
        safetyColor = '#ff9900';
    } else if (analysis.safetyLevel === 'moderate') {
        safetyClass = 'moderate';
        safetyText = 'Moderate risk';
        safetyIcon = '⚠️';
        safetyColor = '#ffcc00';
    }
    
    // Create a visual security meter
    const securityMeter = createSecurityMeter(analysis.reputationScore);
    
    resultsDiv.innerHTML = `
        <div class="link-analysis-result ${safetyClass}">
            <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 15px;">
                <span style="font-size: 1.5rem;">${safetyIcon}</span>
                <h4 style="margin: 0; color: ${safetyColor};">${safetyText}</h4>
            </div>
            
            <div class="analysis-overview">
                <div class="url-display">
                    <p><strong>URL:</strong> <a href="${analysis.url}" target="_blank" rel="noopener noreferrer">${analysis.url}</a></p>
                </div>
                
                <div class="reputation-score">
                    <p><strong>Reputation Score:</strong> ${analysis.reputationScore}/100</p>
                    ${securityMeter}
                </div>
                
                <div class="security-indicators">
                    <p><strong>HTTPS:</strong> ${analysis.hasHttps ? '<span style="color: #00ff9d;">Yes</span>' : '<span style="color: #ff4757;">No</span>'}</p>
                    <p><strong>Safe Domain:</strong> ${!analysis.hasSuspiciousDomain ? '<span style="color: #00ff9d;">Yes</span>' : '<span style="color: #ff4757;">No</span>'}</p>
                    <p><strong>Brand Impersonation:</strong> ${!analysis.details.brandSimilarity ? '<span style="color: #00ff9d;">No</span>' : '<span style="color: #ff4757;">Yes</span>'}</p>
                </div>
            </div>
            
            ${analysis.issues.length > 0 ? `
            <div class="issues-section">
                <h5>Identified Issues:</h5>
                <div class="issues-grid">
                    ${analysis.issues.map(issue => `<div class="issue-item"><span class="issue-icon">❌</span> ${issue}</div>`).join('')}
                </div>
            </div>
            ` : ''}
            
            <div class="safety-recommendations">
                <h5>Security Recommendations:</h5>
                <ul>
                    <li>Always verify the website before entering credentials</li>
                    <li>Look for HTTPS in the address bar</li>
                    <li>Check for spelling errors in the domain name</li>
                    <li>Be wary of urgent or threatening language</li>
                    <li>Hover over links to see the actual destination</li>
                    <li>Use browser security extensions</li>
                </ul>
            </div>
        </div>
    `;
}

function createSecurityMeter(score) {
    // Create a visual representation of the security score
    const color = score >= 80 ? '#00ff9d' : score >= 60 ? '#ffcc00' : score >= 40 ? '#ff9900' : '#ff4757';
    
    return `
        <div class="security-meter">
            <div class="meter-bar" style="background: rgba(255,255,255,0.1); height: 20px; border-radius: 10px; overflow: hidden; margin: 10px 0;">
                <div class="meter-fill" style="background: ${color}; height: 100%; width: ${score}%; transition: width 0.5s ease; display: flex; align-items: center; justify-content: flex-end; padding-right: 10px; color: white; font-size: 0.8rem; font-weight: bold;">${score}%</div>
            </div>
            <div class="meter-labels">
                <span>Dangerous</span>
                <span>Risky</span>
                <span>Moderate</span>
                <span>Safe</span>
            </div>
        </div>
    `;
}

function setupAdminPanel() {
    const loginBtn = document.getElementById('admin-login-btn');
    const logoutBtn = document.getElementById('logout-btn');
    
    if (loginBtn) {
        loginBtn.addEventListener('click', adminLogin);
    }
    
    if (logoutBtn) {
        logoutBtn.addEventListener('click', adminLogout);
    }
    
    // Allow Enter key to submit login
    const passwordInput = document.getElementById('admin-password');
    if (passwordInput) {
        passwordInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                adminLogin();
            }
        });
    }
}

function adminLogin() {
    const username = document.getElementById('admin-username').value;
    const password = document.getElementById('admin-password').value;
    
    // For demo purposes, use simple credentials
    if (username === 'ADMIN' && password === 'Admin123') {
        // Hide login form and show admin panel
        document.getElementById('admin-login').style.display = 'none';
        document.getElementById('admin-panel').style.display = 'block';
        
        // Update dashboard with dynamic data
        updateDashboardData();
        
        showNotification('Admin login successful', 'success');
    } else if (username && password) {
        showNotification('Invalid credentials. Use ADMIN/Admin123 for demo.', 'error');
    } else {
        showNotification('Please enter both username and password', 'error');
    }
}

function updateDashboardData() {
    // Update statistics with dynamic data
    document.getElementById('total-users').textContent = formatNumber(getActiveUsers());
    document.getElementById('completion-rate').textContent = getCompletionRate() + '%';
    document.getElementById('avg-awareness').textContent = formatNumber(getAvgAwarenessScore());
    
    // Update the heatmap
    updateHeatmap();
    
    // Update recent activity
    updateRecentActivity();
    
    // Update security metrics
    updateSecurityMetrics();
    
    // Update user activity tracking
    updateUserActivityTracking();
}

function getActiveUsers() {
    // In a real app, this would come from a database
    // For demo purposes, we'll generate a random number
    return Math.floor(Math.random() * 5000) + 1000;
}

function getCompletionRate() {
    // In a real app, this would come from a database
    // For demo purposes, we'll generate a random percentage
    return Math.floor(Math.random() * 40) + 50; // Between 50-90%
}

function getAvgAwarenessScore() {
    // In a real app, this would come from a database
    // For demo purposes, we'll generate a random score
    return Math.floor(Math.random() * 30) + 60; // Between 60-90
}

function updateUserActivityTracking() {
    // This function tracks real user interactions
    // For demo purposes, we'll simulate tracking
    
    // Add event listeners to track user interactions
    addInteractionTracking();
    
    // Update the user activity counter
    updateActivityCounter();
}

function addInteractionTracking() {
    // Track clicks on user dashboard elements
    const userElements = document.querySelectorAll('#user-dashboard, #ip-tracker, #fingerprinting, #permissions, #media, #links');
    
    userElements.forEach(element => {
        if (element) {
            element.addEventListener('click', function() {
                // Record user interaction
                recordUserInteraction('element_click', this.id);
            });
        }
    });
    
    // Track module completions
    const moduleButtons = document.querySelectorAll('.secondary-btn');
    moduleButtons.forEach(button => {
        button.addEventListener('click', function() {
            if (this.textContent.includes('Get') || this.textContent.includes('Analyze')) {
                recordUserInteraction('module_interaction', this.textContent);
            }
        });
    });
}

function recordUserInteraction(action, element) {
    // In a real app, this would send data to a backend
    // For demo purposes, we'll store in localStorage
    
    const interaction = {
        action: action,
        element: element,
        timestamp: new Date().toISOString(),
        userId: generateUserId()
    };
    
    // Get existing interactions or create new array
    let interactions = JSON.parse(localStorage.getItem('userInteractions')) || [];
    interactions.push(interaction);
    
    // Store interactions (limit to last 100 to prevent storage overflow)
    if (interactions.length > 100) {
        interactions = interactions.slice(-100);
    }
    
    localStorage.setItem('userInteractions', JSON.stringify(interactions));
    
    // Update admin dashboard if currently viewing
    if (document.getElementById('admin-panel').style.display !== 'none') {
        updateRecentActivity();
    }
}

function generateUserId() {
    // Generate a random user ID for demo purposes
    return 'user_' + Math.random().toString(36).substr(2, 9);
}

function updateActivityCounter() {
    // Update the activity counter on the admin panel
    const interactions = JSON.parse(localStorage.getItem('userInteractions')) || [];
    const today = new Date().toISOString().split('T')[0];
    
    // Count today's interactions
    const todaysInteractions = interactions.filter(interaction => {
        const interactionDate = interaction.timestamp.split('T')[0];
        return interactionDate === today;
    });
    
    // Update the daily report counter
    const dailyReportElement = document.getElementById('daily-report-count');
    if (dailyReportElement) {
        dailyReportElement.textContent = todaysInteractions.length;
    }
}

function generateDailyReport() {
    // Generate a daily report of user activities
    const interactions = JSON.parse(localStorage.getItem('userInteractions')) || [];
    const today = new Date().toISOString().split('T')[0];
    
    // Filter for today's interactions
    const todaysInteractions = interactions.filter(interaction => {
        const interactionDate = interaction.timestamp.split('T')[0];
        return interactionDate === today;
    });
    
    // Group interactions by type
    const interactionCounts = {};
    todaysInteractions.forEach(interaction => {
        if (interactionCounts[interaction.action]) {
            interactionCounts[interaction.action]++;
        } else {
            interactionCounts[interaction.action] = 1;
        }
    });
    
    // Generate report summary
    let reportSummary = `Daily Report for ${today}\n\n`;
    reportSummary += `Total Interactions: ${todaysInteractions.length}\n`;
    reportSummary += `Unique Users: ${[...new Set(todaysInteractions.map(i => i.userId))].length}\n\n`;
    reportSummary += 'Interaction Types:\n';
    
    for (const [action, count] of Object.entries(interactionCounts)) {
        reportSummary += `- ${action}: ${count}\n`;
    }
    
    // Show report in a modal or notification
    showNotification(`Daily Report Generated (${todaysInteractions.length} interactions)`, 'success');
    
    // Also update the recent activity to show the report generation
    updateRecentActivity();
}

function exportUserData() {
    // Export user interaction data for analysis
    const interactions = JSON.parse(localStorage.getItem('userInteractions')) || [];
    
    if (interactions.length === 0) {
        showNotification('No data to export', 'info');
        return;
    }
    
    // Convert to CSV format
    const csvContent = convertToCSV(interactions);
    
    // Create download link
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    
    if (link.download !== undefined) {
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', `cyberspark_user_data_${new Date().toISOString().slice(0, 10)}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        showNotification('User data exported successfully', 'success');
    } else {
        showNotification('Export not supported in this browser', 'error');
    }
}

function convertToCSV(interactions) {
    // Convert array of interaction objects to CSV format
    if (interactions.length === 0) return '';
    
    const headers = Object.keys(interactions[0]);
    const csvRows = [];
    
    // Add headers
    csvRows.push(headers.join(','));
    
    // Add rows
    for (const interaction of interactions) {
        const values = headers.map(header => {
            const value = interaction[header];
            // Escape commas and quotes in values
            return typeof value === 'string' ? `"${value.replace(/"/g, '""')}"` : value;
        });
        csvRows.push(values.join(','));
    }
    
    return csvRows.join('\n');
}

function generateRandomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function updateHeatmap() {
    // Create a simulated heatmap visualization
    const heatmapGrid = document.getElementById('admin-heatmap');
    if (!heatmapGrid) return;
    
    // Clear existing cells
    heatmapGrid.innerHTML = '';
    
    // Create new heatmap cells (5x5 grid)
    for (let i = 0; i < 25; i++) {
        const cell = document.createElement('div');
        cell.className = 'heatmap-cell';
        
        // Random intensity for demo
        const intensity = Math.random();
        if (intensity < 0.2) {
            cell.style.background = 'rgba(20, 20, 40, 0.7)';
        } else if (intensity < 0.4) {
            cell.style.background = 'rgba(138, 43, 226, 0.3)';
        } else if (intensity < 0.7) {
            cell.style.background = 'rgba(138, 43, 226, 0.6)';
        } else {
            cell.style.background = 'rgba(138, 43, 226, 0.9)';
        }
        
        heatmapGrid.appendChild(cell);
    }
}

function updateRecentActivity() {
    // Create a simulated recent activity section
    const dashboardContent = document.querySelector('.dashboard-content');
    if (!dashboardContent) return;
    
    // Add recent activity section if it doesn't exist
    let activitySection = document.querySelector('.recent-activity');
    if (!activitySection) {
        activitySection = document.createElement('div');
        activitySection.className = 'recent-activity';
        activitySection.innerHTML = `
            <h4>Recent Activity</h4>
            <div class="activity-list"></div>
        `;
        dashboardContent.appendChild(activitySection);
    }
    
    const activityList = activitySection.querySelector('.activity-list');
    
    // Generate recent activity
    const activities = [
        { user: 'student123', action: 'completed IP Tracker module', time: '2 min ago' },
        { user: 'researcher456', action: 'analyzed browser fingerprint', time: '5 min ago' },
        { user: 'professor789', action: 'uploaded document for metadata analysis', time: '8 min ago' },
        { user: 'student101', action: 'checked link safety', time: '12 min ago' },
        { user: 'admin', action: 'reviewed security reports', time: '15 min ago' }
    ];
    
    activityList.innerHTML = '';
    activities.forEach(activity => {
        const activityItem = document.createElement('div');
        activityItem.className = 'activity-item';
        activityItem.innerHTML = `
            <div class="activity-user">${activity.user}</div>
            <div class="activity-action">${activity.action}</div>
            <div class="activity-time">${activity.time}</div>
        `;
        activityList.appendChild(activityItem);
    });
}

function updateSecurityMetrics() {
    // Create a simulated security metrics section
    const dashboardContent = document.querySelector('.dashboard-content');
    if (!dashboardContent) return;
    
    // Add security metrics section if it doesn't exist
    let metricsSection = document.querySelector('.security-metrics');
    if (!metricsSection) {
        metricsSection = document.createElement('div');
        metricsSection.className = 'security-metrics';
        metricsSection.innerHTML = `
            <h4>Security Metrics</h4>
            <div class="metrics-grid">
                <div class="metric-card">
                    <h5>Phishing Attempts Blocked</h5>
                    <p class="metric-value">${generateRandomNumber(50, 500)}</p>
                </div>
                <div class="metric-card">
                    <h5>Malicious Links Detected</h5>
                    <p class="metric-value">${generateRandomNumber(30, 300)}</p>
                </div>
                <div class="metric-card">
                    <h5>Privacy Violations Prevented</h5>
                    <p class="metric-value">${generateRandomNumber(20, 200)}</p>
                </div>
            </div>
        `;
        dashboardContent.appendChild(metricsSection);
    }
    
    // Update metric values
    const metricValues = metricsSection.querySelectorAll('.metric-value');
    metricValues[0].textContent = generateRandomNumber(50, 500);
    metricValues[1].textContent = generateRandomNumber(30, 300);
    metricValues[2].textContent = generateRandomNumber(20, 200);
}

function adminLogout() {
    // Hide admin panel and show login
    document.getElementById('admin-panel').style.display = 'none';
    document.getElementById('admin-login').style.display = 'block';
    
    // Clear inputs
    document.getElementById('admin-username').value = '';
    document.getElementById('admin-password').value = '';
    
    showNotification('Logged out successfully', 'info');
}

function initializeDemoData() {
    // Set demo statistics for the admin panel
    document.getElementById('total-users').textContent = formatNumber(2450);
    document.getElementById('completion-rate').textContent = '68%';
    document.getElementById('avg-awareness').textContent = formatNumber(72);
    
    // Update user dashboard with some progress
    updateProgress(15);
    updateAwarenessScore(25);
}

function formatNumber(num) {
    // Format large numbers with commas
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Add styling
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '15px 20px',
        borderRadius: '8px',
        color: 'white',
        zIndex: '10000',
        maxWidth: '400px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
        fontFamily: "'Exo 2', sans-serif",
        fontSize: '14px',
        transform: 'translateX(100%)',
        transition: 'transform 0.3s ease'
    });
    
    // Set background based on type
    switch(type) {
        case 'error':
            notification.style.background = 'linear-gradient(45deg, #ff4757, #ff6b6b)';
            break;
        case 'warning':
            notification.style.background = 'linear-gradient(45deg, #ffcc00, #ff9900)';
            notification.style.color = '#333';
            break;
        case 'success':
            notification.style.background = 'linear-gradient(45deg, #00ff9d, #00cc7a)';
            break;
        default:
            notification.style.background = 'linear-gradient(45deg, #00eeff, #8a2be2)';
    }
    
    // Add to document
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 10);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 5000);
}

// Add shake animation to CSS via JavaScript
function addShakeAnimation() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
            20%, 40%, 60%, 80% { transform: translateX(5px); }
        }
    `;
    document.head.appendChild(style);
}

addShakeAnimation();