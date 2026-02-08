export default {
    fetch(request, env, ctx) {
        return new Response(
            "ageotherplanet is LIVE 🚀",
            {
                headers: {
                    "content-type": "text/plain"
                }
            }
        );
    }
};
