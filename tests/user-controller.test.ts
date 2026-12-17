// tests/api.spec.ts
import {test, expect} from '@playwright/test';
import { StatusCodes } from 'http-status-codes';

let baseURL: string = 'http://localhost:3000/users';

test.describe('User management API', () => {

    test('find user: should return a user by ID', async ({ request }) => {
        const createResponse = await request.post(`${baseURL}`);
        const createdUser = await createResponse.json();

        const response = await request.get(`${baseURL}/${createdUser.id}`);
        const user = await response.json();
        expect(response.status()).toBe(StatusCodes.OK);
        expect(user.id).toBe(createdUser.id);
    });

    test('find user: should return 404 if user not found', async ({ request }) => {
        const response = await request.get(`${baseURL}/1000`);
        expect(response.status()).toBe(StatusCodes.NOT_FOUND);
    });

    test('create user: should add a new user', async ({ request }) => {
        const response = await request.post(`${baseURL}`);
        const user = await response.json();
        expect(response.status()).toBe(StatusCodes.CREATED);
        expect(user.id).toBeDefined();
    });

    test('delete user: should delete a user by ID', async ({ request }) => {
        const createResponse = await request.post(`${baseURL}`);
        const createdUser = await createResponse.json();

        const response = await request.delete(`${baseURL}/${createdUser.id}`);
        expect(response.status()).toBe(StatusCodes.OK);
    });

    test('delete user: should return 404 if user not found', async ({ request }) => {
        const response = await request.delete(`${baseURL}/1000`);
        expect(response.status()).toBe(StatusCodes.NOT_FOUND);
    });


});
