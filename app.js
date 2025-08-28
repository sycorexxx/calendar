// Muurrbay Events Calendar PWA
class EventsCalendar {
  constructor() {
    this.events = [];
    this.currentEventId = null;
    this.init();
  }

  async init() {
    await this.loadEvents();
    this.setupEventListeners();
    this.renderEvents();
    this.setupServiceWorker();
  }

  // Service Worker Registration
  async setupServiceWorker() {
    if ("serviceWorker" in navigator) {
      try {
        await navigator.serviceWorker.register("./sw.js");
        console.log("Service Worker registered successfully");
      } catch (error) {
        console.log("Service Worker registration failed:", error);
      }
    }
  }

  // Local Storage Operations
  async loadEvents() {
    try {
      const stored = localStorage.getItem("muurrbay_events");
      this.events = stored ? JSON.parse(stored) : this.getDefaultEvents();
      // Sort events by date
      this.events.sort((a, b) => new Date(a.date) - new Date(b.date));
    } catch (error) {
      console.error("Error loading events:", error);
      this.events = this.getDefaultEvents();
    }
  }

  async saveEvents() {
    try {
      localStorage.setItem("muurrbay_events", JSON.stringify(this.events));
      // Simulate async operation for demo
      await new Promise((resolve) => setTimeout(resolve, 100));
    } catch (error) {
      console.error("Error saving events:", error);
      throw error;
    }
  }

  // Default Events for Demo
  getDefaultEvents() {
    return [
      {
        id: 1,
        title: "Community Welcome Day",
        date: "2024-02-15",
        time: "10:00",
        location: "Muurrbay Community Center",
        category: "community",
        description:
          "Join us for a day of community building and cultural sharing.",
      },
      {
        id: 2,
        title: "Cultural Workshop Series",
        date: "2024-02-20",
        time: "14:00",
        location: "Muurrbay Cultural Hall",
        category: "cultural",
        description: "Learn about traditional practices and cultural heritage.",
      },
      {
        id: 3,
        title: "Educational Seminar",
        date: "2024-02-25",
        time: "16:00",
        location: "Muurrbay Learning Center",
        category: "educational",
        description: "Educational opportunities for community members.",
      },
    ];
  }

  // Event Listeners Setup
  setupEventListeners() {
    // Add Event Button
    document.getElementById("addEventBtn").addEventListener("click", () => {
      this.showAddEventModal();
    });

    // Close Modal Buttons
    document.getElementById("closeModal").addEventListener("click", () => {
      this.hideAddEventModal();
    });

    document
      .getElementById("closeDetailModal")
      .addEventListener("click", () => {
        this.hideEventDetailModal();
      });

    // Cancel Button
    document.getElementById("cancelBtn").addEventListener("click", () => {
      this.hideAddEventModal();
    });

    // Add Event Form
    document.getElementById("addEventForm").addEventListener("submit", (e) => {
      e.preventDefault();
      this.addEvent();
    });

    // Search and Filter
    document.getElementById("searchInput").addEventListener("input", (e) => {
      this.filterEvents();
    });

    document.getElementById("categoryFilter").addEventListener("change", () => {
      this.filterEvents();
    });

    // Close Detail Modal
    document.getElementById("closeDetailBtn").addEventListener("click", () => {
      this.hideEventDetailModal();
    });

    // Delete Event
    document.getElementById("deleteEventBtn").addEventListener("click", () => {
      this.deleteEvent();
    });
  }

  // Modal Management
  showAddEventModal() {
    document.getElementById("addEventModal").style.display = "flex";
    document.getElementById("eventDate").value = new Date()
      .toISOString()
      .split("T")[0];
    document.getElementById("eventTitle").focus();
  }

  hideAddEventModal() {
    document.getElementById("addEventModal").style.display = "none";
    document.getElementById("addEventForm").reset();
  }

  showEventDetailModal(event) {
    this.currentEventId = event.id;
    document.getElementById("detailTitle").textContent = event.title;
    document.getElementById("detailDate").textContent = this.formatDate(
      event.date
    );
    document.getElementById("detailTime").textContent = event.time;
    document.getElementById("detailLocation").textContent = event.location;
    document.getElementById("detailCategory").textContent =
      this.capitalizeFirst(event.category);
    document.getElementById("detailDescription").textContent =
      event.description;
    document.getElementById("eventDetailModal").style.display = "flex";
  }

  hideEventDetailModal() {
    document.getElementById("eventDetailModal").style.display = "none";
    this.currentEventId = null;
  }

  // Event Management
  async addEvent() {
    const formData = new FormData(document.getElementById("addEventForm"));
    const event = {
      id: Date.now(),
      title: document.getElementById("eventTitle").value,
      date: document.getElementById("eventDate").value,
      time: document.getElementById("eventTime").value,
      location: document.getElementById("eventLocation").value,
      category: document.getElementById("eventCategory").value,
      description: document.getElementById("eventDescription").value,
    };

    try {
      // Simulate async operation
      await this.saveEvents();
      this.events.push(event);
      await this.saveEvents();

      this.hideAddEventModal();
      this.renderEvents();
      this.showMessage("Event added successfully!", "success");
    } catch (error) {
      this.showMessage("Error adding event. Please try again.", "error");
    }
  }

  async deleteEvent() {
    if (!this.currentEventId) return;

    try {
      this.events = this.events.filter((e) => e.id !== this.currentEventId);
      await this.saveEvents();

      this.hideEventDetailModal();
      this.renderEvents();
      this.showMessage("Event deleted successfully!", "success");
    } catch (error) {
      this.showMessage("Error deleting event. Please try again.", "error");
    }
  }

  // Event Rendering
  renderEvents() {
    const eventsList = document.getElementById("eventsList");
    const noEvents = document.getElementById("noEvents");

    if (this.events.length === 0) {
      eventsList.style.display = "none";
      noEvents.style.display = "block";
      return;
    }

    eventsList.style.display = "grid";
    noEvents.style.display = "none";

    eventsList.innerHTML = this.events
      .map((event) => this.createEventCard(event))
      .join("");
  }

  createEventCard(event) {
    return `
            <div class="event-card" onclick="eventsCalendar.showEventDetailModal(${JSON.stringify(
              event
            ).replace(/"/g, "&quot;")})">
                <div class="event-header">
                    <div>
                        <div class="event-title">${event.title}</div>
                        <div class="event-category">${this.capitalizeFirst(
                          event.category
                        )}</div>
                    </div>
                </div>
                <div class="event-details">
                    <div class="event-detail">
                        <i>📅</i> ${this.formatDate(event.date)} at ${
      event.time
    }
                    </div>
                    <div class="event-detail">
                        <i>📍</i> ${event.location}
                    </div>
                </div>
                <div class="event-description">${event.description}</div>
            </div>
        `;
  }

  // Filtering and Search
  filterEvents() {
    const searchTerm = document
      .getElementById("searchInput")
      .value.toLowerCase();
    const categoryFilter = document.getElementById("categoryFilter").value;

    const filteredEvents = this.events.filter((event) => {
      const matchesSearch =
        event.title.toLowerCase().includes(searchTerm) ||
        event.description.toLowerCase().includes(searchTerm) ||
        event.location.toLowerCase().includes(searchTerm);
      const matchesCategory =
        !categoryFilter || event.category === categoryFilter;
      return matchesSearch && matchesCategory;
    });

    this.renderFilteredEvents(filteredEvents);
  }

  renderFilteredEvents(filteredEvents) {
    const eventsList = document.getElementById("eventsList");
    const noEvents = document.getElementById("noEvents");

    if (filteredEvents.length === 0) {
      eventsList.style.display = "none";
      noEvents.style.display = "block";
      noEvents.innerHTML = "<p>No events match your search criteria.</p>";
      return;
    }

    eventsList.style.display = "grid";
    noEvents.style.display = "none";
    eventsList.innerHTML = filteredEvents
      .map((event) => this.createEventCard(event))
      .join("");
  }

  // Utility Functions
  formatDate(dateString) {
    const options = {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    };
    return new Date(dateString).toLocaleDateString("en-US", options);
  }

  capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  showMessage(message, type) {
    const messageDiv = document.createElement("div");
    messageDiv.className = `message ${type}`;
    messageDiv.textContent = message;

    document
      .querySelector(".main-content")
      .insertBefore(messageDiv, document.getElementById("eventsList"));

    setTimeout(() => {
      messageDiv.remove();
    }, 3000);
  }

  // PWA Features
  async checkOnlineStatus() {
    if (!navigator.onLine) {
      this.showMessage(
        "You are currently offline. Events are loaded from local storage.",
        "info"
      );
    }
  }
}

// Initialize the app when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  window.eventsCalendar = new EventsCalendar();

  // Check online status
  window.addEventListener("online", () => {
    eventsCalendar.showMessage("You are back online!", "success");
  });

  window.addEventListener("offline", () => {
    eventsCalendar.showMessage("You are currently offline.", "info");
  });
});

// PWA Install Prompt
let deferredPrompt;
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredPrompt = e;

  // Show install button or prompt
  setTimeout(() => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then((choiceResult) => {
        if (choiceResult.outcome === "accepted") {
          console.log("User accepted the install prompt");
        }
        deferredPrompt = null;
      });
    }
  }, 3000);
});
