<template>
  <div class="landing-page">
    <header class="header magic-header">
      <img src="../images/logo.png" alt="">
      <router-link to="/login"><mainBtn>Login</mainBtn></router-link>
    </header>

    <main class="main-section magic-main">
      <div class="text-section magic-text">
        <h1><span class="gradient-text">SHOP ONLINE</span></h1>
        <p class="special-typing">
          Discover the ultimate online shopping experience with our wide range of products.<br>
          From fashion and electronics to home essentials, we have everything you need.<br>
          Enjoy secure payments, fast delivery, and exclusive deals every day.<br>
          Shop anytime, anywhere, and make your life easier with just a few clicks.
        </p>
        <router-link to="/login"><mainBtn>Shop Now</mainBtn></router-link>
      </div>
      <div class="image-section magic-image">
        <div class="special-circle-bg"></div>
        <img src="../images/Screenshot_2025-08-14_16-44-29.png" alt="Shopping Illustration" class="special-float" />
      </div>
    </main>

    <section class="features magic-features">
      <div class="feature-card magic-card special-card">
        <div class="icon magic-icon special-icon">🚚</div>
        <h3>Free Shipping</h3>
        <p>Get free shipping on every order</p>
      </div>
      <div class="feature-card magic-card special-card">
        <div class="icon magic-icon special-icon">💲</div>
        <h3>Money-Back Guarantee</h3>
        <p>30-day money-back guarantee</p>
      </div>
      <div class="feature-card magic-card special-card">
        <div class="icon magic-icon special-icon">🎧</div>
        <h3>24/7 Support</h3>
        <p>We are here to help you</p>
      </div>
    </section>
  </div>
</template>

<script setup>
    import mainBtn from '../components/main-btn.vue';
</script>

<style scoped>
* {
  margin: 0;
  padding: 0
}
body {
  font-family: 'Poppins', Arial, sans-serif;
  background: linear-gradient(135deg, #e0e7ff 0%, #fdf6e3 100%);
}
.landing-page {
  min-height: 100vh;
  padding: 0;
  animation: bgMove 10s ease-in-out infinite alternate;
  position: relative;
  overflow-x: hidden;
}
@keyframes bgMove {
  0% { background-position: 0% 50%; }
  100% { background-position: 100% 50%; }
}
.magic-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 30px 11px 35px;
  background: rgba(255,255,255,0.85);
  box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.15);
  border-bottom-left-radius: 32px;
  border-bottom-right-radius: 32px;
  position: sticky;
  top: 0;
  z-index: 10;
  backdrop-filter: blur(8px);
}
.magic-header img {
  width: 110px;
}
.magic-main {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 60px 48px 40px 48px;
  gap: 40px;
}
.magic-text {
  flex: 1.2;
  animation: fadeInLeft 1.2s;
}
@keyframes fadeInLeft {
  from { opacity: 0; transform: translateX(-60px); }
  to { opacity: 1; transform: translateX(0); }
}
.gradient-text {
  background: linear-gradient(90deg, #f97316 0%, #fbbf24 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  font-size: 56px;
  font-weight: 800;
  letter-spacing: 2px;
  margin-bottom: 16px;
  display: inline-block;
}
.special-typing {
    width: 95%;
    border-right: 2px solid #f97316;
    white-space: pre-line;
    overflow: hidden;
    animation: typing 2s steps(60, end) 1, blink-caret 0.75s step-end infinite;
}
@keyframes typing {
    0% { width: 20%; 
      max-height: 97px; 
    }
    99% {
       max-height: 97px;
    }
    100% { width: 95%;
       max-height: fit-content;
    }
}
@keyframes blink-caret {
    from, to { border-color: transparent; }
    50% { border-color: #f97316; }
}
.magic-image {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  animation: fadeInRight 1.2s;
}
@keyframes fadeInRight {
  from { opacity: 0; transform: translateX(60px); }
  to { opacity: 1; transform: translateX(0); }
}
.special-circle-bg {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 420px;
  height: 420px;
  background: radial-gradient(circle, #fbbf24cc 0%, #f9731600 80%);
  border-radius: 50%;
  transform: translate(-50%, -50%);
  z-index: 0;
  filter: blur(12px) brightness(1.2);
  animation: circlePulse 3s infinite alternate;
}
@keyframes circlePulse {
  0% { filter: blur(12px) brightness(1.2); }
  100% { filter: blur(24px) brightness(1.4); }
}
.special-float {
  position: relative;
  z-index: 1;
  width: 520px;
  max-width: 100%;
  border-radius: 32px;
  box-shadow: 0 8px 32px rgba(31, 38, 135, 0.12);
  border: 4px solid #fff3;
  transition: transform 0.3s;
  animation: floatImg 3s ease-in-out infinite alternate;
}
@keyframes floatImg {
  0% { transform: translateY(0) scale(1); }
  100% { transform: translateY(-18px) scale(1.03) rotate(-2deg); }
}
.magic-features {
  display: flex;
  justify-content: center;
  align-items: stretch;
  margin-top: 60px;
  gap: 32px;
  flex-wrap: wrap;
}
.magic-card {
  background: linear-gradient(120deg, #fff 60%, #fbbf2422 100%);
  flex: 1 1 260px;
  min-width: 240px;
  padding: 32px 24px;
  border-radius: 24px;
  text-align: center;
  box-shadow: 0 8px 32px rgba(31, 38, 135, 0.08);
  transition: transform 0.2s, box-shadow 0.2s;
  margin-bottom: 16px;
  position: relative;
  overflow: hidden;
}
.magic-card:hover, .special-card:hover {
  transform: translateY(-8px) scale(1.04) rotate(-1deg);
  box-shadow: 0 16px 48px rgba(249, 115, 22, 0.18);
  filter: brightness(1.08) drop-shadow(0 0 12px #fbbf24cc);
}
.magic-icon {
  font-size: 40px;
  margin-bottom: 18px;
  animation: iconPop 1.2s infinite alternate;
}
.special-icon {
  filter: drop-shadow(0 0 8px #fbbf24cc);
  animation: iconPop 1.2s infinite alternate, iconSpin 6s linear infinite;
}
@keyframes iconPop {
  0% { transform: scale(1); }
  100% { transform: scale(1.15) rotate(-6deg); }
}
@keyframes iconSpin {
  0% { filter: hue-rotate(0deg); }
  100% { filter: hue-rotate(360deg); }
}
.magic-card h3 {
  color: #f97316;
  font-size: 24px;
  margin-bottom: 10px;
  font-weight: 700;
}
.magic-card p {
  color: #444;
  font-size: 16px;
  margin-bottom: 0;
}
@keyframes starsMove {
  0% { background-position: 0 0, 0 0, 0 0; }
  100% { background-position: 100px 80px, 200px 160px, 300px 240px; }
}
@media (max-width: 1100px) {
  .magic-main {
    flex-direction: column;
    padding: 40px 10vw 20px 10vw;
  }
  .magic-image img, .special-float {
    width: 80vw;
    min-width: 220px;
    max-width: 100%;
  }
  .special-circle-bg {
    width: 60vw;
    height: 60vw;
    min-width: 180px;
    min-height: 180px;
  }
}
@media (max-width: 800px) {
  .magic-main {
    flex-direction: column;
    padding: 24px 4vw 12px 4vw;
    gap: 24px;
  }
  .magic-features {
    flex-direction: column;
    gap: 18px;
    margin-top: 32px;
  }
  .magic-text {
    order: 3;
  }
  .magic-image {
    margin-top: 25px
  }
  .magic-card{
    max-height: 155px;
  }
}
</style>
