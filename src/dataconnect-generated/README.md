# Generated TypeScript README
This README will guide you through the process of using the generated JavaScript SDK package for the connector `example`. It will also provide examples on how to use your generated SDK to call your Data Connect queries and mutations.

**If you're looking for the `React README`, you can find it at [`dataconnect-generated/react/README.md`](./react/README.md)**

***NOTE:** This README is generated alongside the generated SDK. If you make changes to this file, they will be overwritten when the SDK is regenerated.*

# Table of Contents
- [**Overview**](#generated-javascript-readme)
- [**Accessing the connector**](#accessing-the-connector)
  - [*Connecting to the local Emulator*](#connecting-to-the-local-emulator)
- [**Queries**](#queries)
  - [*ListFacilities*](#listfacilities)
  - [*ListMyGrievances*](#listmygrievances)
- [**Mutations**](#mutations)
  - [*CreateFacility*](#createfacility)
  - [*CreateGrievance*](#creategrievance)

# Accessing the connector
A connector is a collection of Queries and Mutations. One SDK is generated for each connector - this SDK is generated for the connector `example`. You can find more information about connectors in the [Data Connect documentation](https://firebase.google.com/docs/data-connect#how-does).

You can use this generated SDK by importing from the package `@dataconnect/generated` as shown below. Both CommonJS and ESM imports are supported.

You can also follow the instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#set-client).

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
```

## Connecting to the local Emulator
By default, the connector will connect to the production service.

To connect to the emulator, you can use the following code.
You can also follow the emulator instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#instrument-clients).

```typescript
import { connectDataConnectEmulator, getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
connectDataConnectEmulator(dataConnect, 'localhost', 9399);
```

After it's initialized, you can call your Data Connect [queries](#queries) and [mutations](#mutations) from your generated SDK.

# Queries

There are two ways to execute a Data Connect Query using the generated Web SDK:
- Using a Query Reference function, which returns a `QueryRef`
  - The `QueryRef` can be used as an argument to `executeQuery()`, which will execute the Query and return a `QueryPromise`
- Using an action shortcut function, which returns a `QueryPromise`
  - Calling the action shortcut function will execute the Query and return a `QueryPromise`

The following is true for both the action shortcut function and the `QueryRef` function:
- The `QueryPromise` returned will resolve to the result of the Query once it has finished executing
- If the Query accepts arguments, both the action shortcut function and the `QueryRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Query
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `example` connector's generated functions to execute each query. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-queries).

## ListFacilities
You can execute the `ListFacilities` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listFacilities(): QueryPromise<ListFacilitiesData, undefined>;

interface ListFacilitiesRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListFacilitiesData, undefined>;
}
export const listFacilitiesRef: ListFacilitiesRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listFacilities(dc: DataConnect): QueryPromise<ListFacilitiesData, undefined>;

interface ListFacilitiesRef {
  ...
  (dc: DataConnect): QueryRef<ListFacilitiesData, undefined>;
}
export const listFacilitiesRef: ListFacilitiesRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listFacilitiesRef:
```typescript
const name = listFacilitiesRef.operationName;
console.log(name);
```

### Variables
The `ListFacilities` query has no variables.
### Return Type
Recall that executing the `ListFacilities` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListFacilitiesData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListFacilitiesData {
  facilities: ({
    id: UUIDString;
    name: string;
    type: string;
    capacity: number;
  } & Facility_Key)[];
}
```
### Using `ListFacilities`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listFacilities } from '@dataconnect/generated';


// Call the `listFacilities()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listFacilities();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listFacilities(dataConnect);

console.log(data.facilities);

// Or, you can use the `Promise` API.
listFacilities().then((response) => {
  const data = response.data;
  console.log(data.facilities);
});
```

### Using `ListFacilities`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listFacilitiesRef } from '@dataconnect/generated';


// Call the `listFacilitiesRef()` function to get a reference to the query.
const ref = listFacilitiesRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listFacilitiesRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.facilities);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.facilities);
});
```

## ListMyGrievances
You can execute the `ListMyGrievances` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listMyGrievances(): QueryPromise<ListMyGrievancesData, undefined>;

interface ListMyGrievancesRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListMyGrievancesData, undefined>;
}
export const listMyGrievancesRef: ListMyGrievancesRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listMyGrievances(dc: DataConnect): QueryPromise<ListMyGrievancesData, undefined>;

interface ListMyGrievancesRef {
  ...
  (dc: DataConnect): QueryRef<ListMyGrievancesData, undefined>;
}
export const listMyGrievancesRef: ListMyGrievancesRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listMyGrievancesRef:
```typescript
const name = listMyGrievancesRef.operationName;
console.log(name);
```

### Variables
The `ListMyGrievances` query has no variables.
### Return Type
Recall that executing the `ListMyGrievances` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListMyGrievancesData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListMyGrievancesData {
  grievances: ({
    id: UUIDString;
    title: string;
    description: string;
    status: string;
  } & Grievance_Key)[];
}
```
### Using `ListMyGrievances`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listMyGrievances } from '@dataconnect/generated';


// Call the `listMyGrievances()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listMyGrievances();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listMyGrievances(dataConnect);

console.log(data.grievances);

// Or, you can use the `Promise` API.
listMyGrievances().then((response) => {
  const data = response.data;
  console.log(data.grievances);
});
```

### Using `ListMyGrievances`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listMyGrievancesRef } from '@dataconnect/generated';


// Call the `listMyGrievancesRef()` function to get a reference to the query.
const ref = listMyGrievancesRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listMyGrievancesRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.grievances);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.grievances);
});
```

# Mutations

There are two ways to execute a Data Connect Mutation using the generated Web SDK:
- Using a Mutation Reference function, which returns a `MutationRef`
  - The `MutationRef` can be used as an argument to `executeMutation()`, which will execute the Mutation and return a `MutationPromise`
- Using an action shortcut function, which returns a `MutationPromise`
  - Calling the action shortcut function will execute the Mutation and return a `MutationPromise`

The following is true for both the action shortcut function and the `MutationRef` function:
- The `MutationPromise` returned will resolve to the result of the Mutation once it has finished executing
- If the Mutation accepts arguments, both the action shortcut function and the `MutationRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Mutation
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `example` connector's generated functions to execute each mutation. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-mutations).

## CreateFacility
You can execute the `CreateFacility` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createFacility(): MutationPromise<CreateFacilityData, undefined>;

interface CreateFacilityRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<CreateFacilityData, undefined>;
}
export const createFacilityRef: CreateFacilityRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createFacility(dc: DataConnect): MutationPromise<CreateFacilityData, undefined>;

interface CreateFacilityRef {
  ...
  (dc: DataConnect): MutationRef<CreateFacilityData, undefined>;
}
export const createFacilityRef: CreateFacilityRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createFacilityRef:
```typescript
const name = createFacilityRef.operationName;
console.log(name);
```

### Variables
The `CreateFacility` mutation has no variables.
### Return Type
Recall that executing the `CreateFacility` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateFacilityData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateFacilityData {
  facility_insert: Facility_Key;
}
```
### Using `CreateFacility`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createFacility } from '@dataconnect/generated';


// Call the `createFacility()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createFacility();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createFacility(dataConnect);

console.log(data.facility_insert);

// Or, you can use the `Promise` API.
createFacility().then((response) => {
  const data = response.data;
  console.log(data.facility_insert);
});
```

### Using `CreateFacility`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createFacilityRef } from '@dataconnect/generated';


// Call the `createFacilityRef()` function to get a reference to the mutation.
const ref = createFacilityRef();

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createFacilityRef(dataConnect);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.facility_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.facility_insert);
});
```

## CreateGrievance
You can execute the `CreateGrievance` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createGrievance(vars: CreateGrievanceVariables): MutationPromise<CreateGrievanceData, CreateGrievanceVariables>;

interface CreateGrievanceRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateGrievanceVariables): MutationRef<CreateGrievanceData, CreateGrievanceVariables>;
}
export const createGrievanceRef: CreateGrievanceRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createGrievance(dc: DataConnect, vars: CreateGrievanceVariables): MutationPromise<CreateGrievanceData, CreateGrievanceVariables>;

interface CreateGrievanceRef {
  ...
  (dc: DataConnect, vars: CreateGrievanceVariables): MutationRef<CreateGrievanceData, CreateGrievanceVariables>;
}
export const createGrievanceRef: CreateGrievanceRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createGrievanceRef:
```typescript
const name = createGrievanceRef.operationName;
console.log(name);
```

### Variables
The `CreateGrievance` mutation requires an argument of type `CreateGrievanceVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateGrievanceVariables {
  title: string;
  description: string;
}
```
### Return Type
Recall that executing the `CreateGrievance` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateGrievanceData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateGrievanceData {
  grievance_insert: Grievance_Key;
}
```
### Using `CreateGrievance`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createGrievance, CreateGrievanceVariables } from '@dataconnect/generated';

// The `CreateGrievance` mutation requires an argument of type `CreateGrievanceVariables`:
const createGrievanceVars: CreateGrievanceVariables = {
  title: ..., 
  description: ..., 
};

// Call the `createGrievance()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createGrievance(createGrievanceVars);
// Variables can be defined inline as well.
const { data } = await createGrievance({ title: ..., description: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createGrievance(dataConnect, createGrievanceVars);

console.log(data.grievance_insert);

// Or, you can use the `Promise` API.
createGrievance(createGrievanceVars).then((response) => {
  const data = response.data;
  console.log(data.grievance_insert);
});
```

### Using `CreateGrievance`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createGrievanceRef, CreateGrievanceVariables } from '@dataconnect/generated';

// The `CreateGrievance` mutation requires an argument of type `CreateGrievanceVariables`:
const createGrievanceVars: CreateGrievanceVariables = {
  title: ..., 
  description: ..., 
};

// Call the `createGrievanceRef()` function to get a reference to the mutation.
const ref = createGrievanceRef(createGrievanceVars);
// Variables can be defined inline as well.
const ref = createGrievanceRef({ title: ..., description: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createGrievanceRef(dataConnect, createGrievanceVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.grievance_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.grievance_insert);
});
```

