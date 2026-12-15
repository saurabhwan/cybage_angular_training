import { Service, Signal, signal, WritableSignal } from '@angular/core';
import { ClientDetails } from '../models/ClientDetails';

@Service()
export class ClientService {
    private clientList: WritableSignal<ClientDetails[]> = signal([
        {
            Client_ID: 101,
            Client_Name: 'ABC Technologies',
            Email: 'contact@abc.com',
            Company_Name: 'ABC Technologies Pvt. Ltd.',
            Project_Name: 'Employee Management System',
            Budget: 500000
        },
        {
            Client_ID: 102,
            Client_Name: 'XYZ Solutions',
            Email: 'contact@xyz.com',
            Company_Name: 'XYZ Solutions Pvt. Ltd.',
            Project_Name: 'Client Portal Development',
            Budget: 750000
        }
    ]);

    getClientList(): Signal<ClientDetails[]> {
        return this.clientList.asReadonly();
    }

    addClient(newClient: ClientDetails): void {
        const currentClients = this.clientList();
        this.clientList.set([...currentClients, newClient]);
    }
}
