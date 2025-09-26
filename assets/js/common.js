// Common interactions and layout behaviors for Industrial Internet Platform Network Security Management System
(function(){
  'use strict';

  // Utility functions
  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => Array.from(document.querySelectorAll(selector));
  
  // Debounce function for performance optimization
  function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }

  // Throttle function for scroll events
  function throttle(func, limit) {
    let inThrottle;
    return function() {
      const args = arguments;
      const context = this;
      if (!inThrottle) {
        func.apply(context, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  }

  // Navigation management
  class NavigationManager {
    constructor() {
      this.currentPath = location.pathname.split('/').pop() || 'dashboard.html';
      this.init();
    }

    init() {
      this.setActiveNavByPath();
      this.wireNavClickActive();
    }

    setActiveNavByPath() {
      const links = $$('.nav-link');
      links.forEach(link => link.classList.remove('active'));
      
      const matched = links.find(link => {
        const href = (link.getAttribute('href') || '').split('?')[0];
        return href === this.currentPath;
      });
      
      if (matched) {
        matched.classList.add('active');
      }
    }

    wireNavClickActive() {
      const links = $$('.nav-link');
      links.forEach(link => {
        link.addEventListener('click', (e) => {
          // Remove active class from all links
          links.forEach(l => l.classList.remove('active'));
          // Add active class to clicked link
          e.currentTarget.classList.add('active');
        });
      });
    }
  }

  // Notification system
  class NotificationManager {
    constructor() {
      this.notificationBtn = $('.notification-btn');
      this.init();
    }

    init() {
      if (!this.notificationBtn) return;
      this.wireNotification();
      this.startNotificationPolling();
    }

    wireNotification() {
      this.notificationBtn.addEventListener('click', () => {
        this.showNotificationDetails();
      });
    }

    showNotificationDetails() {
      const badge = this.notificationBtn.querySelector('.notification-badge');
      const countText = badge?.textContent?.trim() || '';
      const count = parseInt(countText, 10);
      
      if (isNaN(count)) {
        this.showToast('您有新的安全通知', 'info');
      } else {
        this.showToast(`您有${count}条新的安全告警需要处理`, 'warning');
      }
    }

    showToast(message, type = 'info') {
      // Create toast notification
      const toast = document.createElement('div');
      toast.className = `toast toast-${type}`;
      toast.innerHTML = `
        <div class="toast-content">
          <span class="toast-icon">${this.getToastIcon(type)}</span>
          <span class="toast-message">${message}</span>
        </div>
        <button class="toast-close">&times;</button>
      `;
      
      // Add toast styles if not already present
      if (!document.querySelector('#toast-styles')) {
        this.addToastStyles();
      }
      
      document.body.appendChild(toast);
      
      // Auto remove after 5 seconds
      setTimeout(() => {
        if (toast.parentNode) {
          toast.remove();
        }
      }, 5000);
      
      // Close button functionality
      toast.querySelector('.toast-close').addEventListener('click', () => {
        toast.remove();
      });
    }

    getToastIcon(type) {
      const icons = {
        info: 'ℹ️',
        warning: '⚠️',
        success: '✅',
        error: '❌'
      };
      return icons[type] || icons.info;
    }

    addToastStyles() {
      const style = document.createElement('style');
      style.id = 'toast-styles';
      style.textContent = `
        .toast {
          position: fixed;
          top: 80px;
          right: 20px;
          background: white;
          border-radius: 8px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.15);
          padding: 16px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          min-width: 300px;
          z-index: 10000;
          animation: slideIn 0.3s ease-out;
        }
        .toast-content {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .toast-icon {
          font-size: 18px;
        }
        .toast-message {
          color: #1e293b;
          font-size: 14px;
        }
        .toast-close {
          background: none;
          border: none;
          font-size: 18px;
          cursor: pointer;
          color: #64748b;
          padding: 0;
          width: 20px;
          height: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .toast-close:hover {
          color: #1e293b;
        }
        .toast-info { border-left: 4px solid #3b82f6; }
        .toast-warning { border-left: 4px solid #f59e0b; }
        .toast-success { border-left: 4px solid #10b981; }
        .toast-error { border-left: 4px solid #ef4444; }
        @keyframes slideIn {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
      `;
      document.head.appendChild(style);
    }

    startNotificationPolling() {
      // Simulate real-time notifications
      setInterval(() => {
        const badge = this.notificationBtn?.querySelector('.notification-badge');
        if (badge) {
          const currentCount = parseInt(badge.textContent) || 0;
          // Randomly update notification count
          if (Math.random() < 0.1) { // 10% chance every 30 seconds
            const newCount = Math.max(0, currentCount + Math.floor(Math.random() * 3) - 1);
            badge.textContent = newCount;
            if (newCount > currentCount) {
              this.showToast('收到新的安全告警', 'warning');
            }
          }
        }
      }, 30000);
    }
  }

  // Sidebar management
  class SidebarManager {
    constructor() {
      this.toggleBtn = $('.sidebar-toggle');
      this.sidebar = $('.sidebar');
      this.mainContent = $('.main-content');
      this.init();
    }

    init() {
      if (!this.toggleBtn) return;
      this.wireSidebarToggle();
      this.handleResize();
      this.wireOutsideClick();
    }

    wireSidebarToggle() {
      this.toggleBtn.addEventListener('click', () => {
        this.toggleSidebar();
      });
    }

    toggleSidebar() {
      document.body.classList.toggle('sidebar-hidden');
      // Save preference to localStorage
      const isHidden = document.body.classList.contains('sidebar-hidden');
      localStorage.setItem('sidebar-hidden', isHidden);
    }

    handleResize() {
      const handleResize = throttle(() => {
        if (window.innerWidth <= 768) {
          document.body.classList.add('sidebar-hidden');
        } else {
          // Restore saved preference on larger screens
          const savedPreference = localStorage.getItem('sidebar-hidden');
          if (savedPreference === 'false') {
            document.body.classList.remove('sidebar-hidden');
          }
        }
      }, 100);

      window.addEventListener('resize', handleResize);
      handleResize(); // Initial call
    }

    wireOutsideClick() {
      document.addEventListener('click', (e) => {
        if (window.innerWidth <= 768 && 
            !this.sidebar.contains(e.target) && 
            !this.toggleBtn.contains(e.target) &&
            !document.body.classList.contains('sidebar-hidden')) {
          this.toggleSidebar();
        }
      });
    }
  }

  // Performance monitoring
  class PerformanceMonitor {
    constructor() {
      this.init();
    }

    init() {
      this.monitorPageLoad();
      this.monitorUserInteractions();
    }

    monitorPageLoad() {
      window.addEventListener('load', () => {
        const loadTime = performance.now();
        console.log(`Page loaded in ${loadTime.toFixed(2)}ms`);
        
        // Report slow loading
        if (loadTime > 3000) {
          console.warn('Page load time is slow:', loadTime);
        }
      });
    }

    monitorUserInteractions() {
      // Monitor click events for performance
      document.addEventListener('click', debounce((e) => {
        const target = e.target;
        if (target.matches('button, .btn, .nav-link')) {
          console.log('User interaction:', target.className || target.tagName);
        }
      }, 100));
    }
  }

  // Form validation utilities
  class FormValidator {
    static validateEmail(email) {
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return re.test(email);
    }

    static validateRequired(value) {
      return value && value.trim().length > 0;
    }

    static validateLength(value, min, max) {
      return value && value.length >= min && value.length <= max;
    }

    static showFieldError(field, message) {
      const errorElement = field.parentNode.querySelector('.field-error');
      if (errorElement) {
        errorElement.textContent = message;
      } else {
        const error = document.createElement('div');
        error.className = 'field-error';
        error.textContent = message;
        error.style.color = '#ef4444';
        error.style.fontSize = '12px';
        error.style.marginTop = '4px';
        field.parentNode.appendChild(error);
      }
      field.style.borderColor = '#ef4444';
    }

    static clearFieldError(field) {
      const errorElement = field.parentNode.querySelector('.field-error');
      if (errorElement) {
        errorElement.remove();
      }
      field.style.borderColor = '';
    }
  }

  // Initialize all components
  document.addEventListener('DOMContentLoaded', function() {
    new NavigationManager();
    new NotificationManager();
    new SidebarManager();
    new PerformanceMonitor();
    
    // Add global error handling
    window.addEventListener('error', (e) => {
      console.error('Global error:', e.error);
    });

    // Add loading states for better UX
    const buttons = $$('.btn');
    buttons.forEach(btn => {
      btn.addEventListener('click', function() {
        if (this.type === 'submit' || this.classList.contains('btn-primary')) {
          this.style.opacity = '0.7';
          this.style.pointerEvents = 'none';
          setTimeout(() => {
            this.style.opacity = '';
            this.style.pointerEvents = '';
          }, 2000);
        }
      });
    });
  });

  // Export utilities for use in other scripts
  window.NSMUtils = {
    $,
    $$,
    debounce,
    throttle,
    FormValidator
  };
})();



