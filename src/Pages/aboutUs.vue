<template>
  <div class="about-bg">
    <Header />
    <div class="about-content">
      <div class="about-header">
        <img src="../images/logo.png" alt="Banana Company Logo" class="about-logo" />
        <h1 class="about-title">About Banana Company</h1>
      </div>
      <p>
        Welcome to Banana Company, your trusted partner in the world of online shopping. Since our launch, our goal has been to create a platform that combines quality, affordability, and convenience. We believe that shopping should be more than just buying products – it should be an enjoyable experience that saves you time and effort.
      </p>
      <p>
        At Banana Company, we carefully select our products to meet the diverse needs of our customers, offering everything from the latest fashion trends and electronics to home appliances, beauty products, and more. We work directly with trusted suppliers to ensure authenticity, durability, and value for money.
      </p>
      <h2 class="about-section-title">Our Mission</h2>
      <ul class="about-list">
        <li>To provide a wide range of products in one place.</li>
        <li>To offer competitive prices without compromising quality.</li>
        <li>To ensure a smooth and secure shopping process.</li>
        <li>To deliver excellent customer support before and after your purchase.</li>
      </ul>
      <p>
        With a growing customer base, we continuously innovate and improve our services to keep up with your needs. We are more than just an online store – we are a community built on trust, reliability, and customer satisfaction.
      </p>
      <p>
        Thank you for choosing Banana Company. We promise to keep working hard to be your number one online shopping destination.
      </p>
      <h2 class="about-section-title">Contact Us</h2>
      <p>
        We are always here for you. If you have questions, suggestions, or need assistance, feel free to get in touch with us. Our support team is dedicated to providing quick and effective responses to ensure your satisfaction.
      </p>
      <div class="about-contact-info">
        <div><b>📧 Email:</b> hhssing0@gmail.com</div>
        <div><b>📞 Phone:</b> +964 0787 458 1735</div>
        <div><b>📍 Address:</b> Iraq, Baghdad, AL-Mahmoudiyah</div>
      </div>
      <p>
        You can also reach us through our social media channels for updates, offers, and direct support:
      </p>
      <div class="about-socials">
        <a href="https://wa.me/07874581735" target="_blank">Whatsapp</a>
        <a href="https://www.instagram.com/h163_55/" target="_blank">Instagram</a>
        <a href="https://t.me/hhssing" target="_blank">Telegram</a>
      </div>
      <p>
        We value your feedback, as it helps us grow and improve. Don’t hesitate to contact us anytime – we’re here to make your shopping experience better every day.
      </p>
    </div>
  </div>
</template>

<script setup>
import Header from '../components/header.vue'
</script>

<style scoped>
.about-bg {
    width: 100vw;
    background: linear-gradient(120deg, #fdf6e3 0%, #ffe066 50%, #fbbf24 100%);
    font-family: Arial, Helvetica, sans-serif;
    padding: 0;
    margin: 0;
}
.about-header{
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-bottom: 18px
}
.about-logo {
    width: 190px;
    margin-bottom: 10px;
}
.about-title {
    font-size: 36px;
    font-weight: 900;
    color: #f97316;
    letter-spacing: 2px;
    margin-bottom: 0;
    text-shadow: 0 2px 8px #fbbf2433;
    text-align: center;
}
.about-content {
    max-width: 900px;
    margin: 0 auto;
    padding: 36px 32px;
    font-size: 19px;
    color: #222;
    line-height: 1.7;
    background: rgba(255, 255, 255, 0.85);
    border-radius: 32px;
    box-shadow: 0 8px 32px rgba(31, 38, 135, 0.10)
}
.about-section-title {
    color: #f97316;
    font-size: 24;
    font-weight: 800;
    margin-top: 28px;
    margin-bottom: 10px;
    letter-spacing: 1px;
}
.about-list {
    margin: 0 0 18px 18px;
    padding: 0;
    list-style-type: disc;
    color: #444
}
.about-content-info {
    margin: 18px 0;
    font-size: 17px;
    color: #333;
    display: flex;
    flex-direction: column;
    gap: 4px;
}
.about-socials {
    display: flex;
    gap: 18px;
    margin: 10px 0 18px 0;
}
.about-socials a {
    color: #f97316;
    font-weight: 700;
    text-decoration: none;
    transition: color 0.2s;
}
.about-socials a:hover {
    color: #fff;
    background: #fbbf24;
    border-radius: 6px;
    padding: 2px 8px;
}
@media (max-width: 900px) {
    .about-content {
        padding: 18px 6vw;
        font-size: 16px;
    }
    .about-title{
        font-size: 26px
    }
}
</style>