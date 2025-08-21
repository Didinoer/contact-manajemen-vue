<script setup>
import { onMounted } from 'vue';
import { DeleteContact } from '../../lib/api/ContactApi';
import { failalert, successalert } from '../../lib/alert/alert';
import { useRoute } from 'vue-router';
import { useRouter } from 'vue-router';
import { DeleteAddress } from '../../lib/api/AddressApi';

const token = localStorage.getItem("token");
const route = useRoute();
const router = useRouter();
const contactId = route.params.contactId;
const addressId = route.params.addressId;
onMounted(
    async () => {
        if (!token) {
        console.error("Tidak ada token. Mengalihkan ke login.");
        router.push('/login'); // Ganti dengan rute login Anda
        return;
    }

        const response = await DeleteAddress({token, contactid: contactId, addressid: addressId});
        if (response.ok) {
            successalert("Address deleted successfully");
            router.push(`/dashboard/contact/detail/${contactId}`); // Ganti dengan rute yang sesuai setelah berhasil menghapus
        } else {
           failalert("Failed to delete address");
        }
    }
)

</script>