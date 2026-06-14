const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function isValidEmail(email: string): boolean {
    return EMAIL_REGEX.test(email)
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
