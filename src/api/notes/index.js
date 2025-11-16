const NotesHandler = require('./handler');
const routes = require('./routes');

module.exports = {
  name: 'notes',
  version: '1.0.0',
  register: async (server, { service, validator }) => {
    const NotesHandler = require('./handler');
    const notesHandler = new NotesHandler(service, validator);
    const routes = require('./routes');
    server.route(routes(notesHandler));
  },
};
