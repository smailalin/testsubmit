// ES6 import
import io from 'socket.io-client';

// 创建 Socket 连接实例
// 这里连接的是后端的 HTTP 服务地址
const socket = io('http://localhost:3000');

// 将实例导出，方便在 HomeView.vue 或 Store 中监听事件
export default socket;
