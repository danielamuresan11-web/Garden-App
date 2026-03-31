import { Client } from './Client.js';
import { CriteriiClient } from './CriteriiClient.js';
import { Anunt } from './Anunt.js';

// Relații BD
Client.hasOne(CriteriiClient, { foreignKey: 'clientId', as: 'criterii' });
CriteriiClient.belongsTo(Client, { foreignKey: 'clientId' });

export { Client, CriteriiClient, Anunt };
