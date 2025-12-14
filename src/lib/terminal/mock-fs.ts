export type FileSystemNode = {
    type: "file" | "directory";
    content?: string;
    children?: Record<string, FileSystemNode>;
};

export const initialFileSystem: Record<string, FileSystemNode> = {
    home: {
        type: "directory",
        children: {
            user: {
                type: "directory",
                children: {
                    "welcome.txt": {
                        type: "file",
                        content: "Welcome to the Cyber Platform Terminal!\nThis is a safe environment to practice your skills.",
                    },
                    "secret.txt": {
                        type: "file",
                        content: "FLAG{C0ngr4ts_Y0u_F0und_M3}",
                    },
                    projects: {
                        type: "directory",
                        children: {},
                    },
                },
            },
        },
    },
};
