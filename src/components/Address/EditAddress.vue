<script setup>
import { onMounted, reactive } from 'vue';
import { GetContact, UpdateContact } from '../../lib/api/ContactApi';
import { RouterLink, useRoute } from 'vue-router';
import { failalert, successalert } from '../../lib/alert/alert';
import { GetAddress, UpdateAddress } from '../../lib/api/AddressApi';

const route = useRoute()
const token = localStorage.getItem('token');
const UpdateAddressdata = reactive({
    dataContact: [],
    street: "",
    city: "",
    province: "",
    country: "",
    postal_code: ""
})

async function HandleUpdateAddress(){
    if(!token) {
        failalert("Tidak ada token. Mengalihkan ke login.");
        router.push('/login'); // Ganti dengan rute login Anda
        return;
    }

    console.log(UpdateAddressdata.street, UpdateAddressdata.city, UpdateAddressdata.province, UpdateAddressdata.country, UpdateAddressdata.postal_code)

    const response = await UpdateAddress({
        token: token,
        contactid: route.params.contactId,
        addressid: route.params.addressId,
        street: UpdateAddressdata.street,
        city: UpdateAddressdata.city,
        province: UpdateAddressdata.province,
        country: UpdateAddressdata.country,
        postal_code: UpdateAddressdata.postal_code
    })

    const responsebody = await response.json()
    if(response.status == 200) {
        successalert("Address updated successfully!")
    }else {
        failalert("Failed to update address: " + responsebody.message)
    }
}
       
onMounted(
    async () => {
        console.log("Fetching contact...");
        const contactId = route.params.contactId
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
            UpdateAddressdata.dataContact = responsebody
            console.log("Contact data:", UpdateAddressdata.dataContact)
    
        }else {
            console.error("Failed to fetch contact:", responsebody.message)
        }

        console.log("Fetching Address...");
        const addressId = route.params.addressId
        if(!token) {
            console.error("Tidak ada token. Mengalihkan ke login.");
            router.push('/login'); // Ganti dengan rute login Anda
            return;
        }
        const response2 = await GetAddress({
            token : token, 
            contactid : contactId,
            addressid : addressId
        })

        const responsebody2 = await response2.json()
        console.log("Address fetched:", responsebody)
        if(response.status == 200) {
            // UpdateAddressdata.dataAddress = responsebody2
            console.log("Address data:", responsebody2.data)
            UpdateAddressdata.street = responsebody2.data.street
            UpdateAddressdata.city = responsebody2.data.city
            UpdateAddressdata.province = responsebody2.data.province
            UpdateAddressdata.country = responsebody2.data.country
            UpdateAddressdata.postal_code = responsebody2.data.postal_code

        }else {
            console.error("Failed to fetch contact:", responsebody.message)
        }


       }
)

</script>

<template>
    <div class="flex items-center mb-6">
        <a href="detail_contact.html" class="text-blue-400 hover:text-blue-300 mr-4 flex items-center transition-colors duration-200">
            <i class="fas fa-arrow-left mr-2"></i> Back to Contact Details
        </a>
        <h1 class="text-2xl font-bold text-white flex items-center">
            <i class="fas fa-map-marker-alt text-blue-400 mr-3"></i> Edit Address
        </h1>
    </div>

    <div  v-for="contact in UpdateAddressdata.dataContact" :key="contact.id" 
    class="bg-gray-800 bg-opacity-80 rounded-xl shadow-custom border border-gray-700 overflow-hidden max-w-2xl mx-auto animate-fade-in">
        <div class="p-8">
            <!-- Contact Information -->
            <div class="mb-6 pb-6 border-b border-gray-700">
                <div class="flex items-center">
                    <div class="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mr-4 shadow-md">
                        <i class="fas fa-user text-white"></i>
                    </div>
                    <div class="flex flex-col">
                        <h2 class="text-xl font-semibold text-white">{{ contact.first_name }} {{ contact.last_name }}</h2>
                        <p class="text-gray-300 text-sm">{{ contact.email }} • {{ contact.phone }}</p>
                    </div>
                </div>
            </div>

            <form v-on:submit.prevent="HandleUpdateAddress">
                <div class="mb-5">
                    <label for="street" class="block text-gray-300 text-sm font-medium mb-2">Street</label>
                    <div class="relative">
                        <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <i class="fas fa-road text-gray-500"></i>
                        </div>
                        <input type="text" id="street" name="street" 
                            class="w-full pl-10 pr-3 py-3 bg-gray-700 bg-opacity-50 border border-gray-600 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200" 
                            placeholder="Enter street address" value="123 Main St" required v-model="UpdateAddressdata.street">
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
                                placeholder="Enter city" value="New York" required v-model="UpdateAddressdata.city">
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
                                placeholder="Enter province or state" value="NY" required v-model="UpdateAddressdata.province">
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
                                placeholder="Enter country" value="USA" required v-model="UpdateAddressdata.country">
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
                                placeholder="Enter postal code" value="10001" required v-model="UpdateAddressdata.postal_code">
                        </div>
                    </div>
                </div>

                <div class="flex justify-end space-x-4">
                    <RouterLink :to="`/dashboard/contact/detail/${route.params.contactId}`" 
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