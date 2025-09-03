<template>
  <div id="app">
    <router-view />
  </div>
</template>

<script>
// Tidak perlu ada script khusus jika Anda hanya ingin menampilkan router-view
export default {
  name: 'App'
}
</script>

<style>
/* Styling global untuk aplikasi Anda */
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  text-align: center;
  color: #2c3e50;
  margin-top: 60px;
}
</style>