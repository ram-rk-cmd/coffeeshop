document.addEventListener('DOMContentLoaded', function() {
    const branchesData = [
        {
            title: 'Koramangala Roastery',
            imageSrc: 'shop1.jpeg',
            openingDate: 'Opened: March 15, 2021',
            details: 'Address: 123 Coffee Lane, Koramangala, Bengaluru. <br> Ownership: Company Owned',
            locationLink: 'https://maps.google.com',
            isOpen: true
        },
        {
            title: 'Whitefield Hub',
            imageSrc: 'shop2.jpeg',
            openingDate: 'Opened: August 01, 2021',
            details: 'Address: 555 Tech Park Ave, Whitefield, Bengaluru. <br> Ownership: Company Owned',
            locationLink: 'https://maps.google.com',
            isOpen: true
        },
        {
            title: 'Indiranagar Cafe',
            imageSrc: 'shop3.jpeg',
            openingDate: 'Opened: June 01, 2022',
            details: 'Address: 456 Brew Street, Indiranagar, Bengaluru. <br> Ownership: Franchise',
            locationLink: 'https://maps.google.com',
            isOpen: false
        },
        {
            title: 'Jayanagar Express',
            imageSrc: 'shop4.jpg',
            openingDate: 'Opened: January 20, 2023',
            details: 'Address: 789 Aroma Road, Jayanagar, Bengaluru. <br> Ownership: Company Owned',
            locationLink: 'https://maps.google.com',
            isOpen: true
        },
        {
            title: 'HSR Layout Corner',
            imageSrc: 'shop5.webp',
            openingDate: 'Opened: September 10, 2023',
            details: 'Address: 101 Startup Blvd, HSR Layout, Bengaluru. <br> Ownership: Franchise',
            locationLink: 'https://maps.google.com',
            isOpen: true
        }
    ];

    const branchesContainer = document.getElementById('branches-container');
    
    let tilesShown = 0;

    for (let i = 0; i < branchesData.length; i++) {
        if (tilesShown >= 3) {
            break;
        }

        const branch = branchesData[i];

        if (branch.isOpen === true) {
            const tile = document.createElement('div');
            tile.className = 'branch-tile';

            tile.innerHTML = `
                <img src="${branch.imageSrc}" alt="Image of ${branch.title}">
                <div class="branch-tile-content">
                    <h3>${branch.title}</h3>
                    <p class="date">${branch.openingDate}</p>
                    <p class="details">${branch.details}</p>
                    <a href="${branch.locationLink}" target="_blank" class="location-link">View Location →</a>
                </div>
            `;

            branchesContainer.appendChild(tile);
            tilesShown++;
        }
    }
    const contactForm = document.getElementById('contact-form');
    contactForm.addEventListener('submit', function(event) {
        event.preventDefault();
        alert('Thank you for your message! We will get back to you soon.');
        contactForm.reset();
    });
});