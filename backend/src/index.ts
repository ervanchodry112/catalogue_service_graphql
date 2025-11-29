/** @format */

import express from 'express';
import cors from 'cors';
import { createHandler } from 'graphql-http/lib/use/express';
import schema from './graphql/schema.js';
import { root } from './graphql/resolvers.js';
import { ruruHTML } from 'ruru/server';

const app = express();

app.use(cors());
app.use(express.json());

app.all(
	'/graphql',
	createHandler({
		schema: schema,
		rootValue: root,
	})
);

app.get('/', (req, res) => {
	res.type('html');
	return res.end(ruruHTML({ endpoint: '/graphql' }));
});

app.listen(4000, () => {
	console.log('Server is running on http://localhost:4000');
});
