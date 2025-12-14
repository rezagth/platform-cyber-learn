export class NextResponse {
    static json(body: any) {
        return {
            json: async () => body,
        }
    }
}
