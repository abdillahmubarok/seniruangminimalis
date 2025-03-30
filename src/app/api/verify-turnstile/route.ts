// File: app/api/verify-turnstile/route.ts
import { NextRequest, NextResponse } from "next/server";
import axios from "axios";

// Validasi Turnstile CAPTCHA
export async function POST(req: NextRequest) {
    try {
        const { turnstileToken } = await req.json();
        const secretKey = process.env.CLOUDFLARE_TURNSTILE_SECRET_KEY;

        if (!turnstileToken) {
            return NextResponse.json(
                { error: "Missing Turnstile token." },
                { status: 400 }
            );
        }

        // Kirim token ke Cloudflare untuk validasi
        const response = await axios.post(
            "https://challenges.cloudflare.com/turnstile/v0/siteverify",
            new URLSearchParams({
                secret: secretKey || "",
                response: turnstileToken,
            }),
            {
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded",
                },
            }
        );

        const data = response.data;

        if (!data.success) {
            return NextResponse.json(
                { error: "Invalid CAPTCHA verification." },
                { status: 400 }
            );
        }

        // Jika validasi berhasil
        return NextResponse.json(
            { success: true, message: "CAPTCHA verification successful." },
            { status: 200 }
        );
    } catch (error) {
        console.error("Error validating Turnstile token:", error);
        return NextResponse.json(
            { error: "Internal server error." },
            { status: 500 }
        );
    }
}
