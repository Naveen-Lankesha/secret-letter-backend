import mongoose from "mongoose";

const maybeFixWindowsDnsForMongoSrv = async () => {
  // Workaround for Node.js v22+ on Windows where DNS SRV lookups may fail
  // unless explicit resolvers are configured.
  if (process.platform !== "win32") return;

  const major = Number.parseInt(process.versions.node.split(".")[0] ?? "0", 10);
  if (!Number.isFinite(major) || major < 22) return;

  const envServers = process.env.DNS_SERVERS
    ? process.env.DNS_SERVERS.split(",")
        .map((s) => s.trim())
        .filter(Boolean)
    : null;
  const servers =
    envServers && envServers.length > 0 ? envServers : ["1.1.1.1", "8.8.8.8"];

  try {
    const dns = await import("node:dns/promises");
    dns.setServers(servers);
    console.log(`ℹ️  Using explicit DNS servers: ${servers.join(", ")}`);
  } catch (error) {
    // Non-fatal: if this fails, we still attempt normal MongoDB connection.
    console.warn("⚠️  Failed to set explicit DNS servers:", error);
  }
};

const connectDB = async () => {
  try {
    await maybeFixWindowsDnsForMongoSrv();
    const conn = await mongoose.connect(process.env.MONGODB_URI as string);
    console.log(`✨ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error("❌ Error connecting to MongoDB:", error);
    process.exit(1);
  }
};

export default connectDB;
