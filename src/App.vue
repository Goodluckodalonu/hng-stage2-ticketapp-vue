<template>
  <div class="layout">
  
    <!-- Header -->
    <header class="header">
      <div class="container header-inner">
        <a href="/" class="logo">TicketApp</a>
        <nav>
          <a href="/dashboard">Dashboard</a>
          <a href="/tickets">Tickets</a>
        </nav>
      </div>
    </header>
    

    <!-- Main Content -->
    <main class="container">
      <router-view />
    </main>

    <!-- Footer -->
    <footer class="footer container">
      © TicketApp
    </footer>
  </div>
</template>

<style scoped>
.layout {
  position: relative;
  min-height: 100vh;
  overflow: hidden;
  background: #3886d336;
}

.container {
  max-width: 1440px;
  margin: 0 auto;
  padding: 20px;
}

.header {
  background: #fff;
  border-bottom: 1px solid #eee;
  position: sticky;
  top: 0;
  z-index: 10;
}

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.logo {
  font-weight: 700;
  font-size: 1.4rem;
  color: #2563eb;
  text-decoration: none;
}

nav a {
  margin-left: 16px;
  text-decoration: none;
  color: #374151;
  font-weight: 500;
  transition: color 0.3s;
}

nav a:hover {
  color: #2563eb;
}

.footer {
  padding: 20px;
  text-align: center;
  color: #6b7280;
  border-top: 1px solid #eee;
  margin-top: auto;
}

</style>
