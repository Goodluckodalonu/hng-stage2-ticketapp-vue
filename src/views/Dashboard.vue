<template>
  <div class="dashboard">
    <h2 class="dashboard-title">Ticket Dashboard</h2>

    <div class="stats-grid">
      <div class="stat-card total">
        <div class="label">Total Tickets</div>
        <div class="value">{{ s.total }}</div>
      </div>
      <div class="stat-card open">
        <div class="label">Open</div>
        <div class="value">{{ s.open }}</div>
      </div>
      <div class="stat-card in-progress">
        <div class="label">In Progress</div>
        <div class="value">{{ s.inprog }}</div>
      </div>
      <div class="stat-card closed">
        <div class="label">Closed</div>
        <div class="value">{{ s.closed }}</div>
      </div>
    </div>

    <div class="actions">
      <router-link to="/tickets" class="btn primary">Manage Tickets</router-link>
      <button class="btn logout" @click="logout">Logout</button>
    </div>
  </div>
</template>

<script>
export default {
  computed: {
    s() {
      const t = JSON.parse(localStorage.getItem('ticketapp_tickets') || '[]')
      return {
        total: t.length,
        open: t.filter((x) => x.status === 'open').length,
        inprog: t.filter((x) => x.status === 'in_progress').length,
        closed: t.filter((x) => x.status === 'closed').length,
      }
    },
  },
  methods: {
    logout() {
      localStorage.removeItem('ticketapp_session')
      this.$router.push('/')
    },
  },
}
</script>

<style scoped>
.dashboard {
  max-width: 800px;
  margin: 2rem auto;
  padding: 1.5rem;
  font-family: "Inter", sans-serif;
  color: #1e293b;
}

.dashboard-title {
  font-size: 1.8rem;
  font-weight: 700;
  text-align: center;
  color: #0f172a;
  margin-bottom: 1.5rem;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 1rem;
}

.stat-card {
  background: #f8fafc;
  border-radius: 12px;
  padding: 1.2rem;
  text-align: center;
  font-weight: 600;
  border: 1px solid #e2e8f0;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.04);
  transition: transform 0.15s ease, box-shadow 0.15s ease;
}

.stat-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
}

.label {
  font-size: 0.9rem;
  color: #475569;
  margin-bottom: 0.4rem;
}

.value {
  font-size: 1.8rem;
  font-weight: 700;
}

/* Colored cards */
.stat-card.total {
  border-left: 5px solid #3b82f6;
}
.stat-card.open {
  border-left: 5px solid #16a34a;
}
.stat-card.in-progress {
  border-left: 5px solid #f59e0b;
}
.stat-card.closed {
  border-left: 5px solid #94a3b8;
}

/* Buttons */
.actions {
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-top: 2rem;
}

.btn {
  cursor: pointer;
  padding: 0.75rem 1.4rem;
  border-radius: 10px;
  font-weight: 600;
  border: none;
  transition: all 0.2s;
  text-decoration: none;
}

.btn.primary {
  background: #3b82f6;
  color: white;
}

.btn.primary:hover {
  background: #2563eb;
}

.btn.logout {
  background: #f87171;
  color: white;
}

.btn.logout:hover {
  background: #ef4444;
}
</style>
