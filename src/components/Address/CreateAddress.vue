<script setup>
import { onMounted, reactive } from 'vue';
import { GetContact } from '../../lib/api/ContactApi';
import { useRoute } from 'vue-router';
import { useRouter } from 'vue-router';
import { failalert, successalert } from '../../lib/alert/alert';
import { CreateAddress } from '../../lib/api/AddressApi';

const route = useRoute();
const router = useRouter();

const token = localStorage.getItem('token');
const contactId = route.params.id;

const inputalamat = reactive({
    street : "",
    city : "",
    province : "",
    country : "",
    postal_code : "",
    contactdetail : []
})

async function HandleCreateAddress() {
    const response = await CreateAddress({
        token : token,
        id: contactId,
        street: inputalamat.street,
        city: inputalamat.city,
        province: inputalamat.province,
        country: inputalamat.country,
        postal_code: inputalamat.postal_code
    });

    const responsebody = await response.json();
    if (response.status === 200) {
        successalert("Address created successfully!");
        router.push('/dashboard/contact');
    } else {
        failalert("Failed to create address: " + responsebody.message);
    }
}

onMounted(async() => {
    if(!token){
        // Redirect to login or show an error
        failalert("Tidak ada token. Mengalihkan ke login.");
        router.push('/login'); // Ganti dengan rute login Anda
        return;
    }
   // Fetch existing user data
    const response = await GetContact({token : token, id : contactId})
    const responsebody = await response.json();

    if(response.status == 200) {
        console.log(responsebody);
        inputalamat.contactdetail = responsebody
    }

});
</script>

<template>
    <div class="flex items-center mb-6">
        <a href="detail_contact.html" class="text-blue-400 hover:text-blue-300 mr-4 flex items-center transition-colors duration-200">
            <i class="fas fa-arrow-left mr-2"></i> Back to Contact Details
        </a>
        <h1 class="text-2xl font-bold text-white flex items-center">
            <i class="fas fa-plus-circle text-blue-400 mr-3"></i> Add New Address
        </h1>
    </div>

    <div class="bg-gray-800 bg-opacity-80 rounded-xl shadow-custom border border-gray-700 overflow-hidden max-w-2xl mx-auto animate-fade-in">
        <div class="p-8">
            <!-- Contact Information -->
            <div class="mb-6 pb-6 border-b border-gray-700">
                <div class="flex items-center">
                    <div class="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mr-4 shadow-md">
                        <i class="fas fa-user text-white"></i>
                    </div>
                    <div v-for="detail in inputalamat.contactdetail" :key="detail.id" class="flex-1">
                        <h2 class="text-xl font-semibold text-white">{{ detail.first_name }} {{ detail.last_name }}</h2>
                        <p class="text-gray-300 text-sm">{{ detail.email }} • {{ detail.phone }}</p>
                    </div>
                </div>
            </div>

            <form v-on:submit.prevent="HandleCreateAddress">
                <div class="mb-5">
                    <label for="street" class="block text-gray-300 text-sm font-medium mb-2">Street</label>
                    <div class="relative">
                        <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <i class="fas fa-road text-gray-500"></i>
                        </div>
                        <input type="text" id="street" name="street" 
                            class="w-full pl-10 pr-3 py-3 bg-gray-700 bg-opacity-50 border border-gray-600 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200" 
                            placeholder="Enter street address" required v-model="inputalamat.street">
                    </div>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                    <div>
                        <label for="city" class="block text-gray-300 text-sm font-medium mb-2">City</label>
                        <div class="relative">
                            <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <i class="fas fa-city text-gray-500"></i>
                            </div>
                            <input type="text" id="city" name="city" 
                                class="w-full pl-10 pr-3 py-3 bg-gray-700 bg-opacity-50 border border-gray-600 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200" 
                                placeholder="Enter city" required v-model="inputalamat.city">
                        </div>
                    </div>
                    <div>
                        <label for="province" class="block text-gray-300 text-sm font-medium mb-2">Province/State</label>
                        <div class="relative">
                            <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <i class="fas fa-map text-gray-500"></i>
                            </div>
                            <input type="text" id="province" name="province" 
                                class="w-full pl-10 pr-3 py-3 bg-gray-700 bg-opacity-50 border border-gray-600 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200" 
                                placeholder="Enter province or state" required v-model="inputalamat.province">
                        </div>
                    </div>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
                    <div>
                        <label for="country" class="block text-gray-300 text-sm font-medium mb-2">Country</label>
                        <div class="relative">
                            <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <i class="fas fa-flag text-gray-500"></i>
                            </div>
                            <input type="text" id="country" name="country" 
                                class="w-full pl-10 pr-3 py-3 bg-gray-700 bg-opacity-50 border border-gray-600 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200" 
                                placeholder="Enter country" required v-model="inputalamat.country">
                        </div>
                    </div>
                    <div>
                        <label for="postal_code" class="block text-gray-300 text-sm font-medium mb-2">Postal Code</label>
                        <div class="relative">
                            <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <i class="fas fa-mail-bulk text-gray-500"></i>
                            </div>
                            <input type="text" id="postal_code" name="postal_code" 
                                class="w-full pl-10 pr-3 py-3 bg-gray-700 bg-opacity-50 border border-gray-600 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200" 
                                placeholder="Enter postal code" required v-model="inputalamat.postal_code">
                        </div>
                    </div>
                </div>

                <div class="flex justify-end space-x-4">
                    <a href="detail_contact.html" 
                        class="px-5 py-3 bg-gray-700 text-white rounded-lg hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 focus:ring-offset-gray-800 transition-all duration-200 flex items-center shadow-md">
                        <i class="fas fa-times mr-2"></i> Cancel
                    </a>
                    <button type="submit" 
                        class="px-5 py-3 bg-gradient text-white rounded-lg hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-800 transition-all duration-200 font-medium shadow-lg transform hover:-translate-y-0.5 flex items-center">
                        <i class="fas fa-plus-circle mr-2"></i> Add Address
                    </button>
                </div>
            </form>
        </div>
    </div>
</template>

<style>
</style>