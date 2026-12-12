<script setup>
import katchaVue3 from "./katchaVue3.vue";
function callbackDef() {
  // This function would be called after solving captcha
}
function expired_callbackDef() {
    //This function would be called after expiring
}
</script>

<template>
  <div>
    <katchaVue3
      :callback="callbackDef"
      :expired_callback="expired_callbackDef"
      site_key="bdopsptc2b"
    >
    </katchaVue3>
  </div>
</template>
