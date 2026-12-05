<template>
  <div class="verification-demo">
    <c-verification-code default-value="123456" readonly aria-label="Read-only verification code" /><c-verification-code
      default-value="123456"
      disabled
      aria-label="Disable verification code"
    /><c-verification-code default-value="12" error aria-label="Invalid verification code" />
  </div>
</template>
<style scoped>
.verification-demo {
  display: flex;
  flex-direction: column;
  gap: 20px;
  max-width: 420px;
}
</style>
