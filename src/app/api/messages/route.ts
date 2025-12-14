import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function GET() {
    try {
        const messages = await prisma.message.findMany({
            orderBy: {
                createdAt: "asc",
            },
            include: {
                user: {
                    select: {
                        name: true,
                        email: true,
                        image: true,
                    },
                },
            },
            take: 50,
        });

        return NextResponse.json(messages);
    } catch (error) {
        return new NextResponse("Internal Error", { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        const session = await auth();
        const { content } = await req.json();

        if (!session?.user?.id) {
            return new NextResponse("Unauthorized", { status: 401 });
        }

        if (!content) {
            return new NextResponse("Content missing", { status: 400 });
        }

        const message = await prisma.message.create({
            data: {
                content,
                userId: session.user.id,
            },
            include: {
                user: {
                    select: {
                        name: true,
                        email: true,
                        image: true,
                    },
                },
            },
        });

        return NextResponse.json(message);
    } catch (error) {
        return new NextResponse("Internal Error", { status: 500 });
    }
}
