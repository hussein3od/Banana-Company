<template>
  <div class="signup-page">
    <div class="signup-card magic-card">
      <div class="title">
        <h2 class="signup-title">Sign Up</h2>
        <img src="../images/logo.png" alt="Logo" class="signup-logo" />
        <h1 class="gradient-text">Create Account</h1>
      </div>
      <form @submit.prevent="submitForm" class="signup-form">
        <div class="input-container">
          <input type="text" v-model="name" placeholder="Name" class="magic-input" ref="wrongName" />
          <p class="errorMessage">{{ errorName }}</p>
        </div>
        <div class="input-container">
          <input type="text" v-model="userName" placeholder="Username" class="magic-input" ref="wrongUserName" />
          <p class="errorMessage">{{ errorUserName }}</p>
        </div>
        <div class="input-container">
          <input type="email" v-model="email" placeholder="Email" class="magic-input" ref="wrongEmail" />
          <p class="errorMessage">{{ errorEmail }}</p>
        </div>
        <div class="input-container">
          <input type="password" v-model="password" placeholder="Password" class="magic-input" ref="wrongPassword" />
          <p class="errorMessage">{{ errorPassword }}</p>
        </div>
        <div class="signup-actions">
          <Router-link to="/login"><mainBtn>Login</mainBtn></Router-link>
          <button type="submit" @click="submitForm"><mainBtn>Sign Up</mainBtn></button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import mainBtn from '../components/main-btn.vue';
  import { useRouter } from 'vue-router';
  const router = useRouter();
  const name = ref("");
  const userName = ref("");
  const email = ref("");
  const password = ref("");
  const errorName = ref("");
  const errorUserName = ref("");
  const errorPassword = ref("");
  const errorEmail = ref("");
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const wrongName = ref(null);
  const wrongUserName = ref(null);
  const wrongPassword = ref(null);
  const wrongEmail = ref(null);

  function submitForm() {
    if (name.value === ""){
        errorName.value = "Please enter your name";
        wrongName.value.style.border = '1.5px red solid';
        wrongName.value.focus();
      return;
    }else{
      errorName.value = "";
      wrongName.value.style.border = '1.5px solid #fbbf24cc';
    }
    if (userName.value === ""){
        errorUserName.value = "Username cannot be empty";
        wrongUserName.value.style.border = '1.5px red solid';
        wrongUserName.value.focus();
      return;
    }else{
      errorUserName.value = "";
      wrongUserName.value.style.border = '1.5px solid #fbbf24cc';
    }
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
        errorPassword.value = "Password Must Be Between 6 and 12 Characters";
        wrongPassword.value.style.border = '1.5px red solid';
      wrongPassword.value.focus();
      return;
      
    }else{
      errorEmail.value = "";
      wrongPassword.value.style.border = '1.5px solid #fbbf24cc';
    }
      errorName.value = "";
      errorUserName.value = "";
      errorEmail.value = "";
      errorPassword.value = "";
      alert("The account has been created successfully")
      router.push("/home")
  }
</script>

<style scoped>
button{
  background: none;
  border: none;
  padding: 0;
  cursor: pointer;
}
.signup-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #e0e7ff 0%, #fdf6e3 100%);
}
.signup-card.magic-card {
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
.signup-card .title {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
.signup-title {
  font-size: 28px;
  font-weight: 900;
  color: #f97316;
  letter-spacing: 2px;
  text-shadow: 0 2px 8px #fbbf2433;
  text-transform: uppercase;
}
.signup-logo {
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
  display: inline-block;
}
.signup-form {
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
.signup-actions {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  margin-top: 10px;
}
@media (max-width: 600px) {
  .signup-card.magic-card {
    min-width: 90vw;
    padding: 24px 8vw 18px 8vw;
  }
  .signup-logo {
    width: 60px;
  }
  .gradient-text {
    font-size: 24px;
  }
}
</style>