import { createApp } from 'vue'
import App from './App.vue'
import { createRouter, createWebHistory } from "vue-router"

// Layouts
import Layout from './components/Layout.vue'
import DashboardLayout from './components/DashboardLayout.vue'

// User Components
import UserRegister from './components/User/UserRegister.vue'
import UserLogin from './components/User/UserLogin.vue'
import UserProfile from './components/User/UserProfile.vue'
import UserLogout from './components/User/UserLogout.vue'

// Contact Components
import ContactList from './components/Contact/ContactList.vue'
import CreateContact from './components/Contact/CreateContact.vue'
import ContactDetail from './components/Contact/ContactDetail.vue'
import EditContact from './components/Contact/EditContact.vue'
import DeleteContact from './components/Contact/DeleteContact.vue' // Hapus impor yang typo

// Address Components
import CreateAddress from './components/Address/CreateAddress.vue'
import EditAddress from './components/Address/EditAddress.vue'
import DeleteAddress from './components/Address/DeleteAddress.vue'

const router = createRouter({
    history: createWebHistory(),
    routes: [
        {
            path: '/',
            component: Layout, // Jadikan Layout sebagai komponen utama untuk grup ini
            children: [
                {
                    path: '', // Path kosong di root akan dialihkan
                    redirect: '/login'
                },
                {
                    path: 'register', // Gunakan path relatif
                    component: UserRegister,
                },
                {
                    path: 'login', // Gunakan path relatif
                    component: UserLogin,
                },
            ]
        },
        {
            path: '/dashboard',
            component: DashboardLayout,
            children: [
                {
                    path: 'profile',
                    component: UserProfile,
                },
                {
                    path: 'contact',
                    component: ContactList,
                },
                {
                    path: 'contact/create',
                    component: CreateContact,
                },
                {
                    path: 'contact/detail/:id',
                    component: ContactDetail
                },
                {
                    path: 'contact/edit/:id',
                    component: EditContact
                },
                {
                    path: 'contact/delete/:id',
                    component: DeleteContact, // Hanya satu definisi di sini
                },
                {
                    path: 'contact/:id/addresses', // Rute ini sepertinya untuk membuat alamat baru, mungkin lebih baik path-nya 'contact/:id/addresses/create'
                    component: CreateAddress,
                },
                {
                    path: 'contact/:contactId/addresses/:addressId/edit',
                    component: EditAddress,
                },
                {
                    // Pindahkan rute delete address ke sini
                    path: 'contact/:contactId/addresses/:addressId/delete',
                    component: DeleteAddress,
                }
            ]
        },
        {
            path: '/logout',
            component: UserLogout
        },
        // Hapus rute duplikat dan yang salah tempat dari sini
    ]
})

createApp(App).use(router).mount('#app')