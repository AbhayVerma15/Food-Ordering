const { createClient } = require("redis");

function createRedisClient() {
    const client = createClient();
    client.on("error", (err) => {
        console.error("Redis client error:", err);
    });
    return client;
}

const publisher = createRedisClient();
const subscriber = createRedisClient();

(async () => {
    try {
        await publisher.connect();
        console.log("Shared Redis publisher connected");

        await subscriber.connect();
        console.log("Shared Redis subscriber connected");
    } catch (err) {
        console.error("Error connecting Redis in shared module:", err);
    }
})();

module.exports = {
    createRedisClient,
    publisher,
    subscriber,
};
