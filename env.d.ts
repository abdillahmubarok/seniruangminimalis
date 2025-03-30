declare namespace NodeJS {
    interface ProcessEnv {
        NEXT_PUBLIC_CLOUDFLARE_TURNSTILE_SITE_KEY: string;
        CLOUDFLARE_TURNSTILE_SECRET_KEY: string;
    }
}