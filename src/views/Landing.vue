<template>
  <section class="hero">
    <div class="hero-inner">
      <h1>TicketApp (Vue)</h1>
      <p>Manage your tickets easily — built with Vue 3.</p>

      <div class="cta">
        <a class="btn primary" href="/auth/login">Login</a>
        <a class="btn ghost" href="/auth/signup">Get Started</a>
      </div>
    </div>

    <!-- Decorative circles -->
    <div class="decor decor-1">
      <img src="/assets/circle-large.svg" alt="circle" />
    </div>
    <div class="decor decor-2">
      <img src="/assets/circle-large.svg" alt="circle" />
    </div>
    <div class="decor decor-3">
      <img src="/assets/circle-large.svg" alt="circle" />
    </div>

    <!-- Wave or subtle bottom fade -->
    <div class="wave"></div>
  </section>
</template>

<style scoped>
.hero {
  overflow: hidden;
  padding: 100px 20px;
  text-align: center;
  font-family: "Inter", sans-serif;
  color: #1e293b;
  z-index: 100;
}

/* Inner content */
.hero-inner {
  position: relative;
  z-index: 30;
  max-width: 700px;
  margin: 0 auto;
}

.hero h1 {
  font-size: 2.5rem;
  font-weight: 800;
  margin-bottom: 1rem;
  color: #0f172a;
}

.hero p {
  font-size: 1.1rem;
  color: #475569;
  margin-bottom: 2rem;
}

/* CTA Buttons */
.cta {
  display: flex;
  justify-content: center;
  gap: 1rem;
}

.btn {
  display: inline-block;
  padding: 0.75rem 1.4rem;
  border-radius: 10px;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.25s ease;
}

.btn.primary {
  background: #2563eb;
  color: white;
}

.btn.primary:hover {
  background: #1d4ed8;
}

.btn.ghost {
  background: transparent;
  color: #2563eb;
  border: 2px solid #2563eb;
}

.btn.ghost:hover {
  background: #2563eb;
  color: white;
}

/* Decorative circles */
.decor {
  position: absolute;
  z-index: 1;
  opacity: .5;
}

.decor img {
  width: 350px;
  height: 350px;
}

/* Circle positions */
.decor-1 {
  top: 15%;
  left: 3%;
  animation: float1 6s ease-in-out infinite;
}
.decor-2 {
  bottom: 50%;
  right: 2%;
  animation: float2 7s ease-in-out infinite;
}
.decor-3 {
  top: 70%;
  right: 38%;
  animation: float3 8s ease-in-out infinite;

}

/* Floating animations */
@keyframes float1 {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
}
@keyframes float2 {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(12px); }
}
@keyframes float3 {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-8px); }
}

/* Subtle wave decoration */
.wave {
  position: absolute;
  bottom: 0;
  left: 0;
  height: 120px;
  width: 100%;
  background: url('/assets/wave.svg') no-repeat bottom center;
  background-size: cover;
  z-index: 2;
}
</style>
