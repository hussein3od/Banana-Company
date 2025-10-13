<template>
  <div class="login-page">
    <div class="login-card magic-card">
      <div class="title">
        <h2 class="login-title">Login</h2>
        <img src="../images/logo.png" alt="Logo" class="login-logo" />
        <h1 class="gradient-text">Welcome Back</h1>
      </div>
      <form @submit.prevent= "submitForm" class= "login-form">
        <div class="input-container">
          <input type="email" v-model="email" placeholder="Email" class="magic-input" ref="wrongEmail" />
          <p class="errorMessage">{{ errorEmail }}</p>
        </div>
        <div class="input-container">
          <input type="password" v-model="password" placeholder="Password" class="magic-input" ref="wrongPassword" />
          <p class="errorMessage">{{ errorPassword }}</p>
        </div>
        <div class="login-actions">
          <RouterLink to="/signup"><mainBtn>Sign Up</mainBtn></RouterLink>
          <button type="submit" @click="submitForm"><mainBtn>Login</mainBtn></button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import mainBtn from '../components/main-btn.vue';
  import { useRouter } from 'vue-router';
  const email = ref("");
  const password = ref("");
  const router = useRouter();
  const errorPassword = ref("");
  const errorEmail = ref("");
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const wrongPassword = ref(null);
  const wrongEmail = ref(null);

  function submitForm() {
    if (!emailRegex.test(email.value)) {
      errorEmail.value = "Please Enter a Valid Email Address";
      wrongEmail.value.style.border = '1.5px red solid';
      wrongEmail.value.focus();
      return;
    }else{
      errorEmail.value = "";
        wrongEmail.value.style.border = '1.5px #fbb124 solid';
    }
    if (password.value === "" || password.value.length < 6 || password.value.length > 12){
        errorPassword.value = "Invalid password. Please try again";
        wrongPassword.value.style.border = '1.5px red solid';
      wrongPassword.value.focus();
      return;
      
    }else{
      errorEmail.value = "";
      wrongPassword.value.style.border = '1.5px solid #fbbf24cc';
    }
      errorEmail.value = "";
      errorPassword.value = "";
      router.push("/home")
      alert("You have been logged in successfully")
  }
</script>

<style scoped>
button{
  background: none;
  border: none;
  padding: 0;
  cursor: pointer;
}
.login-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #e0e7ff 0%, #fdf6e3 100%);
}
.login-card {
  background: linear-gradient(120deg, #fff 60%, #fbbf2422 100%);
  box-shadow: 0 8px 32px rgba(31, 38, 135, 0.12);
  border-radius: 32px;
  padding: 48px 36px 36px 36px;
  min-width: 340px;
  max-width: 380px;
  width: 100%;
  text-align: center;
  position: relative;
}
.login-card .title {
  display: flex;
  flex-direction: column;
  align-items: center;
}
.login-logo {
  margin-top: 15px;;
  width: 130px;
}
.gradient-text {
  background: linear-gradient(90deg, #f97316 0%, #fbbf24 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  font-size: 36px;
  font-weight: 800;
  margin-bottom: 18px;
  margin-top: 18px;
  display: inline-block;
}
.login-form {
  display: flex;
  flex-direction: column;
  gap: 18px;
}
.input-container {
  text-align: left;
}
.input-container p {
  margin: 5px 0 0 11px;
  color: red;
  font-size: 15px;
  font-family: Arial, Helvetica, sans-serif;
}
.magic-input {
  padding: 14px 18px;
  border-radius: 18px;
  border: 1.5px solid #fbbf24cc;
  font-size: 18px;
  outline: none;
  transition: border 0.2s, box-shadow 0.2s;
  box-shadow: 0 2px 8px rgba(249, 115, 22, 0.07);
  margin-bottom: 2px;
  width: 100%;
  box-sizing: border-box;
}
.magic-input:focus {
  border: 2px solid #fbb124;
  box-shadow: 0 4px 16px #fbbf2433;
}
.login-actions {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  margin-top: 10px;
}
.login-title {
  font-size: 28px;
  font-weight: 900;
  color: #f97316;
  letter-spacing: 2px;
  text-shadow: 0 2px 8px #fbbf2433;
  margin: 0 0 2px 0;
  text-transform: uppercase;
}
@media (max-width: 400px) {
  .login-card {
    min-width: 90vw;
    padding: 24px 8vw 18px 8vw;
  }
  .login-logo {
    display: block;
    margin-left: 50%;
    transform: translateX(-50%);
    width: 100px;
  }
  .gradient-text {
    font-size: 24px;
  }
}
</style>