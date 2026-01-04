import { defineStore } from "pinia";
import axios from 'axios';
import {ref} from 'vue'
const useUserStore = defineStore("user", ()=>{
    const roomList = ref([])

    const getList = () => {
        axios.get('http://localhost:3000/socket/List').then((res) => {
            console.log(res);
            roomList.value = res.data.data.list
        });
    };

    // 4. 局部更新状态的方法 (状态机核心)
    // 这种方式不需要重新请求接口，直接修改本地内存中的 roomList，性能最高
    const updateStatus = (id, status) => {
        const item = roomList.value.find(i => i.id == id);
        if (item) {
            item.status = status;
        }
    };

    // 5. 模拟发送状态修改请求 (医生端动作)
    const changeStatus = (id) =>{
        // 这里发送 HTTP 请求告诉服务器“我要接诊”
        // 注意：这里我们就不再用 HTTP 返回值来更新列表了，而是等 Socket 广播
        axios.post('http://localhost:3000/socket/change', { id }).then((res) => {
           console.log('HTTP 修改请求结果:', res.data.message);
        });
    }

    return {
        roomList,
        getList,
        changeStatus,
        updateStatus
    }
});

export default useUserStore