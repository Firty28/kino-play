const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function isValidEmail(email: string): boolean {
    return EMAIL_REGEX.test(email)
}

export function isRutubeUrl(url: string): boolean {
    try {
        const parsed = new URL(url)
        const host = parsed.hostname.toLowerCase()

        if (host !== "rutube.ru" && !host.endsWith(".rutube.ru")) {
            return false
        }

        const parts = parsed.pathname.split("/").filter(Boolean)
        return parts.length >= 2 && parts[0] === "video"
    } catch {
        return false
    }
}

export function getPasswordError(password: string): string | null {
    if (password.length < 8) {
        return "Пароль должен содержать минимум 8 символов"
    }

    if (!/[A-Za-zА-Яа-яЁё]/.test(password)) {
        return "Пароль должен содержать хотя бы одну букву"
    }

    if (!/\d/.test(password)) {
        return "Пароль должен содержать хотя бы одну цифру"
    }

    return null
}
