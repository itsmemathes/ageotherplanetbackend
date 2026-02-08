export default {
    fetch(request, env, ctx) {
        return new Response(
            JSON.stringify({
                status: "success",
                message: "ageotherplanet backend is LIVE 🚀"
            }),
            {
                headers: {
                    "Content-Type": "application/json",
                    "Access-Control-Allow-Origin": "*"
                }
            }
        );
    }
};
