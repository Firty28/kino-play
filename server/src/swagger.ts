import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';

const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Movie Watch Together API',
            version: '1.0.0',
            description: 'API для совместного просмотра фильмов с друзьями',
            contact: {
                name: 'API Support',
                email: 'support@kinoplay.com',
            },
            license: {
                name: 'ISC',
            },
        },
        servers: [
            {
                url: 'http://localhost:3000',
                description: 'Development server',
            },
            {
                url: 'https://api.kinoplay.com',
                description: 'Production server',
            },
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT',
                    description: 'JWT Authorization header using the Bearer scheme',
                },
            },
            schemas: {
                User: {
                    type: 'object',
                    properties: {
                        id: {
                            type: 'number',
                            example: 1,
                        },
                        name: {
                            type: 'string',
                            example: 'John Doe',
                        },
                        email: {
                            type: 'string',
                            format: 'email',
                            example: 'john@example.com',
                        },
                        password: {
                            type: 'string',
                            format: 'password',
                            example: 'securePassword123',
                        },
                        avatar_url: {
                            type: 'string',
                            nullable: true,
                            example: 'https://example.com/avatar.jpg',
                        },
                        created_at: {
                            type: 'string',
                            format: 'date-time',
                        },
                    },
                    required: ['name', 'email', 'password'],
                },
                Room: {
                    type: 'object',
                    properties: {
                        id: {
                            type: 'number',
                            example: 1,
                        },
                        name: {
                            type: 'string',
                            example: 'Movie Night',
                        },
                        invite_code: {
                            type: 'string',
                            example: 'ABC123XYZ',
                        },
                        film_url: {
                            type: 'string',
                            example: 'https://example.com/movie.mp4',
                        },
                        is_private: {
                            type: 'boolean',
                            example: true,
                        },
                        created_at: {
                            type: 'string',
                            format: 'date-time',
                        },
                    },
                    required: ['name', 'invite_code', 'film_url'],
                },
                RoomParticipant: {
                    type: 'object',
                    properties: {
                        id: {
                            type: 'number',
                            example: 1,
                        },
                        room_id: {
                            type: 'number',
                            example: 1,
                        },
                        user_id: {
                            type: 'number',
                            nullable: true,
                            example: 1,
                        },
                        guest_id: {
                            type: 'string',
                            nullable: true,
                            example: 'guest123',
                        },
                        role: {
                            type: 'string',
                            enum: ['host', 'guest'],
                            example: 'guest',
                        },
                        joined_at: {
                            type: 'string',
                            format: 'date-time',
                        },
                    },
                },
                Error: {
                    type: 'object',
                    properties: {
                        message: {
                            type: 'string',
                        },
                        error: {
                            type: 'string',
                        },
                    },
                },
                LoginResponse: {
                    type: 'object',
                    properties: {
                        token: {
                            type: 'string',
                            example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
                        },
                        user: {
                            $ref: '#/components/schemas/User',
                        },
                    },
                },
            },
        },
    },
    apis: ['./src/routes/*.ts'],
};

const swaggerSpec = swaggerJsdoc(options);

export { swaggerUi, swaggerSpec };