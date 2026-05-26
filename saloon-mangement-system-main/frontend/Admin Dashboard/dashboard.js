// Sidebar links and sections
const sidebarLinks = document.querySelectorAll('.sidebar ul li a');
const sections = document.querySelectorAll('.main-content section');

// Smooth scroll on sidebar link click
sidebarLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);
        window.scrollTo({
            top: targetSection.offsetTop - 20,
            behavior: 'smooth'
        });
    });
});

// Highlight active sidebar link on scroll
window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 50;
        if (pageYOffset >= sectionTop) {
            current = section.getAttribute('id');
        }
    });

    sidebarLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Approve button demo
const approveButtons = document.querySelectorAll('button.approve');
approveButtons.forEach(button => {
    button.addEventListener('click', () => {
        alert('Booking Approved!');
    });
});

// Manage button demo
const manageButtons = document.querySelectorAll('button.manage');
manageButtons.forEach(button => {
    button.addEventListener('click', () => {
        alert('Open Manage Booking Panel!');
    });
});

// Staff Edit button demo
const editButtons = document.querySelectorAll('button.edit');
editButtons.forEach(button => {
    button.addEventListener('click', () => {
        alert('Edit Staff Details!');
    });
});

// Staff Remove button demo
const removeButtons = document.querySelectorAll('button.remove');
removeButtons.forEach(button => {
    button.addEventListener('click', () => {
        alert('Staff Removed!');
    });
});