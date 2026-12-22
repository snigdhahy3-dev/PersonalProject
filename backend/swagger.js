
const swaggerSpec = {
    openapi: "3.0.0",

    info: {
        title: "ResumeGirll API",
        version: "1.0.0",
        description:
            "API for GitHub repository analysis and AI-powered mock interviews."
    },

    servers: [
        {
            url: "http://localhost:5001",
            description: "Local development server"
        }
    ],

    tags: [
        {
            name: "Health",
            description: "Backend server status"
        },
        {
            name: "GitHub",
            description: "Repository analysis and interview generation"
        }
    ],

    paths: {
        "/api/health": {
            get: {
                tags: ["Health"],
                summary: "Check backend server status",

                responses: {
                    200: {
                        description: "Backend is running",
                        content: {
                            "application/json": {
                                example: {
                                    message: "ResumeGirll backend is running!"
                                }
                            }
                        }
                    }
                }
            }
        },

        "/api/github/import": {
            post: {
                tags: ["GitHub"],
                summary: "Import a GitHub repository",

                description:
                    "Retrieves repository metadata and up to 12 relevant source files from a public GitHub repository.",

                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                $ref: "#/components/schemas/RepositoryRequest"
                            }
                        }
                    }
                },

                responses: {
                    200: {
                        description: "Repository imported successfully",
                        content: {
                            "application/json": {
                                schema: {
                                    type: "object",
                                    properties: {
                                        repository: {
                                            type: "object",
                                            properties: {
                                                name: {
                                                    type: "string"
                                                },
                                                owner: {
                                                    type: "string"
                                                },
                                                description: {
                                                    type: "string",
                                                    nullable: true
                                                },
                                                language: {
                                                    type: "string",
                                                    nullable: true
                                                },
                                                url: {
                                                    type: "string"
                                                },
                                                defaultBranch: {
                                                    type: "string"
                                                }
                                            }
                                        },
                                        totalFiles: {
                                            type: "integer"
                                        },
                                        treeTruncated: {
                                            type: "boolean"
                                        },
                                        filesRetrieved: {
                                            type: "integer"
                                        },
                                        files: {
                                            type: "array",
                                            items: {
                                                type: "object",
                                                properties: {
                                                    path: {
                                                        type: "string"
                                                    },
                                                    content: {
                                                        type: "string"
                                                    }
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    },

                    400: {
                        description: "Invalid repository URL"
                    },

                    404: {
                        description: "Repository not found or is private"
                    },

                    429: {
                        description: "GitHub API rate limit reached"
                    },

                    500: {
                        description: "Unable to process repository"
                    }
                }
            }
        },

        "/api/github/interview": {
            post: {
                tags: ["GitHub"],
                summary: "Generate a mock interview question",

                description:
                    "Analyzes the source code, dependencies, and architecture of a public GitHub repository using Gemini to generate a project-specific technical interview question.",

                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                $ref: "#/components/schemas/RepositoryRequest"
                            }
                        }
                    }
                },

                responses: {
                    200: {
                        description: "Interview question generated successfully",

                        content: {
                            "application/json": {
                                schema: {
                                    type: "object",

                                    properties: {
                                        repository: {
                                            type: "string",
                                            example: "flask"
                                        },

                                        question: {
                                            type: "string",
                                            example:
                                                "Why is Flask's application context necessary when executing Celery background tasks?"
                                        },

                                        topic: {
                                            type: "string",
                                            example:
                                                "Flask Application Context and Celery Integration"
                                        },

                                        difficulty: {
                                            type: "string",
                                            enum: [
                                                "easy",
                                                "medium",
                                                "hard"
                                            ],
                                            example: "medium"
                                        },

                                        relevantFiles: {
                                            type: "array",
                                            items: {
                                                type: "string"
                                            },
                                            example: [
                                                "examples/celery/src/task_app/__init__.py",
                                                "examples/celery/src/task_app/tasks.py"
                                            ]
                                        }
                                    }
                                }
                            }
                        }
                    },

                    422: {
                        description: "No relevant source files found"
                    },

                    500: {
                        description: "Failed to generate interview question"
                    }
                }
            }
        }
    },

    components: {
        schemas: {
            RepositoryRequest: {
                type: "object",

                required: ["repoUrl"],

                properties: {
                    repoUrl: {
                        type: "string",
                        format: "uri",
                        description: "URL of a public GitHub repository",
                        example: "https://github.com/pallets/flask"
                    }
                }
            }
        }
    }
};

export default swaggerSpec;
