<script setup>
import { onMounted, computed } from 'vue';
import useUserStore from '../stores/user';
import socket from '../utils/socket'; // 1. 引入已经连接好的 Socket 实例

const userStore = useUserStore()
const personList = computed(()=>userStore.roomList)
const change = (id)=>{
    userStore.changeStatus(id)
}

onMounted(() => {
  // 3. 页面加载时获取初始化数据
  userStore.getList();

  // 4. 核心监听逻辑：
  // 就像我们在医疗项目中做的那样，一旦服务器发出 'statusChange' 信号，
  // 我们就根据传回来的 ID 和新状态，更新 Pinia 里的数据。
  socket.on('statusChange', (data) => {
    console.log('[Socket] 监听到状态变更推送:', data);
    // data 包含了 { id: 'x', status: '已接诊' }
    userStore.updateStatus(data.id, data.status);
  });
});

</script>

<template>
 <div v-for="item in personList" class="List">
    <div class="name">{{item.name}}</div>
    <div class="status">{{item.status}}</div>
    <button @click="change(item.id)">changestatus</button>
  </div>
 
</template>

<style>
  .list {
    display: flex;
  }
</style>
