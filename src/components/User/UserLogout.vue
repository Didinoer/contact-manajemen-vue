<script setup>
import { onMounted } from 'vue';
import { UserLogout } from '../../lib/api/UserApi';

const token = localStorage.getItem("token");

onMounted(
    async () => {
        if (!token) {
            // Redirect to login if not logged in
            window.location.href = '/login';
        }

        const response = await UserLogout({token});
        if (response.ok) {
            // Logout successful, redirect to login
            localStorage.removeItem("token");
            window.location.href = '/login';
        } else {
            // Handle logout error
            console.error("Logout failed");
        }
    }
)

</script>