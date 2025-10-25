<template>
  <form class="card auth" @submit.prevent="submit">
    <h2>Login</h2>
    <label>Email<input v-model="email"/></label>
    <label>Password<input type="password" v-model="pw"/></label>
    <button class="btn">Login</button>
  </form>
</template>
<script>
export default { data(){ return {email:'test@example.com', pw:'Password123!'} }, methods: { submit(){ if(!this.email||!this.pw) return alert('Email and password required'); localStorage.setItem('ticketapp_session','token_example'); this.$router.push('/dashboard') } } }
</script>