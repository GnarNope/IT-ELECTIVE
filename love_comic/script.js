// ----------------------------------------------------------
// FIREBASE CONFIGURATION (Exact 1:1 from your request)
// ----------------------------------------------------------
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCtct3EKWyReGPik9u0p4WEkhgCPkWm1fk",
  authDomain: "guidegrowth-dfa56.firebaseapp.com",
  projectId: "guidegrowth-dfa56",
  storageBucket: "guidegrowth-dfa56.firebasestorage.app",
  messagingSenderId: "677242216596",
  appId: "1:677242216596:web:47bf5b66fa7e8a8daf5481",
  measurementId: "G-5GB36BJ696"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

console.log("Firebase initialized successfully:", app.name);

// ----------------------------------------------------------
// APPLICATION LOGIC (Admin Panel Simulation)
// Note: Actual Admin features (like listing all users) require 
// Node.js server environment (firebase-admin). 
// Below we use mock data for the dashboard demo.
// ----------------------------------------------------------

const MOCK_USERS = [
    { uid: '1', displayName: 'John Doe', email: 'john@example.com', role: 'parent', parentSubRole: 'father', lastActiveTimeStamp: Date.now().toString(), photoURL: 'https://placehold.co/100x100/0072ff/white?text=J' },
    { uid: '2', displayName: 'Jane Smith', email: 'jane@example.com', role: 'parent', parentSubRole: 'mother', lastActiveTimeStamp: (Date.now() - 86400000).toString(), photoURL: 'https://placehold.co/100x100/e11d48/white?text=J' },
    { uid: '3', displayName: 'Timmy Doe', role: 'child', parentLinkedId: '1', level: 5, xp: 450, lastActiveTimeStamp: Date.now().toString(), photoURL: 'https://placehold.co/100x100/16a34a/white?text=T' },
    { uid: '4', displayName: 'Sarah Smith', role: 'child', parentLinkedId: '2', level: 3, xp: 200, lastActiveTimeStamp: (Date.now() - 1000000000).toString(), photoURL: 'https://placehold.co/100x100/9333ea/white?text=S' },
    { uid: '5', displayName: 'Grandpa Bill', email: 'bill@example.com', role: 'parent', parentSubRole: 'guardian', lastActiveTimeStamp: (Date.now() - 200000).toString(), photoURL: 'https://placehold.co/100x100/d97706/white?text=B' },
];

const state = {
    isAuthenticated: false,
    activeTab: 'dashboard',
    users: MOCK_USERS
};

// Global switchTab function attached to window for HTML access
window.switchTab = function(tabId) {
    state.activeTab = tabId;
    renderSidebar(); 
    loadTab(tabId);
}

document.addEventListener('DOMContentLoaded', () => {
    checkAuth();
    setInterval(() => {
        const timeEl = document.getElementById('system-time');
        if (timeEl) timeEl.textContent = new Date().toLocaleString();
    }, 1000);
});

function checkAuth() {
    const auth = localStorage.getItem('questtracker_admin_auth');
    if (auth === 'true') {
        state.isAuthenticated = true;
        renderDashboard();
    } else {
        renderLogin();
    }
    if(window.lucide) window.lucide.createIcons();
}

function renderLogin() {
    const appDiv = document.getElementById('app');
    const template = document.getElementById('login-template');
    appDiv.innerHTML = '';
    appDiv.appendChild(template.content.cloneNode(true));

    document.getElementById('login-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const u = document.getElementById('username').value;
        const p = document.getElementById('password').value;
        
        if (u === 'admin' && p === 'adminako123') {
            localStorage.setItem('questtracker_admin_auth', 'true');
            state.isAuthenticated = true;
            renderDashboard();
        } else {
            alert('Invalid credentials. Try admin / adminako123');
        }
    });
    if(window.lucide) window.lucide.createIcons();
}

function renderDashboard() {
    const appDiv = document.getElementById('app');
    const template = document.getElementById('dashboard-template');
    appDiv.innerHTML = '';
    appDiv.appendChild(template.content.cloneNode(true));

    renderSidebar();
    loadTab(state.activeTab);
    
    document.getElementById('logout-btn').addEventListener('click', () => {
        localStorage.removeItem('questtracker_admin_auth');
        state.isAuthenticated = false;
        renderLogin();
    });
    if(window.lucide) window.lucide.createIcons();
}

function renderSidebar() {
    const menu = document.getElementById('sidebar-menu');
    const items = [
        { id: 'dashboard', label: 'Dashboard', icon: 'bar-chart-3' },
        { id: 'users', label: 'Users', icon: 'users' },
        { id: 'media', label: 'Media', icon: 'image' },
        { id: 'location', label: 'Location', icon: 'map' },
    ];

    menu.innerHTML = items.map(item => `
        <button onclick="switchTab('${item.id}')" 
            class="w-full flex items-center gap-3 rounded-md p-2 text-sm font-medium transition-colors ${state.activeTab === item.id ? 'bg-secondary text-secondary-foreground' : 'hover:bg-muted text-muted-foreground'}">
            <i data-lucide="${item.icon}" class="h-4 w-4"></i>
            ${item.label}
        </button>
    `).join('');
    if(window.lucide) window.lucide.createIcons();
}

function loadTab(tabId) {
    const container = document.getElementById('main-content');
    const title = document.getElementById('header-title');
    title.textContent = tabId;
    container.innerHTML = '';

    if (tabId === 'dashboard') {
        renderAnalyticsTab(container);
    } else if (tabId === 'users') {
        renderUsersTab(container);
    } else {
        container.innerHTML = `<div class="p-8 text-center text-muted-foreground">The ${tabId} module is not implemented in this demo.</div>`;
    }
    if(window.lucide) window.lucide.createIcons();
}

function renderAnalyticsTab(container) {
    const template = document.getElementById('analytics-content-template');
    container.appendChild(template.content.cloneNode(true));

    const parents = state.users.filter(u => u.role === 'parent');
    const children = state.users.filter(u => u.role === 'child');

    document.getElementById('val-total').textContent = state.users.length;
    document.getElementById('val-parents').textContent = parents.length;
    document.getElementById('val-children').textContent = children.length;

    // Chart 1: Roles
    new Chart(document.getElementById('rolesChart').getContext('2d'), {
        type: 'doughnut',
        data: {
            labels: ['Parents', 'Children'],
            datasets: [{
                data: [parents.length, children.length],
                backgroundColor: ['hsl(217.2 91.2% 59.8%)', 'hsl(12 76% 61%)'],
                borderWidth: 0
            }]
        },
        options: { responsive: true, maintainAspectRatio: false }
    });

    // Chart 2: Sub-roles
    const fathers = parents.filter(p => p.parentSubRole === 'father').length;
    const mothers = parents.filter(p => p.parentSubRole === 'mother').length;
    const guardians = parents.filter(p => p.parentSubRole === 'guardian').length;

    new Chart(document.getElementById('subRolesChart').getContext('2d'), {
        type: 'pie',
        data: {
            labels: ['Fathers', 'Mothers', 'Guardians'],
            datasets: [{
                data: [fathers, mothers, guardians],
                backgroundColor: ['#3b82f6', '#ec4899', '#f59e0b'],
                borderWidth: 0
            }]
        },
        options: { responsive: true, maintainAspectRatio: false }
    });
}

function renderUsersTab(container) {
    const template = document.getElementById('users-content-template');
    container.appendChild(template.content.cloneNode(true));
    
    const tbody = document.getElementById('users-table-body');
    const searchInput = document.getElementById('user-search');

    const renderTable = (users) => {
        tbody.innerHTML = users.map(user => {
            const isActive = (Date.now() - parseInt(user.lastActiveTimeStamp)) < (7 * 24 * 60 * 60 * 1000);
            const statusColor = isActive ? 'bg-green-500' : 'bg-gray-400';
            const statusText = isActive ? 'Active' : 'Inactive';

            return `
            <tr class="border-b transition-colors hover:bg-muted/50">
                <td class="p-4 align-middle">
                    <div class="flex items-center gap-3">
                        <img src="${user.photoURL}" alt="${user.displayName}" class="h-9 w-9 rounded-full object-cover bg-muted">
                        <div class="font-medium">${user.displayName || 'Unknown'}</div>
                    </div>
                </td>
                <td class="p-4 align-middle">
                    <span class="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 ${user.role === 'parent' ? 'border-transparent bg-primary text-primary-foreground' : 'border-transparent bg-secondary text-secondary-foreground'}">
                        ${user.role}
                    </span>
                </td>
                <td class="p-4 align-middle text-muted-foreground">${user.email || 'N/A'}</td>
                <td class="p-4 align-middle">
                    <div class="flex items-center gap-2">
                        <div class="h-2.5 w-2.5 rounded-full ${statusColor}"></div>
                        <span class="text-xs text-muted-foreground">${statusText}</span>
                    </div>
                </td>
            </tr>
            `
        }).join('');
    };

    renderTable(state.users);

    searchInput.addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase();
        const filtered = state.users.filter(u => 
            (u.displayName && u.displayName.toLowerCase().includes(term)) || 
            (u.email && u.email.toLowerCase().includes(term))
        );
        renderTable(filtered);
    });
}