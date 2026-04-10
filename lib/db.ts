import mongoose from "mongoose";
const MONGODB_URI = process.env.MONGODB_URI;
declare global {
    var mongoose: {
        conn: any;
        promise: Promise<any> | null;
    };
}
let cached = global.mongoose;

if (!cached) {
    // conn: The established connection
    // promise: Ongoing connection attempt
    /**
       * cached.promise: Prevents multiple concurrent connection attempts during the first request when the connection is not yet established.
         cached.conn: Efficiently returns the active connection after it has been established.
       */
    cached = global.mongoose = { conn: null, promise: null };
}

async function connectToDatabase() {

    if (!MONGODB_URI) {
        throw new Error("Please define the MONGODB_URI environment variable inside")
    }
    /**
     * By storing the established connection in cached.conn, subsequent requests can
     * skip the connection process below entirely, leading to faster response times.
     */
    if (cached.conn) {
        return cached.conn;
    }

    /**
     * By checking cached.promise, we prevent redundant connection attempts.
     * If a connection attempt (promise) has already been made, we don't need to initiate
     * another one, we can reuse it, thus avoiding unnecessary load on the database.
     */
    if (!cached.promise) {
        /**
         * The connection promise is stored in cached.promise so that any subsequent requests made
         * before the connection resolves can await the same promise, preventing redundant connection
         *  attempts.
         */
        cached.promise = mongoose
            .connect(MONGODB_URI as string)
            .then((mongoose) => {
                return mongoose;
            })
            .catch((error) => {
                console.error("🚀 ~ Error connecting to MongoDB:", error);
                throw error; // Re-throw the error after logging
            });
    }

    try {
        cached.conn = await cached.promise;
    } catch (error) {
        throw error;
    }

    return cached.conn;
}

export default connectToDatabase;