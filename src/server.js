const Hapi = require('@hapi/hapi');
const NotesServices = require('./services/inMemory/NotesServices');

const notesServices = new NotesServices();

const init = async () => {
  const notesServices = new NotesServices();
  const server = Hapi.server({
    port: 5000,
    host: process.env.NODE_ENV !== 'production' ? 'localhost' : '0.0.0.0',
    routes: {
      cors: {
        origin: ['*'],
      },
    },
  });

  await server.register({
    plugin: require('./api/notes/index'),
    options: {
      service: notesServices,
    },
  });

  await server.start();
  console.log(`Server berjalan pada ${server.info.uri}`);
};

init();
