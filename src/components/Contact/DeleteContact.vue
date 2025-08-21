<script setup>
import { onMounted } from 'vue';
import { DeleteContact } from '../../lib/api/ContactApi';
import { failalert, successalert } from '../../lib/alert/alert';
import { useRoute } from 'vue-router';
import { useRouter } from 'vue-router';

const token = localStorage.getItem("token");
const route = useRoute();
const router = useRouter();
const contactId = route.params.id;
onMounted(
    async () => {
        if (!token) {
        console.error("Tidak ada token. Mengalihkan ke login.");
        router.push('/login'); // Ganti dengan rute login Anda
        return;
    }

        const response = await DeleteContact({token, id: contactId});
        if (response.ok) {
            successalert("Contact deleted successfully");
            router.push(`/dashboard/contact/detail/${contactId}`); // Ganti dengan rute yang sesuai setelah berhasil menghapus
        } else {
           failalert("Failed to delete contact");
        }
    }
)

</script>