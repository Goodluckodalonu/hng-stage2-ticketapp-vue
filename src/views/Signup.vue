<template>
  <div class="auth-page">

    <!-- Signup Form -->
    <form class="card auth" @submit.prevent="submit">
      <h2 class="title">Create Account</h2>
      <p class="subtitle">Sign up to start managing tickets</p>

      <label>Email</label>
      <input v-model="email" type="email" placeholder="Enter your email" />

      <label>Password</label>
      <input type="password" v-model="pw" placeholder="Enter your password" />

      <button class="btn">Create account</button>

      <p class="register-link">
        Already have an account?
        <router-link to="/auth/login">Login</router-link>
      </p>
    </form>
  </div>
</template>

<script>
export default {
  data() {
    return {
      email: '',
      pw: '',
    };
  },
  methods: {
    submit() {
      if (!this.email || !this.pw) return alert('Email and password required');
      localStorage.setItem('ticketapp_session', 'token_example');
      this.$router.push('/dashboard');
    },
  },
};
</script>

<style scoped>
* {
  box-sizing: border-box;
}
.auth-page {
  margin-top: 100px;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  overflow: hidden;
}

.card.auth {
  background: #fff;
  padding: 40px;
  width: 100%;
  max-width: 380px;
  border-radius: 16px;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.08);
  position: relative;
  z-index: 1;
}

.title {
  margin-bottom: 8px;
  font-size: 1.8rem;
  color: #1e293b;
  font-weight: 700;
  text-align: center;
}

.subtitle {
  margin-bottom: 24px;
  color: #64748b;
  text-align: center;
}

label {
  display: block;
  margin-top: 12px;
  color: #374151;
  font-weight: 500;
}

input {
  width: 100%;
  padding: 10px 14px;
  margin-top: 6px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  font-size: 0.95rem;
  outline: none;
  transition: border 0.3s;
}

input:focus {
  border-color: #2563eb;
}

.btn {
  width: 100%;
  margin-top: 20px;
  padding: 10px;
  background: #2563eb;
  color: #fff;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  cursor: pointer;
  transition: background 0.3s;
}

.btn:hover {
  background: #1e40af;
}

.register-link {
  text-align: center;
  margin-top: 16px;
  font-size: 0.9rem;
  color: #6b7280;
}

.register-link a {
  color: #2563eb;
  font-weight: 600;
  text-decoration: none;
}

.register-link a:hover {
  text-decoration: underline;
}

</style>

