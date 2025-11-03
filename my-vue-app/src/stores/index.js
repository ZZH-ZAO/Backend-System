import { defineStore } from "pinia";
import { ref } from "vue";
function initState() {
  return {
    isCollapse: true,
  };
}
export const useAllDataStore = defineStore("allData", () => {
  //ref state属性
  //computed getters 计算属性
  //function actions 方法

  const state = ref(initState());

  return { state };
  //   return { count, name, doubleCount, increment }; 可被替换 提升观感？
});
