<template>

<header class="nav_header">
    <div class="nav_div">
        <RouterLink to="/">Home</RouterLink>
        <RouterLink to="/about">About us</RouterLink>
        <RouterLink to="/blog">Blog</RouterLink>
    </div>
    <RouterLink to="/profile">Profile</RouterLink>   <!--ikonku sem nezabudnut-->
 </header>

</template>
<style>

.nav_header{
    background-color: navy;
    align-items: center;
    display: flex;
    margin: 0 auto;
    padding: 0;
}
.nav_header a{
    margin-left: 20px;
    font-weight: bold;
    color: white;
}
.nav_header a:hover{
    font-size: 16px;
}
.nav_div{
    width: 100%;
    height: 50px;  
    display: flex;
    align-items: center; 
}

</style>