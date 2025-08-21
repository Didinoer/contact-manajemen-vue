<script setup>
import { onMounted, reactive } from 'vue';
import { GetContact, UpdateContact } from '../../lib/api/ContactApi';
import { RouterLink, useRoute } from 'vue-router';
import { failalert, successalert } from '../../lib/alert/alert';

const route = useRoute()
const token = localStorage.getItem('token');
const UpdateContactInput = reactive({
    first_name: "",
    last_name: "",
    email: "",
    phone: ""
})

async function HandleUpdateContact(){
    if(!token) {
        failalert("Tidak ada token. Mengalihkan ke login.");
        router.push('/login'); // Ganti dengan rute login Anda
        return;
    }

    console.log(UpdateContactInput.first_name, UpdateContactInput.last_name, UpdateContactInput.email, UpdateContactInput.phone)

    const response = await UpdateContact({
        token: token,
        id: route.params.id,
        first_name: UpdateContactInput.first_name,
        last_name: UpdateContactInput.last_name,
        email: UpdateContactInput.email,
        phone: UpdateContactInput.phone
    })

    const responsebody = await response.json()
    if(response.status == 200) {
        successalert("Contact updated successfully!")
    }else {
        failalert("Failed to update contact: " + responsebody.message)
    }
}


onMounted(
    async () => {
        console.log("Fetching contact...");
        const contactId = route.params.id
         if(!token) {
            console.error("Tidak ada token. Mengalihkan ke login.");
            router.push('/login'); // Ganti dengan rute login Anda
            return;
        }
        const response = await GetContact({
            token : token, 
            id : contactId
        })

        const responsebody = await response.json()
        console.log("Contact fetched:", responsebody)
        if(response.status == 200) {
            UpdateContactInput.first_name = responsebody.data.first_name
            UpdateContactInput.last_name = responsebody.data.last_name
            UpdateContactInput.email = responsebody.data.email
            UpdateContactInput.phone = responsebody.data.phone
    
        }else {
            console.error("Failed to fetch contact:", responsebody.message)
        }
       }
)
</script>

<template>
    <div class="flex items-center mb-6">
        <RouterLink to ="../" class="text-blue-400 hover:text-blue-300 mr-4 flex items-center transition-colors duration-200">
            <i class="fas fa-arrow-left mr-2"></i> Back to Contacts
        </RouterLink>
        <h1 class="text-2xl font-bold text-white flex items-center">
            <i class="fas fa-user-edit text-blue-400 mr-3"></i> Edit Contact
        </h1>
    </div>

    <div class="bg-gray-800 bg-opacity-80 rounded-xl shadow-custom border border-gray-700 overflow-hidden max-w-2xl mx-auto animate-fade-in">
        <div class="p-8">
            <form v-on:submit.prevent="HandleUpdateContact">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                    <div>
                        <label for="first_name" class="block text-gray-300 text-sm font-medium mb-2">First Name</label>
                        <div class="relative">
                            <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <i class="fas fa-user-tag text-gray-500"></i>
                            </div>
                            <input type="text" id="first_name" name="first_name" 
                                class="w-full pl-10 pr-3 py-3 bg-gray-700 bg-opacity-50 border border-gray-600 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200" 
                                placeholder="Enter first name" required v-model="UpdateContactInput.first_name">
                        </div>
                    </div>
                    <div>
                        <label for="last_name" class="block text-gray-300 text-sm font-medium mb-2">Last Name</label>
                        <div class="relative">
                            <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <i class="fas fa-user-tag text-gray-500"></i>
                            </div>
                            <input type="text" id="last_name" name="last_name" 
                                class="w-full pl-10 pr-3 py-3 bg-gray-700 bg-opacity-50 border border-gray-600 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200" 
                                placeholder="Enter last name"  required v-model="UpdateContactInput.last_name">
                        </div>
                    </div>
                </div>

                <div class="mb-5">
                    <label for="email" class="block text-gray-300 text-sm font-medium mb-2">Email</label>
                    <div class="relative">
                        <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <i class="fas fa-envelope text-gray-500"></i>
                        </div>
                        <input type="email" id="email" name="email" 
                            class="w-full pl-10 pr-3 py-3 bg-gray-700 bg-opacity-50 border border-gray-600 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200" 
                            placeholder="Enter email address"  required v-model="UpdateContactInput.email">
                    </div>
                </div>

                <div class="mb-6">
                    <label for="phone" class="block text-gray-300 text-sm font-medium mb-2">Phone</label>
                    <div class="relative">
                        <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <i class="fas fa-phone text-gray-500"></i>
                        </div>
                        <input type="tel" id="phone" name="phone" 
                            class="w-full pl-10 pr-3 py-3 bg-gray-700 bg-opacity-50 border border-gray-600 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200" 
                            placeholder="Enter phone number" required v-model="UpdateContactInput.phone">
                    </div>
                </div>

                <div class="flex justify-end space-x-4">
                    <RouterLink to="../" 
                        class="px-5 py-3 bg-gray-700 text-white rounded-lg hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 focus:ring-offset-gray-800 transition-all duration-200 flex items-center shadow-md">
                        <i class="fas fa-times mr-2"></i> Cancel
                    </RouterLink>
                    <button type="submit" 
                        class="px-5 py-3 bg-gradient text-white rounded-lg hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-800 transition-all duration-200 font-medium shadow-lg transform hover:-translate-y-0.5 flex items-center">
                        <i class="fas fa-save mr-2"></i> Save Changes
                    </button>
                </div>
            </form>
        </div>
    </div>
</template>

<style>
</style>