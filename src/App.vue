<template>
  <div>
    <header class="header"><div class="container"><a href="/">TicketApp</a><nav><a href="/dashboard">Dashboard</a> <a href="/tickets">Tickets</a></nav></div></header>
    <main class="container"><router-view/></main>
    <footer class="footer container">© TicketApp</footer>
  </div>
</template>
<style scoped>
.container{max-width:1440px;margin:0 auto;padding:20px}
.header{background:#fff;border-bottom:1px solid #eee}
.footer{padding:20px;text-align:center}
</style>