// Mock data for pledges (simulates backend)
let pledges = JSON.parse(localStorage.getItem('pledges')) || [];

// Update KPIs dynamically
function updateKPIs() {
    document.getElementById('achieved').textContent = `Achieved: ${pledges.length}`;
    document.getElementById('students').textContent = `Students: ${pledges.filter(p => p.profile === 'Student').length}`;
    document.getElementById('professionals').textContent = `Professionals: ${pledges.filter(p => p.profile === 'Working Professional').length}`;
}

// Form submission handler
document.getElementById('pledge-form').addEventListener('submit', function(e) {
    e.preventDefault(); // Prevent default form submission

    // Collect form data
    const formData = new FormData(e.target);
    const commitments = Array.from(e.target.querySelectorAll('input[type="checkbox"]:checked')).length; // Count checked commitments
    const pledge = {
        id: Date.now(),
        name: formData.get('name'),
        email: formData.get('email'), // Stored but not displayed
        mobile: formData.get('mobile'), // Stored but not displayed
        state: formData.get('state'),
        profile: formData.get('profile'),
        commitments: commitments,
        date: new Date().toLocaleDateString()
    };

    // Add to pledges array and save to localStorage (simulates backend)
    pledges.push(pledge);
    localStorage.setItem('pledges', JSON.stringify(pledges));

    // Generate and show certificate
    generateCertificate(pledge);

    // Update Pledge Wall and KPIs
    updatePledgeWall();
    updateKPIs();

    // Hide form after submission (optional, for focus on certificate)
    document.getElementById('pledge-form').style.display = 'none';
});

// Generate Certificate Declaration
function generateCertificate(pledge) {
    const cert = document.getElementById('certificate');
    const stars = '⭐'.repeat(pledge.commitments); // Stars based on commitments (1-9)
    cert.innerHTML = `
        <h2>Climate Action Pledge Certificate</h2>
        <p><strong>This is to certify that</strong></p>
        <h3>${pledge.name}</h3>
        <p>has pledged to take action for the planet as a <strong>${pledge.profile}</strong>.</p>
        <p>“Cool Enough to Care!”</p>
        <p>Commitment Rating: ${stars} (${pledge.commitments} commitments selected)</p>
        <p>Issued on ${pledge.date}</p>
        <button onclick="shareCert('${pledge.name}', ${pledge.commitments})">Share Certificate</button>
        <button onclick="closeCert()">Close</button>
    `;
    cert.style.display = 'block'; // Show modal
}

// Close Certificate Modal
function closeCert() {
    document.getElementById('certificate').style.display = 'none';
    document.getElementById('pledge-form').style.display = 'block'; // Show form again if needed
}

// Share Certificate (Bonus Feature)
function shareCert(name, commitments) {
    const text = `I, ${name}, have pledged ${commitments} commitments for climate action! “Cool Enough to Care!” Check it out: [Your Site Link]`;
    if (navigator.share) {
        navigator.share({ title: 'My Climate Pledge Certificate', text: text });
    } else {
        alert('Share this: ' + text); // Fallback for unsupported browsers
    }
}

// Update Pledge Wall
function updatePledgeWall() {
    const tbody = document.querySelector('#pledge-wall tbody');
    tbody.innerHTML = pledges.map(p => `
        <tr>
            <td>${p.id}</td>
            <td>${p.name}</td>
            <td>${p.date}</td>
            <td>${p.state}</td>
            <td>${p.profile}</td>
            <td>${'❤️'.repeat(p.commitments)}</td>
        </tr>
    `).join('');
}

// Smooth scroll to form
function scrollToForm() {
    document.getElementById('form-section').scrollIntoView({ behavior: 'smooth' });
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    updateKPIs();
    updatePledgeWall();
});