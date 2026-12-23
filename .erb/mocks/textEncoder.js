// jsdom does not provide TextEncoder/TextDecoder, which react-router v7 needs.
const { TextEncoder, TextDecoder } = require('util');

Object.assign(global, { TextEncoder, TextDecoder });
