import { Component, inject, Inject } from '@angular/core';
import { signal, WritableSignal } from '@angular/core';
import { ClientDetails } from '../../models/ClientDetails';
import { ClientService } from '../../services/client-service';

@Component({
  imports: [],
  selector: 'app-client',
  styleUrl: './client.css',
  templateUrl: './client.html',
})
export class Client {

  clientService: ClientService = inject(ClientService);

  client : WritableSignal<ClientDetails> = signal({} as ClientDetails);

  setClientDetails() {
    this.client.set({
      Client_ID: 101,
      Client_Name: 'ABC Technologies',
      Email: 'contact@abc.com',
      Company_Name: 'ABC Technologies Pvt. Ltd.',
      Project_Name: 'Employee Management System',
      Budget: 500000
    });
  }

  updateClientBudget(newBudget: string) {
    const currentClient = this.client();
    this.client.set({
      ...currentClient,
      Budget: Number(newBudget)
    });
  }

  addClient(clientId: string, clientName: string, email: string, companyName: string, projectName: string, budget: string) {
    const newClient: ClientDetails = {
      Client_ID: Number(clientId),
      Client_Name: clientName,
      Email: email,
      Company_Name: companyName,
      Project_Name: projectName,
      Budget: Number(budget)
    };
    this.clientService.addClient(newClient);
  }
}