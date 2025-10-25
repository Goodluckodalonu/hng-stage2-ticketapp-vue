<template>
  <div>
    <h2>Tickets</h2>
    <form class="card" @submit.prevent="save">
      <label>Title<input v-model="form.title"/></label>
      <label>Status<select v-model="form.status"><option>open</option><option>in_progress</option><option>closed</option></select></label>
      <label>Description<textarea v-model="form.desc"></textarea></label>
      <div><button class="btn">{{editing!==null?'Update':'Create'}}</button> <button v-if="editing!==null" type="button" class="btn ghost" @click="cancel">Cancel</button></div>
    </form>
    <div class="ticket-list">
      <div v-for="(t,i) in tickets" :key="t.id" class="card ticket">
        <div><strong>{{t.title}}</strong></div>
        <div :class="['status', t.status]">{{t.status.replace('_',' ')}}</div>
        <div>{{t.desc}}</div>
        <div class="actions"><button class="btn" @click="edit(i)">Edit</button> <button class="btn ghost" @click="del(i)">Delete</button></div>
      </div>
    </div>
  </div>
</template>
<script>
const allowed=['open','in_progress','closed']
export default { data(){ return { tickets: JSON.parse(localStorage.getItem('ticketapp_tickets')||'[]'), form:{title:'', status:'open', desc:''}, editing:null } }, methods:{ save(){ if(!this.form.title) return alert('Title is required'); if(!allowed.includes(this.form.status)) return alert('Invalid status. Allowed: open, in_progress, closed'); if(this.editing!==null) this.$set(this.tickets,this.editing, {...this.form}); else this.tickets.push({...this.form,id:Date.now()}); localStorage.setItem('ticketapp_tickets', JSON.stringify(this.tickets)); this.form={title:'',status:'open',desc:''}; this.editing=null; alert('Saved') }, edit(i){ this.editing=i; this.form = {...this.tickets[i]} }, del(i){ if(!confirm('Delete ticket?')) return; this.tickets.splice(i,1); localStorage.setItem('ticketapp_tickets', JSON.stringify(this.tickets)) }, cancel(){ this.editing=null; this.form={title:'',status:'open',desc:''} } } }
</script>
<style scoped>
.status.open{color:#16a34a}
.status.in_progress{color:#f59e0b}
.status.closed{color:#94a3b8}
</style>