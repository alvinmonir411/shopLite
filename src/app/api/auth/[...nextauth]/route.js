import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import client from "./../../../lib/mongodb";

const handler = NextAuth({
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
  ],
  secret: process.env.NEXTAUTH_SECRET,
  callbacks: {
    async signIn({ user, account }) {
      console.log("🚦 signIn callback started for user:", user?.email);
      try {
        // Ensure DB connection
        if (!client.topology?.isConnected()) {
          await client.connect();
          console.log("✅ MongoDB connected");
        }

        console.log("DB_NAME:", process.env.DB_NAME);
        console.log("DB_COLLECTION:", process.env.DB_COLLECTION);

        const db = client.db(process.env.DB_NAME);
        const usersCollection = db.collection(process.env.DB_COLLECTION);

        console.log("🔎 Checking user:", user.email);

        const existingUser = await usersCollection.findOne({
          email: user.email,
        });

        if (!existingUser) {
          await usersCollection.insertOne({
            name: user.name,
            email: user.email,
            image: user.image,
            provider: account?.provider || "google",
            createdAt: new Date(),
          });
          console.log("✅ New user saved to MongoDB");
        } else {
          console.log("ℹ️ User already exists in MongoDB");
        }

        return true;
      } catch (error) {
        console.error("❌ Error saving user:", error);
        return true; // keep login working
      }
    },
  },
  debug: true,
});

export { handler as GET, handler as POST };
