<script setup>

import { onMounted, reactive } from 'vue';
import { RouterLink, useRoute } from 'vue-router';
import { GetContact } from '../../lib/api/ContactApi';
import { GetAddressList } from '../../lib/api/AddressApi';

const route = useRoute();
const token = localStorage.getItem("token");
const contact = reactive({
    data : [],
    address : []
});

onMounted(
    async() => {
    const contactId = route.params.id;
    console.log(`Fetching details for contact ID: ${contactId}`);
    if (!token) {
        console.error("Tidak ada token. Mengalihkan ke login.");
        router.push('/login'); // Ganti dengan rute login Anda
        return;
    }
        const response = await GetContact({token : token, id: contactId})
        const responsebody = await response.json();
        console.log(responsebody)
        contact.data = responsebody

        const addressResponse = await GetAddressList({ token: token, id: contactId });
        const addressResponseBody = await addressResponse.json();
        console.log(addressResponseBody);
        contact.address = addressResponseBody.data;


});
</script>

<template>
    <div class="flex items-center mb-6">
        <RouterLink to="/dashboard/contact" class="text-blue-400 hover:text-blue-300 mr-4 flex items-center transition-colors duration-200">
            <i class="fas fa-arrow-left mr-2"></i> Back to Contacts
        </RouterLink>
        <h1 class="text-2xl font-bold text-white flex items-center">
            <i class="fas fa-id-card text-blue-400 mr-3"></i> Contact Details
        </h1>
    </div>

    <div v-for="con in contact.data" :key="con.id"
    class="bg-gray-800 bg-opacity-80 rounded-xl shadow-custom border border-gray-700 overflow-hidden max-w-2xl mx-auto animate-fade-in">
        <div class="p-8">
            <!-- Contact Header -->
            <div class="mb-8 text-center">
                <div class="w-20 h-20 bg-gradient rounded-full mx-auto flex items-center justify-center mb-4 shadow-lg">
                    <i class="fas fa-user text-3xl text-white"></i>
                </div>
                <h2 class="text-2xl font-bold text-white mb-2">{{ con.first_name }} {{ con.last_name }}</h2>
                <div class="w-24 h-1 bg-gradient mx-auto rounded-full"></div>
            </div>

            <!-- Contact Information -->
            <div class="space-y-5 mb-8">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div class="bg-gray-700 bg-opacity-50 p-5 rounded-lg shadow-md border border-gray-600 transition-all duration-200 hover:bg-opacity-70">
                        <div class="flex items-center mb-2">
                            <i class="fas fa-user-tag text-blue-400 mr-2"></i>
                            <h3 class="text-gray-300 text-sm font-medium">First Name</h3>
                        </div>
                        <p class="text-white text-lg ml-6">{{ con.first_name }}</p>
                    </div>
                    <div class="bg-gray-700 bg-opacity-50 p-5 rounded-lg shadow-md border border-gray-600 transition-all duration-200 hover:bg-opacity-70">
                        <div class="flex items-center mb-2">
                            <i class="fas fa-user-tag text-blue-400 mr-2"></i>
                            <h3 class="text-gray-300 text-sm font-medium">Last Name</h3>
                        </div>
                        <p class="text-white text-lg ml-6">{{ con.last_name }}</p>
                    </div>
                </div>

                <div class="bg-gray-700 bg-opacity-50 p-5 rounded-lg shadow-md border border-gray-600 transition-all duration-200 hover:bg-opacity-70">
                    <div class="flex items-center mb-2">
                        <i class="fas fa-envelope text-blue-400 mr-2"></i>
                        <h3 class="text-gray-300 text-sm font-medium">Email</h3>
                    </div>
                    <p class="text-white text-lg ml-6">{{ con.email }}</p>
                </div>

                <div class="bg-gray-700 bg-opacity-50 p-5 rounded-lg shadow-md border border-gray-600 transition-all duration-200 hover:bg-opacity-70">
                    <div class="flex items-center mb-2">
                        <i class="fas fa-phone text-blue-400 mr-2"></i>
                        <h3 class="text-gray-300 text-sm font-medium">Phone</h3>
                    </div>
                    <p class="text-white text-lg ml-6">{{ con.phone }}</p>
                </div>
            </div>

            <!-- Addresses Section -->
            <div class="mb-8">
                <div class="flex items-center mb-5">
                    <i class="fas fa-map-marker-alt text-blue-400 mr-3"></i>
                    <h3 class="text-xl font-semibold text-white">Addresses</h3>
                </div>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <!-- Add Address Card -->
                    <div class="bg-gray-700 bg-opacity-50 p-5 rounded-lg border-2 border-dashed border-gray-600 shadow-md card-hover">
                        <RouterLink :to="`/dashboard/contact/${con.id}/addresses`" class="block h-full">
                            <div class="flex flex-col items-center justify-center h-full text-center py-4">
                                <div class="w-16 h-16 bg-gradient rounded-full flex items-center justify-center mb-4 shadow-lg transform transition-transform duration-300 hover:scale-110">
                                    <i class="fas fa-plus text-2xl text-white"></i>
                                </div>
                                <h4 class="text-lg font-semibold text-white">Add Address</h4>
                            </div>
                        </RouterLink>
                    </div>

                    <!-- Address Card 1 -->
                    <div v-for="value in contact.address" :key="value.id"
                    class="bg-gray-700 bg-opacity-50 p-5 rounded-lg shadow-md border border-gray-600 card-hover">
                        <div class="flex items-center mb-3">
                            <div class="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center mr-3 shadow-md">
                                <i class="fas fa-home text-white"></i>
                            </div>
                            <h4 class="text-lg font-semibold text-white">Home Address</h4>
                        </div>
                        <div class="space-y-3 text-gray-300 ml-2 mb-4">
                            <p class="flex items-center">
                                <i class="fas fa-road text-gray-500 w-6"></i>
                                <span class="font-medium w-24">Street:</span>
                                <span>{{ value.street }}</span>
                            </p>
                            <p class="flex items-center">
                                <i class="fas fa-city text-gray-500 w-6"></i>
                                <span class="font-medium w-24">City:</span>
                                <span>{{ value.city }}</span>
                            </p>
                            <p class="flex items-center">
                                <i class="fas fa-map text-gray-500 w-6"></i>
                                <span class="font-medium w-24">Province:</span>
                                <span>{{ value.province }}</span>
                            </p>
                            <p class="flex items-center">
                                <i class="fas fa-flag text-gray-500 w-6"></i>
                                <span class="font-medium w-24">Country:</span>
                                <span>{{ value.country }}</span>
                            </p>
                            <p class="flex items-center">
                                <i class="fas fa-mailbox text-gray-500 w-6"></i>
                                <span class="font-medium w-24">Postal Code:</span>
                                <span>{{ value.postal_code }}</span>
                            </p>
                        </div>
                        <div class="flex justify-end space-x-3">
                            <RouterLink :to="`/dashboard/contact/${con.id}/addresses/${value.id}/edit`" class="px-4 py-2 bg-gradient text-white rounded-lg hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-800 transition-all duration-200 font-medium shadow-md flex items-center">
                                <i class="fas fa-edit mr-2"></i> Edit
                            </RouterLink>
                            <RouterLink :to="`/dashboard/contact/${con.id}/addresses/${value.id}/delete`"   class="px-4 py-2 bg-gradient-to-r from-red-600 to-red-500 text-white rounded-lg hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 focus:ring-offset-gray-800 transition-all duration-200 font-medium shadow-md flex items-center">
                                <!-- :to="`/dashboard/contact/delete/${contact.id}`" -->
                                <i class="fas fa-trash-alt mr-2"></i> Delete
                            </RouterLink>
                            <!-- <button class="px-4 py-2 bg-gradient-to-r from-red-600 to-red-500 text-white rounded-lg hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 focus:ring-offset-gray-800 transition-all duration-200 font-medium shadow-md flex items-center">
                                <i class="fas fa-trash-alt mr-2"></i> Delete
                            </button> -->
                        </div>
                    </div>
                </div>
            </div>

            <!-- Action Buttons -->
            <div class="flex justify-end space-x-4">
                <RouterLink to="/dashboard/contact/" 
                    class="px-5 py-3 bg-gray-700 text-white rounded-lg hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 focus:ring-offset-gray-800 transition-all duration-200 flex items-center shadow-md">
                    <i class="fas fa-arrow-left mr-2"></i> Back
                </RouterLink>
                <a href="edit_contact.html" 
                    class="px-5 py-3 bg-gradient text-white rounded-lg hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-800 transition-all duration-200 font-medium shadow-lg transform hover:-translate-y-0.5 flex items-center">
                    <i class="fas fa-user-edit mr-2"></i> Edit Contact
                </a>
            </div>
        </div>
    </div>        
</template>