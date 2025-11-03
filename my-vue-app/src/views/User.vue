<script setup>
import { ref, getCurrentInstance, onMounted, reactive } from 'vue'
import { ElMessageBox, ElMessage } from 'element-plus'

const handleClick = () => {
  console.log('编辑按钮点击')
}

const tableData = ref([])
const { proxy } = getCurrentInstance()

// 统一的数据获取方法：可接收查询与分页参数
const getUserData = async (params = {}) => {
  // 将当前查询条件与传入参数合并，便于分页时复用
  const query = {
    name: config.name || '',
    page: config.page,
    ...params,
  }
  // 同步回到本地 config（保持来源一致）
  if (typeof query.name !== 'undefined') config.name = query.name
  if (typeof query.page !== 'undefined') config.page = query.page

  const data = await proxy.$api.getUserData({ name: query.name, page: query.page })
  // console.log('[User.vue] getUserData received ->', data)
  if (!data || !Array.isArray(data.list)) {
    tableData.value = []
    config.total = 0
    // console.log('[User.vue] data invalid, tableData cleared')
    return
  }
  tableData.value = data.list.map((item) => ({
    ...item,
    sexLabel: item.sex === 1 ? '男' : '女',
  }))
  config.total = data.count || 0
  // console.log('[User.vue] tableData length ->', tableData.value.length, 'total ->', config.total)
}

// 搜索
const handleSearch = () => {
  // 注意是 keyWord（大写 W）
  const keyword = formInline.keyWord?.trim() || ''
  getUserData({ name: keyword, page: 1 })
}

const tableLabel = reactive([
  {
    prop:'name',
    label:'姓名'
  },
  {
    prop:'age',
    label:'年龄'
  },
  {
    prop:'sexLabel',
    label:'性别'
  },
  {
    prop:'birth',
    label:'出生日期',
    width:200
  },
  {
    prop:'addr',
    label:'地址',
    width:200
  }
])
const formInline = reactive({
  keyWord: ''
})
const config = reactive({
  name: '',
  total: 0,
  page: 1,
})
const handleChange = (page) => {
  getUserData({ page })
}

// const handleSearch = () => {
//   config.name = formInline.keyWord
//   getUserData()
// }
const handleDelete = (val)=>{
  ElMessageBox.confirm('你确定要删除吗').then(async()=>{
    await proxy.$api.deleteUser({id:val.id})
    ElMessage({
        showClose:true,
        message:'删除成功',
        type:'success',
    })
    getUserData()
  })
}
onMounted(() => getUserData())


</script>



<template>
    <div class="user-header">
      <el-button type="primary">新增</el-button>
      <el-form :inline="true" :model="formInline">
        <el-form-item label="请输入">
          <el-input  placeholder="请输入用户名" v-model="formInline.keyWord"></el-input>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch" >搜索</el-button>
        </el-form-item>
      </el-form>
    </div>
   <div class="table">
    <el-table :data="tableData" style="width: 100%">
      <el-table-column 
        v-for="item in tableLabel"
        :key="item.prop"
        :prop="item.prop"
        :width="item.width ? item.width : 125"
        :label="item.label"
      />
      <el-table-column fixed="right" label="Operations" min-width="120">
        <template #default="{row}">
          <el-button type="primary" size="small" @click="handleClick">
            编辑
          </el-button>
          <el-button type="danger" size="small" @click="handleDelete(row)">删除</el-button>
        </template> 
      </el-table-column>
    </el-table>
      <el-pagination 
      background 
      layout="prev, pager, next"
      size="small"
       :total="config.total" 
       @current-change="handleChange"
       />
  </div>
</template>


<style scoped lang="less">
.user-header{
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 10px 0;
}
// .table{
//     .el-table{
//       width:100%;
//       height:500px;
//     }
    .pager{
      position:absolute;
      right:10px;
      bottom:30px;
    }
// <!-- } -->
</style>