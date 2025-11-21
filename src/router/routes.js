import Home from "@/views/Home/index.vue"
import NotFound from "@/views/NotFound/index.vue"

const routes = [
    {
        path: "/",
        name: "Home",
        component: Home
    },
    {
        path: "/:pathMatch(.*)*",
        name: "NotFound",
        component: NotFound
    }
]

export default routes