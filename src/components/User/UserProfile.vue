<script setup>
import { handleError, onMounted, reactive, ref } from 'vue';
import { GetUserData, UserUpdate, UserRegister } from '../../lib/api/UserApi';
import { useRouter } from 'vue-router';
import { failalert, successalert } from '../../lib/alert/alert';

const router = useRouter();
const token = localStorage.getItem("token");

let editinput = reactive(
    {
        username : "",
        name : "",
        password : "",
        confirm_password : ""
    }
)
async function HandleUpdateProfile(){
     if (!token) {
        console.error("Tidak ada token. Mengalihkan ke login.");
        router.push('/login'); // Ganti dengan rute login Anda
        return;
    }

    console.log(token)
    console.log(editinput.name)
    const response = await UserUpdate({
        token : token,
        name : editinput.name
    })
    const responsebody =await response.json();

    if(response.status == 200){
        console.log(responsebody)
        successalert("berhasil terupdate");
    }else{
        failalert("gagal terupdate")
    }
}
async function HandleUpdatePassword(){
     if (!token) {
        console.error("Tidak ada token. Mengalihkan ke login.");
        router.push('/login'); // Ganti dengan rute login Anda
        return;
    }

    if (editinput.password !== editinput.confirm_password) {
        failalert("Password dan konfirmasi password tidak cocok.");
        return;
    }
    console.log(token)
    const response = await UserUpdate({
        token : token,
        password : editinput.password
    })
    const responsebody =await response.json();

    if(response.status == 200){
        console.log(responsebody)
        successalert("password berhasil diupdate");
    }else{
        failalert("password gagal terupdate")
    }
}

onMounted(async () => {
    if (!token) {
        console.error("Tidak ada token. Mengalihkan ke login.");
        router.push('/login'); // Ganti dengan rute login Anda
        return;
    }

    try {
        // Coba dapatkan data pengguna
        const userData = await GetUserData({ token });
        // console.log("Data pengguna berhasil diambil:", userData.name);
        const bodyuserdata = await userData.json();
        console.log("Data pengguna berhasil diambil:", bodyuserdata.data.name);
        // Kode ini hanya akan berjalan jika API call berhasil
        editinput.username = bodyuserdata.data.username;
        editinput.name = bodyuserdata.data.name;

    } catch (error) {
        // Blok ini akan berjalan jika GetUserData melemparkan error (misal: 401 Unauthorized)
        console.error("Otentikasi gagal:", error.message);

        // Lakukan aksi untuk kasus "unauthorized"
        // 1. Hapus token yang tidak valid
        localStorage.removeItem("token");
        
        // 2. Arahkan pengguna kembali ke halaman login
        router.push('/login'); // Ganti dengan rute login Anda
    }
});


</script>

<template>
   <div class="flex items-center mb-6">
            <i class="fas fa-user-cog text-blue-400 text-2xl mr-3"></i>
            <h1 class="text-2xl font-bold text-white">My Profile</h1>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <!-- Form 1: Edit Name -->
            <div class="bg-gray-800 bg-opacity-80 rounded-xl shadow-custom border border-gray-700 overflow-hidden card-hover animate-fade-in">
                <div class="p-6">
                    <div class="flex items-center mb-4">
                        <div class="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center mr-3 shadow-md">
                            <i class="fas fa-user-edit text-white"></i>
                        </div>
                        <h2 class="text-xl font-semibold text-white">Edit Profile</h2>
                    </div>
                    <form v-on:submit.prevent="HandleUpdateProfile">
                        <div class="mb-5">
                            <label for="name" class="block text-gray-300 text-sm font-medium mb-2">Full Name</label>
                            <div class="relative">
                                <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <i class="fas fa-user text-gray-500"></i>
                                </div>
                                <input type="text" id="name" name="name" 
                                    class="w-full pl-10 pr-3 py-3 bg-gray-700 bg-opacity-50 border border-gray-600 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200" 
                                    placeholder="Enter your full name"  required v-model="editinput.name" >
                            </div>
                        </div>

                        <div class="mt-6">
                            <button type="submit" 
                                class="w-full bg-gradient text-white py-3 px-4 rounded-lg hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-800 transition-all duration-200 font-medium shadow-lg transform hover:-translate-y-0.5 flex items-center justify-center">
                                <i class="fas fa-save mr-2"></i> Update Profile
                            </button>
                        </div>
                    </form>
                </div>
            </div>

            <!-- Form 2: Edit Password -->
            <div class="bg-gray-800 bg-opacity-80 rounded-xl shadow-custom border border-gray-700 overflow-hidden card-hover animate-fade-in">
                <div class="p-6">
                    <div class="flex items-center mb-4">
                        <div class="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center mr-3 shadow-md">
                            <i class="fas fa-key text-white"></i>
                        </div>
                        <h2 class="text-xl font-semibold text-white">Change Password</h2>
                    </div>
                    <form v-on:submit.prevent="HandleUpdatePassword">
                        <div class="mb-5">
                            <label for="new_password" class="block text-gray-300 text-sm font-medium mb-2">New Password</label>
                            <div class="relative">
                                <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <i class="fas fa-lock text-gray-500"></i>
                                </div>
                                <input type="password" id="new_password" name="new_password" 
                                    class="w-full pl-10 pr-3 py-3 bg-gray-700 bg-opacity-50 border border-gray-600 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200" 
                                    placeholder="Enter your new password"  required v-model="editinput.password">
                            </div>
                            <div class="mb-5">
                                <label for="confirm_password" class="block text-gray-300 text-sm font-medium mb-2">Confirm New Password</label>
                                <div class="relative">
                                    <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <i class="fas fa-check-double text-gray-500"></i>
                                    </div>
                                    <input type="password" id="confirm_password" name="confirm_password" 
                                        class="w-full pl-10 pr-3 py-3 bg-gray-700 bg-opacity-50 border border-gray-600 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200" 
                                        placeholder="Confirm your new password"  required v-model="editinput.confirm_password">
                                </div>
                            </div>
                        </div>
                        <div class="mt-6">
                            <button type="submit" 
                                class="w-full bg-gradient text-white py-3 px-4 rounded-lg hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-800 transition-all duration-200 font-medium shadow-lg transform hover:-translate-y-0.5 flex items-center justify-center">
                                <i class="fas fa-key mr-2"></i> Update Password
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
</template>