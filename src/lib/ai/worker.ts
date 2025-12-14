import { pipeline, env } from "@xenova/transformers";

// Skip local model checks since we are running in browser
env.allowLocalModels = false;
env.useBrowserCache = true;

class AIWorker {
    static instance: any = null;

    static async getInstance(progress_callback: any = null) {
        if (this.instance === null) {
            // Using a lightweight instruction-tuned model
            this.instance = await pipeline("text2text-generation", "Xenova/LaMini-Flan-T5-248M", { progress_callback });
        }
        return this.instance;
    }
}

self.addEventListener("message", async (event) => {
    const { text } = event.data;

    try {
        const generator = await AIWorker.getInstance((data: any) => {
            self.postMessage({ status: "progress", ...data });
        });

        const output = await generator(text, {
            max_new_tokens: 100,
            temperature: 0.7,
            do_sample: true,
        });

        self.postMessage({
            status: "complete",
            output: output[0].generated_text,
        });
    } catch (error) {
        self.postMessage({
            status: "error",
            error: error instanceof Error ? error.message : "Unknown error",
        });
    }
});
