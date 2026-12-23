[![License: MIT](https://img.shields.io/github/license/microsoft/semantic-kernel)](https://github.com/pravinchandankhede/microfrontend/blob/main/LICENSE)

# Micro Frontend
This repository contains examples for developing micro frontends with Angular, React, Vue, and other frameworks. It demonstrates several ways to implement the [Micro Frontend](https://en.wikipedia.org/wiki/Micro_frontend) architecture style in modern web applications.

The repository provides host applications, remote clients, and shared libraries for composing independently developed user interfaces.

## Module Federation
This implementation is based on [Webpack 5 Module Federation](https://webpack.js.org/concepts/module-federation/).

The Angular projects use the [Angular Architects Module Federation](https://www.npmjs.com/package/@angular-architects/module-federation) package.

### Current Module Federation Projects

| Application | Port | Purpose |
| --- | ---: | --- |
| Angular Host | 4200 | Loads local and federated routes |
| Angular 18 Client | 4201 | Exposes team and cost modules/web components |
| Angular 19 Client | 4202 | Exposes contact details and staff components |
| Angular 20 Client | 4203 | Exposes team list and tools components |

The host loads remote metadata from `src/ModuleFederation/Hosts/AngularHost/src/assets/config.json` and adds the remote components beneath its `/app` route.

### Run Locally

Run each command in a separate terminal, starting the remotes before the host:

```bash
cd src/ModuleFederation/Clients/Angular18Client && npm install && npm start
cd src/ModuleFederation/Clients/Angular19Client && npm install && npm start
cd src/ModuleFederation/Clients/Angular20Client && npm install && npm start
cd src/ModuleFederation/Hosts/AngularHost && npm install && npm start
```

Open `http://localhost:4200/`. The remote entry points are available at `http://localhost:4201/remoteEntry.js`, `http://localhost:4202/remoteEntry.js`, and `http://localhost:4203/remoteEntry.js`.

## Demo App
Please refer for a demo app [Link](https://agreeable-sand-05b276e0f.4.azurestaticapps.net/)

This repository contains various projects 

### [Module Federation](https://github.com/pravinchandankhede/microfrontend/tree/main/src/ModuleFederation)
This folder contains the Visual Studio solution to demonstrate the implementation of module federation method. It contains 3 projects

#### [Host](https://github.com/pravinchandankhede/microfrontend/tree/main/src/ModuleFederation/Hosts/AngularHost)
The host demonstrates an Angular application that loads remotes from the `Clients` folder.

**Working Host Reference Implementation** [Link](https://agreeable-sand-05b276e0f.4.azurestaticapps.net/)

#### [Client](https://github.com/pravinchandankhede/microfrontend/tree/main/src/ModuleFederation/Clients)
The `Clients` folder contains micro frontend applications based on Angular 18, 19, and 20.

- **Angular 18 Working Sample** [Link](https://green-river-0b3b28a0f.4.azurestaticapps.net/)
- **Angular 19 Working Sample** [Link](https://happy-coast-09c6d310f.4.azurestaticapps.net/)
- **Angular 20 Local Remote** `http://localhost:4203/`

#### [Library](https://github.com/pravinchandankhede/microfrontend/tree/main/src/ModuleFederation/Libraries/MFELibrary)
This project contains components and classes that facilitate code sharing, reuse, and interaction between hosts and clients.
1. Shared [Logging service](https://github.com/pravinchandankhede/microfrontend/blob/main/src/ModuleFederation/Libraries/MFELibrary/src/app/services/logger.service.ts).
2. [Event Hub](https://github.com/pravinchandankhede/microfrontend/tree/main/src/ModuleFederation/Libraries/MFELibrary/src/app/events) to facilitate communication between Host & Client
   
## Native Federation
You can use native federation which is the newest recommended way to build micro frontend in Angular.

### [Native Federation](https://github.com/pravinchandankhede/microfrontend/tree/main/src/NativeFederation)
This folder contains the Visual Studio solution to demonstrate the implementation of native federation method. It contains 3 projects

#### [Host](https://github.com/pravinchandankhede/microfrontend/tree/main/src/NativeFederation/Hosts/AngularHost)
The Host demonstrate a Angular 18 Host that loads different clients from Clients folder. 

#### [Client](https://github.com/pravinchandankhede/microfrontend/tree/main/src/NativeFederation/Clients)
The "Clients" folder contains mifro frontend apps based on Angular 17, 18, 19, React , Vue, etc.

#### [Library](https://github.com/pravinchandankhede/microfrontend/tree/main/src/NativeFederation/Libraries/MFELibrary)
This projects contains the components and classes to facilitate the code sharing, reusability and interactivity between Host & Client.
1. Shared [Logging service](https://github.com/pravinchandankhede/microfrontend/blob/main/src/NativeFederation/Libraries/MFELibrary/src/app/services/logger.service.ts).
2. [Event Hub](https://github.com/pravinchandankhede/microfrontend/tree/main/src/NativeFederation/Libraries/MFELibrary/src/app/events) to facilitate communication between Host & Client
