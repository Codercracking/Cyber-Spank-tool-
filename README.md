# CyberSpark - Cybersecurity Awareness & Digital Forensics Tool

## Overview
CyberSpark is a legal, ethical, consent-based cybersecurity awareness and digital forensics web tool designed for education and research purposes. The tool provides various modules to help users understand cybersecurity threats and privacy concerns in an interactive way.

## Features
- **IP & Network Awareness**: Shows user's own IP, ISP, and approximate location after explicit consent
- **Device & Browser Fingerprinting**: Displays browser type, OS, screen size and explains what websites can see
- **Permission Abuse Simulator**: Demonstrates how malicious apps trick users with fake permission screens
- **Media Awareness Lab**: PDF/Image/Video upload with metadata risk visualization
- **Link Safety Analyzer**: URL reputation checker with phishing technique explanations
- **Admin Panel**: Educational dashboard with simulated analytics

## Design
- Ultra-modern cyberpunk/glassmorphism design
- Animated background (particles, data streams)
- Smooth transitions using CSS animations
- Lottie animations for icons
- Dark mode default
- Mobile-first responsive design

## Tech Stack
- Frontend: HTML, CSS, JavaScript
- Animations: CSS animations, Intersection Observer API
- UI: Custom CSS with glassmorphism effects
- Backend: None (client-side only for privacy)

## How to Run
1. Open `index.html` in a web browser, or
2. Serve the files using a local web server:
   ```bash
   python -m http.server 8000
   ```
3. Navigate to `http://localhost:8000` in your browser

## Security & Privacy
- No data is collected without explicit user consent
- All processing happens locally in the browser
- No background tracking or auto-permissions
- Designed strictly for educational and research purposes

## Modules

### IP & Network Awareness
- Shows your IP address, ISP, and approximate location after consent
- Animated explanation of how IP tracking works
- Visual flow of request → server → response

### Device & Browser Fingerprinting
- Displays browser fingerprint information
- Explains what websites can and cannot see
- Uses animated diagrams (no hidden tracking)

### Permission Abuse Simulator
- Fake app permission screen
- Shows how malicious apps trick users
- Highlights dangers with animations

### Media Awareness Lab
- PDF/Image/Video upload capability
- Metadata risk visualization
- EXIF data demonstration (safe demo)

### Link Safety Analyzer
- URL reputation checking
- Phishing technique explanations
- Security recommendations

### Admin Panel
- Role-based login (demo credentials: admin/password)
- Analytics dashboard (demo data)
- User activity heatmaps (simulated)

## Compliance
- Privacy notice displayed on landing page
- Explicit consent required before any data display
- No background tracking implemented
- No auto-permissions granted

## Target Audience
- Cybersecurity students
- College demonstrations
- Research papers
- General public education on digital privacy

## License
This tool is designed for educational and research purposes only. All code is provided as-is for learning purposes.

## Copyright
© Shiven Rojasara Cyber Security Student