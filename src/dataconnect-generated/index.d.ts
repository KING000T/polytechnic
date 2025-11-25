import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, MutationRef, MutationPromise } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;




export interface Booking_Key {
  id: UUIDString;
  __typename?: 'Booking_Key';
}

export interface CreateFacilityData {
  facility_insert: Facility_Key;
}

export interface CreateGrievanceData {
  grievance_insert: Grievance_Key;
}

export interface CreateGrievanceVariables {
  title: string;
  description: string;
}

export interface Event_Key {
  id: UUIDString;
  __typename?: 'Event_Key';
}

export interface FAQ_Key {
  id: UUIDString;
  __typename?: 'FAQ_Key';
}

export interface Facility_Key {
  id: UUIDString;
  __typename?: 'Facility_Key';
}

export interface Grievance_Key {
  id: UUIDString;
  __typename?: 'Grievance_Key';
}

export interface ListFacilitiesData {
  facilities: ({
    id: UUIDString;
    name: string;
    type: string;
    capacity: number;
  } & Facility_Key)[];
}

export interface ListMyGrievancesData {
  grievances: ({
    id: UUIDString;
    title: string;
    description: string;
    status: string;
  } & Grievance_Key)[];
}

export interface User_Key {
  id: UUIDString;
  __typename?: 'User_Key';
}

interface CreateFacilityRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<CreateFacilityData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<CreateFacilityData, undefined>;
  operationName: string;
}
export const createFacilityRef: CreateFacilityRef;

export function createFacility(): MutationPromise<CreateFacilityData, undefined>;
export function createFacility(dc: DataConnect): MutationPromise<CreateFacilityData, undefined>;

interface ListFacilitiesRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListFacilitiesData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListFacilitiesData, undefined>;
  operationName: string;
}
export const listFacilitiesRef: ListFacilitiesRef;

export function listFacilities(): QueryPromise<ListFacilitiesData, undefined>;
export function listFacilities(dc: DataConnect): QueryPromise<ListFacilitiesData, undefined>;

interface CreateGrievanceRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateGrievanceVariables): MutationRef<CreateGrievanceData, CreateGrievanceVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateGrievanceVariables): MutationRef<CreateGrievanceData, CreateGrievanceVariables>;
  operationName: string;
}
export const createGrievanceRef: CreateGrievanceRef;

export function createGrievance(vars: CreateGrievanceVariables): MutationPromise<CreateGrievanceData, CreateGrievanceVariables>;
export function createGrievance(dc: DataConnect, vars: CreateGrievanceVariables): MutationPromise<CreateGrievanceData, CreateGrievanceVariables>;

interface ListMyGrievancesRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListMyGrievancesData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListMyGrievancesData, undefined>;
  operationName: string;
}
export const listMyGrievancesRef: ListMyGrievancesRef;

export function listMyGrievances(): QueryPromise<ListMyGrievancesData, undefined>;
export function listMyGrievances(dc: DataConnect): QueryPromise<ListMyGrievancesData, undefined>;

