<script setup>defineProps({status:String})</script>
<template><span class="status-pill" :class="status?.toLowerCase().replaceAll(' ','-')"><span></span>{{ status }}</span></template>