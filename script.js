/* ==============================================
   AGRICONNECT 360 - CORE APPLICATION LOGIC
   ============================================== */

// State Management
const appState = {
  currentRole: 'farmer',      // 'farmer', 'merchant', 'admin'
  currentView: 'landing',     // View IDs: 'landing', 'auth', 'farmer', 'merchant', 'admin', 'product'
  previousRoleView: 'farmer'  // State to return back to roles dashboard from product page
};

// Data: Sidebar Links per Role
const sidebarData = {
  farmer: [
    { id: 'dash', icon: 'fa-solid fa-house', label: 'Dashboard', active: true },
    { id: 'crops', icon: 'fa-solid fa-seedling', label: 'My Crops' },
    { id: 'market', icon: 'fa-solid fa-shop', label: 'Marketplace' },
    { id: 'ai', icon: 'fa-solid fa-robot', label: 'AI Insights' },
    { id: 'finance', icon: 'fa-solid fa-wallet', label: 'Finance' },
    { id: 'settings', icon: 'fa-solid fa-gear', label: 'Settings' }
  ],
  merchant: [
    { id: 'dash', icon: 'fa-solid fa-chart-pie', label: 'Analytics', active: true },
    { id: 'browse', icon: 'fa-solid fa-magnifying-glass', label: 'Browse Market' },
    { id: 'orders', icon: 'fa-solid fa-truck-fast', label: 'My Orders' },
    { id: 'demand', icon: 'fa-solid fa-clipboard-list', label: 'Post Demand' },
    { id: 'settings', icon: 'fa-solid fa-gear', label: 'Settings' }
  ],
  admin: [
    { id: 'dash', icon: 'fa-solid fa-gauge', label: 'Sys Overview', active: true },
    { id: 'users', icon: 'fa-solid fa-users-gear', label: 'Users Mgmt' },
    { id: 'content', icon: 'fa-solid fa-shield-halved', label: 'Moderation' },
    { id: 'reports', icon: 'fa-solid fa-file-invoice', label: 'Reports' },
    { id: 'config', icon: 'fa-solid fa-sliders', label: 'Configuration' }
  ]
};

// DOM Elements
const views = document.querySelectorAll('.view');
const topNavbar = document.getElementById('top-navbar');
const sidebar = document.getElementById('sidebar');
const contentArea = document.getElementById('main-content');
const loader = document.getElementById('page-loader');

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
  // Pre-load logic simulating setup
  setTimeout(() => {
    loader.classList.add('fade-out');
  }, 1000); // 1 sec splash wait
});

// View Controller
function navigateTo(viewId, role = null) {
  // Update state
  appState.currentView = viewId;
  if(role) appState.currentRole = role;
  
  // Handle layout visibility (Navbar/Sidebar only visible on dashboards & product pages)
  const isPublicPage = (viewId === 'landing' || viewId === 'auth');
  
  if (isPublicPage) {
    topNavbar.classList.add('hidden');
    sidebar.classList.add('hidden');
    contentArea.style.marginLeft = '0';
  } else {
    topNavbar.classList.remove('hidden');
    sidebar.classList.remove('hidden');
    
    // Adjust margin based on sidebar visibility
    if(window.innerWidth > 768) {
       contentArea.style.marginLeft = 'var(--sidebar-width)';
    }

    // Populate Sidebar based on role
    renderSidebar(appState.currentRole);
  }

  // Switch actual views
  views.forEach(section => {
    section.classList.remove('active');
    section.classList.add('hidden');
  });

  const targetSection = document.getElementById(`view-${viewId}`);
  if(targetSection) {
    targetSection.classList.remove('hidden');
    
    // Trigger tiny reflow for smooth display
    setTimeout(() => {
      targetSection.classList.add('active');
    }, 10);
  }
}

// Sidebar Rendering
function renderSidebar(role) {
  const listContainer = document.getElementById('sidebar-links');
  listContainer.innerHTML = '';
  
  const links = sidebarData[role] || [];
  
  links.forEach(item => {
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = '#';
    a.className = `sidebar-link ${item.active ? 'active' : ''}`;
    a.innerHTML = `<i class="${item.icon}"></i> <span>${item.label}</span>`;
    
    a.addEventListener('click', (e) => {
      e.preventDefault();
      // Manage active state visually
      document.querySelectorAll('.sidebar-link').forEach(link => link.classList.remove('active'));
      a.classList.add('active');
    });

    li.appendChild(a);
    listContainer.appendChild(li);
  });
}

// Authentication Flow Handling
function setRole(role) {
  appState.currentRole = role;
  
  // Toggle visual tabs
  document.querySelectorAll('.role-tab').forEach(tab => {
    tab.classList.remove('active');
  });
  
  const activeTab = document.querySelector(`.role-tab[data-role="${role}"]`);
  if(activeTab) activeTab.classList.add('active');

  // Change theme class on body or main app container based on role if desired
  document.body.className = `${role}-theme`;
}

function handleLogin(e) {
  e.preventDefault();
  
  const btn = document.querySelector('.loader-btn');
  btn.classList.add('loading');
  
  // Simulate API Call for auth
  setTimeout(() => {
    btn.classList.remove('loading');
    
    // Smooth transition loader
    loader.classList.remove('fade-out');
    loader.classList.remove('hidden');
    
    setTimeout(() => {
      // Direct user to their respective dashboard
      navigateTo(appState.currentRole);
      loader.classList.add('fade-out');
    }, 800);
    
  }, 1500);
}

// Product Navigation
function viewProduct(fromRole) {
  appState.previousRoleView = fromRole;
  navigateTo('product');
}

function navigateToPreviousRole() {
  navigateTo(appState.previousRoleView);
}

// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
if(mobileMenuBtn) {
  mobileMenuBtn.addEventListener('click', () => {
    sidebar.classList.toggle('show');
  });
}
