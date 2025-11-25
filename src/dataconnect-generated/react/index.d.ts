import { CreateFacilityData, ListFacilitiesData, CreateGrievanceData, CreateGrievanceVariables, ListMyGrievancesData } from '../';
import { UseDataConnectQueryResult, useDataConnectQueryOptions, UseDataConnectMutationResult, useDataConnectMutationOptions} from '@tanstack-query-firebase/react/data-connect';
import { UseQueryResult, UseMutationResult} from '@tanstack/react-query';
import { DataConnect } from 'firebase/data-connect';
import { FirebaseError } from 'firebase/app';


export function useCreateFacility(options?: useDataConnectMutationOptions<CreateFacilityData, FirebaseError, void>): UseDataConnectMutationResult<CreateFacilityData, undefined>;
export function useCreateFacility(dc: DataConnect, options?: useDataConnectMutationOptions<CreateFacilityData, FirebaseError, void>): UseDataConnectMutationResult<CreateFacilityData, undefined>;

export function useListFacilities(options?: useDataConnectQueryOptions<ListFacilitiesData>): UseDataConnectQueryResult<ListFacilitiesData, undefined>;
export function useListFacilities(dc: DataConnect, options?: useDataConnectQueryOptions<ListFacilitiesData>): UseDataConnectQueryResult<ListFacilitiesData, undefined>;

export function useCreateGrievance(options?: useDataConnectMutationOptions<CreateGrievanceData, FirebaseError, CreateGrievanceVariables>): UseDataConnectMutationResult<CreateGrievanceData, CreateGrievanceVariables>;
export function useCreateGrievance(dc: DataConnect, options?: useDataConnectMutationOptions<CreateGrievanceData, FirebaseError, CreateGrievanceVariables>): UseDataConnectMutationResult<CreateGrievanceData, CreateGrievanceVariables>;

export function useListMyGrievances(options?: useDataConnectQueryOptions<ListMyGrievancesData>): UseDataConnectQueryResult<ListMyGrievancesData, undefined>;
export function useListMyGrievances(dc: DataConnect, options?: useDataConnectQueryOptions<ListMyGrievancesData>): UseDataConnectQueryResult<ListMyGrievancesData, undefined>;
