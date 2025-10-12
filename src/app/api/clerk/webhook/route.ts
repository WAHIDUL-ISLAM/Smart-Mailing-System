import { db } from "@/server/db";
export const POST = async (req: Request) => {
    const { data } = await req.json();
    const email_address = data?.email_addresses?.[0]?.email_address ?? "test@example.com";
    const first_name = data.first_name;
    const last_name = data.last_name;
    const image_url = data.image_url;
    const id = data.id;

    await db.user.create({
        data: {
            id,
            emailAddress: email_address,
            firstName: first_name,
            lastName: last_name,
            imageUrl: image_url
        }
    });
    console.log("User created:", email_address);
    return new Response("Webhook received", { status: 200 });
}
