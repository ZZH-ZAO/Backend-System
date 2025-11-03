<template>
    <div class="header">
        <div class="l-content">
                <el-button size="small" @click="handleCollapse" >
                    <component class="icons" is="menu">
                    </component>
                </el-button>
                <el-breadcrumb separator="/" class="bread">
                         <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
                </el-breadcrumb>
        </div>
        <div class="r-content">
             <el-dropdown>
                <span class="el-dropdown-link">
                    <img :src="getImageUrl('user.png')" alt="" class="user"/>
                </span>
                <template #dropdown>
                <el-dropdown-menu>
                    <el-dropdown-item>个人中心</el-dropdown-item>
                    <el-dropdown-item>退出</el-dropdown-item>
                </el-dropdown-menu>
                </template>
            </el-dropdown>
        </div>
    </div> 
</template>

<script setup>
import {ref,computed} from 'vue' 
import {useAllDataStore} from '@/stores'
const getImageUrl = (user)=>{
    return  new URL(`../assets/images/${user}.png`,import.meta.url).href
}
const store = useAllDataStore()
const handleCollapse =()=>{
    store.state.isCollapse = !store.state.isCollapse
}
</script>


<style lang="less" scoped>

.header{
    display:flex;
    justify-content: space-between;
    align-items: center;
    width:100%;
    height:100%;
    background-color:#333;
}
.l-content{
    display: flex;
    align-items: center;
    .el-button{
        margin-right:20px;
    }
}
.r-content{
    .user{
        width:40px;
        height: 40px;
        border-radius: 50%;
    }
}
/* 强化选择器，穿透到 el-breadcrumb 的内部元素并覆盖 hover */

:deep(.el-breadcrumb__inner),

:deep(.el-breadcrumb__item),

:deep(.el-breadcrumb__item a) {

 color: #fff !important;

}



:deep(.el-breadcrumb__inner:hover),

:deep(.el-breadcrumb__item:hover),

:deep(.el-breadcrumb__item a:hover) {

 color: #fff !important;

 cursor: pointer;

}
</style>