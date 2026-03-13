import { createClient } from "redis";


export async function redisInit() {

    const redis = createClient({
        url: 'redis://localhost:6379'
    })

    redis.on("error", err => console.log(err))

    redis.on('connect', () => {
        console.log('✅ Connected to Redis');
    });

    await redis.connect()

    return redis
}
