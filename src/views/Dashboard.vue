<template>
  <div>
    <h2>Dashboard</h2>
    <div class="stats"><div class="card">Total <strong>{{s.total}}</strong></div><div class="card">Open <strong>{{s.open}}</strong></div><div class="card">In Progress <strong>{{s.inprog}}</strong></div><div class="card">Closed <strong>{{s.closed}}</strong></div></div>
    <div style="margin-top:16px"><router-link to="/tickets" class="btn">Manage Tickets</router-link> <button class="btn ghost" @click="logout">Logout</button></div>
  </div>
</template>
<script>
export default { computed:{ s(){ const t = JSON.parse(localStorage.getItem('ticketapp_tickets')||'[]'); return { total:t.length, open:t.filter(x=>x.status==='open').length, inprog:t.filter(x=>x.status==='in_progress').length, closed:t.filter(x=>x.status==='closed').length } } }, methods:{ logout(){ localStorage.removeItem('ticketapp_session'); this.$router.push('/') } } }
</script>