<template>
  <div class="container">
    <h2 class="title">Ticket Manager</h2>

    <form class="ticket-form" @submit.prevent="save">
      <h3 class="form-title">{{ editing !== null ? 'Edit Ticket' : 'Create New Ticket' }}</h3>

      <div class="form-group">
        <label>Title</label>
        <input v-model="form.title" placeholder="Enter ticket title" />
      </div>

      <div class="form-group">
        <label>Status</label>
        <select v-model="form.status">
          <option>open</option>
          <option>in_progress</option>
          <option>closed</option>
        </select>
      </div>

      <div class="form-group">
        <label>Description</label>
        <textarea
          v-model="form.desc"
          placeholder="Describe the issue or progress..."
        ></textarea>
      </div>

      <div class="form-actions">
        <button class="btn primary">
          {{ editing !== null ? 'Update Ticket' : 'Add Ticket' }}
        </button>
        <button
          v-if="editing !== null"
          type="button"
          class="btn cancel"
          @click="cancel"
        >
          Cancel
        </button>
      </div>
    </form>

    <div class="ticket-list">
      <h3 class="list-title">All Tickets</h3>
      <div v-if="tickets.length === 0" class="empty">
        No tickets yet. Create one above!
      </div>

      <div v-else class="grid">
        <div
          v-for="(t, i) in tickets"
          :key="t.id"
          class="ticket-card"
        >
          <div class="ticket-header">
            <h4>{{ t.title }}</h4>
            <span :class="['badge', t.status]">
              {{ t.status.replace('_', ' ') }}
            </span>
          </div>
          <p class="desc">{{ t.desc }}</p>
          <div class="actions">
            <button class="btn small" @click="edit(i)">✏️ Edit</button>
            <button class="btn small danger" @click="del(i)">🗑 Delete</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
const allowed = ['open', 'in_progress', 'closed']

export default {
  data() {
    return {
      tickets: JSON.parse(localStorage.getItem('ticketapp_tickets') || '[]'),
      form: { title: '', status: 'open', desc: '' },
      editing: null,
    }
  },
  methods: {
    save() {
      if (!this.form.title) return alert('Title is required')
      if (!allowed.includes(this.form.status))
        return alert('Invalid status. Allowed: open, in_progress, closed')

      if (this.editing !== null) {
        this.tickets[this.editing] = {
          ...this.form,
          id: this.tickets[this.editing].id,
        }
      } else {
        this.tickets.push({ ...this.form, id: Date.now() })
      }

      localStorage.setItem('ticketapp_tickets', JSON.stringify(this.tickets))
      this.resetForm()
      alert('Saved!')
    },
    edit(i) {
      this.editing = i
      this.form = { ...this.tickets[i] }
    },
    del(i) {
      if (!confirm('Delete ticket?')) return
      this.tickets.splice(i, 1)
      localStorage.setItem('ticketapp_tickets', JSON.stringify(this.tickets))
    },
    cancel() {
      this.resetForm()
    },
    resetForm() {
      this.editing = null
      this.form = { title: '', status: 'open', desc: '' }
    },
  },
}
</script>

<style scoped>
/* Layout */
.container {
  max-width: 800px;
  margin: 2rem auto;
  padding: 1.5rem;
  font-family: "Inter", sans-serif;
  color: #1e293b;
}

.title {
  text-align: center;
  font-size: 1.75rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
  color: #0f172a;
}

/* Form */
.ticket-form {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  padding: 1.5rem;
  border-radius: 12px;
  margin-bottom: 2rem;
  box-shadow: 0 2px 6px rgba(0,0,0,0.05);
}

.form-title {
  margin-bottom: 1rem;
  font-weight: 600;
  font-size: 1.1rem;
}

.form-group {
  margin-bottom: 1rem;
  display: flex;
  flex-direction: column;
}

.form-group label {
  font-size: 0.9rem;
  font-weight: 600;
  margin-bottom: 0.3rem;
}

input, select, textarea {
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  padding: 0.6rem;
  font-size: 0.95rem;
  background: white;
  transition: border 0.2s;
}

input:focus, select:focus, textarea:focus {
  border-color: #3b82f6;
  outline: none;
}

textarea {
  resize: vertical;
  min-height: 80px;
}

.form-actions {
  display: flex;
  gap: 0.75rem;
}

/* Buttons */
.btn {
  cursor: pointer;
  padding: 0.6rem 1rem;
  border-radius: 8px;
  border: none;
  font-weight: 600;
  transition: all 0.2s;
}

.btn.primary {
  background: #3b82f6;
  color: white;
}

.btn.primary:hover {
  background: #2563eb;
}

.btn.cancel {
  background: #e2e8f0;
  color: #1e293b;
}

.btn.cancel:hover {
  background: #cbd5e1;
}

.btn.small {
  font-size: 0.8rem;
  padding: 0.4rem 0.8rem;
}

.btn.danger {
  background: #f87171;
  color: white;
}

.btn.danger:hover {
  background: #ef4444;
}

/* Ticket list */
.ticket-list {
  margin-top: 2rem;
}

.list-title {
  font-weight: 600;
  margin-bottom: 1rem;
}

.empty {
  text-align: center;
  padding: 1rem;
  color: #64748b;
  background: #f1f5f9;
  border-radius: 8px;
}

/* Grid */
.grid {
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
}

/* Ticket Card */
.ticket-card {
  background: white;
  border: 1px solid #e2e8f0;
  padding: 1rem;
  border-radius: 10px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.05);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.ticket-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
}

.ticket-header h4 {
  margin: 0;
  font-weight: 600;
  font-size: 1rem;
}

.badge {
  text-transform: capitalize;
  font-size: 0.75rem;
  padding: 0.25rem 0.6rem;
  border-radius: 9999px;
  color: white;
}

.badge.open {
  background: #16a34a;
}
.badge.in_progress {
  background: #f59e0b;
}
.badge.closed {
  background: #94a3b8;
}

.desc {
  font-size: 0.9rem;
  color: #475569;
  margin-bottom: 1rem;
}

.actions {
  display: flex;
  gap: 0.5rem;
  justify-content: flex-end;
}
</style>
