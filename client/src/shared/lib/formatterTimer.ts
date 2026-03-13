function createTimeFormatter() {
    let lastTime: string = "00:00";

    return function formatTime(seconds?: number): string {
        if (seconds === undefined) {
            return lastTime;
        }

        const hrs = Math.floor(seconds / 3600);
        const mins = Math.floor((seconds % 3600) / 60);
        const secs = Math.floor(seconds % 60);

        const pad = (n: number): string => n.toString().padStart(2, "0");

        if (hrs > 0) {
            lastTime = `${pad(hrs)}:${pad(mins)}:${pad(secs)}`;
        } else {
            lastTime = `${pad(mins)}:${pad(secs)}`;
        }

        return lastTime;
    };
}

export const formatTime = createTimeFormatter();