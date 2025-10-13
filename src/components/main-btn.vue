<template>
    <button class="main-button"><slot></slot></button>
</template>
<style scoped>
.main-button {
  margin-top: 10px;
  padding: 10px 24px;
  background: linear-gradient(90deg, #fbbf24 0%, #f97316 100%);
  color: #fff;
  font-size: 16px;
  font-weight: 700;
  border: none;
  border-radius: 12px;
  box-shadow: 0 2px 8px #fbbf2433;
  cursor: pointer;
  transition: background 0.2s, transform 0.1s;
  letter-spacing: 1px;
}
.main-button:hover {
  background: linear-gradient(90deg, #f97316 0%, #fbbf24 100%);
  transform: translateY(-2px) scale(1.04);
}
</style>