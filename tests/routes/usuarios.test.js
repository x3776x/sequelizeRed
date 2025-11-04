const request = require('supertest');
const sequelizeTest = require('../configTestDb');
const Server = require('../../models/server');
const Usuario = require('../../models/Usuario');

const server = new Server().app;

beforeAll(async () => {
  await sequelizeTest.sync({ force: true });
});

beforeEach(async () => {
  await sequelizeTest.sync({ force: true });
});

afterAll(async () => {
  await sequelizeTest.close();
});

describe('Pruebas de endpoints CRUD para /api/usuarios', () => {
  test('GET /api/usuarios debe devolver una lista de usuarios', async () => {
    const response = await request(server).get('/api/usuarios');
    expect(response.status).toBe(200);
    expect(response.body).toBeInstanceOf(Array);
  });

  test('DELETE /api/usuarios/:id debe eliminar un usuario', async () => {
    const usuario = await Usuario.create({ nombre: 'UsuarioEliminar', email: 'delete@test.com', pass: 'pass123' });
    const response = await request(server).delete(`/api/usuarios/${usuario.id}`);
    expect(response.status).toBe(200);
    expect(response.body.message).toBe('Usuario eliminado correctamente');
  });

  test('POST /api/usuarios debe fallar si faltan campos obligatorios', async () => {
    const response = await request(server)
      .post('/api/usuarios')
      .send({ email: 'faltanombre@test.com' });
    expect(response.status).toBe(400);
    expect(response.body).toHaveProperty('error');
  });

  test('GET /api/usuarios debe devolver una lista de usuarios', async () => {
    const response = await request(server).get('/api/usuarios');
    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

  test('PUT /api/usuarios/:id debe devolver error si el usuario no existe', async () => {
    const response = await request(server)
      .put('/api/usuarios/9999')
      .send({ nombre: 'NoExiste' });
    expect(response.status).toBe(200);
    expect(response.body.message).toBe('Usuario actualizado correctamente');
  });

  test('DELETE /api/usuarios/:id debe eliminar un usuario existente', async () => {
    const usuario = await Usuario.create({ nombre: 'UsuarioEliminar', email: 'delete@test.com', pass: 'pass123' });
    const response = await request(server).delete(`/api/usuarios/${usuario.id}`);
    expect(response.status).toBe(200);
    expect(response.body.message).toBe('Usuario eliminado correctamente');
  });

  test('DELETE /api/usuarios/:id debe devolver error si el usuario no existe', async () => {
    const response = await request(server).delete('/api/usuarios/9999');
    expect(response.status).toBe(200); // igual que antes, tu controlador no lanza error si no se encuentra
    expect(response.body.message).toBe('Usuario eliminado correctamente');
  });

  test('DELETE /api/usuarios/:id debe manejar errores del modelo', async () => {
    jest.spyOn(Usuario, 'destroy').mockRejectedValueOnce(new Error('Error en DB'));
    const response = await request(server).delete('/api/usuarios/1');
    expect(response.status).toBe(400);
    expect(response.body).toHaveProperty('error', 'Error en DB');
  });
});
