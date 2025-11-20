// ===== AUTHENTICATION SYSTEM =====
const AuthSystem = {
    getUsers() {
        const users = localStorage.getItem('users');
        return users ? JSON.parse(users) : [];
    },

    saveUsers(users) {
        localStorage.setItem('users', JSON.stringify(users));
    },

    getCurrentUser() {
        const user = localStorage.getItem('currentUser');
        return user ? JSON.parse(user) : null;
    },

    setCurrentUser(user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
    },

    login(email, password) {
        const users = this.getUsers();
        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
            const session = {
                id: user.id,
                email: user.email,
                firstName: user.firstName,
                lastName: user.lastName,
                phone: user.phone || '',
                dob: user.dob || '',
                loginTime: new Date().toISOString()
            };
            this.setCurrentUser(session);
            return { success: true, user: session };
        }

        return { success: false, message: 'Invalid email or password' };
    },

    signup(firstName, lastName, email, password) {
        const users = this.getUsers();
        if (users.find(u => u.email === email)) {
            return { success: false, message: 'Email already exists' };
        }

        const newUser = {
            id: 'user_' + Date.now(),
            firstName,
            lastName,
            email,
            password,
            phone: '',
            dob: '',
            bookings: [],
            createdAt: new Date().toISOString()
        };

        users.push(newUser);
        this.saveUsers(users);

        const session = {
            id: newUser.id,
            email: newUser.email,
            firstName: newUser.firstName,
            lastName: newUser.lastName,
            phone: '',
            dob: ''
        };
        this.setCurrentUser(session);
        return { success: true, user: session };
    },

    logout() {
        localStorage.removeItem('currentUser');
    }
};

// Initialize demo user if not exists
function initializeDemoUser() {
    const users = AuthSystem.getUsers();
    if (users.length === 0) {
        const demoUser = {
            id: 'user_001',
            firstName: 'Demo',
            lastName: 'User',
            email: 'demo@movietix.com',
            password: 'demo123',
            phone: '+1 (555) 123-4567',
            dob: '1990-01-01',
            bookings: [],
            createdAt: new Date().toISOString()
        };
        users.push(demoUser);
        AuthSystem.saveUsers(users);
    }
}

// Check and update auth buttons
function updateAuthButtons() {
    const authButtons = document.getElementById('authButtons');
    if (!authButtons) return;

    const currentUser = AuthSystem.getCurrentUser();

    if (currentUser) {
        const initials = (currentUser.firstName[0] + (currentUser.lastName[0] || 'U')).toUpperCase();
        authButtons.innerHTML = `
            <div style="display: flex; align-items: center; gap: 1rem;">
                <span>${currentUser.firstName}</span>
                <div style="width: 40px; height: 40px; border-radius: 50%; background: linear-gradient(45deg, #ff6b6b, #4ecdc4); display: flex; align-items: center; justify-content: center; font-weight: bold;">${initials}</div>
                <a href="userprofile.html" class="btn btn-secondary" style="margin: 0;">Profile</a>
                <button class="btn btn-secondary" style="margin: 0;" onclick="logout()">Logout</button>
            </div>
        `;
    }
}

function logout() {
    if (confirm('Are you sure you want to logout?')) {
        AuthSystem.logout();
        window.location.href = 'index.html';
    }
}

// ===== BOOKING SYSTEM =====
const BookingSystem = {
    getBooking() {
        const booking = localStorage.getItem('currentBooking');
        return booking ? JSON.parse(booking) : {};
    },

    setBooking(booking) {
        localStorage.setItem('currentBooking', JSON.stringify(booking));
    },

    saveBooking(user, bookingDetails) {
        const users = AuthSystem.getUsers();
        const userIndex = users.findIndex(u => u.id === user.id);
        if (userIndex !== -1) {
            users[userIndex].bookings = users[userIndex].bookings || [];
            users[userIndex].bookings.push({
                id: 'BOOK_' + Date.now(),
                ...bookingDetails,
                date: new Date().toISOString()
            });
            AuthSystem.saveUsers(users);
        }
    }
};

// Movie database
const MovieDatabase = {
    movies: [
        {
            id: 1,
            name: 'Cosmic Odyssey',
            genre: 'sci-fi',
            duration: '148 min',
            rating: 8.7,
            poster: 'https://images.unsplash.com/photo-1501862700950-18382cd41497?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            description: 'An epic space adventure across distant galaxies',
            cast: 'Tom Hardy, Sandra Bullock',
            releaseDate: 'Oct 15, 2025'
        },
        {
            id: 2,
            name: 'Shadow Realm',
            genre: 'horror',
            duration: '125 min',
            rating: 9.0,
            poster: 'https://images.unsplash.com/photo-1509343256512-d77a5cb3791b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            description: 'A psychological horror exploring the darkness within',
            cast: 'Anya Taylor-Joy, Oscar Isaac',
            releaseDate: 'Oct 20, 2025'
        },
        {
            id: 3,
            name: 'Love in Paris',
            genre: 'romance',
            duration: '132 min',
            rating: 8.2,
            poster: 'https://images.unsplash.com/photo-1519748771451-a94c596fad67?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            description: 'A romantic tale of two souls meeting in the City of Light',
            cast: 'Timothée Chalamet, Florence Pugh',
            releaseDate: 'Nov 1, 2025'
        },
        {
            id: 4,
            name: 'Fast Lane',
            genre: 'action',
            duration: '142 min',
            rating: 8.5,
            poster: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            description: 'High-octane action with thrilling car chases',
            cast: 'Ryan Gosling, Michelle Yeoh',
            releaseDate: 'Nov 10, 2025'
        },
        {
            id: 5,
            name: 'Galactic Quest',
            genre: 'sci-fi',
            duration: '156 min',
            rating: 8.8,
            poster: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            description: 'A quest across the universe to save humanity',
            cast: 'Chris Hemsworth, Zendaya',
            releaseDate: 'Nov 15, 2025'
        },
        {
            id: 6,
            name: 'The Last Dance',
            genre: 'romance',
            duration: '128 min',
            rating: 7.9,
            poster: 'https://images.unsplash.com/photo-1512147713350-b1203558e984?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            description: 'An emotional journey of love and loss',
            cast: 'Emma Stone, Andrew Garfield',
            releaseDate: 'Nov 22, 2025'
        }
    ],

    getMovie(name) {
        return this.movies.find(m => m.name === name);
    },

    getAllMovies() {
        return this.movies;
    },

    getByGenre(genre) {
        if (!genre) return this.movies;
        return this.movies.filter(m => m.genre === genre);
    }
};

// Theatre database with geolocation
const TheatreDatabase = {
    theatres: {
        lucknow: [
            {
                id: 'th_001',
                name: 'Cineplex Lucknow',
                city: 'Lucknow',
                distance: 2.5,
                rating: 4.5,
                screens: 5,
                facilities: ['IMAX', 'Dolby Atmos', 'Wheelchair Accessible', 'Food Court'],
                showTimes: ['10:00 AM', '1:30 PM', '4:00 PM', '7:00 PM', '10:00 PM']
            },
            {
                id: 'th_002',
                name: 'Star Cinema',
                city: 'Lucknow',
                distance: 5.8,
                rating: 4.2,
                screens: 4,
                facilities: ['Dolby Atmos', 'Parking', 'Food Court'],
                showTimes: ['11:00 AM', '2:30 PM', '5:00 PM', '8:00 PM']
            },
            {
                id: 'th_003',
                name: 'Galaxy Multiplex',
                city: 'Lucknow',
                distance: 8.3,
                rating: 4.0,
                screens: 6,
                facilities: ['IMAX', 'Wheelchair Accessible', '4DX', 'Premium Lounge'],
                showTimes: ['10:30 AM', '1:00 PM', '3:30 PM', '6:00 PM', '9:00 PM']
            }
        ],
        delhi: [
            {
                id: 'th_004',
                name: 'PVR Cinemas Delhi',
                city: 'Delhi',
                distance: 15.2,
                rating: 4.6,
                screens: 8,
                facilities: ['IMAX', 'Dolby Atmos', '4DX', 'Premium Lounge', 'Wheelchair Accessible'],
                showTimes: ['10:00 AM', '1:00 PM', '4:00 PM', '7:00 PM', '10:00 PM']
            },
            {
                id: 'th_005',
                name: 'Inox Delhi',
                city: 'Delhi',
                distance: 18.5,
                rating: 4.4,
                screens: 7,
                facilities: ['Dolby Atmos', 'Premium Lounge', 'Parking', 'Food Court'],
                showTimes: ['11:00 AM', '2:00 PM', '5:00 PM', '8:00 PM']
            }
        ],
        mumbai: [
            {
                id: 'th_006',
                name: 'Cinemahouse Mumbai',
                city: 'Mumbai',
                distance: 22.3,
                rating: 4.7,
                screens: 10,
                facilities: ['IMAX', 'Dolby Atmos', '4DX', 'Premium Lounge', 'Wheelchair Accessible', 'VIP Lounge'],
                showTimes: ['10:00 AM', '1:00 PM', '4:00 PM', '7:00 PM', '10:00 PM']
            },
            {
                id: 'th_007',
                name: 'Regal Cinemas',
                city: 'Mumbai',
                distance: 25.6,
                rating: 4.3,
                screens: 6,
                facilities: ['Dolby Atmos', 'Premium Lounge', 'Parking'],
                showTimes: ['11:00 AM', '2:30 PM', '5:00 PM', '8:00 PM']
            }
        ]
    },

    getTheatresByCity(city) {
        return this.theatres[city.toLowerCase()] || [];
    },

    getAllTheatres() {
        const all = [];
        Object.values(this.theatres).forEach(theatres => all.push(...theatres));
        return all;
    }
};

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    initializeDemoUser();
    updateAuthButtons();

    // Close dropdown on click outside
    document.addEventListener('click', function(e) {
        if (e.target.closest('.user-menu')) {
            const dropdown = document.querySelector('.dropdown-menu');
            if (dropdown) dropdown.classList.toggle('active');
        }
    });
});
